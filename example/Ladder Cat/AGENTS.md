# Ladder Cat: for whoever continues

A small three.js game made from a Paint drawing. You play a cat that gets long, so a person can climb it.

- **Open:** double-click `1 - First stage/Play.html` (the game) or `Map.html` (the whole stage). No build, no server. The game needs internet: it loads three.js r187 from a CDN.
- **`IDEA.md` wins.** It keeps what the owner decided apart from what Claude suggested. Keep it that way.
- **`1 - First stage/stage.js` is the only place for sizes, positions, jump heights and place names.** In metres. The game and the map both read it. The tunnel is one closed line with the air on its left-hand side.
- **`0 - The drawing.png` is never changed.** The first screen must match it: `stage.js` holds its lines and both figures, traced in pixels.
- **Numbered folders** tell the story in order. New stage or new look: make `2 - ...` beside the first and leave finished folders alone.
- Keep the game's code inside `Play.html`. Opened by double-click, browsers block separate module files and image textures.
- **Check a change** by playing to the end with the keys (arrows or WASD, R restarts). Faster, in the browser console: `game.auto = false`, then `game.step(2)` plays two seconds and `game.state` shows everything.
- Nobody may get stuck: `tickPerson` and `getLong` hold the rules that bring the two back together. Try dropping the person, leaving them behind, and falling in all the ink.
- The person smiles only at the end. Don't spend it earlier.
