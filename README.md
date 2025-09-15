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

Optional: If you don't want to configure Firebase yet, the app will still start but auth features will be inactive.