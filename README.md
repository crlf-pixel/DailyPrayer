# Prayer 1.2

A static, installable web app for Android Chrome. No account, server database, push notifications, Firebase, analytics, or external scripts. All prayer history is stored locally in the browser. The only external link is the chosen devotion.

## Put it online with GitHub Pages
1. Create a GitHub repository called `prayer`. For the simplest free GitHub Pages setup, make the repository public. Do not upload any personal data or credentials.
2. Extract the ZIP, then upload **the contents** (including assets/, manifest.webmanifest, sw.js, and index.html) to the repository root. Commit the files to the main branch. Do not upload the ZIP itself.
3. Open repository Settings → Pages. Choose Deploy from a branch, select main and / (root), and save.
4. Wait for GitHub Pages to display its HTTPS website URL, typically https://YOUR-USERNAME.github.io/prayer/.
5. On each Android phone, open that URL in Chrome. Open the three-dot menu and choose Add to Home screen or Install app, depending on the Chrome version.
6. Set a recurring 9 PM alarm named Daily Prayer in the phone's Clock app. This alarm is independent of the web app and always sounds when enabled.

The same source can be uploaded to any HTTPS static host or separate subdomain. Keep the installation URL stable: changing domain or browser profile may create a separate empty history.

## Daily use
Tap Begin today's prayer. The day is recorded and the devotion opens in a separate browser view/tab. Return to Prayer to see today's completed message; additional devotion taps do not add another day. The app cannot force itself closed or measure whether the recording was listened to. Settings allow editing the secure HTTPS destination and time zone. Prayer history allows editing a date up to today. The current streak counts consecutive completed dates ending today or yesterday (today has not yet been missed); a full missed day breaks it. Best and total automatically reflect corrections.

## Privacy
No app notification or device permissions are requested. The app does not send prayer records to a backend. Website hosting and the external prayer website may collect ordinary network access data. Browser storage can be erased by clearing site data. Separate phones/browser profiles have independent records. App shell loads offline after an initial successful cache installation; external devotions need connectivity.

## Test
Run `node --test tests/logic.test.cjs` (Node 18+). To test the interface locally, serve this directory using a local HTTP server (for example, python -m http.server 8000) and open http://localhost:8000. On Android, validate the live HTTPS installation, artwork, first tap, additional devotion, history corrections, settings, and independent phone histories. The logic automated tests passed; Android installation and browser interaction still require real-device testing.
