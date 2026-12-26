# Greatsword at the ford

An original turn-based tactics game for the browser. Lead Ren's squads across a living map, set up formations on a 3 by 9 grid, and watch the battles play out. Also has an endless tower, clashes, team combos, gear and a cutscene maker.

## Play

Turn on GitHub Pages (Settings, Pages, Deploy from a branch, `main`, `/ (root)`), then open the address it gives you.

- **Android:** open it in Chrome, tap the three dots, then **Add to Home screen** (or **Install app**).
- **iPhone:** open it in Safari, tap **Share**, then **Add to Home Screen**.
- **Computer:** `python3 -m http.server` in this folder, then open http://localhost:8000. Opening `index.html` directly does not work.

Built-in handheld controls and Bluetooth controllers work too. The list of buttons is under **Menu, Controller**.

**Two screens (AYN Thor):** open the game on the upper screen and the `deck/` page of the same address in Chrome on the lower one. The buttons move to the lower screen while it is open.

Progress is saved on the device you play on. If the phone gets warm, turn on **Menu, Cool phone**.

## Changing the game

The page of the game is `game.html`; `index.html` is the loading screen. After any change, add an entry to `news.js` and run `python3 tools/build.py`, so players get the update.

## Credits

Japanese voices made with VOICEVOX. The full list of voices is in the game under Menu, Voice credits.
