window.MOMO = {
 "scenes": [
  {
   "id": "teddy",
   "name": "teddy",
   "ds": "iphone",
   "B": 8,
   "cmp": {
    "src": "static/media/teddy/compare_s43.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     1800,
     480
    ]
   }
  },
  {
   "id": "apple",
   "name": "apple",
   "ds": "iphone",
   "B": 5,
   "cmp": {
    "src": "static/media/apple/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     1800,
     480
    ]
   }
  },
  {
   "id": "spin",
   "name": "spin",
   "ds": "iphone",
   "B": 9,
   "cmp": {
    "src": "static/media/spin/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     1800,
     480
    ]
   }
  },
  {
   "id": "Balloon1",
   "name": "Balloon1",
   "ds": "nvidia",
   "B": 4,
   "cmp": {
    "src": "static/media/Balloon1/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2320,
     240
    ]
   }
  },
  {
   "id": "Balloon2",
   "name": "Balloon2",
   "ds": "nvidia",
   "B": 6,
   "cmp": {
    "src": "static/media/Balloon2/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2320,
     240
    ]
   }
  },
  {
   "id": "Playground",
   "name": "Playground",
   "ds": "nvidia",
   "B": 7,
   "cmp": {
    "src": "static/media/Playground/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2560,
     240
    ]
   }
  },
  {
   "id": "Truck",
   "name": "Truck",
   "ds": "nvidia",
   "B": 6,
   "cmp": {
    "src": "static/media/Truck/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2320,
     240
    ]
   }
  },
  {
   "id": "Skating",
   "name": "Skating",
   "ds": "nvidia",
   "B": 5,
   "cmp": {
    "src": "static/media/Skating/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2320,
     240
    ]
   }
  },
  {
   "id": "Umbrella-fixed",
   "name": "Umbrella",
   "ds": "nvidia",
   "B": 6,
   "cmp": {
    "src": "static/media/Umbrella/compare_s42.mp4",
    "n": 5,
    "methods": [
     "MoMo",
     "SoM-10"
    ],
    "wh": [
     2320,
     240
    ]
   }
  },
  {
   "id": "davis-bear",
   "name": "bear",
   "ds": "davis",
   "B": 6,
   "cmp": {
    "src": "static/media/davis-bear/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  },
  {
   "id": "davis-boat",
   "name": "boat",
   "ds": "davis",
   "B": 4,
   "cmp": {
    "src": "static/media/davis-boat/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  },
  {
   "id": "davis-bus",
   "name": "bus",
   "ds": "davis",
   "B": 4,
   "cmp": {
    "src": "static/media/davis-bus/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  },
  {
   "id": "davis-camel",
   "name": "camel",
   "ds": "davis",
   "B": 9,
   "cmp": {
    "src": "static/media/davis-camel/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  },
  {
   "id": "davis-car-turn",
   "name": "car-turn",
   "ds": "davis",
   "B": 6,
   "cmp": {
    "src": "static/media/davis-car-turn/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  },
  {
   "id": "davis-loading",
   "name": "loading",
   "ds": "davis",
   "B": 8,
   "cmp": {
    "src": "static/media/davis-loading/compare_bases_20.mp4",
    "n": 3,
    "methods": [
     "MoMo"
    ],
    "wh": [
     1908,
     360
    ]
   }
  }
 ],
 "baselines": [
  {
   "scene": "teddy",
   "ds": "iphone",
   "src": "static/media/teddy/baselines_s43.mp4",
   "cols": [
    {
     "name": "Training view"
    },
    {
     "name": "GT (held-out)"
    },
    {
     "name": "Ours",
     "traj": 8,
     "fps": 369.1946220131275
    },
    {
     "name": "SoM-10",
     "traj": 10,
     "fps": 367.6684439350046
    },
    {
     "name": "HiMoR",
     "traj": 710,
     "fps": 193.1527129137612
    },
    {
     "name": "MotionScale",
     "traj": 1581,
     "fps": 268.9429688875267
    },
    {
     "name": "MoSca",
     "traj": 1923,
     "fps": 34.65285037038801
    },
    {
     "name": "Gaussian Marbles",
     "traj": 2637366,
     "fps": 96.91435645478184
    }
   ],
   "wh": [
    1440,
    240
   ]
  },
  {
   "scene": "spin",
   "ds": "iphone",
   "src": "static/media/spin/baselines_s42.mp4",
   "cols": [
    {
     "name": "Training view"
    },
    {
     "name": "GT (held-out)"
    },
    {
     "name": "Ours",
     "traj": 9,
     "fps": 445.91735958289394
    },
    {
     "name": "SoM-10",
     "traj": 10,
     "fps": 452.1580509250489
    },
    {
     "name": "HiMoR",
     "traj": 635,
     "fps": 262.68860550721377
    },
    {
     "name": "MotionScale",
     "traj": 1519,
     "fps": 446.74679424159035
    },
    {
     "name": "MoSca",
     "traj": 7936,
     "fps": 85.72856586464722
    },
    {
     "name": "Gaussian Marbles",
     "traj": 733937,
     "fps": 66.8163187171539
    }
   ],
   "wh": [
    1440,
    240
   ]
  },
  {
   "scene": "Balloon1",
   "ds": "nvidia",
   "src": "static/media/Balloon1/baselines_s42.mp4",
   "cols": [
    {
     "name": "Training view"
    },
    {
     "name": "GT (held-out)"
    },
    {
     "name": "Ours",
     "traj": 4,
     "fps": 510.67436877622526
    },
    {
     "name": "SoM-10",
     "traj": 10,
     "fps": 527.9897683928891
    },
    {
     "name": "HiMoR",
     "traj": 630,
     "fps": 281.91251299778645
    },
    {
     "name": "MotionScale",
     "traj": 1581,
     "fps": 359.56155289716605
    },
    {
     "name": "MoSca",
     "traj": 7349,
     "fps": 88.43211490847096
    }
   ],
   "wh": [
    2128,
    160
   ]
  },
  {
   "scene": "Umbrella",
   "ds": "nvidia",
   "src": "static/media/Umbrella/baselines_s42.mp4",
   "cols": [
    {
     "name": "Training view"
    },
    {
     "name": "GT (held-out)"
    },
    {
     "name": "Ours",
     "traj": 6,
     "fps": 514.8506805291204
    },
    {
     "name": "SoM-10",
     "traj": 10,
     "fps": 482.9140717747659
    },
    {
     "name": "HiMoR",
     "traj": 540,
     "fps": 298.56822751584065
    },
    {
     "name": "MotionScale",
     "traj": 1426,
     "fps": 172.89900573086337
    },
    {
     "name": "MoSca",
     "traj": 17857,
     "fps": 70.64837252787378
    }
   ],
   "wh": [
    2128,
    160
   ]
  }
 ],
 "teaser": {
  "src": "static/media/davis-breakdance-flare/teaser.mp4",
  "cols": [
   "Input video",
   "MoMo coefficients (B = 9)",
   "MoMo, novel view"
  ]
 },
 "method": {
  "src": "static/media/davis-breakdance-flare/method.mp4",
  "chapters": [
   {
    "label": "Inputs",
    "start": 0.0,
    "end": 3.0
   },
   {
    "label": "Motion Modelling",
    "start": 3.0,
    "end": 16.2
   },
   {
    "label": "Optimization",
    "start": 16.2,
    "end": 18.4
   },
   {
    "label": "Outputs",
    "start": 18.4,
    "end": 23.4
   }
  ]
 }
};
