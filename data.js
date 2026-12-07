window.DRINK_CALCULATOR_DATA = {
  "seaDayMultiplier": 1.25,
  "drinkLabels": {
    "soda": "Fountain Soda",
    "cocktails": "Cocktails",
    "beer": "Beer",
    "spirits": "Spirits / Liquor",
    "wine": "Wine by the Glass",
    "coffee": "Specialty Coffee",
    "specialty": "Smoothie (eligible venue)",
    "juice": "Standard juice at a bar",
    "other": "Other paid drink outside package or credit"
  },
  "cruiseLines": {
    "royal": {
      "name": "Royal Caribbean",
      "packages": {
        "deluxe": {
          "name": "Deluxe Beverage Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 18,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Cocktails, spirits, liqueurs and beer",
            "Wines by the glass",
            "Premium coffees and teas",
            "Fresh-squeezed juices",
            "Bottled still and sparkling water",
            "Fountain soda",
            "Discount on select bottled wine"
          ],
          "cap": 14
        },
        "refreshment": {
          "name": "Refreshment Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 18,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Fountain soda",
            "Premium coffees and teas",
            "Fresh-squeezed juices",
            "Bottled still and sparkling water",
            "Non-alcoholic cocktails"
          ]
        },
        "soda": {
          "name": "Classic Soda Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 18,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Unlimited fountain soda",
            "Freestyle access where available",
            "Souvenir cup"
          ]
        }
      },
      "menuFee": 18,
      "prices": {
        "soda": 3.5,
        "cocktails": 14.0,
        "beer": 7.99,
        "spirits": 11.0,
        "wine": 11.5,
        "coffee": 5.0,
        "specialty": 4.5,
        "juice": null,
        "other": null
      }
    },
    "celebrity": {
      "name": "Celebrity Cruises",
      "packages": {
        "classic": {
          "name": "Classic Drink Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": false,
            "juice": true,
            "other": false
          },
          "includes": [
            "Beer, spirits and cocktails within package limits",
            "Wine by the glass",
            "Bottled water",
            "Premium coffees and teas",
            "Soda"
          ],
          "cap": 12
        },
        "premium": {
          "name": "Premium Drink Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Everything in Classic",
            "Higher-end wines, spirits and cocktails",
            "Premium bottled water",
            "Premium coffees and teas"
          ],
          "cap": 19
        },
        "zero": {
          "name": "Zero Proof Drink Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Premium bottled water",
            "Specialty coffees and teas",
            "Frozen smoothies",
            "Zero-proof cocktails",
            "Coca-Cola selections"
          ]
        }
      },
      "menuFee": 20,
      "prices": {
        "soda": 4.0,
        "cocktails": 12.0,
        "beer": 9.5,
        "spirits": 12.0,
        "wine": 12.0,
        "coffee": 6.0,
        "specialty": 7.0,
        "juice": null,
        "other": null
      }
    },
    "carnival": {
      "name": "Carnival Cruise Line",
      "packages": {
        "cheers": {
          "name": "CHEERS!",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Spirits, cocktails, beer and wine within package limits",
            "Soda",
            "Zero-proof frozen cocktails",
            "Energy drinks",
            "Specialty coffee"
          ],
          "from": 59.99,
          "cap": 20,
          "limit": 15
        },
        "bubbles": {
          "name": "Bottomless Bubbles",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": true,
            "other": false
          },
          "includes": [
            "Unlimited soda and juice"
          ],
          "from": 11.99
        },
        "zero": {
          "name": "CHEERS! Zero Proof",
          "mode": "daily",
          "price": null,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Soda and juice",
            "Premium coffee and tea",
            "Bottled water",
            "Zero-proof cocktails"
          ],
          "from": 29.99
        },
        "wine3": {
          "name": "Cruise the Vineyard — 3 Bottles",
          "mode": "flatWine",
          "price": 81.0,
          "serviceCharge": 20,
          "wineGlasses": 15,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": true,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Three-bottle wine package"
          ]
        },
        "wine5": {
          "name": "Cruise the Vineyard — 5 Bottles",
          "mode": "flatWine",
          "price": 126,
          "serviceCharge": 20,
          "wineGlasses": 25,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": true,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Five-bottle wine package"
          ]
        }
      },
      "menuFee": 20,
      "prices": {
        "soda": 3.5,
        "cocktails": 13.25,
        "beer": 8.25,
        "spirits": 11.5,
        "wine": 13.25,
        "coffee": 4.5,
        "specialty": 5.25,
        "juice": null,
        "other": null
      }
    },
    "ncl": {
      "name": "Norwegian Cruise Line",
      "packages": {
        "free": {
          "name": "Free at Sea Included Beverage Value",
          "mode": "included",
          "price": null,
          "serviceCharge": 0,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": false,
            "specialty": false,
            "juice": true,
            "other": false
          },
          "includes": [
            "Often included through a booking promotion rather than purchased separately",
            "Unlimited Open Bar-style beverage coverage",
            "Cocktails, wine, beer and soft drinks",
            "Does not include the Starbucks package or bottled-water and energy-drink package"
          ]
        },
        "plus": {
          "name": "Free at Sea Plus Upgrade",
          "mode": "upgrade",
          "price": 49.99,
          "serviceCharge": 0,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": false,
            "juice": true,
            "other": false
          },
          "includes": [
            "Eligible premium drinks, streaming Wi-Fi, dining discounts and prepaid daily service charges"
          ]
        },
        "open": {
          "name": "Unlimited Open Bar — Retail",
          "mode": "daily",
          "price": 45,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": false,
            "specialty": false,
            "juice": true,
            "other": false
          },
          "includes": [
            "Cocktails, wine, beer and soft drinks"
          ]
        },
        "starbucks": {
          "name": "Unlimited Starbucks Package",
          "mode": "daily",
          "price": 16.5,
          "serviceCharge": 20,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Specialty coffees",
            "Teas",
            "Refreshers"
          ]
        },
        "pop": {
          "name": "Unlimited Pop Package",
          "mode": "daily",
          "price": 12.5,
          "serviceCharge": 20,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Eligible fountain soda"
          ]
        }
      },
      "menuFee": 20,
      "prices": {
        "soda": 3.95,
        "cocktails": 14.0,
        "beer": 8.5,
        "spirits": 11.0,
        "wine": 11.5,
        "coffee": 5.0,
        "specialty": 4.5,
        "juice": null,
        "other": null
      }
    },
    "msc": {
      "name": "MSC Cruises",
      "packages": {
        "premium": {
          "name": "Premium Extra Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 0,
          "covers": {
            "soda": true,
            "cocktails": true,
            "beer": true,
            "spirits": true,
            "wine": true,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Premium cocktails, spirits, wine and beer",
            "Specialty coffee",
            "Soft drinks and bottled water"
          ],
          "limit": 15
        },
        "alcoholFree": {
          "name": "Alcohol-Free Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 0,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Mocktails",
            "Soft drinks and juice",
            "Bottled water",
            "Specialty coffee"
          ]
        },
        "minors": {
          "name": "Minors Package",
          "mode": "daily",
          "price": null,
          "serviceCharge": 0,
          "covers": {
            "soda": true,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": true,
            "specialty": true,
            "juice": true,
            "other": false
          },
          "includes": [
            "Soda and juice",
            "Water",
            "Energy drinks",
            "Mocktails"
          ]
        }
      },
      "menuFee": null,
      "prices": {
        "soda": 3.5,
        "cocktails": 12.0,
        "beer": 8.0,
        "spirits": 11.0,
        "wine": 10.0,
        "coffee": 4.5,
        "specialty": 6.5,
        "juice": null,
        "other": null
      }
    },
    "virgin": {
      "name": "Virgin Voyages",
      "packages": {
        "tab100": {
          "name": "Bar Tab $100",
          "mode": "barTab",
          "price": 100,
          "bonus": 0,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        },
        "tab200": {
          "name": "Bar Tab $200",
          "mode": "barTab",
          "price": 200,
          "bonus": 25,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        },
        "tab300": {
          "name": "Bar Tab $300",
          "mode": "barTab",
          "price": 300,
          "bonus": 50,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        },
        "tab500": {
          "name": "Bar Tab $500",
          "mode": "barTab",
          "price": 500,
          "bonus": 100,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        },
        "tab750": {
          "name": "Bar Tab $750",
          "mode": "barTab",
          "price": 750,
          "bonus": 175,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        },
        "tab1000": {
          "name": "Bar Tab $1,000",
          "mode": "barTab",
          "price": 1000,
          "bonus": 250,
          "serviceCharge": 0,
          "covers": {
            "soda": false,
            "cocktails": false,
            "beer": false,
            "spirits": false,
            "wine": false,
            "coffee": false,
            "specialty": false,
            "juice": false,
            "other": false
          },
          "includes": [
            "Prepaid credit for eligible beverages. Unused credit expires."
          ]
        }
      },
      "menuFee": 0,
      "prices": {
        "soda": 0,
        "cocktails": 14.0,
        "beer": 8.0,
        "spirits": 9.0,
        "wine": 9.0,
        "coffee": 5.5,
        "specialty": 9.0,
        "juice": 0,
        "other": null
      }
    }
  }
};
