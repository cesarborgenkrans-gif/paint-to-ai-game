/* LADDER CAT, stage 1.  The only place for sizes, positions and jump heights.
   Everything is in metres. x goes right, y goes up, 0,0 is the bottom of the step in the drawing.
   Play.html and Map.html both read this file, so change it here and both follow. */
(function () {
  // The drawing is 1059 x 820 pixels. The person in it is 126 pixels tall = 1.6 m, so 78.75 pixels make a metre.
  const PPM = 78.75;
  const px = (x, y) => [(x - 538) / PPM, (626 - y) / PPM];        // a pixel in the drawing -> metres
  const trace = list => list.map(p => px(p[0], p[1]));

  /* ---- The tunnel: ONE closed line, walked with the open air on its left-hand side. ---- */
  const drawnLow = trace([                                         // traced from the drawing: ledge, step, floor
    [153,281],[213,282],[253,283],[293,281],[353,280],[413,281.5],[453,282],[493,280],[534.5,277.5],
    [537,303],[539,339],[538,411],[539,483],[537,537],[539,591],[540.5,629],
    [565,628],[605,627],[665,625.5],[725,624],[765,622],[805,619],[865,618],[885,616],[905,613],[945,607],[985,606],[1032,607]]);
  const rightEnd = [[8,.26],[9.6,.22],[10.2,.7],[10.35,1.5],[9.9,2.35],[9.2,2.62],[8,2.64]];
  const drawnHigh = trace([                                        // traced from the drawing: roof, wall, roof
    [1032,422],[972,427],[932,429],[872,431],[812,430],[770.5,429.5],[767,415],[761,385],[757,355],[756,325],
    [757,280],[760,235],[761,205],[759,165],[757,140.5],[730,139],[690,138],[650,137],[610,136],[550,136],[510,138],
    [470,140.5],[430,143],[390,142.5],[350,141],[310,140.5],[270,139.5]]);
  const theRest = [                                                // off the edge of the paper
    [-5,6.2],[-10.9,6.35],[-11.3,7.9],[-22.2,7.95],[-22.5,8.25],   // roof of the way left
    [-22.5,9.98],[-12,9.98],[-4,7.0],[3.2,7.0],                    // floor of the way back, over the top, with the slide
    [3.25,3.0],[9.8,3.05],[9.9,10.8],[3.4,10.9],[2.9,10.2],        // the room with the dot
    [-4,10.2],[-12.2,13.1],[-24.4,13.2],[-25.1,12.4],[-25.2,4.4],  // roof of the way back, and the far left wall
    [-19.9,4.4],[-19,3.88],[-14.9,3.88],[-14,4.4],               // the puddle
    [-10.9,4.42],[-10.85,2.2],[-7.25,2.2],[-7.2,4.4]];             // the hole

  // A hand never draws a straight line: cut the new parts into short pieces and let them wander a little.
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - .5;
  function byHand(list, closeTo) {
    const out = []; let w = 0;
    for (let i = 0; i < list.length; i++) {
      const a = list[i], b = list[i + 1] || closeTo; out.push(a);
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), n = Math.max(1, Math.round(L / .7));
      for (let k = 1; k < n; k++) { w = w * .6 + rnd() * .055; out.push([a[0] + dx * k / n - dy / L * w, a[1] + dy * k / n + dx / L * w]); }
    }
    return out;
  }
  const right = byHand(rightEnd, drawnHigh[0]), left = byHand(theRest, drawnLow[0]);
  const outline = [...drawnLow, ...right, ...drawnHigh, ...left];
  const nLow = drawnLow.length, nR = right.length, nHigh = drawnHigh.length;

  globalThis.STAGE = {
    name: 'Ladder Cat',
    sentence: 'The cat wants the dot, the person wants the cat, and neither gets far alone, so they take turns being the ladder.',
    paper: { w: 1059, h: 820, ppm: PPM, file: '../0 - The drawing.png', left: px(0,0)[0], right: px(1059,0)[0], top: px(0,0)[1], bottom: px(0,820)[1] },

    outline,                                                       // the one line
    drawn: [[0, nLow - 1], [nLow + nR, nLow + nR + nHigh - 1]],     // which points of it were in the drawing (from, to)

    // What they can do.
    can: {
      cat:    { height: 1.26, width: .5, speed: 3.9, jump: 1.85, reach: 4.7 },   // reach: from its feet to its paws at full stretch
      person: { height: 1.57, width: .8, speed: 3.3, carry: 2.9, climb: 2.5, grab: 1.95, hand: 1.2, step: .4 },
      gravity: 26
    },
    start: { cat: px(422.75, 282), person: px(654.5, 625.7), personDrop: 7 / PPM },   // the drawn person floats 7 pixels above the floor
    dot: { at: px(852, 269), hop: [7.4, 8.93], wakes: 1.35, catch: .75 },

    // Edges you can hook a cat onto. open: which side the air is on.
    ledges: [
      { id: 'step',  x: -.02,   y: 4.42, open:  1 },
      { id: 'holeR', x: -7.2,   y: 4.4,  open: -1 },
      { id: 'holeL', x: -10.9,  y: 4.42, open:  1 },
      { id: 'tall',  x: -22.5,  y: 9.98, open: -1 },
      { id: 'room',  x: 3.2,    y: 7.0,  open:  1 }],
    ink: [{ x0: -10.95, x1: -7.15, y: 2.95 }, { x0: -19.75, x1: -14.15, y: 4.26, wade: true }],
    slide: { x0: -11.9, x1: -4, y0: 6.5, push: 3.1 },
    box: { x: 8.7, y: .24, w: 1.5, h: .62 },

    // The numbered places, in the order you meet them. zone: x0, x1, y0, y1.  at: where the number sits on the map.
    places: [
      { n: 1, name: 'The step',       line: 'A cat is a ladder, if you hold it right.',          zone: [-6.2, 11, -1, 6.6],    at: [1.4, 5.1],
        hint: '↓ at the edge: the cat gets long' },
      { n: 2, name: 'The hole',       line: 'Too wide to jump. Exactly one cat wide.',           zone: [-12.6, -6.2, 0, 8],    at: [-9.05, 5.5],
        hint: 'Too wide to jump. ↓ at the edge' },
      { n: 3, name: 'The puddle',     line: 'Cats don’t do wet. People do.',                     zone: [-20.2, -12.6, 2, 8.2], at: [-17, 7],
        hint: '↑ onto the person’s head, then walk' },
      { n: 4, name: 'The tall bit',   line: 'Too high for a cat. Not for a cat on a person.',    zone: [-26, -20.2, 2, 14],    at: [-23.9, 7.3],
        hint: 'Too high for a cat. From the person’s head, ↓' },
      { n: 5, name: 'The slide',      line: 'Nothing to learn here. Whee.',                      zone: [-20.2, 3, 6.7, 14],    at: [-8, 10.3],
        hint: 'This way back →' },
      { n: 6, name: 'The other side', line: 'The dot was right behind the wall all along.',      zone: [1.4, 10.5, 2.8, 11.5], at: [5, 9.2],
        hint: 'Too high for one. Not for two' }],
    extra: { name: 'A box', line: 'Nothing useful. Very good box.', at: [8.7, 1.75] },

    // The way through, for the dotted line on the map.
    route: [[-1.5,4.9],[.45,4.6],[.45,.8],[.45,4.6],[-5,5.1],[-7.2,4.95],[-10.9,4.95],[-13.6,5.1],[-16.8,5.6],[-20.2,5.2],[-22.7,5.2],[-22.9,10.1],[-21.5,10.8],
            [-12.2,10.8],[-4,7.8],[2.6,7.7],[3.6,6.9],[3.7,3.8],[6.9,3.8],[7.4,8.4]],

    // Camera resting places. Elsewhere it follows the cat. zone, then middle x, middle y, height in view.
    views: [
      { zone: [3.22, 10.5, 2.8, 11.5], at: [5.9, 6.7],  h: 11 },
      { zone: [-26, -20.6, 2, 9.6],    at: [-21.9, 8.4], h: 11.4 },
      { zone: [-4.7, 11, -1, 6.4],     at: [-.1, 2.75], h: 10.4, follow: 4 }],            // follow: past this x it walks along with the cat

    // The two of them, stroke by stroke, in pixels of the drawing. foot = the point that stands on the floor.
    figures: {
      cat: { foot: [422.75, 282],
        head:[[419.5,183.9],[409.5,187],[398.2,193.9],[392.6,201.4],[390.5,208.2],[392,215.1],[398.2,223.2],[406.4,232],[417,235.8],[427,237.6],[435.8,234.8],[445.8,232],[457,227],[464.5,221.4],[469.5,215.8],[472,210.8],[469.8,205.8],[467,197],[463.2,188.9],[457,187],[447,185.1],[439.5,183.9],[429.5,183.5],[419.5,183.9]],
        earL:[[391.4,207.6],[388.2,205.8],[379.5,203.9],[368.2,199.5],[362,197.2],[357,196.8],[357,200.8],[360.1,207],[363.9,213.9],[368.2,219.5],[373.2,223.9]],
        tick:[[389.5,207],[383.9,213]],
        earR:[[470.1,204.5],[478.2,203.5],[489.5,203],[503.2,202.6],[498.2,207],[489.5,215.8],[483.2,220.1]],
        eyeL:[[421,199.5],[421,205.1],[419.1,208.2]], eyeR:[[438,195.8],[438,207.6]],
        mouth:[[421,215.8],[420.1,220.8],[420.5,225.1],[422.2,226.4],[425.8,224.2],[428.9,221.4],[430.1,217],[430.1,215.1],[433.2,215.1],[431.4,219.5],[431.5,224.2],[433.2,226],[438.9,225.8],[441.8,221.4],[443,217],[442.6,212.6]],
        body:[[430.5,233.9],[427,238.2],[423.9,243.2],[422.2,249.5],[422,256.4]],
        armL:[[422.75,246],[398.9,246]], armR:[[422.75,246],[444.5,246]],
        legL:[[421.4,256.4],[414.5,261.4],[404.5,268.2],[390.8,276.6]], legR:[[422.2,256.4],[424.5,262],[428.2,270.8],[432,277],[436,280.8]] },
      person: { foot: [654.5, 618.7],
        head:[[631.1,549.5],[631.1,539.5],[631.1,523.2],[633.2,515.8],[637.6,508.9],[643.2,501.4],[649.5,496.4],[654.5,494.8],[660.8,494.8],[668.2,500.1],[675.8,507.6],[682,516.4],[687,524.5],[687.2,533.2],[683.9,540.1],[677,545.1],[669.5,548.2],[659.5,550.1],[645.8,550.5],[639.5,549.8],[631.1,549.5]],
        tick:[[635.8,528.9],[632.6,532],[632.6,537],[633.5,541.4],[635.1,543.2]],
        eyeL:[[652,506.8],[647.9,518.2]], eyeR:[[670.1,509.9],[667.9,519.2]],
        mouth:[[650.8,529.1],[670.1,529.1],[670.8,530.5]],
        body:[[656.8,545.5],[654.8,550.8],[654,559.5],[654,598.2]],
        armL:[[653.9,566],[630.8,566],[622,563.9],[613.9,560.1],[607.6,553.2],[606.4,547]],
        armR:[[653.9,566],[681.8,566],[683,569.5],[683,587.2]],
        legL:[[657.6,597.6],[649.5,602.6],[642,608.2],[632.6,618]],
        legR:[[650.8,593],[655.8,596.4],[663.2,601.4],[669.5,605.8],[674.5,612],[676,618]] }
    }
  };
})();
