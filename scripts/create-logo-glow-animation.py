"""
Create logo glow animation for "In The Hood"
- Pulsing electric blue glow (#00C8FF)
- 2-second loop
- Exports as Lottie JSON and MP4
"""

import json
import subprocess
import os

# Create animations directory
os.makedirs('public/animations', exist_ok=True)

# Lottie JSON animation structure
lottie_json = {
    "v": "5.7.0",
    "meta": {
        "g": "In The Hood Logo Glow",
        "a": "Logo Animation",
        "k": "logo-glow",
        "d": "Pulsing electric blue glow effect for In The Hood logo",
        "tc": ""
    },
    "fr": 60,  # 60 fps
    "ip": 0,
    "op": 120,  # 2 seconds (120 frames at 60fps)
    "w": 200,
    "h": 200,
    "nm": "In The Hood Logo Glow",
    "ddd": 0,
    "assets": [],
    "layers": [
        {
            "ddd": 0,
            "ind": 1,
            "ty": 4,  # Shape layer
            "nm": "Logo Outline Glow",
            "sr": 1,
            "ks": {
                "o": {"a": 0, "k": 100},
                "r": {"a": 0, "k": 0},
                "p": {"a": 0, "k": [100, 100, 0]},
                "a": {"a": 0, "k": [0, 0, 0]},
                "s": {"a": 0, "k": [100, 100, 100]}
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "d": 1,
                            "ty": "el",
                            "s": {"a": 0, "k": [80, 80]},
                            "p": {"a": 0, "k": [0, 0]},
                            "nm": "Logo Circle"
                        },
                        {
                            "ty": "st",
                            "c": {
                                "a": [
                                    {
                                        "t": 0,
                                        "s": [0, 0.784, 1, 1],  # #00C8FF full opacity
                                        "e": [0, 0.784, 1, 0.3],
                                        "o": 0,
                                        "i": {"x": [0.833], "y": [0.833]}
                                    },
                                    {
                                        "t": 60,
                                        "s": [0, 0.784, 1, 0.3],
                                        "e": [0, 0.784, 1, 1],
                                        "o": 100,
                                        "i": {"x": [0.167], "y": [0.167]}
                                    },
                                    {
                                        "t": 120,
                                        "s": [0, 0.784, 1, 1],
                                        "o": 100
                                    }
                                ]
                            },
                            "o": {"a": 0, "k": 100},
                            "w": {"a": 0, "k": 4},
                            "lc": 2,
                            "lj": 2,
                            "ml": 4,
                            "nm": "Glow Stroke"
                        },
                        {
                            "ty": "tr",
                            "p": {"a": 0, "k": [0, 0]},
                            "a": {"a": 0, "k": [0, 0]},
                            "s": {"a": 0, "k": [100, 100]},
                            "r": {"a": 0, "k": 0},
                            "o": {"a": 0, "k": 100},
                            "nm": "Transform"
                        }
                    ],
                    "nm": "Logo Group"
                }
            ],
            "ip": 0,
            "op": 120,
            "st": 0,
            "bm": 0
        },
        {
            "ddd": 0,
            "ind": 2,
            "ty": 4,
            "nm": "Outer Glow Pulse",
            "sr": 1,
            "ks": {
                "o": {
                    "a": [
                        {
                            "t": 0,
                            "s": [40],
                            "e": [0],
                            "o": 0,
                            "i": {"x": [0.833], "y": [0.833]}
                        },
                        {
                            "t": 60,
                            "s": [0],
                            "e": [40],
                            "o": 100,
                            "i": {"x": [0.167], "y": [0.167]}
                        },
                        {
                            "t": 120,
                            "s": [40],
                            "o": 100
                        }
                    ]
                },
                "r": {"a": 0, "k": 0},
                "p": {"a": 0, "k": [100, 100, 0]},
                "a": {"a": 0, "k": [0, 0, 0]},
                "s": {"a": 0, "k": [100, 100, 100]}
            },
            "ao": 0,
            "shapes": [
                {
                    "ty": "gr",
                    "it": [
                        {
                            "d": 1,
                            "ty": "el",
                            "s": {"a": 0, "k": [110, 110]},
                            "p": {"a": 0, "k": [0, 0]},
                            "nm": "Outer Circle"
                        },
                        {
                            "ty": "st",
                            "c": {"a": 0, "k": [0, 0.784, 1, 1]},  # #00C8FF
                            "o": {"a": 0, "k": 100},
                            "w": {"a": 0, "k": 2},
                            "lc": 2,
                            "lj": 2,
                            "ml": 4,
                            "nm": "Outer Glow Stroke"
                        },
                        {
                            "ty": "tr",
                            "p": {"a": 0, "k": [0, 0]},
                            "a": {"a": 0, "k": [0, 0]},
                            "s": {"a": 0, "k": [100, 100]},
                            "r": {"a": 0, "k": 0},
                            "o": {"a": 0, "k": 100},
                            "nm": "Transform"
                        }
                    ],
                    "nm": "Outer Glow Group"
                }
            ],
            "ip": 0,
            "op": 120,
            "st": 0,
            "bm": 0
        }
    ],
    "markers": []
}

# Write Lottie JSON
with open('public/animations/logo-glow.json', 'w') as f:
    json.dump(lottie_json, f, indent=2)

print("✅ Lottie JSON animation created: public/animations/logo-glow.json")
print(f"   - Duration: 2 seconds")
print(f"   - Color: Electric Blue #00C8FF")
print(f"   - Animation: Pulsing glow effect")
print(f"   - Frame rate: 60 fps")

