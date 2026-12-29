// OneBible • person/david
/* 撒上 16:12、16:23，红棕发与各期衣色依名录推断。具体颜色与未记载的外形为造型推断。 */
BS.assets.define("person/david", {
  "costume": {
    "skin": "#c98c61",
    "hair": "#7e3e29",
    "cut": "robe",
    "shoes": "#795034",
    "garment": "#953e32",
    "hairStyle": "curly",
    "belt": "#ca9c51",
    "eye": "#875437"
  },
  "defaultVariant": "king",
  "variants": {
    "shepherd": {
      "costume": {
        "youth": true,
        "build": 0.88,
        "cut": "tunic",
        "sleeves": "short",
        "garment": "#d8b375",
        "belt": "#836043"
      }
    },
    "fugitive": {
      "costume": {
        "cut": "tunic",
        "beard": "short",
        "garment": "#82724b",
        "cape": "#604733"
      }
    },
    "king": {
      "costume": {
        "beard": "full",
        "crown": "circlet",
        "cape": "#604769"
      }
    },
    "old": {
      "costume": {
        "beard": "long",
        "hair": "#d2cabc",
        "beardColor": "#e2dbcc",
        "crown": "circlet",
        "cape": "#61465b"
      }
    }
  }
});


