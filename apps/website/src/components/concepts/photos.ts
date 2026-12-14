// placeholder until export.py runs
export const photos = {
  "cos-hero": {
    "w": 1920,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1920
    ],
    "color": "#ddd"
  },
  "spa-hero": {
    "w": 1920,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1920
    ],
    "color": "#ddd"
  },
  "res-hero": {
    "w": 1920,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1920
    ],
    "color": "#ddd"
  },
  "cos-serum": {
    "w": 1440,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1440
    ],
    "color": "#ddd"
  },
  "cos-cream": {
    "w": 1440,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1440
    ],
    "color": "#ddd"
  },
  "cos-mist": {
    "w": 1440,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1440
    ],
    "color": "#ddd"
  },
  "spa-stones": {
    "w": 1440,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1440
    ],
    "color": "#ddd"
  },
  "res-bowl": {
    "w": 1440,
    "h": 1080,
    "widths": [
      640,
      960,
      1280,
      1440
    ],
    "color": "#ddd"
  }
} as const;
export type PhotoName = keyof typeof photos;
