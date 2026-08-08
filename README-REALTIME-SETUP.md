# Raghav Memorial Hospital — Real-time website setup

This version keeps the existing design and admin UI but adds Firebase Authentication + Cloud Firestore real-time synchronization.

## 1. Create Firebase project
1. Open https://console.firebase.google.com/
2. Create a Firebase project.
3. Add a Web App.
4. The Firebase Web App configuration is already filled in for project `raghav-memorial` in `firebase-config.js`.

## 2. Enable admin login
Firebase Console → Authentication → Sign-in method → Email/Password → Enable.

Then create your admin user under Authentication → Users → Add user.

The website no longer uses the old browser-only admin passcode for production login.

## 3. Create Firestore
Firebase Console → Firestore Database → Create database.
Choose a region close to your users.

Then publish `firestore.rules`.

## 4. Install Firebase CLI
Install Node.js, then run:

    npm install -g firebase-tools
    firebase login

From this folder:

    firebase use YOUR_PROJECT_ID
    firebase deploy --only firestore:rules,hosting

A `.firebaserc` file is already included and points to `raghav-memorial`.

## 5. Real-time behavior
- Doctors, departments, services, packages, gallery, testimonials, blog, careers, OPD availability and settings are synchronized through `site_public`.
- Appointments, health camp registrations, newsletter subscribers, applications and contact messages are stored as individual Firestore records under `privateData`.
- Admin users receive real-time listeners for private records.
- Public visitors can create appointment/camp/newsletter/contact/application records without being able to read existing private records.

## 6. Important security note
The Firebase Web config is not a password/secret. Security is enforced by Firebase Authentication and Firestore Security Rules. Do not put a service-account private key in this website.

## 7. First migration
The first signed-in admin session will upload missing public content from the existing local demo data into Firestore. If Firestore already contains a public document, that cloud version is kept and loaded instead.

## 8. Custom domain
After deploying, Firebase Hosting can be connected to your own domain and provides HTTPS/SSL.
