# 💖 Pranu - The Android App

The source code for the "Pranu" Android app, converted from the Valentine's Day web app using Apache Cordova.

## 📱 Project Info
- **App Name**: Pranu
- **Platform**: Android (Cordova)
- **ID**: com.pranu.app
- **Orientation**: Portrait Only

## 📁 Structure
```
d:/anusha-app/
├── config.xml          # App configuration (Name, Version, Icons)
├── www/                # Web Assets (HTML/CSS/JS)
│   ├── index.html
│   └── assets/logo.png # App Icon
├── platforms/          # Native Android Code
└── plugins/            # Cordova Plugins
```

## 🚀 How to Build & Run

### Prerequisites
- Node.js & npm
- Java JDK 11+
- Android Studio & SDK

### Commands
```bash
# Install dependencies (if you deleted node_modules)
npm install

# Build APK (Debug)
cordova build android

# Run on connected device
cordova run android
```

## 🎁 Sharing the APK
After building, the APK will be located at:
`platforms/android/app/build/outputs/apk/debug/app-debug.apk`

Rename this to `Pranu.apk` and send it! 💖

## ⚠️ Troubleshooting Build Errors

**Error: "Could not find an installed version of Gradle..."**
1.  Install **Android Studio** (includes SDK & Gradle).
2.  Open Android Studio -> **SDK Manager** -> Install **Android SDK Platform-Tools**.
3.  Add `ANDROID_HOME` to your System Environment Variables.
4.  Alternatively: Open `platforms/android` directly in Android Studio and build from there!

```
www/
├── index.html          # Main HTML (Structure & Text)
├── style.css           # Styling, Animations, Responsiveness
├── script.js           # Logic, Config, & Interactivity
└── assets/
    ├── photos/         # Drag & Drop your photos here
    └── music/          # Place your music file here (mp3/webm)
```

## 🚀 How to Customize

### 1. Add Your Photos 📸
The app now loads photos dynamically!
1. Place your photos in `assets/photos/`.
2. Open `script.js`.
3. Update the `photoFiles` array at the top of the photo section:
   ```javascript
   const photoFiles = [
       'my-photo-1.jpg',
       'us-at-beach.png',
       'funny-selfie.jpg'
   ];
   ```
   *The app automatically handles portrait vs landscape orientations!*

### 2. Configure Lock Screen 🔐
Open `script.js` and find `setupLockScreen`.
- **Answers**: Update the `validAnswers` array (e.g., `['honey', 'love', 'baby']`).
- **Question**: Edit the text in `index.html` inside `<p class="lock-question">`.

### 3. Personalize Messages 💌
- **Timeline**: Edit the `<div class="timeline">` content in `index.html`.
- **Final Message**: Edit the `message` variable in `script.js` (inside `startTypewriter`).
- **Mood Responses**: Edit `moodResponses` object in `script.js`.

### 4. Background Music 🎵
Replace the file in `assets/music/` and update the `src` in `index.html`:
```html
<audio id="bgMusic" loop>
    <source src="assets/music/your-song.webm" type="audio/webm">
</audio>
```

## 💡 Deployment (Sharing)
Since this is a static site (HTML/CSS/JS), you can share it easily:
- **Zip it**: Send the whole folder to your Valentine.
- **Host it**: Use GitHub Pages, Netlify Drop, or Vercel for free hosting.
- **Android**: Wrap it using Capacitor to get an `.apk`.

## 🎨 Customization Tips
- Change the **Pink Theme**: Edit `--primary-pink` in `style.css`.
- Speed up **Typewriter**: Change `div` speed in `typeWriter` function in `script.js`.

---
**Made with ❤️ for Anusha**
