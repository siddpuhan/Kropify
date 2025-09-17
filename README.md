## Kropify – local setup

1) Create env file
- Copy `.env.example` to `.env.local`
- In Firebase Console > Project settings > General > Your apps (Web), add a Web app and copy the config values into:
	- NEXT_PUBLIC_FIREBASE_API_KEY
	- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
	- NEXT_PUBLIC_FIREBASE_PROJECT_ID
	- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
	- NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
	- NEXT_PUBLIC_FIREBASE_APP_ID

2) Install deps and run
- Use Node 18+.

```sh
pnpm install
pnpm run dev
```

Optional: If you don't want to configure Firebase yet, the app will still start but auth features will be inactive.

## Firestore setup (required for profile writes)

In Firebase Console → Build → Firestore Database → Rules, publish the following so users can manage their own profile doc under `users/{uid}`:u 
```
rules version = '2';
service cloud.firestore {
	match /databases/{database}/documents {
		match /users/{uid} {
			 request.auth.uid == uid;
		}
	}
}
```

Verify:
- Sign up with name, email, password
- In Firestore → `users` collection, a doc at `users/{uid}` should contain `name`, `email`, `uid`, `createdAt`, `updatedAt`