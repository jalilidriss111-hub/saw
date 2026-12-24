# RevX360
Run: `npm install && npm start`
Wrap: `npx cap add android && npx cap add ios && npx cap sync` (iOS needs a Mac with Xcode).
Native icons: copy `public/assets/app-icon.png` to `assets/logo.png`, then `npx capacitor-assets generate`.

Declare permissions:
- Android (AndroidManifest.xml): ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION, CAMERA, POST_NOTIFICATIONS
- iOS (Info.plist): NSLocationWhenInUseUsageDescription, NSCameraUsageDescription, NSPhotoLibraryUsageDescription

Cloud: replace the implementations in `public/js/services.js`.
