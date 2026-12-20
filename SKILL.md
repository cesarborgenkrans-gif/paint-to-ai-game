---
name: paint-to-ai-game
description: Turns a drawing (Paint doodle, napkin sketch, kid's picture) into a playable three.js game with a stage map. Use when someone shares a drawing and wants a game or a game idea from it.
---

# Paint to AI game

Someone hands you a wobbly drawing and says "look at my amazing game concept". They are right. The game is already in there.

This is a premade pipeline: **drawing → questions → idea → stage → game → map**. The steps are ready. The ideas are theirs. You ask once, then you build all the way to the end.

If there is no drawing yet, ask for one. Five minutes in Paint is plenty.

## 1. Read the drawing

Look at it longer than feels necessary. Zoom in.

- **What is really there?** Every line, figure, face, gap and stray dot. Where do the lines run off the paper?
- **What has it already decided?** Look for what is unresolved: two who are apart, something out of reach, someone tiny beside something huge, a worried face. That tension is the game.
- **What could each figure do,** going only by its shape and its mood?

The drawing this pipeline comes from had a few black lines: a tunnel with a step in it, a cat with a proud little mouth up on the ledge, and a person down below who looked less sure about all this. A cat can jump down that step. A person can't climb up it. So they are apart, and they need each other. *That step is the whole game.*

## 2. Ask

Say in two or three lines what you see and what you love about it. Then ask **three or four short questions, all in one message**. They should be questions only this drawing could raise, each with two or three quick suggestions, so a tired parent can answer "1b, 2a, surprise me".

Good things to ask about:

- **Who is this, and what do they want?** "The cat looks proud. Did it get up there on purpose, or is it stuck?"
- **What do you do in the game?** Offer the ideas you found in the drawing.
- **How should it feel?** Cozy, silly, spooky, tricky.
- **What must be in it, and what must not?**

Don't ask about technical things. Choose those yourself. Skip what they have already told you, and skip the questions altogether if they say "just go". "Surprise me" is a real answer: pick something, and say what you picked.

Wait for the answers. After that, don't stop again until there is something to play.

## 3. Write down the idea

Say the game in one sentence: who, what they do, and what makes it hard. If the sentence would fit any other drawing too, look again.

Let the drawing pick the kind of game. Seen from the side, it may be a platformer. Seen from above, a place to explore. A huge sleeping face may be about being very, very quiet.

Make this folder:

```
<Name of the game>/
├── 0 - The drawing.png      their file, never changed
├── 1 - First stage/
│   ├── Play.html            double-click to play
│   ├── Map.html             double-click to see the whole stage
│   └── stage.js             the stage in metres; both pages read it
├── IDEA.md
└── AGENTS.md
```

The numbers tell the story of the game, in order. The next stage or the next look becomes `2 - …` beside the first one, and a finished folder is left as it is. People fall in love with early versions and want to play them again.

- **IDEA.md**, one page: the sentence, what the drawing gave, who can do what, the goal, and what is still open. Quote the person's own words. Keep what they decided apart from what you made up, so nobody later mistakes your idea for theirs.
- **AGENTS.md**, about fifteen lines, for any agent that continues in a new chat and knows nothing: what this is, what to open, that `IDEA.md` wins, that `stage.js` is the only place for sizes and positions, the numbered folders, and how to check a change. If you read another file name by default, such as `CLAUDE.md`, add that file with one line that points here.

If the drawing was only pasted in the chat and you can't reach the file, trace it into `0 - The drawing.svg` and ask them to drop the original in.

## 4. Lay out the stage

`stage.js` is a plain script, `globalThis.STAGE = { … }`. It holds every size, position and jump height, and a name and one short line for each place. The game and the map both draw from it, so the map can never be wrong.

- **The first screen is their drawing.** Trace its lines into `stage.js` as points, in the drawing's own pixels, and turn them into metres (a person is about 1.6; otherwise the real size of whatever they drew). Follow the middle of each stroke, note how thick it is and what colour, and keep sharp corners sharp. The game and the map both draw these same lines. Whoever drew it should recognise it in the first second.
- **Then follow the lines off the edge of the paper.** Their drawing is screen one of three or four: try the idea where nothing can go wrong, use it for real, meet one twist, reach an ending. If the goal is already in the drawing, make it a longer way to get there, or let it open into somewhere new. A first play should take a minute or two. If you can win it in fifteen seconds, it is too short.
- **One idea.** Something new only when it makes that idea more fun.
- Check every jump and gap against the numbers. Leave some room to spare.
- Nobody gets stuck. A fall puts you back close by, and anything that can be lost comes back. If there are two of them, they can never end up apart for good.

## 5. Build the game

three.js, no build step, and it has to work with a double-click:

```html
<script src="stage.js"></script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js"}}</script>
<script type="module">
import * as THREE from 'three';
// the whole game goes here
</script>
```

A newer three.js is fine too. Just write one exact version, never `latest`, so the game still opens in five years. Without internet it can't load, so show a friendly line that says so.

On a page opened by double-click, browsers block your own module files and won't let WebGL use image files. So keep the game's code inside `Play.html`, show the drawing with a normal `<img>`, and paint any textures on a canvas.

**The look: their drawing, alive.** Keep its lines, its colours, its paper and its wobble, and give them depth, thickness and a soft shadow. Don't swap their cat for a nicer cat. The wonky one is the star. Beautiful graphics can come later.

**The opening: the real drawing fills the screen.** On the first key or tap it fades into the 3D stage, lined up exactly behind it, and the camera swings so you see it has depth. This is the moment they will show their friends, so get the lines to match:

- Put what they drew at z = 0 and build the depth backwards from there.
- Start with the camera straight in front and far away, with a narrow view (`fov = 2 * atan(paperHeight / 2 / distance)`, in degrees for three.js), so that depth hardly shows yet.
- Nothing they didn't draw may show in this first picture. Let the rest appear as the player gets there.
- Fade first, then swing the camera. Both at once looks like seeing double.
- Size the `<img>` with the same maths, also when the window changes. Then take a screenshot of each and lay one over the other.

After that, play from a little above and to the side, so it stays clear that this is 3D.

**The feel.** Faces blink and react. Things squash and wobble. A few small sounds made in code. Jumps forgive a late press. The ending gets a little party. Words on the screen are few, and never cover a face, the goal or the place you are going.

**The controls.** Arrows or WASD, plus touch buttons on a phone, shown on the screen. R starts again. One person can always play it alone.

Run the game rules in small fixed time steps, so it plays the same on every screen. Since r155 three.js lights need bigger numbers than older examples show (a sun of about 3).

## 6. Draw the map

`Map.html` is the whole stage on one page, nice enough to hang on a wall. Draw it in code from `stage.js`, in the same hand as the game and from the side the game is seen from.

- The route from start to end, with numbered places and one short line each.
- A frame around the part that was in the drawing: *this is what you drew*.
- Who can do what, how big it is, and a link to play.

Labels must not cover each other, on a wide screen or on a phone.

## 7. Play it before you hand it over

- Open both pages the way they will. Put the first screen next to the drawing: is it the same place? Any errors?
- **Finish the stage yourself, from start to end, with the same keys the player has.** Put `window.game = { state, step(seconds) }` on the page, so you can play fast and in a hidden tab; `step` stops the normal clock, moves the game on and draws the picture. Play it once at normal speed too. If you can't win it, neither can they. And when you do win, check that it was for the right reason.
- Then be silly: wrong order, fall everywhere, restart halfway, squeeze the window to the size of a phone. Press random keys for a minute and check that the stage can still be won.

Fix what you find, and remove your test files. If you have no browser, say plainly what you could not try.

## 8. Hand it back

Short and happy. The name and the one sentence. Two or three things in their drawing that became part of the game. Which file to open, and the keys. If they can't see the folder, give it to them as a zip.

End with an invitation: **draw stage two, and I'll build it.**

Leave finished graphics, 3D characters, music and bigger game engines for another day. This is the start.
