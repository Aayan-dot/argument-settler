# Argument Settler

Two people, one phone, one funny judge.

Each person privately writes their side. The judge gives a winner, a score and a fair fix.

## Try it

Open `index.html` in a browser. There is nothing to install.

## What works now

- Pass-and-play for two people
- Three judges: strict judge, desi aunty, football referee
- Verdict card to share, and text to copy
- Past cases, saved on the phone only (what each person wrote is not saved)
- Serious messages (abuse, threats, self-harm) go to a help screen instead of the judge

The word check for serious messages is basic and will miss some. It must be improved before public launch.

## Not built yet

1. Real AI verdicts. The demo judge is a simple word-based scorer in `index.html`.
2. A small server to hold the AI key. Never put the key in this repository.
3. Sending "bad verdict" reports to the app owner
4. Privacy policy
5. Signed release for Google Play

## Android test app

GitHub builds a test APK on every push. Open the Actions tab, choose the latest run and download `argument-settler-test-app`.

To build it yourself: `npm ci && npm run android`, then open `android/` in Android Studio.
