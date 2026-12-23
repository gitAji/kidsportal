# Setting up a new Firebase project

The app has no built-in project. It uses whatever the variables in
[`.env.example`](../.env.example) point to. Lessons ship with the app
(`src/app/data/db.json`), so there is nothing to seed for a new project.

## 1. In the Firebase console (`console.firebase.google.com`)

1. **Add project.**
2. **Firestore Database > Create database**, in production mode. Pick a
   European location such as `eur3`. The location cannot be changed later.
3. **Authentication > Get started**, then turn on **Email/Password** and **Google**.
4. **Authentication > Settings > Authorized domains:** add `wonderpupil.com`,
   and `localhost` if you test on your computer.
5. **Project settings > Your apps > Web:** register an app. Keep the values
   shown for step 2.
6. **Project settings > Service accounts > Generate new private key.** This
   downloads a file. Never put it in the repository. Delete it once you have
   copied the values in step 2.

## 2. In Netlify (Site configuration > Environment variables)

| Variable | Value comes from |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | web app `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | web app `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | web app `projectId` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | web app `messagingSenderId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | web app `appId` |
| `FIREBASE_ADMIN_PROJECT_ID` | downloaded file, `project_id` |
| `FIREBASE_ADMIN_CLIENT_EMAIL` | downloaded file, `client_email` |
| `FIREBASE_ADMIN_PRIVATE_KEY` | downloaded file, `private_key` |

- Mark `FIREBASE_ADMIN_PRIVATE_KEY` as secret. Do **not** mark the
  `NEXT_PUBLIC_` ones: they are part of the pages, and a build fails if it
  finds a secret there.
- Delete or replace any old `NEXT_PUBLIC_FIREBASE_*` values, including
  `NEXT_PUBLIC_FIREBASE_DATABASE_URL` and `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`.
- Set `CHILD_SESSION_SECRET` to a long random text.
- If `GEMINI_API_KEY` was made in the old project, create a new one.

## 3. Publish the database rules

From the project folder:

```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore --project YOUR-PROJECT-ID
```

Without this step the database refuses every read and write.

## 4. Redeploy and check

1. Netlify: **Deploys > Trigger deploy > Clear cache and deploy site**.
2. Open `/super-admin/login` and sign in with Google using the admin address
   listed in `src/lib/superAdmin.js`.
3. Sign up a test parent, confirm the email, add a learner and open a subject.

## Optional

- **Storage** (needs the paid Blaze plan) keeps generated speech audio between
  visits. Without it the audio is generated again. To use it, set
  `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`.
- **Phone** sign-in provider, for mobile number verification (SMS is billed).
