# Firebase setup for EcoGestion Academy

## 1. Enable services

In Firebase Console:

- Authentication: enable Email/Password.
- Firestore Database: create the database.
- Storage: create the storage bucket.

## 2. Create the admin account

1. Go to Authentication > Users.
2. Add an admin user, for example `admin@ecogestion.tn`.
3. Copy the generated user UID.
4. Go to Firestore Database.
5. Create collection `users`.
6. Create document with the admin UID.
7. Add these fields:

```json
{
  "name": "Administrateur",
  "email": "admin@ecogestion.tn",
  "role": "admin",
  "premium": true
}
```

## 3. Add Firestore rules

Copy the contents of `firestore.rules` into Firestore Database > Rules, then publish.

## 4. Add Storage rules

Copy the contents of `storage.rules` into Storage > Rules, then publish.

## 5. Test

- Create a student account from `signup.html`.
- Log in as the student from `login.html`.
- Try opening `admin/admin-dashboard.html`: it should refuse access unless the account has `role: "admin"`.
- Log in from `admin/admin-login.html` with the admin account created above.
