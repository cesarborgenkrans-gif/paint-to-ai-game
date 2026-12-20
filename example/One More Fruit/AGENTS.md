# For any agent that continues here

A small three.js game made from one drawing. Someone drew it, and the ideas are theirs.

- Open `1 - First stage/Play.html` and `1 - First stage/Map.html` with a double-click. No build, no server. three.js comes from the internet.
- `IDEA.md` wins. Keep what the person decided. What is under "What I made up" may change when they ask.
- `0 - The drawing.png` is never changed. The capybara is made from its traced lines: don't swap it for a nicer one.
- `stage.js` is the only place for sizes, positions, speeds, fruit and place names. Game and map both read it. Metres, y up, and the walk goes left (x gets smaller).
- The game itself is inside `Play.html`, because browsers block separate module files on a double-click.
- Folders are numbered in order. A finished folder stays as it is. New stage or new look: copy it to `2 - …` and work there.

Check a change:

1. Open both pages. The first picture must still match the drawing, line for line.
2. In the console, `game.state` is everything that changes and `game.step(2)` plays two seconds. Send real key events.
3. Finish the stage from start to bath with the arrow keys, at normal speed too. Then fall in the water, press R halfway, and try a phone-sized window.
4. Wobble lives in `tower` in `stage.js`. Walking steadily with 9 fruits should be safe. Stopping and starting on the bumps should not.
