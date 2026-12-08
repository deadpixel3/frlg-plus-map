window.GAME_DATA = window.GAME_DATA || {};
window.GAME_DATA["frlg"] = window.GAME_DATA["frlg"] || {};
window.GAME_DATA["frlg"].guide = {
  "title": "Pokémon FireRed & LeafGreen Walkthrough",
  "intro": "This walkthrough covers the official Game Boy Advance versions of **Pokémon FireRed** and **Pokémon LeafGreen**, from leaving Pallet Town through the Kanto Gyms, the Pokémon League, and the Sevii Islands postgame. Each chapter lists the areas you pass through, a suggested level target around the next major battle, boss teams, and catches available by that point (noting FireRed and LeafGreen version exclusives). Keep in mind that TMs are single-use and almost all Move Tutors teach their move only once per save file. Tap any area or trainer to jump straight to it on the map.",
  "chapters": [
    {
      "id": "f01",
      "title": "Pallet Town & Route 1",
      "summary": "Pick your starter Pokémon in Professor Oak's Lab, face your rival for the first time, and travel north up Route 1.",
      "areas": [
        "MAP_PALLET_TOWN",
        "MAP_ROUTE1"
      ],
      "levelCap": 5,
      "steps": [
        "Start in your bedroom and withdraw the free **Potion** stored in your PC. Open Options if you want to set Text Speed to Fast.",
        "Walk downstairs and head north toward the tall grass outside town; **Professor Oak** stops you and escorts you to his lab.",
        "Choose **Bulbasaur**, **Charmander**, or **Squirtle** from the table. Your rival picks the starter with a type advantage over yours.",
        "Head for the exit to trigger your first battle against your rival's Lv. 5 starter (the story continues whether you win or lose).",
        "Walk north through **Route 1**; speak to the Poké Mart clerk standing near the grass for a free **Potion**.",
        "Reach **Viridian City** and heal at the Pokémon Center."
      ],
      "tips": [
        "Bulbasaur has the smoothest early journey with type advantages against the first two Gyms. Squirtle is dependable all game, while Charmander has the toughest opening stretch.",
        "You cannot catch wild Pokémon until you receive the Pokédex and Poké Balls; Route 1 only has Pidgey (Lv. 2–5) and Rattata (Lv. 2–4) in both versions.",
        "Your Mom back in Pallet Town heals your party for free whenever you talk to her."
      ],
      "bosses": [
        {
          "map": "MAP_PALLET_TOWN",
          "name": "Professor Oak's Lab: Rival"
        }
      ],
      "recommended": [
        {
          "species": "Bulbasaur",
          "why": "Easiest early game: Vine Whip (Lv. 10) handles the first two Gyms and Sleep Powder arrives at Lv. 15."
        },
        {
          "species": "Squirtle",
          "why": "Learns Bubble at Lv. 7 and Water Gun at Lv. 13, staying sturdy from start to finish."
        },
        {
          "species": "Charmander",
          "why": "Tougher opening Gyms, though it learns Metal Claw at Lv. 13 and pays off with strong Fire coverage later."
        }
      ],
      "unlocks": [
        "Starter Pokémon"
      ]
    },
    {
      "id": "f02",
      "title": "Viridian City & Route 22",
      "summary": "Deliver Oak's Parcel, earn the Pokédex and Town Map, and take on the optional rival battle on Route 22.",
      "areas": [
        "MAP_VIRIDIAN_CITY",
        "MAP_ROUTE22",
        "MAP_ROUTE1",
        "MAP_PALLET_TOWN"
      ],
      "levelCap": 9,
      "steps": [
        "Enter the **Viridian Poké Mart**; the clerk hands you **Oak's Parcel** to deliver back to Pallet Town.",
        "Return to Oak's Lab in Pallet Town to deliver the parcel; Professor Oak gives you the **Pokédex** and **5 Poké Balls**.",
        "Visit your rival's house next door and speak to his sister **Daisy** for the **Town Map**.",
        "Head back to Viridian City and stock up on **Poké Balls** and Potions now that the Mart is open.",
        "Walk north past the refreshed old man; after his catching demonstration he gives you the **Teachy TV**.",
        "Optional: go west onto **Route 22** to catch **Mankey** or **Spearow** and face your rival (Pidgey Lv. 9 and starter Lv. 9).",
        "Viridian Gym is locked for now, so head north to Route 2."
      ],
      "tips": [
        "The Route 22 rival battle is optional and disappears once you earn the Boulder Badge, so heal before stepping onto the grass lane.",
        "Mankey appears on Route 22 in both FireRed and LeafGreen (Lv. 2–5) and learns Low Kick at Lv. 6.",
        "A Move Tutor in southwest Viridian teaches **Dream Eater** once per save file, though you cannot reach him until you can clear trees or water."
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE22",
          "name": "Rival: first Route 22 battle"
        }
      ],
      "recommended": [
        {
          "species": "Mankey",
          "why": "Route 22 in both versions. Low Kick at Lv. 6 is an ideal Fighting-type answer to Pewter Gym."
        },
        {
          "species": "Spearow",
          "why": "Route 22. Fast early Flying-type that evolves into Fearow at Lv. 20."
        },
        {
          "species": "Pidgey",
          "why": "Route 1. Reliable Flying-type that evolves into Pidgeotto at Lv. 18."
        }
      ],
      "unlocks": [
        "Pokédex",
        "Town Map",
        "Poké Balls for sale"
      ]
    },
    {
      "id": "f03",
      "title": "Route 2 & Viridian Forest",
      "summary": "Work past the Bug Catchers of Viridian Forest and hunt for Pikachu or Caterpie on your way to Pewter City.",
      "areas": [
        "MAP_ROUTE2",
        "MAP_VIRIDIAN_FOREST"
      ],
      "levelCap": 10,
      "steps": [
        "Head north up **Route 2** (the eastern half is blocked by small trees for now) and pass through the gatehouse into **Viridian Forest**.",
        "Battle the Bug Catchers along the winding paths for easy early EXP.",
        "Catch a **Caterpie** (evolves into Metapod at Lv. 7 and **Butterfree** at Lv. 10) and optionally hunt for a rare **Pikachu** (Lv. 3–5).",
        "Collect the Poké Ball, Antidotes, and Potions scattered around the forest trails before leaving.",
        "Exit through the northern gatehouse onto Route 2 and continue into **Pewter City**."
      ],
      "tips": [
        "Bring a few Antidotes: wild and trainer Weedle know Poison Sting, and poisoned Pokémon lose HP while walking.",
        "Caterpie is more common in FireRed and Weedle in LeafGreen, though both species appear in both versions.",
        "Pikachu has only a 5% encounter rate here, so take your time if you want an early Electric-type."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Butterfree",
          "why": "Evolve a Caterpie from Route 2 or Viridian Forest at Lv. 10 for Confusion, with Sleep Powder arriving at Lv. 15."
        },
        {
          "species": "Pikachu",
          "why": "Viridian Forest (rare). ThunderShock and Thunder Wave (Lv. 8) provide great early Electric support."
        },
        {
          "species": "Mankey",
          "why": "If you skipped Route 22, duck back south to grab one for Low Kick before Pewter Gym."
        }
      ],
      "unlocks": [
        "Access to Pewter City"
      ]
    },
    {
      "id": "f04",
      "title": "Pewter City: Brock",
      "summary": "Challenge Brock's Rock-type Gym for your first badge and pick up the Running Shoes on your way out.",
      "areas": [
        "MAP_PEWTER_CITY",
        "MAP_PEWTER_CITY_GYM"
      ],
      "levelCap": 14,
      "steps": [
        "Heal at the Pokémon Center; you can optionally visit the **Pewter Museum of Science** (₽50), though its eastern annex is blocked by a small tree for now.",
        "Enter **Pewter Gym**, beat Camper Liam, and challenge **Leader Brock** (Geodude Lv. 12 and Onix Lv. 14).",
        "Claim the **Boulder Badge** (boosts Attack slightly and enables Flash outside battle once you have the HM) and **TM39 Rock Tomb**.",
        "Head east out of Pewter City; **Professor Oak's Aide** stops you to deliver the **Running Shoes** from your Mom.",
        "Continue east onto **Route 3**."
      ],
      "tips": [
        "Hold **B** to sprint with the Running Shoes — they work outdoors and in caves, but not inside buildings.",
        "Geodude and Onix have very low Special Defense, so Grass, Water, and Butterfree's Confusion break through them quickly.",
        "Charmander learns **Metal Claw** at Lv. 13 for super-effective Steel hits against Brock, or you can lean on Mankey's Low Kick.",
        "TMs are single-use in FireRed & LeafGreen, so think before teaching TM39 Rock Tomb."
      ],
      "bosses": [
        {
          "map": "MAP_PEWTER_CITY_GYM",
          "name": "Brock"
        }
      ],
      "recommended": [
        {
          "species": "Mankey",
          "why": "Route 22. Low Kick deals heavy damage to the weighty Onix and Geodude."
        },
        {
          "species": "Butterfree",
          "why": "From Caterpie (Route 2 / Viridian Forest). Confusion exploits the Rock-types' low Special Defense."
        },
        {
          "species": "Squirtle",
          "why": "Starter choice. Bubble (Lv. 7) and Water Gun (Lv. 13) hit Brock's whole Gym for 4x damage."
        }
      ],
      "unlocks": [
        "Boulder Badge",
        "TM39 Rock Tomb",
        "Running Shoes",
        "Route 3"
      ]
    },
    {
      "id": "f05",
      "title": "Route 3 & Mt. Moon",
      "summary": "Battle across Route 3, clear Team Rocket out of Mt. Moon, pick a fossil, and descend Route 4 to Cerulean.",
      "areas": [
        "MAP_ROUTE3",
        "MAP_ROUTE4",
        "MAP_MT_MOON_1F",
        "MAP_MT_MOON_B1F",
        "MAP_MT_MOON_B2F"
      ],
      "levelCap": 14,
      "steps": [
        "Fight the trainers along **Route 3** and catch **Nidoran♂/♀** or **Jigglypuff** in the tall grass.",
        "Heal at the **Route 4 Pokémon Center** outside Mt. Moon; a salesman inside offers a Lv. 5 **Magikarp** for ₽500.",
        "Enter **Mt. Moon** and collect **TM09 Bullet Seed** (1F), **TM46 Thief** (B2F), and two **Moon Stones** (one visible on 1F, one hidden on B2F).",
        "On **B2F**, defeat the Team Rocket Grunts and **Super Nerd Miguel** (Grimer Lv. 12, Voltorb Lv. 12, Koffing Lv. 12), then pick either the **Dome Fossil** or **Helix Fossil**.",
        "Exit onto **Route 4**; grab **TM05 Roar** and check the two one-time Move Tutors (**Mega Punch** and **Mega Kick**) outside the exit.",
        "Hop the ledges east into **Cerulean City**."
      ],
      "tips": [
        "You can only choose **one** fossil (Dome or Helix) per save file, so pick the one you want most.",
        "Once you jump the one-way ledges on Route 4 into Cerulean, you cannot walk back west until you circle around later — grab everything in Mt. Moon first.",
        "Moon Stones evolve Nidorino, Nidorina, Clefairy (rare in Mt. Moon), and Jigglypuff for a major early stat boost.",
        "On Route 4's grass, **Ekans** is FireRed-only and **Sandshrew** is LeafGreen-only.",
        "Paras learns Spore (100% accurate sleep) at Lv. 25, making it a great long-term catching partner."
      ],
      "bosses": [
        {
          "map": "MAP_MT_MOON_B2F",
          "name": "Super Nerd Miguel"
        }
      ],
      "recommended": [
        {
          "species": "Nidoran♂",
          "why": "Route 3. Learns Double Kick at Lv. 12 and evolves into Nidorino at 16, then Nidoking with a Mt. Moon Moon Stone."
        },
        {
          "species": "Geodude",
          "why": "Mt. Moon. Resists Normal and Flying attacks and walls Electric moves."
        },
        {
          "species": "Jigglypuff",
          "why": "Route 3. High HP and Sing; evolves into Wigglytuff with a Moon Stone."
        },
        {
          "species": "Paras",
          "why": "Mt. Moon. Learns Spore at Lv. 25, the most reliable sleep move for catching Pokémon."
        }
      ],
      "unlocks": [
        "Dome or Helix Fossil",
        "Moon Stones",
        "Route 4 to Cerulean"
      ]
    },
    {
      "id": "f06",
      "title": "Cerulean City, Nugget Bridge & Bill",
      "summary": "Survive your rival's ambush, clear Nugget Bridge, help Bill earn you the S.S. Ticket, and recover TM28 Dig.",
      "areas": [
        "MAP_CERULEAN_CITY",
        "MAP_ROUTE24",
        "MAP_ROUTE25"
      ],
      "levelCap": 18,
      "steps": [
        "Heal in **Cerulean City**; talk to the man outside the Pokémon Center for the **Fame Checker**, and optionally visit the house to the west for the **Powder Jar**.",
        "Walk north toward **Nugget Bridge**; your rival ambushes you (Pidgeotto Lv. 17, Abra Lv. 16, Rattata Lv. 15, starter Lv. 18).",
        "Defeat all five trainers on Nugget Bridge and the Team Rocket recruiter at the top to win a **Nugget**.",
        "Grab **TM45 Attract** on **Route 24**, then battle east along **Route 25** and collect **TM43 Secret Power**.",
        "Enter **Bill's Sea Cottage** at the end of Route 25 and operate his PC to separate him from a Pokémon; he rewards you with the **S.S. Ticket**.",
        "Return to Cerulean City, pass through the burgled house (the guard has stepped aside), and beat the Rocket Grunt in the backyard to recover **TM28 Dig**."
      ],
      "tips": [
        "Wild **Abra** on Routes 24–25 only knows Teleport and flees on turn one, so throw a Poké Ball right away or put it to sleep.",
        "**Oddish** is FireRed-only and **Bellsprout** is LeafGreen-only on Routes 24–25 — both are ideal preparation for Cerulean Gym.",
        "You can challenge Misty either before or after visiting Bill, though clearing Routes 24–25 first gives extra EXP and Grass-type catches."
      ],
      "bosses": [
        {
          "map": "MAP_CERULEAN_CITY",
          "name": "Rival (Story Event)"
        }
      ],
      "recommended": [
        {
          "species": "Abra",
          "why": "Routes 24–25. Evolves into Kadabra at Lv. 16 for immediate Confusion and high Special Attack."
        },
        {
          "species": "Oddish",
          "why": "FireRed only, Routes 24–25. Grass/Poison typing resists Water and handles Misty's Gym."
        },
        {
          "species": "Bellsprout",
          "why": "LeafGreen only, Routes 24–25. Knows Vine Whip from Lv. 1 and learns Sleep Powder at Lv. 15."
        }
      ],
      "unlocks": [
        "Fame Checker",
        "S.S. Ticket",
        "TM28 Dig",
        "Nugget"
      ]
    },
    {
      "id": "f07",
      "title": "Cerulean Gym: Misty",
      "summary": "Defeat Misty's Water-type Gym and her fast Starmie to earn the Cascade Badge.",
      "areas": [
        "MAP_CERULEAN_CITY_GYM",
        "MAP_CERULEAN_CITY"
      ],
      "levelCap": 21,
      "steps": [
        "Enter **Cerulean Gym** and defeat Swimmer Luis and Picnicker Diana.",
        "Challenge **Leader Misty**: Staryu Lv. 18 and Starmie Lv. 21.",
        "Receive the **Cascade Badge** (enables Cut outside battle once you have the HM, and makes traded Pokémon up to Lv. 30 obey) and **TM03 Water Pulse**.",
        "Leave town heading south through the burgled house onto Route 5."
      ],
      "tips": [
        "Starmie is very fast and knows Water Pulse, Swift, and Recover; paralyze it with Thunder Wave or put it to sleep before trading hits.",
        "Charmander teams should rely on Pikachu, Oddish (FireRed), or Bellsprout (LeafGreen) here.",
        "Check the backyard of the house just west of the burgled house for a hidden Rare Candy."
      ],
      "bosses": [
        {
          "map": "MAP_CERULEAN_CITY_GYM",
          "name": "Misty"
        }
      ],
      "recommended": [
        {
          "species": "Pikachu",
          "why": "Viridian Forest. Thunder Wave and ThunderShock shut down Staryu and Starmie."
        },
        {
          "species": "Oddish",
          "why": "FireRed only, Routes 24–25. Resists Water and drains Starmie with Absorb and Sleep Powder (Lv. 18)."
        },
        {
          "species": "Bellsprout",
          "why": "LeafGreen only, Routes 24–25. Vine Whip and Sleep Powder handle both Pokémon."
        },
        {
          "species": "Butterfree",
          "why": "From Caterpie. Sleep Powder gives the rest of your party safe turns against Starmie."
        }
      ],
      "unlocks": [
        "Cascade Badge",
        "TM03 Water Pulse"
      ]
    },
    {
      "id": "f08",
      "title": "Vermilion City & the S.S. Anne",
      "summary": "Bypass Saffron via the Underground Path to Vermilion City, collect key gear, and board the S.S. Anne for HM01 Cut.",
      "areas": [
        "MAP_ROUTE5",
        "MAP_UNDERGROUND_PATH_NORTH_SOUTH_TUNNEL",
        "MAP_ROUTE6",
        "MAP_VERMILION_CITY",
        "MAP_SSANNE_EXTERIOR",
        "MAP_SSANNE_1F_CORRIDOR",
        "MAP_SSANNE_2F_CORRIDOR",
        "MAP_SSANNE_3F_CORRIDOR",
        "MAP_SSANNE_B1F_CORRIDOR",
        "MAP_SSANNE_DECK",
        "MAP_SSANNE_KITCHEN",
        "MAP_SSANNE_CAPTAINS_OFFICE"
      ],
      "levelCap": 20,
      "steps": [
        "Head south down **Route 5** (the Day Care here raises one Pokémon at a time as you walk); Saffron's gate guard is thirsty, so take the **Underground Path** south to **Route 6**.",
        "Arrive in **Vermilion City**; talk to the woman beside the Pokémon Center counter for the **VS Seeker** (rematches outdoor trainers).",
        "Listen to the **Pokémon Fan Club** Chairman to receive the **Bike Voucher**, and visit the Fishing Guru's house for the **Old Rod**.",
        "Present your S.S. Ticket at the harbor pier and board the **S.S. Anne**.",
        "Explore the cabins, kitchen, and deck for EXP and items — especially **TM31 Brick Break** (1F Room 2) and **TM44 Rest** (B1F Room 2). A woman in 1F Room 3 heals your party.",
        "Defeat your **Rival** on **2F** (Pidgeotto Lv. 19, Raticate Lv. 16, Kadabra Lv. 18, starter Lv. 20).",
        "Rub the seasick Captain's back in his office to earn **HM01 Cut**; the ship sails away permanently once you disembark.",
        "Optional: return north to Cerulean's **Bike Shop** to trade your Bike Voucher for a **Bicycle**."
      ],
      "tips": [
        "Grab **TM31 Brick Break**, **TM44 Rest**, and every cabin item before leaving with HM01 Cut — once the S.S. Anne departs, you cannot board it again.",
        "Meowth appears on Routes 5–6 in both versions and has the Pickup ability to find free items after battles.",
        "HM moves cannot be overwritten normally, so teach Cut to a spare Pokémon rather than your main attacker."
      ],
      "bosses": [
        {
          "map": "MAP_SSANNE_2F_CORRIDOR",
          "name": "Rival (Story Event)"
        }
      ],
      "recommended": [
        {
          "species": "Meowth",
          "why": "Routes 5–6. Pickup collects useful items and it can serve as a Cut user."
        },
        {
          "species": "Nidorino",
          "why": "Evolve a Route 3 Nidoran♂ at Lv. 16, then use a Mt. Moon Moon Stone for Nidoking."
        },
        {
          "species": "Pikachu",
          "why": "Viridian Forest. Electric attacks beat your rival's Pidgeotto quickly."
        }
      ],
      "unlocks": [
        "VS Seeker",
        "Old Rod",
        "Bike Voucher / Bicycle",
        "HM01 Cut"
      ]
    },
    {
      "id": "f09",
      "title": "Vermilion Gym: Lt. Surge & Diglett's Cave",
      "summary": "Cut into Lt. Surge's Gym for the Thunder Badge, cross Diglett's Cave for HM05 Flash, and claim Old Amber in Pewter.",
      "areas": [
        "MAP_VERMILION_CITY_GYM",
        "MAP_VERMILION_CITY",
        "MAP_ROUTE11",
        "MAP_DIGLETTS_CAVE_SOUTH_ENTRANCE",
        "MAP_DIGLETTS_CAVE_B1F",
        "MAP_DIGLETTS_CAVE_NORTH_ENTRANCE",
        "MAP_ROUTE2",
        "MAP_PEWTER_CITY"
      ],
      "levelCap": 24,
      "steps": [
        "Use **Cut** on the small tree in south Vermilion to enter **Vermilion Gym**.",
        "Check the trash cans to find two hidden switches and drop the electric barrier.",
        "Defeat **Leader Lt. Surge**: Voltorb Lv. 21, Pikachu Lv. 18, and Raichu Lv. 24.",
        "Claim the **Thunder Badge** (raises Speed slightly and unlocks Fly outside battle once you have the HM) and **TM34 Shock Wave**.",
        "Head east to **Route 11** to battle trainers and catch **Drowzee** (if you own 30 species, Oak's Aide in the east gatehouse 2F gives you the **Itemfinder**).",
        "Pass through **Diglett's Cave** (catch a **Diglett** or rare Lv. 29–31 **Dugtrio**) to reach the eastern half of **Route 2**.",
        "Visit **Oak's Aide** in the Route 2 East Building with at least **10 caught species** to receive **HM05 Flash**.",
        "Walk north to **Pewter City** and Cut into the eastern annex of the **Pewter Museum** to receive the **Old Amber** (and visit the one-time **Seismic Toss** tutor), then return to Cerulean City."
      ],
      "tips": [
        "Ground-types are completely immune to Electric attacks — you can even enter Diglett's Cave before the Gym and let a single Diglett sweep Lt. Surge.",
        "In the Gym trash-can puzzle, the second switch is always directly adjacent to the first one.",
        "Watch out for Voltorb's SonicBoom (fixed 20 damage) and Raichu's Double Team.",
        "On Route 11, **Ekans** is FireRed-only and **Sandshrew** is LeafGreen-only."
      ],
      "bosses": [
        {
          "map": "MAP_VERMILION_CITY_GYM",
          "name": "Lt. Surge"
        }
      ],
      "recommended": [
        {
          "species": "Diglett",
          "why": "Diglett's Cave. Immune to Electric moves, fast, and learns Magnitude (Lv. 9) and Dig (Lv. 17); evolves at Lv. 26."
        },
        {
          "species": "Geodude",
          "why": "Mt. Moon. Rock/Ground walls Lt. Surge's entire team."
        },
        {
          "species": "Sandshrew",
          "why": "LeafGreen only, Routes 4 and 11. Sturdy Ground-type that shrugs off Electric moves."
        },
        {
          "species": "Drowzee",
          "why": "Route 11. Hypnosis and Confusion give you a bulky early Psychic-type."
        }
      ],
      "unlocks": [
        "Thunder Badge",
        "TM34 Shock Wave",
        "HM05 Flash",
        "Old Amber"
      ]
    },
    {
      "id": "f10",
      "title": "Rock Tunnel & Lavender Town",
      "summary": "Cut east from Cerulean, illuminate Rock Tunnel with Flash, and arrive in Lavender Town.",
      "areas": [
        "MAP_ROUTE9",
        "MAP_ROUTE10",
        "MAP_ROCK_TUNNEL_1F",
        "MAP_ROCK_TUNNEL_B1F",
        "MAP_LAVENDER_TOWN"
      ],
      "levelCap": 25,
      "steps": [
        "Cut the bush east of Cerulean City to enter **Route 9**, battling trainers and picking up **TM40 Aerial Ace**.",
        "Heal at the **Route 10 Pokémon Center** (Oak's Aide inside rewards you with an **Everstone** if you own **20 species**).",
        "Enter **Rock Tunnel** and use **Flash** to light the caverns; a one-time Move Tutor on B1F teaches **Rock Slide**.",
        "Exit south into **Lavender Town** (home to the **Name Rater**). Pokémon Tower is blocked by unidentifiable ghosts for now.",
        "Head west onto **Route 8** toward Celadon City."
      ],
      "tips": [
        "Flash is technically optional, but Rock Tunnel is pitch black and easy to get turned around in without it.",
        "The river east of the Route 10 Pokémon Center leads to a remote building you cannot reach until you can cross water.",
        "Rock Tunnel's Hikers and PokéManiacs offer solid EXP, and **Machop** and **Onix** can be caught inside.",
        "Ekans (FireRed) and Sandshrew (LeafGreen) live on Routes 9–10, alongside Voltorb on Route 10."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Machop",
          "why": "Rock Tunnel. Karate Chop (Lv. 13) and Revenge (Lv. 25) give strong Fighting power; evolves into Machoke at Lv. 28."
        },
        {
          "species": "Onix",
          "why": "Rock Tunnel. Massive physical Defense and Rock-type coverage."
        },
        {
          "species": "Voltorb",
          "why": "Route 10. Fast Electric-type with Spark (Lv. 21) and Selfdestruct (Lv. 27)."
        },
        {
          "species": "Ekans",
          "why": "FireRed only, Routes 9–11. Learns Glare at Lv. 20 to paralyze foes, and evolves into Arbok at Lv. 22."
        }
      ],
      "unlocks": [
        "Lavender Town",
        "Route 8 to Celadon"
      ]
    },
    {
      "id": "f11",
      "title": "Celadon City",
      "summary": "Tunnel beneath Saffron to reach Celadon City, shop at the Department Store, grab the Tea, and claim a free Eevee.",
      "areas": [
        "MAP_ROUTE8",
        "MAP_UNDERGROUND_PATH_EAST_WEST_TUNNEL",
        "MAP_ROUTE7",
        "MAP_CELADON_CITY"
      ],
      "levelCap": 26,
      "steps": [
        "Battle through **Route 8**, then use the **Underground Path** west to **Route 7** since Saffron's gates are still closed.",
        "Explore the **Celadon Department Store**: 2F sells Great Balls, Super Potions, and TMs; 3F has the one-time **Counter** Move Tutor; 4F sells **Fire, Water, Thunder, and Leaf Stones** plus Poké Dolls; 5F sells vitamins and X items; the rooftop vending machines sell cheap drinks.",
        "Enter the **Celadon Condominiums** from the front and talk to the old lady on 1F to receive **Tea**.",
        "Walk around to the back door of the Condominiums and climb to the roof room for a free Lv. 25 **Eevee**.",
        "Pick up the **Coin Case** from a man in the **Celadon Restaurant** so you can play or buy Coins at the Game Corner (prize TMs include **TM13 Ice Beam**, **TM24 Thunderbolt**, **TM30 Shadow Ball**, and **TM35 Flamethrower**)."
      ],
      "tips": [
        "FireRed & LeafGreen have no internal clock, so **Eevee** can only evolve via Fire, Water, or Thunder Stones in this game (it cannot become Espeon or Umbreon without trading to a Hoenn game).",
        "Because Eevee arrives at Lv. 25, it has missed each evolution's Lv. 16 elemental move — plan to teach Vaporeon, Jolteon, or Flareon a TM.",
        "**Growlithe** is FireRed-only and **Vulpix** is LeafGreen-only on Routes 7–8; both evolve with a Fire Stone.",
        "A one-time **Softboiled** Move Tutor waits behind the pond on the west side of town once you can cross water."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Eevee",
          "why": "Free Lv. 25 gift in Celadon Condominiums. Evolve into Vaporeon, Jolteon, or Flareon to fill a gap on your team."
        },
        {
          "species": "Growlithe",
          "why": "FireRed only, Routes 7–8. Strong Fire-type that evolves into Arcanine with a Fire Stone."
        },
        {
          "species": "Vulpix",
          "why": "LeafGreen only, Routes 7–8. Learns Will-O-Wisp (Lv. 17) and Flamethrower (Lv. 29) before evolving with a Fire Stone."
        },
        {
          "species": "Meowth",
          "why": "Routes 7–8. Pickup helps fund Department Store stones and Game Corner Coins."
        }
      ],
      "unlocks": [
        "Tea",
        "Eevee",
        "Coin Case",
        "Celadon Dept. Store"
      ]
    },
    {
      "id": "f12",
      "title": "Celadon Gym: Erika",
      "summary": "Cut your way into Celadon's garden Gym and defeat Erika's Grass-type team for the Rainbow Badge.",
      "areas": [
        "MAP_CELADON_CITY_GYM",
        "MAP_CELADON_CITY"
      ],
      "levelCap": 29,
      "steps": [
        "Use **Cut** on the small tree in southern Celadon to reach **Celadon Gym**, then clear the bushes inside to open paths through the trainers.",
        "Defeat **Leader Erika**: Victreebel Lv. 29, Tangela Lv. 24, and Vileplume Lv. 29.",
        "Receive the **Rainbow Badge** (enables Strength outside battle once you have the HM, and makes traded Pokémon up to Lv. 50 obey) and **TM19 Giga Drain**.",
        "Heal up and stock up on supplies before heading to the Rocket Game Corner."
      ],
      "tips": [
        "Expect Sleep Powder, Stun Spore, and PoisonPowder throughout the Gym — carry Awakenings, Parlyz Heals, and Antidotes.",
        "Fire, Flying, Ice, and Psychic attacks all hit Victreebel and Vileplume super effectively.",
        "Stone evolutions stop learning most level-up moves: wait until Lv. 29 if you want Vulpix to learn Flamethrower before using a Fire Stone."
      ],
      "bosses": [
        {
          "map": "MAP_CELADON_CITY_GYM",
          "name": "Erika"
        }
      ],
      "recommended": [
        {
          "species": "Growlithe",
          "why": "FireRed only, Routes 7–8. Ember melts Erika's Grass-types, with Flame Wheel arriving at Lv. 31."
        },
        {
          "species": "Vulpix",
          "why": "LeafGreen only, Routes 7–8. Learns Flamethrower at Lv. 29 to sweep the whole Gym."
        },
        {
          "species": "Kadabra",
          "why": "Evolve a Routes 24–25 Abra at Lv. 16. Psybeam (Lv. 21) hits Erika's Grass/Poison Pokémon hard."
        },
        {
          "species": "Flareon",
          "why": "Use a Dept. Store Fire Stone on Eevee and teach it TM35 Flamethrower from the Game Corner (evolved at Lv. 25, it starts with no Fire move)."
        }
      ],
      "unlocks": [
        "Rainbow Badge",
        "TM19 Giga Drain"
      ]
    },
    {
      "id": "f13",
      "title": "Rocket Game Corner Hideout",
      "summary": "Find the hidden switch behind the Game Corner poster and take the Silph Scope from Giovanni.",
      "areas": [
        "MAP_CELADON_CITY",
        "MAP_ROCKET_HIDEOUT_B1F",
        "MAP_ROCKET_HIDEOUT_B2F",
        "MAP_ROCKET_HIDEOUT_B3F",
        "MAP_ROCKET_HIDEOUT_B4F"
      ],
      "levelCap": 29,
      "steps": [
        "Enter the **Celadon Game Corner**, beat the Rocket Grunt staring at the poster on the back wall, and inspect the poster to reveal the secret stairs.",
        "Work through the spinning-tile mazes on **B2F** and **B3F**, picking up a **Moon Stone**, **TM12 Taunt** (B2F), and **TM21 Frustration** (B3F).",
        "Defeat the Rocket Grunt on **B4F** to make him drop the **Lift Key**, then take the elevator directly to B4F.",
        "Clear the two guards and defeat **Boss Giovanni**: Onix Lv. 25, Rhyhorn Lv. 24, and Kangaskhan Lv. 29.",
        "Pick up the **Silph Scope** Giovanni leaves behind (plus **TM49 Snatch** nearby) before exiting."
      ],
      "tips": [
        "Most Grunts field Koffing, Grimer, Zubat, and Ekans, so Psychic- and Ground-types breeze through the hideout.",
        "Water and Grass moves deal 4x damage to Giovanni's Onix and Rhyhorn, while a Fighting-type or sleep move helps tame Kangaskhan.",
        "Examine empty tiles on the Game Corner floor to collect hidden free Coins."
      ],
      "bosses": [
        {
          "map": "MAP_ROCKET_HIDEOUT_B4F",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Vaporeon",
          "why": "Water Stone on Celadon's Eevee plus Misty's TM03 Water Pulse (evolved at Lv. 25, it knows no Water move by level-up) crushes Onix and Rhyhorn."
        },
        {
          "species": "Gloom",
          "why": "FireRed only, evolve Oddish at Lv. 21. Absorb or Erika's TM19 Giga Drain hits Onix and Rhyhorn for 4x damage."
        },
        {
          "species": "Weepinbell",
          "why": "LeafGreen only, evolve Bellsprout at Lv. 21. Vine Whip and Sleep Powder handle Giovanni's Rock/Ground leads."
        },
        {
          "species": "Machop",
          "why": "Rock Tunnel. Karate Chop and Revenge hit Onix, Rhyhorn, and Kangaskhan super effectively."
        }
      ],
      "unlocks": [
        "Silph Scope",
        "Lift Key"
      ]
    },
    {
      "id": "f14",
      "title": "Pokémon Tower",
      "summary": "Identify the ghosts of Pokémon Tower with the Silph Scope, calm the Marowak spirit, and rescue Mr. Fuji.",
      "areas": [
        "MAP_LAVENDER_TOWN",
        "MAP_POKEMON_TOWER_1F",
        "MAP_POKEMON_TOWER_2F",
        "MAP_POKEMON_TOWER_3F",
        "MAP_POKEMON_TOWER_4F",
        "MAP_POKEMON_TOWER_5F",
        "MAP_POKEMON_TOWER_6F",
        "MAP_POKEMON_TOWER_7F"
      ],
      "levelCap": 26,
      "steps": [
        "Return to **Lavender Town** and enter **Pokémon Tower** with the Silph Scope in your Bag.",
        "Defeat your **Rival** on **2F** (Pidgeotto Lv. 25, Kadabra Lv. 20, starter Lv. 25, plus two of Exeggcute, Gyarados, and Growlithe).",
        "Climb past the Channelers on 3F–6F; step onto the **purified zone** on **5F** whenever you want a free full heal.",
        "At the 6F stairs, the Silph Scope reveals the uncatchable Lv. 30 ghost of **Marowak** — defeat it to calm its spirit.",
        "Beat the three Team Rocket Grunts on **7F** and rescue **Mr. Fuji**.",
        "Speak with Mr. Fuji in his Volunteer House in Lavender Town to receive the **Poké Flute**."
      ],
      "tips": [
        "Normal and Fighting moves cannot touch Gastly or Haunter; Psychic moves hit them super effectively since they are Ghost/Poison, and Dark moves like Bite also work well.",
        "Unlike in Red and Blue, throwing a Poké Doll does not bypass the Marowak ghost in FireRed & LeafGreen — bring a Water, Grass, or Ice move to defeat it.",
        "With the Silph Scope, you can now catch wild Gastly, Haunter, and rare Cubone on 3F–7F."
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_TOWER_2F",
          "name": "Rival (Story Event)"
        },
        {
          "map": "MAP_POKEMON_TOWER_7F",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Gastly",
          "why": "Pokémon Tower 3F–7F. Hypnosis and Night Shade; evolves into Haunter at Lv. 25."
        },
        {
          "species": "Cubone",
          "why": "Pokémon Tower 3F–7F (rare). Learns Bonemerang at Lv. 25 for strong Ground STAB."
        },
        {
          "species": "Kadabra",
          "why": "From Abra. Psychic STAB sweeps both the Channelers' Ghosts and the Rocket Grunts' Poison-types."
        }
      ],
      "unlocks": [
        "Poké Flute"
      ]
    },
    {
      "id": "f15",
      "title": "Cycling Road & Silence Bridge",
      "summary": "Wake the sleeping Snorlax on Routes 16 and 12, grab HM02 Fly and the Super Rod, and travel south to Fuchsia City.",
      "areas": [
        "MAP_ROUTE16",
        "MAP_ROUTE17",
        "MAP_ROUTE18",
        "MAP_ROUTE11",
        "MAP_ROUTE12",
        "MAP_ROUTE13",
        "MAP_ROUTE14",
        "MAP_ROUTE15"
      ],
      "levelCap": 34,
      "steps": [
        "Go west from Celadon to **Route 16**, **save**, and play the **Poké Flute** to wake the Lv. 30 **Snorlax** (use the Itemfinder on the exact tile it slept on for a hidden **Leftovers**).",
        "Cut the bush north of the Route 16 gatehouse to reach the secret house for **HM02 Fly**; upstairs in the gatehouse, Oak's Aide gives you the **Amulet Coin** if you own **40 species**.",
        "Ride your Bicycle south down **Cycling Road** (**Route 17**) and **Route 18** into **Fuchsia City**.",
        "Also clear the eastern path south from Lavender (**Route 12**): **save** and wake the second Lv. 30 **Snorlax** (another hidden **Leftovers** lies beneath it), pick up the **Super Rod** from the Fishing House and **TM48 Skill Swap** nearby.",
        "Continue through **Routes 13–15** to Fuchsia (collect **TM18 Rain Dance** on Route 15, and visit Oak's Aide in the Route 15 gatehouse 2F with **50 species** for the **Exp. Share**)."
      ],
      "tips": [
        "**Save before waking each Snorlax** — if you knock out or flee from both Snorlax, they never respawn.",
        "Grabbing **HM02 Fly** right away saves huge amounts of walking for the rest of the adventure.",
        "Both hidden **Leftovers** (under each Snorlax) are among the best held items in the game.",
        "Routes 13–15 hold wild **Ditto** and **Venonat**, while the **Super Rod** catches Poliwag/Poliwhirl, Gyarados, **Shellder** (FireRed), and **Staryu** (LeafGreen) in coastal cities like Vermilion."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Snorlax",
          "why": "Routes 12 and 16 static Lv. 30. Enormous HP, Special Defense, and Body Slam at Lv. 33."
        },
        {
          "species": "Venonat",
          "why": "Routes 12–15. Evolves into Venomoth at Lv. 31 with Psybeam and Sleep Powder."
        },
        {
          "species": "Doduo",
          "why": "Routes 16–18. Fast physical Flying-type with Tri Attack (Lv. 21) and Drill Peck (Lv. 37) that can learn Fly."
        },
        {
          "species": "Gyarados",
          "why": "Super Rod on Routes 11–13 (or evolve the Route 4 Magikarp at Lv. 20). Intimidate and high Attack make it a strong physical threat."
        }
      ],
      "unlocks": [
        "HM02 Fly",
        "Super Rod",
        "Fuchsia City"
      ]
    },
    {
      "id": "f16",
      "title": "Fuchsia City & the Safari Zone",
      "summary": "Collect the Good Rod in Fuchsia, reach the Safari Zone's Secret House for HM03 Surf, and return the Gold Teeth for HM04 Strength.",
      "areas": [
        "MAP_FUCHSIA_CITY",
        "MAP_SAFARI_ZONE_CENTER",
        "MAP_SAFARI_ZONE_EAST",
        "MAP_SAFARI_ZONE_NORTH",
        "MAP_SAFARI_ZONE_WEST"
      ],
      "levelCap": 35,
      "steps": [
        "In **Fuchsia City**, pick up the **Good Rod** from the Fishing Guru's house on the southeast side, note the **Move Deleter**'s house (the only way to remove HM moves), and visit the one-time **Substitute** Move Tutor outside the Kangaskhan pen.",
        "Pay **₽500** to enter the **Safari Zone** (30 Safari Balls, 600 steps).",
        "Follow the route through Center -> East -> North -> West to pick up the **Gold Teeth** and reach the **Secret House** in the West area for **HM03 Surf**.",
        "Collect **TM11 Sunny Day** (East), **TM47 Steel Wing** (North), **TM32 Double Team** (West), and the **Leaf Stone** (East) along the way.",
        "Return the Gold Teeth to the **Safari Zone Warden** in Fuchsia City to receive **HM04 Strength**.",
        "Make extra Safari runs if you want rare catches: **Scyther** (FireRed), **Pinsir** (LeafGreen), Kangaskhan, Tauros, Chansey, Rhyhorn, Exeggcute, and **Dratini/Dragonair** with the Super Rod."
      ],
      "tips": [
        "Every step in the Safari Zone (including inside rest houses) counts toward your 600-step limit, so grab HM03 Surf and the Gold Teeth first before spending a run hunting rare Pokémon.",
        "If Safari catching frustrates you, Scyther (FireRed), Pinsir (LeafGreen), and Dratini can also be redeemed at the Celadon Game Corner.",
        "You can tackle Fuchsia Gym either before or after the Safari Zone, though Surf cannot be used outside battle until you hold the Soul Badge."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Rhyhorn",
          "why": "Safari Zone. Sturdy Rock/Ground attacker that resists Poison and Normal moves."
        },
        {
          "species": "Exeggcute",
          "why": "Safari Zone. Psychic STAB and Hypnosis; evolves into Exeggutor with a Leaf Stone."
        },
        {
          "species": "Scyther",
          "why": "FireRed only, Safari Zone. Fast physical attacker with Wing Attack (Lv. 26), Slash (Lv. 31), and False Swipe (Lv. 16)."
        },
        {
          "species": "Pinsir",
          "why": "LeafGreen only, Safari Zone. High Attack with Brick Break (Lv. 31) and strong physical hits."
        }
      ],
      "unlocks": [
        "HM03 Surf",
        "HM04 Strength",
        "Good Rod"
      ]
    },
    {
      "id": "f17",
      "title": "Fuchsia Gym: Koga",
      "summary": "Navigate Fuchsia Gym's invisible walls and defeat Koga's Poison-type team for the Soul Badge.",
      "areas": [
        "MAP_FUCHSIA_CITY_GYM",
        "MAP_FUCHSIA_CITY"
      ],
      "levelCap": 43,
      "steps": [
        "Watch closely for the faint dots marking the invisible walls inside **Fuchsia Gym** and defeat the trainers blocking the path.",
        "Defeat **Leader Koga**: Koffing Lv. 37, Muk Lv. 39, Koffing Lv. 37, and Weezing Lv. 43.",
        "Receive the **Soul Badge** (boosts Defense slightly and enables **Surf outside battle**) and **TM06 Toxic**.",
        "Fly back to Celadon City and head east toward Saffron with the **Tea** in your Bag."
      ],
      "tips": [
        "Koga is a big level jump from Erika — clear the trainers on Routes 12–18 or use the VS Seeker to train first.",
        "Koffing and Weezing have **Levitate**, making them immune to Ground moves; hit them with Psychic attacks and save Ground moves for Muk.",
        "Expect Selfdestruct from both Koffing and Toxic/Minimize stalling from Muk; Shock Wave and Aerial Ace never miss."
      ],
      "bosses": [
        {
          "map": "MAP_FUCHSIA_CITY_GYM",
          "name": "Koga"
        }
      ],
      "recommended": [
        {
          "species": "Kadabra",
          "why": "From Abra (Routes 24–25). Psychic (Lv. 36) or Psybeam sweeps Koga's entire team."
        },
        {
          "species": "Hypno",
          "why": "Evolve a Route 11 Drowzee at Lv. 26. Bulky Psychic-type with Hypnosis."
        },
        {
          "species": "Exeggcute",
          "why": "Safari Zone. Psychic STAB and Hypnosis; a Leaf Stone makes it an even stronger Exeggutor."
        },
        {
          "species": "Dugtrio",
          "why": "Diglett's Cave. Fast Dig and Magnitude hit Muk hard (avoid Ground moves against Koffing and Weezing)."
        }
      ],
      "unlocks": [
        "Soul Badge",
        "TM06 Toxic",
        "Surf outside battle"
      ]
    },
    {
      "id": "f18",
      "title": "Saffron City & Silph Co.",
      "summary": "Open Saffron's gates with Tea, clear Team Rocket out of Silph Co., claim a free Lapras, and earn the Master Ball.",
      "areas": [
        "MAP_SAFFRON_CITY",
        "MAP_SILPH_CO_1F",
        "MAP_SILPH_CO_2F",
        "MAP_SILPH_CO_3F",
        "MAP_SILPH_CO_4F",
        "MAP_SILPH_CO_5F",
        "MAP_SILPH_CO_6F",
        "MAP_SILPH_CO_7F",
        "MAP_SILPH_CO_8F",
        "MAP_SILPH_CO_9F",
        "MAP_SILPH_CO_10F",
        "MAP_SILPH_CO_11F"
      ],
      "levelCap": 41,
      "steps": [
        "Hand the **Tea** to any Saffron City gate guard to open all four entrances into **Saffron City**.",
        "Visit **Mr. Psychic's House** in southeast Saffron for **TM29 Psychic**.",
        "Enter **Silph Co.** and work your way to **5F** to pick up the **Card Key** (step onto the warp pad at the bottom of the central hall, step right back, and grab the key behind the Rocket Grunt).",
        "Collect **TM41 Torment** (4F), **TM01 Focus Punch** (5F), and **TM08 Bulk Up** (7F), and note the one-time **Thunder Wave** tutor on 2F and the healing bed on **9F**.",
        "Unlock the west room on **3F** and take its warp pad to **7F**, where your **Rival** challenges you (Pidgeot Lv. 37, Alakazam Lv. 35, starter Lv. 40, plus two of Exeggcute, Gyarados, and Growlithe).",
        "Talk to the Silph employee beside him on 7F for a free Lv. 25 **Lapras**.",
        "Step on the southern warp pad on 7F to reach **11F**, defeat **Boss Giovanni** (Nidorino Lv. 37, Kangaskhan Lv. 35, Rhyhorn Lv. 37, Nidoqueen Lv. 41), and talk to the **Silph President** for the **Master Ball**."
      ],
      "tips": [
        "Save your **Master Ball** — you only receive one per save file, and there are much harder legendaries to catch later.",
        "**Lapras** comes at Lv. 25 with Body Slam and Confuse Ray, learns Ice Beam at Lv. 31, and learns Surf via HM, making it an all-star team member.",
        "Once Giovanni flees, Team Rocket clears out of Saffron City, unlocking the Gym and Copycat's House (bring a Poké Doll from Celadon Dept. Store 4F to Copycat on 2F for the one-time **Mimic** tutor)."
      ],
      "bosses": [
        {
          "map": "MAP_SILPH_CO_7F",
          "name": "Rival (Story Event)"
        },
        {
          "map": "MAP_SILPH_CO_11F",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Free Lv. 25 gift on Silph Co. 7F. Bulky Water/Ice attacker with Body Slam and Ice Beam (Lv. 31)."
        },
        {
          "species": "Kadabra",
          "why": "From Abra. High-speed Psychic STAB cleans up Silph Co. Rockets and Giovanni's Nidorino and Nidoqueen."
        },
        {
          "species": "Dugtrio",
          "why": "Diglett's Cave. Fast Ground hits for Giovanni's Poison- and Rock-types."
        }
      ],
      "unlocks": [
        "Saffron City",
        "TM29 Psychic",
        "Lapras",
        "Master Ball"
      ]
    },
    {
      "id": "f19",
      "title": "Saffron Gym: Sabrina & the Fighting Dojo",
      "summary": "Win a Fighting-type at the Fighting Dojo, then solve Saffron Gym's warp maze to defeat Sabrina.",
      "areas": [
        "MAP_SAFFRON_CITY_DOJO",
        "MAP_SAFFRON_CITY_GYM",
        "MAP_SAFFRON_CITY"
      ],
      "levelCap": 43,
      "steps": [
        "Enter the **Fighting Dojo** beside the Gym and defeat the Black Belts and **Black Belt Koichi** (Hitmonlee Lv. 37, Hitmonchan Lv. 37).",
        "Pick either **Hitmonlee** or **Hitmonchan** (Lv. 25) from the two Poké Balls on the table.",
        "Enter **Saffron Gym** and step through the warp pads to reach **Leader Sabrina**.",
        "Defeat Sabrina: Kadabra Lv. 38, Mr. Mime Lv. 37, Venomoth Lv. 38, and Alakazam Lv. 43.",
        "Receive the **Marsh Badge** (makes traded Pokémon up to Lv. 70 obey and unlocks Rock Smash outside battle once you have the HM) and **TM04 Calm Mind**."
      ],
      "tips": [
        "In Generation III, Ghost moves like **Shadow Ball** (TM30 from Celadon Game Corner) are Physical — **Snorlax** with Shadow Ball or Body Slam shrugs off Psychic and destroys Sabrina's frail team.",
        "Sabrina's Alakazam has low Defense and high Special Attack; knock it out quickly with strong physical hits before it stacks Calm Mind and Recover.",
        "Jolteon learns Pin Missile at Lv. 36, and physical attackers like Scyther, Pinsir, or Dodrio also hit her Psychics hard."
      ],
      "bosses": [
        {
          "map": "MAP_SAFFRON_CITY_DOJO",
          "name": "Black Belt Koichi"
        },
        {
          "map": "MAP_SAFFRON_CITY_GYM",
          "name": "Sabrina"
        }
      ],
      "recommended": [
        {
          "species": "Snorlax",
          "why": "Routes 12/16. Tanks Psychic effortlessly and sweeps with Body Slam or Game Corner TM30 Shadow Ball."
        },
        {
          "species": "Jolteon",
          "why": "Thunderstone on Celadon's Eevee. Fast special attacker with Pin Missile (Lv. 36) and Thunderbolt."
        },
        {
          "species": "Scyther",
          "why": "FireRed only, Safari Zone. Fast physical Slash and Wing Attack tear through Alakazam's low Defense."
        },
        {
          "species": "Pinsir",
          "why": "LeafGreen only, Safari Zone. Huge physical Attack to crush Sabrina's frail Psychic-types."
        }
      ],
      "unlocks": [
        "Marsh Badge",
        "TM04 Calm Mind",
        "Hitmonlee or Hitmonchan"
      ]
    },
    {
      "id": "f20",
      "title": "Sea Routes & Seafoam Islands",
      "summary": "Surf south from Fuchsia City and solve the Seafoam Islands boulder puzzle to reach Cinnabar Island.",
      "areas": [
        "MAP_ROUTE19",
        "MAP_ROUTE20",
        "MAP_SEAFOAM_ISLANDS_1F",
        "MAP_SEAFOAM_ISLANDS_B1F",
        "MAP_SEAFOAM_ISLANDS_B2F",
        "MAP_SEAFOAM_ISLANDS_B3F",
        "MAP_SEAFOAM_ISLANDS_B4F",
        "MAP_ROUTE21_NORTH",
        "MAP_ROUTE21_SOUTH"
      ],
      "levelCap": 37,
      "steps": [
        "Surf south from Fuchsia City down **Route 19** and west along **Route 20**, battling the Swimmers.",
        "Enter the **Seafoam Islands** and use **Strength** to push boulders down the holes so they slow the rushing current on B3F/B4F.",
        "Optional: once the current is blocked on **B4F**, **save** and battle Lv. 50 **Articuno**.",
        "Climb back up the western ladders and Surf west across Route 20 to **Cinnabar Island**.",
        "Alternative shortcut: Fly to Pallet Town and Surf south down **Route 21** (wild **Tangela** live in the grass patch here)."
      ],
      "tips": [
        "**Save before challenging Articuno** — it never respawns if knocked out.",
        "If you push a Seafoam boulder into a bad spot, simply climb a ladder and come back down to reset it.",
        "**Psyduck and Golduck** appear in FireRed while **Slowpoke and Slowbro** appear in LeafGreen inside the Seafoam Islands; Seel and Dewgong appear in both versions."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Seel",
          "why": "Seafoam Islands. Evolves into Dewgong at Lv. 34 with Water/Ice typing and Ice Beam later."
        },
        {
          "species": "Tangela",
          "why": "Route 21 grass. Solid pure Grass-type with Sleep Powder."
        },
        {
          "species": "Slowbro",
          "why": "LeafGreen only, Seafoam Islands. Bulky Water/Psychic attacker."
        },
        {
          "species": "Golduck",
          "why": "FireRed only, Seafoam Islands. Fast Water-type ready to learn Surf."
        }
      ],
      "unlocks": [
        "Cinnabar Island"
      ]
    },
    {
      "id": "f21",
      "title": "Cinnabar Island & the Pokémon Mansion",
      "summary": "Revive your fossils at the Pokémon Lab and navigate the ruined Pokémon Mansion to recover the Secret Key.",
      "areas": [
        "MAP_CINNABAR_ISLAND",
        "MAP_POKEMON_MANSION_1F",
        "MAP_POKEMON_MANSION_2F",
        "MAP_POKEMON_MANSION_3F",
        "MAP_POKEMON_MANSION_B1F"
      ],
      "levelCap": 38,
      "steps": [
        "Stop at the **Pokémon Lab** to revive your **Helix or Dome Fossil** and your **Old Amber** in the Experiment Room (step outside and re-enter to claim each Lv. 5 Pokémon); also check the Research Room for the one-time **Metronome** Move Tutor.",
        "Cinnabar Gym is locked, so enter the **Pokémon Mansion**.",
        "Flip the **Mewtwo statue switches** to open and close gates across 1F–3F, then drop through the left-hand gap on 3F to land in **B1F**.",
        "Collect **TM14 Blizzard**, **TM22 Solar Beam**, and the **Secret Key** on B1F, then exit back to Cinnabar Island."
      ],
      "tips": [
        "Pokémon Mansion is filled with Koffing and Grimer, plus **Growlithe/Weezing** in FireRed and **Vulpix/Muk** in LeafGreen.",
        "**Ditto** appears on B1F, and a hidden **Moon Stone** sits near the entrance pillars on 1F.",
        "Bring Repels if the high encounter rate slows down your statue-switch backtracking."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Omanyte",
          "why": "Revive the Mt. Moon Helix Fossil at the Lab. Water/Rock typing resists Fire moves."
        },
        {
          "species": "Kabuto",
          "why": "Revive the Mt. Moon Dome Fossil at the Lab. Fast Water/Rock physical attacker."
        },
        {
          "species": "Aerodactyl",
          "why": "Revive Pewter Museum's Old Amber at the Lab. Blazing-fast Rock/Flying sweeper."
        },
        {
          "species": "Ditto",
          "why": "Pokémon Mansion B1F (or Routes 13–15). Rare Transform user worth catching for your Pokédex."
        }
      ],
      "unlocks": [
        "Secret Key",
        "Revived fossil Pokémon"
      ]
    },
    {
      "id": "f22",
      "title": "Cinnabar Gym: Blaine",
      "summary": "Answer Cinnabar Gym's quizzes, douse Blaine's Fire-type team for the Volcano Badge, and meet Bill outside.",
      "areas": [
        "MAP_CINNABAR_ISLAND_GYM",
        "MAP_CINNABAR_ISLAND"
      ],
      "levelCap": 47,
      "steps": [
        "Unlock **Cinnabar Gym** with the **Secret Key**.",
        "Answer each **quiz machine** correctly to open the next gate without battling, or intentionally miss questions if you want extra trainer EXP.",
        "Defeat **Leader Blaine**: Growlithe Lv. 42, Ponyta Lv. 40, Rapidash Lv. 42, and Arcanine Lv. 47.",
        "Receive the **Volcano Badge** (unlocks Waterfall outside battle once you have the HM) and **TM38 Fire Blast**.",
        "Exit the Gym to meet **Bill**, who invites you to sail to **One Island** (if you decline, he waits inside the Cinnabar Pokémon Center)."
      ],
      "tips": [
        "Surf sweeps Blaine's whole team cleanly; Ground and Rock moves also hit every member super effectively.",
        "Avoid using Fire moves here because Blaine's Pokémon can have **Flash Fire**, absorbing them for a power boost.",
        "Arcanine is fast and hits hard with Fire Blast and Take Down, and Blaine carries Hyper Potions — lead with a sturdy Water-type."
      ],
      "bosses": [
        {
          "map": "MAP_CINNABAR_ISLAND_GYM",
          "name": "Blaine"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Silph Co. 7F gift. Surf sweeps the entire Gym while shrugging off Fire moves."
        },
        {
          "species": "Vaporeon",
          "why": "From Celadon's Eevee. High HP and Surf handle Blaine with ease."
        },
        {
          "species": "Rhyhorn",
          "why": "Safari Zone. Resists Fire and Normal attacks while hitting back with Rock and Ground."
        },
        {
          "species": "Seel",
          "why": "Seafoam Islands. Evolves into Dewgong at Lv. 34 with Thick Fat to resist Fire."
        }
      ],
      "unlocks": [
        "Volcano Badge",
        "TM38 Fire Blast",
        "Trip to the Sevii Islands"
      ]
    },
    {
      "id": "f23",
      "title": "Sevii Islands 1–3 with Bill",
      "summary": "Sail with Bill to Islands 1–3, collect HM06 Rock Smash, defeat Three Island's bikers, and rescue Lostelle.",
      "areas": [
        "MAP_ONE_ISLAND",
        "MAP_ONE_ISLAND_TREASURE_BEACH",
        "MAP_ONE_ISLAND_KINDLE_ROAD",
        "MAP_MT_EMBER_EXTERIOR",
        "MAP_MT_EMBER_SUMMIT_PATH_1F",
        "MAP_MT_EMBER_SUMMIT_PATH_2F",
        "MAP_MT_EMBER_SUMMIT_PATH_3F",
        "MAP_MT_EMBER_SUMMIT",
        "MAP_TWO_ISLAND",
        "MAP_TWO_ISLAND_CAPE_BRINK",
        "MAP_THREE_ISLAND",
        "MAP_THREE_ISLAND_PORT",
        "MAP_THREE_ISLAND_BOND_BRIDGE",
        "MAP_THREE_ISLAND_BERRY_FOREST"
      ],
      "levelCap": 39,
      "steps": [
        "Sail with **Bill** to **One Island** and meet **Celio** inside the Pokémon Center; Bill gives you a **Meteorite** to deliver and Celio hands you the **Tri-Pass** (Islands 1–3).",
        "Surf north along **Kindle Road** to the **Ember Spa** (the hot spring heals your party) and talk to the old man inside for **HM06 Rock Smash**.",
        "Optional: climb **Mt. Ember** using Strength and Rock Smash to visit the one-time **Explosion** tutor on the slope and **save** before battling Lv. 50 **Moltres** at the Summit.",
        "Take the ferry to **Two Island** and visit the **Joyful Game Corner**; Lostelle's father tells you she wandered off on Three Island.",
        "Sail to **Three Island** and defeat the Biker gang and their leader **Cue Ball Paxton** (Weezing Lv. 39, Muk Lv. 39).",
        "Cross **Bond Bridge** into **Berry Forest**, find Lostelle, and defeat or catch the Lv. 30 **Hypno** frightening her.",
        "Return to Two Island to deliver the Meteorite for a **Moon Stone**, then sail back to One Island and return home with Bill."
      ],
      "tips": [
        "On **Two Island**, the **Move Maniac** re-teaches level-up moves in exchange for 2 TinyMushrooms or 1 Big Mushroom (wild Paras and Parasect often hold them).",
        "At **Cape Brink** north of Two Island, a one-time tutor teaches **Frenzy Plant**, **Blast Burn**, or **Hydro Cannon** to your fully evolved Kanto starter if it leads your party at maximum friendship.",
        "**Magmar** is LeafGreen-only on Mt. Ember's exterior, and **Treasure Beach** (south of One Island) has respawning hidden Pearls, Star Pieces, and Ultra Balls.",
        "**Save before battling Moltres** atop Mt. Ember — it never respawns if knocked out."
      ],
      "bosses": [
        {
          "map": "MAP_THREE_ISLAND",
          "name": "Cue Ball Paxton"
        }
      ],
      "recommended": [
        {
          "species": "Ponyta",
          "why": "Kindle Road / Mt. Ember. Fast Fire-type that evolves into Rapidash at Lv. 40."
        },
        {
          "species": "Magmar",
          "why": "LeafGreen only, Mt. Ember exterior (Lv. 38–40). Arrives with Fire Punch and learns Flamethrower at Lv. 41."
        },
        {
          "species": "Hypno",
          "why": "Berry Forest static Lv. 30 (and wild up to Lv. 40). Ready-made Psychic-type with Hypnosis."
        },
        {
          "species": "Exeggcute",
          "why": "Berry Forest (Lv. 35). Evolves into Exeggutor with a Leaf Stone."
        }
      ],
      "unlocks": [
        "HM06 Rock Smash",
        "Tri-Pass",
        "Moon Stone"
      ]
    },
    {
      "id": "f24",
      "title": "Power Plant & Viridian Gym: Giovanni",
      "summary": "Optionally raid the Power Plant for Zapdos and Electric-types, then beat Giovanni in Viridian Gym for your final badge.",
      "areas": [
        "MAP_ROUTE10",
        "MAP_POWER_PLANT",
        "MAP_VIRIDIAN_CITY",
        "MAP_VIRIDIAN_CITY_GYM"
      ],
      "levelCap": 50,
      "steps": [
        "Optional detour: Fly to Cerulean, travel east to northern **Route 10**, and **Surf** south down the river beside the Pokémon Center to enter the **Power Plant**.",
        "Collect **TM17 Protect**, **TM25 Thunder**, and a **Thunderstone** inside (two item balls are disguised Lv. 34 Electrodes), then **save** before battling Lv. 50 **Zapdos** at the end.",
        "Fly to **Viridian City** — the Gym doors are now unlocked.",
        "Navigate the spin-tile floors inside **Viridian Gym** to reach **Leader Giovanni**: Rhyhorn Lv. 45, Dugtrio Lv. 42, Nidoqueen Lv. 44, Nidoking Lv. 45, and Rhyhorn Lv. 50.",
        "Win to receive the **Earth Badge** (all Pokémon obey regardless of level, and opens the League badge gates) and **TM26 Earthquake**."
      ],
      "tips": [
        "Use the **Itemfinder** on the exact tile where Giovanni stood after he leaves Viridian Gym to pick up a hidden **Macho Brace**.",
        "Every Pokémon on Giovanni's team is weak to Water and Ice, and both Rhyhorn take 4x damage from Water and Grass.",
        "**Electabuzz** is FireRed-only in the Power Plant, while Magnemite, Magneton, Voltorb, and Pikachu appear in both versions.",
        "**Save before battling Zapdos** — it does not respawn if knocked out."
      ],
      "bosses": [
        {
          "map": "MAP_VIRIDIAN_CITY_GYM",
          "name": "Giovanni"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Silph Co. 7F gift. Surf and Ice Beam hit Giovanni's entire team super effectively."
        },
        {
          "species": "Exeggutor",
          "why": "Leaf Stone on a Safari Zone or Berry Forest Exeggcute. Grass and Psychic STAB cover every threat."
        },
        {
          "species": "Dewgong",
          "why": "Seafoam Islands (or evolve Seel at Lv. 34). Sturdy Water/Ice attacker."
        },
        {
          "species": "Zapdos",
          "why": "Power Plant static Lv. 50. Elite Electric/Flying sweeper ready for the Pokémon League."
        }
      ],
      "unlocks": [
        "Earth Badge",
        "TM26 Earthquake",
        "Route 22 gate to Victory Road"
      ]
    },
    {
      "id": "f25",
      "title": "Rival on Route 22, Route 23 & Victory Road",
      "summary": "Face your rival one last time before the League, pass the badge checks on Route 23, and push through Victory Road.",
      "areas": [
        "MAP_ROUTE22",
        "MAP_ROUTE23",
        "MAP_VICTORY_ROAD_1F",
        "MAP_VICTORY_ROAD_2F",
        "MAP_VICTORY_ROAD_3F"
      ],
      "levelCap": 53,
      "steps": [
        "Head west from Viridian onto **Route 22**; your **Rival** stops you for a six-Pokémon battle (Pidgeot Lv. 47, Rhyhorn Lv. 45, Alakazam Lv. 47, starter Lv. 53, plus two of Exeggcute, Gyarados, and Growlithe).",
        "Present all eight badges to the guards along **Route 23** and Surf across the water channel midway.",
        "Inside **Victory Road**, use **Strength** to push boulders onto the floor switches on 1F, 2F, and 3F to lower the rock barriers.",
        "Pick up **TM02 Dragon Claw** (1F), **TM07 Hail** and **TM37 Sandstorm** (2F), and **TM50 Overheat** (3F), plus the one-time **Double-Edge** tutor on 2F.",
        "Exit north to arrive at **Indigo Plateau**."
      ],
      "tips": [
        "Leaving Victory Road resets the Strength boulders, so bring healing items and push through in one trip.",
        "Victory Road's Cooltrainers give some of the best EXP before the Elite Four.",
        "**Arbok** appears in FireRed and **Sandslash** in LeafGreen on Route 23 and in Victory Road, alongside Marowak, Machoke, Onix, and Primeape in both versions."
      ],
      "bosses": [
        {
          "map": "MAP_ROUTE22",
          "name": "Rival: before Victory Road"
        }
      ],
      "recommended": [
        {
          "species": "Marowak",
          "why": "Victory Road (Lv. 44–48). Heavy Ground STAB with Bonemerang."
        },
        {
          "species": "Machoke",
          "why": "Victory Road (Lv. 44–48). Strong Fighting STAB with Revenge, Vital Throw, and Cross Chop (Lv. 46)."
        },
        {
          "species": "Primeape",
          "why": "Route 23 / Victory Road (Lv. 42). Fast Fighting-type with Cross Chop (Lv. 35)."
        }
      ],
      "unlocks": [
        "Indigo Plateau"
      ]
    },
    {
      "id": "f26",
      "title": "Indigo Plateau: The Elite Four",
      "summary": "Defeat Lorelei, Bruno, Agatha, and Lance back to back without returning to a Pokémon Center.",
      "areas": [
        "MAP_INDIGO_PLATEAU_EXTERIOR",
        "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
        "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
        "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
        "MAP_POKEMON_LEAGUE_LANCES_ROOM"
      ],
      "levelCap": 60,
      "steps": [
        "Stock up on **Full Restores**, **Max Potions**, **Revives**, and **Full Heals** at the Indigo Plateau Mart, finalize your movesets, and **save**.",
        "**Elite Four Lorelei** (Ice/Water): Dewgong Lv. 52, Cloyster Lv. 51, Slowbro Lv. 52, Jynx Lv. 54, Lapras Lv. 54.",
        "**Elite Four Bruno** (Fighting/Rock): Onix Lv. 51, Hitmonchan Lv. 53, Hitmonlee Lv. 53, Onix Lv. 54, Machamp Lv. 56.",
        "**Elite Four Agatha** (Ghost/Poison): Gengar Lv. 54, Golbat Lv. 54, Haunter Lv. 53, Arbok Lv. 56, Gengar Lv. 58.",
        "**Elite Four Lance** (Dragon/Flying): Gyarados Lv. 56, Dragonair Lv. 54, Dragonair Lv. 54, Aerodactyl Lv. 58, Dragonite Lv. 60.",
        "Heal between every room — there is no Pokémon Center until you finish the League."
      ],
      "tips": [
        "Electric and Fighting moves break Lorelei's team; watch out for Jynx's Lovely Kiss and Lapras's Confuse Ray.",
        "Water or Grass sweeps Bruno's Onix, while Psychic and Flying handle his Fighting-types.",
        "Psychic moves sweep Agatha cleanly (Ground only hits Arbok because Gengar and Haunter have Levitate and Golbat is Flying); keep Full Heals ready for Hypnosis and Toxic.",
        "Electric obliterates Lance's Gyarados, Water/Electric/Rock covers Aerodactyl, and **Ice Beam** destroys his Dragonair and Dragonite.",
        "Each Elite Four member carries Full Restores, so aim for clean knockouts once they dip into low HP."
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "name": "Elite Four Lorelei"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
          "name": "Elite Four Bruno"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "name": "Elite Four Agatha"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_LANCES_ROOM",
          "name": "Elite Four Lance"
        }
      ],
      "recommended": [
        {
          "species": "Zapdos",
          "why": "Power Plant static Lv. 50. Electric and Flying STAB devastate Lorelei, Bruno's Fighting-types, and Lance's Gyarados."
        },
        {
          "species": "Jolteon",
          "why": "Thunderstone on Celadon's Eevee. Fast Thunderbolt sweeper for Lorelei and Lance's Gyarados and Aerodactyl."
        },
        {
          "species": "Lapras",
          "why": "Silph Co. 7F gift. Ice Beam flattens Lance's Dragons and Surf sweeps Bruno's Onix."
        },
        {
          "species": "Kadabra",
          "why": "From Abra. Fast Psychic sweeps Bruno's Fighting-types and Agatha's Poison/Ghost team."
        }
      ],
      "unlocks": [
        "Champion battle"
      ]
    },
    {
      "id": "f27",
      "title": "The Champion",
      "summary": "Defeat your rival for the Pokémon League Championship and enter the Hall of Fame.",
      "areas": [
        "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM"
      ],
      "levelCap": 63,
      "steps": [
        "Heal your entire party after Lance and walk into the **Champion's Room**.",
        "Defeat your **Rival**: he leads with **Pidgeot** (Lv. 59), backed by **Alakazam** (Lv. 57) and **Rhydon** (Lv. 59), two of **Exeggutor**, **Gyarados**, and **Arcanine** (Lv. 59 and Lv. 61), and his **fully evolved starter** at **Lv. 63**.",
        "Celebrate your induction into the **Hall of Fame** and watch the credits roll.",
        "After the game saves and restarts in Pallet Town, check your Pokédex count to start the postgame."
      ],
      "tips": [
        "Alakazam is fast and hits hard with Psychic — a bulky physical attacker like Snorlax (with Body Slam or Shadow Ball) beats it reliably.",
        "Water and Ice moves cover Pidgeot, Rhydon, Exeggutor, and Arcanine, while Electric takes out Gyarados and Pidgeot.",
        "Knock out his lead Pidgeot quickly before it stalls with FeatherDance or forces switches with Whirlwind."
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "name": "Champion (Rival)"
        }
      ],
      "recommended": [
        {
          "species": "Lapras",
          "why": "Silph Co. 7F gift. Ice Beam handles Pidgeot and Exeggutor; Surf sweeps Rhydon and Arcanine."
        },
        {
          "species": "Zapdos",
          "why": "Power Plant static Lv. 50. Outspeeds and eliminates Pidgeot, Gyarados, and Exeggutor."
        },
        {
          "species": "Snorlax",
          "why": "Routes 12/16. Tanks Alakazam's Psychic and retaliates with physical attacks."
        },
        {
          "species": "Jolteon",
          "why": "From Celadon's Eevee. Fast Electric coverage against Pidgeot, Gyarados, and Blastoise."
        }
      ],
      "unlocks": [
        "Hall of Fame",
        "Post-game unlocked"
      ]
    }
  ],
  "postgame": [
    {
      "id": "p01",
      "title": "After the Credits: The National Pokédex",
      "summary": "Own at least 60 Kanto species to receive the National Pokédex from Professor Oak and unlock the rest of the Sevii Islands.",
      "areas": [
        "MAP_PALLET_TOWN",
        "MAP_VERMILION_CITY"
      ],
      "levelCap": 63,
      "steps": [
        "Check your Kanto Pokédex — you must **own at least 60 different species** to unlock the postgame storyline.",
        "If you are short of 60, evolve low-level catches, fish with the Good and Super Rods, or visit the Safari Zone and Celadon Game Corner until you hit 60.",
        "Visit **Professor Oak** in Pallet Town; he upgrades both your and your rival's Pokédex to the **National Pokédex**.",
        "Stop by **Daisy** in Pallet Town — after entering the Hall of Fame, she can groom one Pokémon at a time to raise its friendship.",
        "Head to **Vermilion Harbor** and take the Seagallop Ferry to **One Island** to speak with Celio."
      ],
      "tips": [
        "Before receiving the National Pokédex, any Pokémon that tries to evolve into a Johto species (such as Golbat into Crobat or Chansey into Blissey) automatically stops evolving.",
        "Two Island's Market now stocks **Lemonade** and **Moomoo Milk** after your Hall of Fame victory.",
        "Daisy's grooming boosts a Pokémon's friendship, which helps evolve Golbat into Crobat and Chansey into Blissey."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Ditto",
          "why": "Pokémon Mansion or Routes 13–15. Useful once you reach the two-Pokémon Day Care for breeding Eggs."
        },
        {
          "species": "Chansey",
          "why": "Safari Zone. Now eligible to evolve into Blissey by friendship with the National Pokédex."
        },
        {
          "species": "Snorlax",
          "why": "Routes 12/16. Bulky anchor for the tougher postgame trainers ahead."
        }
      ],
      "unlocks": [
        "National Pokédex",
        "Daisy's grooming"
      ]
    },
    {
      "id": "p02",
      "title": "Celio's Request: Mt. Ember & the Ruby",
      "summary": "Return to One Island with the National Pokédex, clear Team Rocket from Mt. Ember, and retrieve the Ruby for Celio.",
      "areas": [
        "MAP_ONE_ISLAND",
        "MAP_ONE_ISLAND_KINDLE_ROAD",
        "MAP_MT_EMBER_EXTERIOR",
        "MAP_MT_EMBER_SUMMIT_PATH_1F",
        "MAP_MT_EMBER_SUMMIT_PATH_2F",
        "MAP_MT_EMBER_SUMMIT_PATH_3F",
        "MAP_MT_EMBER_SUMMIT",
        "MAP_MT_EMBER_RUBY_PATH_1F",
        "MAP_MT_EMBER_RUBY_PATH_B1F",
        "MAP_MT_EMBER_RUBY_PATH_B2F",
        "MAP_MT_EMBER_RUBY_PATH_B3F",
        "MAP_MT_EMBER_RUBY_PATH_B4F",
        "MAP_MT_EMBER_RUBY_PATH_B5F"
      ],
      "levelCap": 50,
      "steps": [
        "Speak with **Celio** in the One Island Pokémon Center (requires the National Pokédex); he asks you to recover a gemstone on Mt. Ember.",
        "Surf up **Kindle Road** to **Mt. Ember** and defeat the two **Team Rocket Grunts** standing beside a newly opened cave on the east side — they accidentally reveal the first Rocket Warehouse password: **\"Goldeen need log\"**.",
        "Enter the **Ruby Path** with **Strength** and **Rock Smash**, solve the boulder puzzles down to **B5F**, and take the **Ruby**.",
        "Climb the Summit Path to catch **Moltres** (Lv. 50) if you have not already.",
        "Bring the Ruby back to **Celio**: he replaces your Tri-Pass with the **Rainbow Pass**, unlocking **Islands Four through Seven**."
      ],
      "tips": [
        "**Slugma** (and **Magcargo** via Rock Smash on B3F) can be caught inside the Ruby Path; **Magmar** is LeafGreen-only on Mt. Ember's exterior.",
        "Note that Flame Body and Magma Armor do not halve Egg-hatching steps in FireRed & LeafGreen (that effect started in Emerald).",
        "The Ember Spa on Kindle Road is a convenient free heal if the Ruby Path wears down your party."
      ],
      "bosses": [
        {
          "map": "MAP_MT_EMBER_EXTERIOR",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Moltres",
          "why": "Mt. Ember Summit static Lv. 50. Strong Fire/Flying special attacker that already knows Flamethrower."
        },
        {
          "species": "Slugma",
          "why": "Mt. Ember Ruby Path. Evolves into Magcargo at Lv. 38."
        },
        {
          "species": "Magmar",
          "why": "LeafGreen only, Mt. Ember exterior. High Special Attack Fire-type."
        },
        {
          "species": "Rapidash",
          "why": "Kindle Road / Mt. Ember. Fast Fire-type ready straight out of the tall grass."
        }
      ],
      "unlocks": [
        "Ruby",
        "Rainbow Pass",
        "Sevii Islands 4–7"
      ]
    },
    {
      "id": "p03",
      "title": "Four Island & Icefall Cave",
      "summary": "Visit Lorelei's home island, unlock Pokémon breeding, grab HM07 Waterfall, and help her clear Icefall Cave.",
      "areas": [
        "MAP_FOUR_ISLAND",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_ENTRANCE",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_1F",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_B1F",
        "MAP_FOUR_ISLAND_ICEFALL_CAVE_BACK"
      ],
      "levelCap": 38,
      "steps": [
        "Sail to **Four Island**, where your rival briefly greets you outside the Pokémon Center.",
        "Check out the **Pokémon Day Care** (holds **two Pokémon** at once for breeding Eggs) and the one-time **Body Slam** Move Tutor in House 1.",
        "Surf east into **Icefall Cave**; step once on each cracked ice tile (stepping twice drops you to B1F) to reach the ladder and pick up **HM07 Waterfall** on **1F**.",
        "Teach **Waterfall** and climb the waterfall inside the cave entrance to enter the **Back** cavern.",
        "Team up with **Lorelei** against the Team Rocket poachers and defeat the Rocket Grunt (Zubat Lv. 38, Zubat Lv. 38, Golbat Lv. 38); the grunts let slip that their warehouse is on Five Island."
      ],
      "tips": [
        "Icefall Cave has Johto catches: **Swinub** in both versions, **Delibird** in FireRed, and **Sneasel** in LeafGreen.",
        "**Wooper** (FireRed) and **Marill** (LeafGreen) appear while Surfing on Four Island and in Icefall Cave's entrance water.",
        "Wild **Lapras** can be found rarely while Surfing in the back cavern of Icefall Cave."
      ],
      "bosses": [
        {
          "map": "MAP_FOUR_ISLAND_ICEFALL_CAVE_BACK",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Sneasel",
          "why": "LeafGreen only, Icefall Cave. Fast Dark/Ice attacker for the National Dex."
        },
        {
          "species": "Delibird",
          "why": "FireRed only, Icefall Cave. Version-exclusive Ice/Flying catch."
        },
        {
          "species": "Swinub",
          "why": "Icefall Cave. Evolves into Piloswine at Lv. 33 with Ice/Ground typing."
        },
        {
          "species": "Lapras",
          "why": "Icefall Cave back cavern (Surfing, rare). Chance to catch extra Lapras."
        }
      ],
      "unlocks": [
        "HM07 Waterfall",
        "Four Island Day Care (breeding)"
      ]
    },
    {
      "id": "p05",
      "title": "Six Island: Dotted Hole & the Sapphire",
      "summary": "Explore Six Island's valleys and Pattern Bush, unlock the Dotted Hole, and track down the Sapphire.",
      "areas": [
        "MAP_SIX_ISLAND",
        "MAP_SIX_ISLAND_WATER_PATH",
        "MAP_SIX_ISLAND_RUIN_VALLEY",
        "MAP_SIX_ISLAND_GREEN_PATH",
        "MAP_SIX_ISLAND_OUTCAST_ISLAND",
        "MAP_SIX_ISLAND_PATTERN_BUSH",
        "MAP_SIX_ISLAND_ALTERING_CAVE",
        "MAP_SIX_ISLAND_DOTTED_HOLE_1F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B1F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B2F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B3F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_B4F",
        "MAP_SIX_ISLAND_DOTTED_HOLE_SAPPHIRE_ROOM"
      ],
      "levelCap": 50,
      "steps": [
        "Sail to **Six Island**, walk east onto **Water Path** (Surf south near the trainers to grab the **Dragon Scale**), and continue south into **Ruin Valley** (pick up the **Sun Stone**).",
        "Face the braille door at the **Dotted Hole** and use **Cut** to break it open.",
        "Drop down the holes in the braille order — **Up, Left, Right, Down** — to reach the **Sapphire Room**.",
        "Inspect the **Sapphire**: **Scientist Gideon** snatches it to sell to Team Rocket, accidentally giving away the second Warehouse password: **\"Yes, nah, Chansey\"**.",
        "Optional north detour: explore **Pattern Bush** for **Heracross**, Surf past **Green Path** to **Outcast Island** (battle the Team Rocket Grunt), and check **Altering Cave**."
      ],
      "tips": [
        "**Heracross** in Pattern Bush is a powerhouse Bug/Fighting attacker (learns Brick Break at Lv. 23 and Megahorn at Lv. 53).",
        "Ruin Valley holds **Natu**, **Yanma**, and **Wobbuffet** in both versions, plus **Wooper** (FireRed) and **Marill** (LeafGreen).",
        "In normal gameplay without Mystery Gift distributions, Altering Cave only spawns Zubat.",
        "Show a record-size Heracross to the woman on Water Path to earn a Nest Ball."
      ],
      "bosses": [
        {
          "map": "MAP_SIX_ISLAND_OUTCAST_ISLAND",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Heracross",
          "why": "Pattern Bush (Lv. 15–30). High Attack with Brick Break and Megahorn (Lv. 53)."
        },
        {
          "species": "Yanma",
          "why": "Ruin Valley. Fast Bug/Flying catch with Speed Boost."
        },
        {
          "species": "Natu",
          "why": "Ruin Valley. Psychic/Flying that evolves into Xatu at Lv. 25."
        },
        {
          "species": "Wobbuffet",
          "why": "Ruin Valley. Shadow Tag traps opponents while Counter and Mirror Coat punish attacks."
        }
      ],
      "unlocks": [
        "Second Rocket Warehouse password",
        "Sun Stone",
        "Dragon Scale"
      ]
    },
    {
      "id": "p04",
      "title": "Five Island & the Lost Cave",
      "summary": "Claim a Togepi Egg in the Water Labyrinth, grab TM42 Facade at Memorial Pillar, and rescue Lady Selphy from Lost Cave.",
      "areas": [
        "MAP_FIVE_ISLAND",
        "MAP_FIVE_ISLAND_WATER_LABYRINTH",
        "MAP_FIVE_ISLAND_MEADOW",
        "MAP_FIVE_ISLAND_RESORT_GORGEOUS",
        "MAP_FIVE_ISLAND_MEMORIAL_PILLAR",
        "MAP_FIVE_ISLAND_LOST_CAVE_ENTRANCE",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM1",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM2",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM3",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM4",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM5",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM6",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM7",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM8",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM9",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM10",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM11",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM12",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM13",
        "MAP_FIVE_ISLAND_LOST_CAVE_ROOM14"
      ],
      "levelCap": 50,
      "steps": [
        "Sail to **Five Island**; Surf north into the **Water Labyrinth** and talk to the Gentleman on the small island with a max-friendship lead Pokémon and an empty party slot to receive a **Togepi Egg**.",
        "Continue east to **Resort Gorgeous** and Surf into the **Lost Cave**.",
        "Follow the correct exits through Lost Cave (**Right, Up, Down, Down, Right, Left, Down, Right, Up**) to find **Lady Selphy**, defeat her two Lv. 49 Persian, and escort her back to her house.",
        "Surf south from **Five Isle Meadow** to the **Memorial Pillar**, pick up the **Metal Coat**, and leave a **Lemonade** at the Onix memorial to receive **TM42 Facade**.",
        "Clear the Team Rocket Grunts in Five Isle Meadow on your way to the Rocket Warehouse."
      ],
      "tips": [
        "**Murkrow** is FireRed-only and **Misdreavus** is LeafGreen-only inside Lost Cave; Misdreavus learns **Mean Look** at Lv. 23.",
        "Check Lost Cave's dead-end side rooms for a **Silk Scarf**, **Sea Incense**, and **Lax Incense** (used for breeding Azurill and Wynaut).",
        "After rescuing Selphy, return to her house and show her the Pokémon she requests to receive Luxury Balls and valuable treasures like Nuggets and Pearls.",
        "**Hoppip** and **Sentret** appear around Five Island, while Super Rod fishing catches **Qwilfish** (FireRed) and **Remoraid** (LeafGreen)."
      ],
      "bosses": [
        {
          "map": "MAP_FIVE_ISLAND_MEADOW",
          "name": "Team Rocket Grunt"
        }
      ],
      "recommended": [
        {
          "species": "Murkrow",
          "why": "FireRed only, Lost Cave. Dark/Flying with Taunt (Lv. 40) and Mean Look (Lv. 48)."
        },
        {
          "species": "Misdreavus",
          "why": "LeafGreen only, Lost Cave. Learns Mean Look at Lv. 23 for trapping fleeing Pokémon."
        },
        {
          "species": "Hoppip",
          "why": "Five Island water and meadow. Fast utility Grass/Flying with Sleep Powder and Leech Seed."
        },
        {
          "species": "Qwilfish",
          "why": "FireRed only, Super Rod around Five Island."
        }
      ],
      "unlocks": [
        "Togepi Egg",
        "TM42 Facade",
        "Metal Coat",
        "Lost Cave items"
      ]
    },
    {
      "id": "p06",
      "title": "Rocket Warehouse & the Network Machine",
      "summary": "Enter the Rocket Warehouse with both passwords, recover the Sapphire from Gideon, and power up Celio's Network Machine.",
      "areas": [
        "MAP_FIVE_ISLAND_MEADOW",
        "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
        "MAP_ONE_ISLAND"
      ],
      "levelCap": 55,
      "steps": [
        "Approach the **Rocket Warehouse** door in Five Isle Meadow and enter both passwords (**\"Goldeen need log\"** and **\"Yes, nah, Chansey\"**).",
        "Navigate the spin-tile maze inside to collect **TM36 Sludge Bomb** and the **Up-grade**.",
        "Defeat the Rocket Grunts and both **Team Rocket Admins** (Muk Lv. 52, Arbok Lv. 53, Vileplume Lv. 54; and Golbat Lv. 53, Weezing Lv. 54, Houndoom Lv. 55).",
        "Defeat **Scientist Gideon** (Voltorb, Electrode, Magnemite, Magneton, and Porygon, all Lv. 46) to reclaim the **Sapphire**.",
        "Sail back to **One Island** and hand the Sapphire to **Celio** to complete the **Network Machine**."
      ],
      "tips": [
        "Finishing the Network Machine unlocks **four major milestones**: trading with Ruby, Sapphire, Emerald, Colosseum, and XD; the guard outside **Cerulean Cave** leaves; one **roaming Legendary Beast** begins wandering Kanto; and Lorelei returns to Indigo Plateau for the **upgraded Pokémon League rematch**.",
        "Two Island's Market also adds **Repeat Balls**, **Timer Balls**, and **Lava Cookies** once the Network Machine is running.",
        "Psychic and Water moves handle almost every threat fielded by the two Rocket Admins."
      ],
      "bosses": [
        {
          "map": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "name": "Team Rocket Admin"
        },
        {
          "map": "MAP_FIVE_ISLAND_ROCKET_WAREHOUSE",
          "name": "Scientist Gideon"
        }
      ],
      "recommended": [
        {
          "species": "Kadabra",
          "why": "From Abra. Psychic sweeps Muk, Arbok, Vileplume, Golbat, and Weezing."
        },
        {
          "species": "Slowbro",
          "why": "LeafGreen only, Seafoam / Cape Brink. Bulky Water/Psychic answer to Houndoom and the Poison-types."
        },
        {
          "species": "Golduck",
          "why": "FireRed only, Seafoam / Cape Brink. Fast Surf for Houndoom."
        },
        {
          "species": "Lapras",
          "why": "Silph Co. gift. Surf and Ice Beam handle Houndoom, Golbat, and Vileplume."
        }
      ],
      "unlocks": [
        "Sapphire delivered",
        "Hoenn/Orre link trading",
        "Cerulean Cave open",
        "Roaming Legendary Beast",
        "Elite Four rematch"
      ]
    },
    {
      "id": "p07",
      "title": "Seven Island: Trainer Tower, Sevault Canyon & Tanoby Ruins",
      "summary": "Challenge Trainer Tower, trek down Sevault Canyon for Larvitar and Skarmory, and open the Tanoby Chambers for Unown.",
      "areas": [
        "MAP_SEVEN_ISLAND",
        "MAP_SEVEN_ISLAND_TRAINER_TOWER",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON_ENTRANCE",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON",
        "MAP_SEVEN_ISLAND_SEVAULT_CANYON_TANOBY_KEY",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_MONEAN_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_LIPTOO_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_WEEPTH_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_DILFORD_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_SCUFIB_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_RIXY_CHAMBER",
        "MAP_SEVEN_ISLAND_TANOBY_RUINS_VIAPOIS_CHAMBER"
      ],
      "levelCap": 52,
      "steps": [
        "Sail to **Seven Island** and optionally visit the one-time **Swords Dance** Move Tutor on the west side of town.",
        "Head north to **Trainer Tower** and take on its four 8-floor timed challenges (Single, Double, Knockout, and Mixed) — clearing each mode awards a rare evolution item (**Up-grade**, **Dragon Scale**, **Metal Coat**, or **King's Rock**).",
        "Travel south through **Sevault Canyon Entrance** into **Sevault Canyon**, battling high-level trainers (the house mid-canyon offers free Chansey-Dance healing and a **Lucky Punch**, and a **King's Rock** sits in the canyon).",
        "Enter the **Tanoby Key** cavern at the south end and push the seven boulders onto the floor switches with **Strength** to unlock the ruins.",
        "Surf south across **Tanoby Ruins** to visit the seven **Tanoby Chambers**, where all 28 forms of **Unown** can now be caught."
      ],
      "tips": [
        "**Larvitar** (evolves into Pupitar at Lv. 30 and Tyranitar at Lv. 55) and **Phanpy** appear in Sevault Canyon in both versions.",
        "**Skarmory** is FireRed-only in Sevault Canyon, while **Mantine** is LeafGreen-only Surfing in the waters around Trainer Tower and Tanoby Ruins.",
        "Trainer Tower opponents scale to your highest-level party member and do not award EXP or prize money."
      ],
      "bosses": [
        {
          "map": "MAP_SEVEN_ISLAND_SEVAULT_CANYON",
          "name": "Cooltrainer Leroy"
        }
      ],
      "recommended": [
        {
          "species": "Larvitar",
          "why": "Sevault Canyon (Lv. 15–20). Trains into Tyranitar at Lv. 55, one of the strongest Pokémon available."
        },
        {
          "species": "Skarmory",
          "why": "FireRed only, Sevault Canyon (Lv. 30). Steel/Flying physical wall."
        },
        {
          "species": "Phanpy",
          "why": "Sevault Canyon. Evolves into Donphan at Lv. 25."
        },
        {
          "species": "Mantine",
          "why": "LeafGreen only, Surfing near Trainer Tower and Tanoby Ruins."
        }
      ],
      "unlocks": [
        "Trainer Tower prizes",
        "Tanoby Chambers (Unown)"
      ]
    },
    {
      "id": "p08",
      "title": "Cerulean Cave & Mewtwo",
      "summary": "Brave the high-level labyrinth north of Cerulean City and capture Mewtwo.",
      "areas": [
        "MAP_CERULEAN_CITY",
        "MAP_CERULEAN_CAVE_1F",
        "MAP_CERULEAN_CAVE_2F",
        "MAP_CERULEAN_CAVE_B1F"
      ],
      "levelCap": 70,
      "steps": [
        "Walk north from Cerulean City onto Route 24 and **Surf** west and south down the river to **Cerulean Cave** (the guard is gone once the Sapphire is delivered to Celio).",
        "Bring **Surf**, **Rock Smash**, **Max Repels**, and plenty of **Ultra Balls**, then work through 1F -> 2F -> 1F -> **B1F**.",
        "Walk up to **Mewtwo** (Lv. 70) on B1F, **save**, and start the battle.",
        "Weaken it carefully, inflict sleep or paralysis, and throw Ultra Balls — or use your **Master Ball**."
      ],
      "tips": [
        "**Save right in front of Mewtwo** — it never respawns if knocked out.",
        "Mewtwo knows Recover, Psychic, Swift, and Safeguard; putting it to sleep with Parasect's Spore or Snorlax's Yawn stops it from healing.",
        "Cerulean Cave also offers high-level Ditto, Wobbuffet, Kadabra, Magneton, and Electrode (Lv. 46–67) for leveling and Pokédex completion."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Parasect",
          "why": "Evolve a Mt. Moon Paras (or catch one in Safari Zone / Cerulean Cave). Spore has 100% accuracy to keep Mewtwo asleep."
        },
        {
          "species": "Snorlax",
          "why": "Routes 12/16. Tanks Mewtwo's Psychic and can weaken it with Body Slam or put it to sleep with Yawn."
        },
        {
          "species": "Wobbuffet",
          "why": "Cerulean Cave or Ruin Valley. Bulky Mirror Coat user if you need safe chip damage."
        },
        {
          "species": "Ditto",
          "why": "Cerulean Cave (Lv. 52–67). Easy high-level catch for your breeding box."
        }
      ],
      "unlocks": [
        "Mewtwo"
      ]
    },
    {
      "id": "p09",
      "title": "Legendary Birds & the Roaming Beast",
      "summary": "Catch any remaining Legendary Birds and track down your save file's roaming Legendary Beast across Kanto.",
      "areas": [
        "MAP_ROUTE10",
        "MAP_POWER_PLANT",
        "MAP_SEAFOAM_ISLANDS_B4F",
        "MAP_MT_EMBER_SUMMIT"
      ],
      "levelCap": 50,
      "steps": [
        "Catch any of the three static Lv. 50 Legendary Birds you left for later (**save** before each!): **Zapdos** in the **Power Plant** (Surf from Route 10), **Articuno** on **Seafoam Islands B4F**, and **Moltres** atop **Mt. Ember Summit**.",
        "Track down the single Lv. 50 **roaming Legendary Beast** released across Kanto once Celio's Network Machine is active: **Raikou** if you chose Squirtle, **Entei** if you chose Bulbasaur, or **Suicune** if you chose Charmander.",
        "To trigger the first encounter, put a Lv. 49 Pokémon at the head of your party, spray **Max Repels**, and repeatedly step between a Kanto route (such as Route 7) and a gatehouse, checking the grass each time.",
        "Once it appears in your Pokédex, track its current route via the **Area** map (remembering that Flying or changing routes makes it move) and catch it."
      ],
      "tips": [
        "**Critical Roar bug warning**: in official FireRed & LeafGreen, if wild **Raikou** or **Entei** uses **Roar** to end the battle, it vanishes permanently from your save file. Use your **Master Ball**, or bring a faster Pokémon with Sleep/Taunt or the Soundproof ability.",
        "**None** of the Legendary Birds or the roaming beast respawn if knocked out — always save beforehand.",
        "Mean Look (Misdreavus/Murkrow), Block (Snorlax), or Shadow Tag (Wobbuffet) stops Suicune from fleeing, though Raikou and Entei can still Roar out of Mean Look.",
        "Two additional legendary islands — **Navel Rock** (Ho-Oh and Lugia, MysticTicket) and **Birth Island** (Deoxys, AuroraTicket) — each require a Nintendo distribution event ticket and cannot be reached in normal gameplay."
      ],
      "bosses": [],
      "recommended": [
        {
          "species": "Misdreavus",
          "why": "LeafGreen only, Lost Cave. Mean Look (Lv. 23) traps Suicune so it cannot flee."
        },
        {
          "species": "Murkrow",
          "why": "FireRed only, Lost Cave. Taunt (Lv. 40) stops Roar, and Mean Look (Lv. 48) prevents fleeing."
        },
        {
          "species": "Snorlax",
          "why": "Routes 12/16. Block (Lv. 41) traps roamers and Yawn puts legendaries to sleep."
        },
        {
          "species": "Parasect",
          "why": "From Paras. Spore reliably keeps the three Legendary Birds asleep while you throw Ultra Balls."
        }
      ],
      "unlocks": [
        "Zapdos",
        "Articuno",
        "Moltres",
        "Raikou / Entei / Suicune"
      ]
    },
    {
      "id": "p12",
      "title": "Pokémon League Rematch",
      "summary": "Return to Indigo Plateau after completing Celio's Network Machine to battle the upgraded Elite Four and Champion.",
      "areas": [
        "MAP_INDIGO_PLATEAU_EXTERIOR",
        "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
        "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
        "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
        "MAP_POKEMON_LEAGUE_LANCES_ROOM",
        "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM"
      ],
      "levelCap": 75,
      "steps": [
        "After delivering the Sapphire to Celio, Lorelei returns to **Indigo Plateau** and every League opponent upgrades to a Lv. 63–75 team with Johto additions. Stock up on Full Restores and Revives, then **save**.",
        "**Elite Four Lorelei (Rematch)**: Dewgong Lv. 64, Cloyster Lv. 63, Piloswine Lv. 63, Jynx Lv. 66, Lapras Lv. 66.",
        "**Elite Four Bruno (Rematch)**: Steelix Lv. 65, Hitmonchan Lv. 65, Hitmonlee Lv. 65, Steelix Lv. 66, Machamp Lv. 68.",
        "**Elite Four Agatha (Rematch)**: Gengar Lv. 66, Crobat Lv. 66, Misdreavus Lv. 65, Arbok Lv. 68, Gengar Lv. 70.",
        "**Elite Four Lance (Rematch)**: Gyarados Lv. 68, Dragonite Lv. 66, Kingdra Lv. 66, Aerodactyl Lv. 70, Dragonite Lv. 72.",
        "**Champion Rival (Rematch)**: Heracross Lv. 72, Alakazam Lv. 73, Tyranitar Lv. 72, two of Exeggutor/Gyarados/Arcanine at Lv. 73, and his starter at Lv. 75."
      ],
      "tips": [
        "Switch each boss card below to its **Rematch** tab to inspect the exact postgame movesets and levels.",
        "Bring Water or Fighting moves for Bruno's two Steelix and the Champion's Tyranitar, Fire or Flying for Heracross, and strong neutral or Dragon attacks for Lance's Kingdra (weak only to Dragon).",
        "To train toward Lv. 70+, use the **VS Seeker** on Sevault Canyon's Cooltrainers and Rangers (Seven Island) or the Crush Kin and Black Belts on Kindle Road (One Island).",
        "As a reminder, **Navel Rock** (Ho-Oh and Lugia) and **Birth Island** (Deoxys) require a Nintendo distribution event ticket and are not reachable without one."
      ],
      "bosses": [
        {
          "map": "MAP_POKEMON_LEAGUE_LORELEIS_ROOM",
          "name": "Elite Four Lorelei"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_BRUNOS_ROOM",
          "name": "Elite Four Bruno"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_AGATHAS_ROOM",
          "name": "Elite Four Agatha"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_LANCES_ROOM",
          "name": "Elite Four Lance"
        },
        {
          "map": "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM",
          "name": "Champion (Rival)"
        }
      ],
      "recommended": [
        {
          "species": "Tyranitar",
          "why": "Evolve a Sevault Canyon Larvitar at Lv. 55. Bulky Rock/Dark sweeper for Agatha and the Champion's Alakazam."
        },
        {
          "species": "Heracross",
          "why": "Pattern Bush. Brick Break and Megahorn shred Lorelei, Bruno's Steelix, and the Champion's Tyranitar, Alakazam, and Exeggutor."
        },
        {
          "species": "Lapras",
          "why": "Silph Co. gift. Ice Beam still dominates Lance's two Dragonite and Surf beats Bruno's Steelix."
        },
        {
          "species": "Mewtwo",
          "why": "Cerulean Cave B1F static Lv. 70. Unmatched Speed and Special Attack with Psychic, Thunderbolt, and Ice Beam."
        }
      ],
      "unlocks": [
        "League Rematch Hall of Fame"
      ]
    }
  ]
};
