import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut,
  updateEmail as fbUpdateEmail,
  updatePassword as fbUpdatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updateProfile as fbUpdateProfile,
  User,
  UserCredential
} from "firebase/auth";
import { doc, setDoc, getDoc, Timestamp } from "firebase/firestore";
import { auth as authInst, db as dbInst, googleProvider as googleProviderInst, isFirebaseConfigured } from "@/firebase";

const getAuthOrThrow = () => {
  if (!isFirebaseConfigured || !authInst) {
    throw new Error("Firebase Auth not configured. Set NEXT_PUBLIC_FIREBASE_* in .env.local");
  }
  return authInst;
};

const getDbOrThrow = () => {
  if (!isFirebaseConfigured || !dbInst) {
    throw new Error("Firestore not configured. Set NEXT_PUBLIC_FIREBASE_* in .env.local");
  }
  return dbInst;
};

// Types for user data
export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

// Sign up with email and password
export const signUpWithEmail = async (signupData: SignupData): Promise<UserCredential> => {
  try {
    const auth = getAuthOrThrow();
    const db = getDbOrThrow();
    const { email, password, name } = signupData;
    
    console.log("Signing up user with data:", { email, name }); // Debug log
    
    // Create user account
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Also set displayName in Firebase Auth so it appears in Authentication list
    try {
      await fbUpdateProfile(user, { displayName: name });
    } catch (e) {
      // non-blocking; Firestore will still have the name
      console.warn("Failed to set auth displayName:", e);
    }

    // Create user profile in Firestore (users collection)
    const docRef = doc(db, "users", user.uid);
    const userProfile: UserProfile = {
      uid: user.uid,
      email: user.email!,
      name,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    console.log("Creating Firestore document with profile:", userProfile); // Debug log
    
    // Use merge to be safe if doc was pre-created elsewhere
    await setDoc(docRef, userProfile, { merge: true });

    // Verify write and backfill name if missing
    const written = await getDoc(docRef);
    if (!written.exists() || !written.data()?.name) {
      console.warn("User profile missing or name absent after write; patching...");
      await setDoc(docRef, { name, email: user.email!, updatedAt: Timestamp.now() }, { merge: true });
    }
    
    console.log("User profile saved to Firestore successfully"); // Debug log
    
    return userCredential;
  } catch (error) {
    console.error("Error signing up:", error);
    throw error;
  }
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string): Promise<UserCredential> => {
  try {
    const auth = getAuthOrThrow();
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Error signing in:", error);
    throw error;
  }
};

// Sign in with Google
export const signInWithGoogle = async (): Promise<UserCredential> => {
  try {
    const auth = getAuthOrThrow();
    const db = getDbOrThrow();
    const googleProvider = googleProviderInst;
    if (!googleProvider) throw new Error("Google provider unavailable");
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Check if user profile exists, if not create one
    const userDoc = await getDoc(doc(db, "users", user.uid));
    
    if (!userDoc.exists()) {
      const userProfile: UserProfile = {
        uid: user.uid,
        email: user.email!,
        name: user.displayName || "Unknown User",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      await setDoc(doc(db, "users", user.uid), userProfile);
    }

    return result;
  } catch (error) {
    console.error("Error signing in with Google:", error);
    throw error;
  }
};

// Ensure a user profile doc exists; creates it if missing
export const ensureUserProfile = async (user: User): Promise<void> => {
  const db = getDbOrThrow();
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) {
    const profile: UserProfile = {
      uid: user.uid,
      email: user.email || "",
      name: user.displayName || "User",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    await setDoc(userRef, profile);
    return;
  }
  // Backfill missing fields if needed
  const data = snap.data() as Partial<UserProfile>;
  const patch: Partial<UserProfile> = {};
  if ((!data.name || data.name === "User") && (user.displayName || user.email)) {
    patch.name = user.displayName || user.email || "User";
  }
  if (!data.email && user.email) {
    patch.email = user.email;
  }
  if (Object.keys(patch).length) {
    await setDoc(userRef, { ...patch, updatedAt: Timestamp.now() }, { merge: true });
  }
};

// Sign out
export const signOutUser = async (): Promise<void> => {
  try {
    const auth = getAuthOrThrow();
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error);
    throw error;
  }
};

// Get user profile from Firestore
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const db = getDbOrThrow();
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      return userDoc.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
};

// Update user profile
export const updateUserProfile = async (uid: string, profileData: Partial<UserProfile>): Promise<void> => {
  try {
    const db = getDbOrThrow();
    const updateData = {
      ...profileData,
      updatedAt: Timestamp.now()
    };
    
    await setDoc(doc(db, "users", uid), updateData, { merge: true });
  } catch (error) {
    console.error("Error updating user profile:", error);
    throw error;
  }
};

// Reauthenticate current user with password (required for sensitive updates like email/password)
export const reauthenticateWithPassword = async (email: string, currentPassword: string): Promise<void> => {
  const auth = getAuthOrThrow();
  const user = auth.currentUser;
  if (!user) throw new Error("No authenticated user");
  const credential = EmailAuthProvider.credential(email, currentPassword);
  await reauthenticateWithCredential(user, credential);
};

// Update display name in Firebase Auth (optional) and Firestore profile
export const updateUserName = async (uid: string, name: string): Promise<void> => {
  const auth = getAuthOrThrow();
  const user = auth.currentUser;
  if (!user) throw new Error("No authenticated user");
  try {
    // Update auth display name (non-blocking if fails)
    await fbUpdateProfile(user, { displayName: name }).catch(() => {});
  } catch {}
  await updateUserProfile(uid, { name });
};

// Update email in Auth and Firestore (requires reauth)
export const updateUserEmail = async (uid: string, currentEmail: string, currentPassword: string, newEmail: string): Promise<void> => {
  const auth = getAuthOrThrow();
  const db = getDbOrThrow();
  const user = auth.currentUser;
  if (!user) throw new Error("No authenticated user");
  await reauthenticateWithPassword(currentEmail, currentPassword);
  await fbUpdateEmail(user, newEmail);
  // Mirror in Firestore
  await setDoc(doc(db, "users", uid), { email: newEmail, updatedAt: Timestamp.now() }, { merge: true });
};

// Update password in Auth (requires reauth)
export const updateUserPassword = async (currentEmail: string, currentPassword: string, newPassword: string): Promise<void> => {
  const auth = getAuthOrThrow();
  const user = auth.currentUser;
  if (!user) throw new Error("No authenticated user");
  await reauthenticateWithPassword(currentEmail, currentPassword);
  await fbUpdatePassword(user, newPassword);
};