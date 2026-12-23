# Live and test sites

| | Live | Test |
|---|---|---|
| Git branch | `main` | `Test` |
| Netlify | Production deploy | Branch deploy of `Test` |
| Firebase project | `kidsportal-afc7a` | a second project, for example `wonderpupil-test` |
| Stripe | live mode | test mode |
| Who sees it | families | you |

## Day to day

1. Make changes on a new branch.
2. Open a pull request into `Test`. GitHub builds it and runs the tests, and Netlify makes a preview.
3. Merge. The test site updates. Try the change there.
4. Open a pull request from `Test` into `main`. Merging it publishes to families.

To undo a bad release, open **Deploys** in Netlify, pick the last good one and choose **Publish deploy**.

Run the tests on your own computer with `npm run build && npm test`
(first time only: `npx playwright install chromium`). They never contact Firebase.

## One-time setup

### 1. Test database (Firebase console)

1. **Add project**, for example `wonderpupil-test`.
2. **Authentication**: turn on the same sign-in methods as the live project.
3. **Firestore** and **Realtime Database**: create both.
4. **Storage** needs the Blaze plan. Skip it, or add Blaze with a small budget alert.
5. **Project settings > Your apps**: add a web app and copy its values.
6. **Project settings > Service accounts**: generate a key. Put it only in Netlify.
7. From this folder, publish the database rules to it:

   ```
   npx firebase-tools login
   npx firebase-tools use --add        # pick the test project, name it "staging"
   npx firebase-tools deploy --only firestore -P staging
   ```

Never copy real families' data into the test project.

### 2. Netlify

1. **Site configuration > Build & deploy > Branches and deploy contexts**: keep `main`
   as the production branch, add `Test` under branch deploys, and turn on deploy previews.
2. **Environment variables**: for each one below, choose *Different value for each deploy context*.
   Give **Branch deploys** and **Deploy previews** the test values.

| Variable | Test value |
|---|---|
| All `NEXT_PUBLIC_FIREBASE_*` | from the test web app. Set all of them |
| `FIREBASE_ADMIN_PROJECT_ID`, `_CLIENT_EMAIL`, `_PRIVATE_KEY` | from the test service account |
| `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | test mode keys |
| All `NEXT_PUBLIC_STRIPE_*_PRICE_ID*` | test mode prices |
| `STRIPE_WEBHOOK_SECRET` | from a test webhook pointing at `<test address>/api/stripe/webhook` |
| `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_SITE_URL` | the test site's address |
| `CHILD_SESSION_SECRET` | a different random value |
| `GEMINI_API_KEY`, `XAI_API_KEY` | separate keys, so testing has its own bill |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | a test mailbox, or leave empty |

The test address is `https://test--<your-site-name>.netlify.app`. Add it in the test project
under **Authentication > Settings > Authorized domains**.

A test build stops if it has live Stripe keys. While it still points at the live database
it shows a red **Test site · LIVE data** label; it turns amber once the test project is set up.

### 3. GitHub

**Settings > Branches**: add a rule for `main` that requires a pull request and the
`test` check. Add the same check for `Test`.
