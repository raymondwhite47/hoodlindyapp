/**
 * Generate Lottie JSON animation for "In The Hood" logo glow effect
 * Animation: Pulsing electric blue glow (#00C8FF)
 * Duration: 2 seconds loop
 * 
 * This creates a minimal outline glow animation suitable for:
 * - Logo animations on landing page
 * - Loading states
 * - Hero section emphasis
 */

const lottieAnimation = {
  v: "5.7.0",
  meta: {
    g: "LottieFiles AE 3.0.2",
    a: "",
    k: "",
    d: "In The Hood Logo Glow Animation",
    tc: ""
  },
  fr: 60,
  ip: 0,
  op: 120, // 2 seconds at 60fps
  w: 200,
  h: 200,
  nm: "In The Hood Logo Glow",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Logo Outline",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [80, 80] },
              p: { a: 0, k: [0, 0] },
              nm: "Logo Circle"
            },
            {
              ty: "st",
              c: {
                a: [
                  {
                    t: 0,
                    s: [0, 0.784, 1, 1], // #00C8FF
                    e: [0, 0.784, 1, 0.3],
                    o: 0,
                    i: { x: [0.833], y: [0.833] }
                  },
                  {
                    t: 60,
                    s: [0, 0.784, 1, 0.3],
                    e: [0, 0.784, 1, 1],
                    o: 100,
                    i: { x: [0.167], y: [0.167] }
                  },
                  {
                    t: 120,
                    s: [0, 0.784, 1, 1],
                    o: 100
                  }
                ]
              },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 3 },
              lc: 2,
              lj: 2,
              ml: 4,
              nm: "Glow Stroke"
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              nm: "Transform"
            }
          ],
          nm: "Logo Group"
        }
      ],
      ip: 0,
      op: 120,
      st: 0,
      bm: 0
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Outer Glow",
      sr: 1,
      ks: {
        o: {
          a: [
            {
              t: 0,
              s: [30],
              e: [0],
              o: 0,
              i: { x: [0.833], y: [0.833] }
            },
            {
              t: 60,
              s: [0],
              e: [30],
              o: 100,
              i: { x: [0.167], y: [0.167] }
            },
            {
              t: 120,
              s: [30],
              o: 100
            }
          ]
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [100, 100] },
              p: { a: 0, k: [0, 0] },
              nm: "Outer Circle"
            },
            {
              ty: "st",
              c: { a: 0, k: [0, 0.784, 1, 1] }, // #00C8FF
              o: { a: 0, k: 100 },
              w: { a: 0, k: 2 },
              lc: 2,
              lj: 2,
              ml: 4,
              nm: "Outer Glow Stroke"
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              nm: "Transform"
            }
          ],
          nm: "Outer Glow Group"
        }
      ],
      ip: 0,
      op: 120,
      st: 0,
      bm: 0
    }
  ],
  markers: []
};

// Write Lottie JSON
const fs = require('fs');
fs.writeFileSync(
  'public/animations/logo-glow.json',
  JSON.stringify(lottieAnimation, null, 2)
);

console.log('✅ Lottie JSON animation created: public/animations/logo-glow.json');
