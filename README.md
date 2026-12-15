# MLA Citizen Portal – Angular + Capacitor Mobile App

This is the Angular mobile frontend for the supplied Spring Boot 2.7 / Java 11 / MySQL backend.

## Included
- Marathi-first mobile UI with English labels where useful
- Citizen registration and login
- Citizen dashboard, application submission, application list, status/history, inbox and PDF acknowledgement
- Ward Officer, Senior Officer and MLA Admin dashboards
- Role-based pending application list and approve/reject with remarks
- Capacitor Android and iOS configuration

## Requirements
- Node.js 20 LTS recommended
- npm
- Angular CLI 18 (`npm install` installs project-local CLI)
- Android Studio + Android SDK for Android APK
- macOS + Xcode for iOS build

## Run Angular in browser
1. Start the existing Spring Boot project on port 8080.
2. Open `src/app/core/config.ts` and set `API_BASE_URL`.
   - Browser development: `http://localhost:8080/api`
   - Physical device: use your computer's LAN IP, e.g. `http://192.168.1.10:8080/api`
   - Production: use your HTTPS API domain.
3. In this folder:
   ```bash
   npm install
   npm start
   ```
4. Open `http://localhost:4200`.

## Build Android / iOS
```bash
npm install
npm run build
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
```
For iOS, run on macOS:
```bash
npx cap open ios
```
Build the APK/AAB from Android Studio. iOS signing and App Store submission require an Apple developer account.

## Backend / API notes
The supplied Spring Boot project already includes JSON endpoints under `/api`. This frontend uses those existing endpoints and does not duplicate the database or business workflow.

The backend currently authenticates API calls using a server session and CSRF token. The frontend fetches `/api/auth/csrf`, sends `X-XSRF-TOKEN`, and enables credentialed requests. For a production Capacitor release, test cookie persistence on physical Android and iOS devices. If native WebView cookie/session behavior is inconsistent, the recommended production improvement is JWT access/refresh token authentication in Spring Security.

Set `portal.cors.allowed-origin` to the exact Angular web origin. For native Capacitor, configure CORS for the app origin(s) used by your Capacitor version and keep HTTPS enabled. Do not use wildcard origins with credentials.

## Important production tasks
- Replace demo API URL with the deployed HTTPS API.
- Configure CORS for web and native app origins.
- Test session/CSRF persistence on real devices.
- Add push notifications only after selecting an FCM/APNs notification service.
- Review PDF Marathi font support: backend README notes that the current PDF uses Helvetica and needs a Devanagari Unicode font for Marathi output.
- Do not allow public registration to select officer/admin roles.
- Perform security review, backups, rate limiting and audit testing before official deployment.
