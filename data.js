var APP_DATA = {
  "scenes": [
    {
      "id": "0-dining-room",
      "name": "dining room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.4289678715799496,
        "pitch": 0.6604082318693507,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": -0.37251337374006255,
          "pitch": -0.030212321376286155,
          "rotation": 3.141592653589793,
          "target": "2-kitchen"
        },
        {
          "yaw": -1.6962467927167957,
          "pitch": 0.02726864285167352,
          "rotation": 3.141592653589793,
          "target": "1-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living-room",
      "name": "living room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.006322393219221567,
        "pitch": 0.012721305039278263,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": -0.6242143436100083,
          "pitch": -0.01446280011112755,
          "rotation": 4.71238898038469,
          "target": "0-dining-room"
        },
        {
          "yaw": -0.006322393219221567,
          "pitch": 0.012721305039278263,
          "rotation": 0,
          "target": "2-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kitchen",
      "name": "kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.2599180821480807
      },
      "linkHotspots": [
        {
          "yaw": -3.141034931529969,
          "pitch": 0.04092640171996109,
          "rotation": 3.141592653589793,
          "target": "0-dining-room"
        },
        {
          "yaw": -2.4430796889713484,
          "pitch": 0.04253632160340359,
          "rotation": 3.141592653589793,
          "target": "1-living-room"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
