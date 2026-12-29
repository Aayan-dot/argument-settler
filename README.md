# Argument Settler

Two people, one phone, one funny judge.

Each person privately writes their side. The judge gives a winner, a score and a fair fix.

## Try it

Open `index.html` in a browser. There is nothing to install.

## What it does

- Pass-and-play for two people, with three judges
- Built-in judge: no AI, no key, no server, works offline
- Jokes do not repeat until a whole pile is used
- English and Roman Urdu word scoring
- Case of the day, with votes kept on the phone
- Verdict card to share, and text to copy
- Serious messages (abuse, threats, self-harm) go to a help screen. This word check is basic and will miss some.

What people type is never saved or sent anywhere. Voice input in a web browser uses that browser's own speech service.

## Before Google Play

1. Privacy policy
2. Signed release build
3. Store listing and closed test

## Android test app

GitHub builds a test APK on every push. Open the Actions tab, choose the latest run and download `argument-settler-test-app`.

To build it yourself: `npm ci && npm run android`, then open `android/` in Android Studio.
