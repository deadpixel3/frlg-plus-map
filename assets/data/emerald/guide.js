window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["emerald"] = window.GAME_DATA["emerald"] || {}; window.GAME_DATA["emerald"].guide = {
 "title": "Emerald Essence Walkthrough",
 "intro": "Emerald Essence is a Pokémon Emerald ROM hack that keeps the original story, Gyms and stats intact while making every Ruby, Sapphire and Emerald Pokémon obtainable in one cartridge. Each chapter follows the story in the same order as Bulbapedia's Emerald walkthrough, with the areas, a level target for the next big fight and the catches this hack's encounter tables offer. Things that work differently in Essence are marked **Essence change**. Tap an area to jump to it on the map.",
 "chapters": [
  {
   "id": "e01",
   "title": "Littleroot Town & Route 101",
   "summary": "Move into Littleroot, meet your neighbour and save Professor Birch on Route 101.",
   "areas": [
    "MAP_LITTLEROOT_TOWN",
    "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
    "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_2F",
    "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F",
    "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_2F",
    "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
    "MAP_ROUTE101"
   ],
   "levelCap": 5,
   "steps": [
    "You arrive in the back of the moving truck. Follow Mom inside, go upstairs and set the clock in your room.",
    "Back downstairs, Mom calls you to the TV: it is showing Dad's Gym in Petalburg City. She suggests visiting your new neighbour, Professor Birch.",
    "Visit the house next door: meet Birch's wife, then go upstairs and look at the item on the floor. Your neighbour (May or Brendan) walks in, introduces themselves and leaves to help Birch.",
    "Head north toward **Route 101**, where Professor Birch is being chased by a wild Zigzagoon. Take a Poké Ball from his Bag (**Treecko**, **Torchic** or **Mudkip**) and drive the Zigzagoon off.",
    "At the lab, Birch lets you keep the Pokémon and tells you to find your neighbour on **Route 103**. Mom heals your party at home whenever you need it."
   ],
   "tips": [
    "You have no Poké Balls yet, so wild Pokémon can be battled but not caught.",
    "Route 101 only has Wurmple, Poochyena and Zigzagoon at levels 2-3, so this is the safest place to grind your first couple of levels.",
    "**Essence change:** you already wear the **Running Shoes** from the start (hold B to run)."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Mudkip",
     "why": "Easiest early run: Water hits Roxanne and Flannery, and Marshtomp gains Ground typing to wall Wattson."
    },
    {
     "species": "Treecko",
     "why": "Fast Grass attacker that crushes Roxanne's rocks; needs help against Brawly and Flannery."
    },
    {
     "species": "Torchic",
     "why": "Becomes a Fire/Fighting powerhouse at Combusken; struggles a little against Roxanne."
    }
   ],
   "unlocks": [
    "Starter Pokémon"
   ]
  },
  {
   "id": "e02",
   "title": "Oldale Town & Route 103",
   "summary": "Reach Oldale, beat your neighbour in the first rival battle and receive the Pokédex.",
   "areas": [
    "MAP_OLDALE_TOWN",
    "MAP_OLDALE_TOWN_POKEMON_CENTER_1F",
    "MAP_OLDALE_TOWN_MART",
    "MAP_OLDALE_TOWN_HOUSE1",
    "MAP_OLDALE_TOWN_HOUSE2",
    "MAP_ROUTE103",
    "MAP_ROUTE101",
    "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB"
   ],
   "levelCap": 5,
   "steps": [
    "Go north through Route 101 into **Oldale Town**. The Poké Mart clerk walks you to the shop and gives you a free **Potion**.",
    "The west exit to Route 102 is blocked by a man sketching footprints, so go north to **Route 103**.",
    "Your neighbour challenges you to the first rival battle. Their Lv. 5 starter always has the type advantage over yours, so use Potions if needed.",
    "Follow them back to Birch's lab: Birch gives you the **Pokédex** and your rival gives you five **Poké Balls**.",
    "Outside, Mom tries to give you the Running Shoes; in Essence you already have them, so she is just surprised.",
    "Back in Oldale the sketcher has moved, so head west onto Route 102."
   ],
   "tips": [
    "Wingull shows up on Route 103 grass (20%) and knows Water Gun from level 1, a handy early Water type.",
    "Route 103's water is full of Tentacool and Wingull with rare Pelipper, but you cannot surf yet.",
    "Zigzagoon's Pickup ability collects free items while it sits in your party."
   ],
   "bosses": [
    {
     "map": "MAP_ROUTE103",
     "name": "Brendan"
    }
   ],
   "recommended": [
    {
     "species": "Wingull",
     "why": "Water Gun from level 1 gives you early type coverage; Route 103 grass."
    },
    {
     "species": "Zigzagoon",
     "why": "Headbutt at level 9 and Pickup for free items; Route 101 or 103."
    },
    {
     "species": "Poochyena",
     "why": "Learns Bite at 13 and evolves at 18; common on Routes 101 and 103."
    }
   ]
  },
  {
   "id": "e03",
   "title": "Route 102 & Petalburg City",
   "summary": "Cross Route 102, meet your father Norman and help Wally catch his first Pokémon.",
   "areas": [
    "MAP_ROUTE102",
    "MAP_PETALBURG_CITY",
    "MAP_PETALBURG_CITY_GYM",
    "MAP_PETALBURG_CITY_WALLYS_HOUSE",
    "MAP_PETALBURG_CITY_POKEMON_CENTER_1F",
    "MAP_PETALBURG_CITY_MART",
    "MAP_PETALBURG_CITY_HOUSE1",
    "MAP_PETALBURG_CITY_HOUSE2"
   ],
   "levelCap": 9,
   "steps": [
    "Cross **Route 102**, battling its trainers. Two Berry trees grow in the soft soil on the north side.",
    "In **Petalburg City**, visit the Gym to meet your father, **Norman**.",
    "**Wally** walks in and asks for help catching a Pokémon. Norman lends him a Zigzagoon and a Poké Ball; follow Wally to Route 102, where he catches a **Ralts**.",
    "Back at the Gym, Norman tells you to challenge **Roxanne** in Rustboro first. He will only battle you once you have four Badges.",
    "At the west edge of town a man in sunglasses stops you, sizes you up and leaves for Route 104. Follow him west."
   ],
   "tips": [
    "Ralts is only a 4% encounter on Route 102 but is well worth the hunt: Gardevoir is one of the strongest Pokémon you can raise.",
    "Lotad and Seedot also live here; both evolve at 14 and branch into Ludicolo or Shiftry later with stones.",
    "Petalburg's pond is 100% Marill once you have Surf."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Ralts",
     "why": "Learns Confusion at 6 and grows into Gardevoir; 4% on Route 102."
    },
    {
     "species": "Lotad",
     "why": "Water/Grass typing: Absorb (learned at 7) is super effective against Roxanne's Rock/Ground Geodude and her Rock-type Nosepass; Route 102."
    },
    {
     "species": "Seedot",
     "why": "Evolves into Nuzleaf at 14 and Shiftry with a Leaf Stone; Route 102."
    }
   ]
  },
  {
   "id": "e04",
   "title": "Route 104 & Petalburg Woods",
   "summary": "Follow the beach to Petalburg Woods and chase off your first Team Aqua Grunt.",
   "areas": [
    "MAP_ROUTE104",
    "MAP_ROUTE104_MR_BRINEYS_HOUSE",
    "MAP_PETALBURG_WOODS",
    "MAP_ROUTE104_PRETTY_PETAL_FLOWER_SHOP"
   ],
   "levelCap": 9,
   "steps": [
    "Walk north along the beach of south **Route 104**, past Mr. Briney's cottage, into **Petalburg Woods**.",
    "Deep in the woods you meet a Devon researcher looking for Shroomish, and a **Team Aqua Grunt** ambushes him. Beat the Grunt (level 9 Poochyena); the researcher gives you a **Great Ball** and runs off to Rustboro.",
    "A girl in the woods gives you a **Miracle Seed**. Exit north onto north Route 104.",
    "In the **Pretty Petal Flower Shop**, the middle sister gives you the **Wailmer Pail** and the youngest sister hands out a Berry every day.",
    "Get **TM09 Bullet Seed** on north Route 104, then cross the bridge north to Rustboro City."
   ],
   "tips": [
    "Shroomish (15% in the woods) knows Absorb from level 1 and makes Roxanne trivial.",
    "Marill walks the grass of Route 104 (20%) and evolves into Azumarill at 18; look for one with Huge Power, one of its two possible abilities.",
    "Slakoth is a 5% find in Petalburg Woods; it is slow to train but Slaking hits incredibly hard."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Shroomish",
     "why": "Absorb from level 1 and Mega Drain at 16 make it the best Roxanne counter; Petalburg Woods."
    },
    {
     "species": "Marill",
     "why": "Water Gun at 10 and an Azumarill evolution at 18; Route 104 grass."
    },
    {
     "species": "Taillow",
     "why": "Fast Flying type with Wing Attack at 13 for Brawly later; Route 104 and the woods."
    }
   ]
  },
  {
   "id": "e05",
   "title": "Rustboro City & Roxanne",
   "summary": "Get HM01 Cut, meet Scott and earn the Stone Badge from Roxanne.",
   "areas": [
    "MAP_RUSTBORO_CITY",
    "MAP_RUSTBORO_CITY_GYM",
    "MAP_RUSTBORO_CITY_POKEMON_SCHOOL",
    "MAP_RUSTBORO_CITY_CUTTERS_HOUSE",
    "MAP_RUSTBORO_CITY_POKEMON_CENTER_1F",
    "MAP_RUSTBORO_CITY_MART",
    "MAP_RUSTBORO_CITY_FLAT2_2F"
   ],
   "levelCap": 15,
   "steps": [
    "Visit the **Cutter's House** next to the Pokémon Center: he no longer needs **HM01 Cut** and gives it to you.",
    "In the **Pokémon Trainer's School**, the teacher gives you a **Quick Claw**. The man in sunglasses is here too: he introduces himself as **Scott** and tells you to teach a Pokémon Cut.",
    "Pick up the **Premier Ball** from the girl on 2F of the apartment building.",
    "In the Gym, the trainers (Youngster Josh, Youngster Tommy and Hiker Marc, all Geodude users) are optional experience before the leader.",
    "Challenge **Leader Roxanne**: two level 12 Geodude and a level 15 Nosepass that uses Rock Tomb.",
    "Win the **Stone Badge** (Cut works outside battle) and **TM39 Rock Tomb**.",
    "As you leave, a Team Aqua Grunt runs out of Devon Corp. with stolen goods; the researcher loses him at the east exit to Route 116."
   ],
   "tips": [
    "Water and Grass moves dominate this fight; Fighting moves also work well on Geodude.",
    "If you picked Torchic, an Absorb user like Shroomish or a Water Gun Marill carries this Gym.",
    "Nosepass may have Sturdy, but in this generation Sturdy only blocks one-hit KO moves like Fissure; a strong Water or Grass hit can still take it out from full HP."
   ],
   "bosses": [
    {
     "map": "MAP_RUSTBORO_CITY_GYM",
     "name": "Roxanne"
    }
   ],
   "recommended": [
    {
     "species": "Shroomish",
     "why": "Absorb and Mega Drain hit every Rock/Ground Pokémon here super effectively; Petalburg Woods."
    },
    {
     "species": "Lotad",
     "why": "Water/Grass typing makes Absorb (learned at 7) super effective on both Geodude and Nosepass; Route 102."
    },
    {
     "species": "Marill",
     "why": "Water Gun at level 10 deals heavy damage to Geodude; Route 104."
    },
    {
     "species": "Wingull",
     "why": "Water Gun from level 1; easy to catch on Route 103 or 104."
    }
   ],
   "unlocks": [
    "Stone Badge",
    "TM39 Rock Tomb",
    "HM01 Cut"
   ]
  },
  {
   "id": "e06",
   "title": "Route 116, Rusturf Tunnel & the Devon Goods",
   "summary": "Chase Team Aqua into Rusturf Tunnel, return the Devon Goods and get the PokéNav from Mr. Stone.",
   "areas": [
    "MAP_ROUTE116",
    "MAP_ROUTE116_TUNNELERS_REST_HOUSE",
    "MAP_RUSTURF_TUNNEL",
    "MAP_RUSTBORO_CITY",
    "MAP_RUSTBORO_CITY_DEVON_CORP_1F",
    "MAP_RUSTBORO_CITY_DEVON_CORP_2F",
    "MAP_RUSTBORO_CITY_DEVON_CORP_3F"
   ],
   "levelCap": 15,
   "steps": [
    "Follow the thief east along **Route 116**. At the **Rusturf Tunnel** entrance, Mr. Briney tells you the Grunt also took his Wingull, **Peeko**.",
    "Inside the tunnel, beat the Grunt (level 11 Poochyena). He gives back the **Devon Goods** and runs, and Mr. Briney takes Peeko home to his cottage.",
    "In Rustboro, the Devon researcher gives you a **Great Ball** and takes you to **Devon Corp. 3F**. The president, **Mr. Stone**, gives you the **PokéNav** and asks you to deliver a **Letter** to Steven in Dewford Town and the Devon Goods to Captain Stern in Slateport.",
    "As you leave the building, a Devon scientist adds Match Call to your PokéNav.",
    "Your rival is waiting outside the Poké Mart and offers an optional battle: a level 13 partner (Wingull, Lotad, or Torkoal/Slugma depending on your starter) and their level 15 starter.",
    "Go back to **Mr. Briney's cottage** on Route 104: he offers to sail you to Dewford."
   ],
   "tips": [
    "Route 116 holds Abra (10%), Nincada (20%), Whismur and a rare Skitty (2%).",
    "Evolve Nincada at 20 with an empty party slot to also get Shedinja (no spare Poké Ball needed in this generation).",
    "Rusturf Tunnel is nothing but Whismur, which becomes the bulky Exploud."
   ],
   "bosses": [
    {
     "map": "MAP_RUSTBORO_CITY",
     "name": "Brendan"
    }
   ],
   "recommended": [
    {
     "species": "Taillow",
     "why": "Wing Attack at 13 punishes a Treecko-line rival and Wingull cannot resist it; Route 104."
    },
    {
     "species": "Shroomish",
     "why": "Stun Spore and Leech Seed wear down either rival starter safely; Petalburg Woods."
    },
    {
     "species": "Whismur",
     "why": "High HP Normal type that soaks hits; fills Rusturf Tunnel."
    }
   ],
   "unlocks": [
    "PokéNav"
   ]
  },
  {
   "id": "e07",
   "title": "Dewford Town & Brawly",
   "summary": "Sail to Dewford, get the Old Rod and win the Knuckle Badge in the dark Dewford Gym.",
   "areas": [
    "MAP_ROUTE104_MR_BRINEYS_HOUSE",
    "MAP_ROUTE105",
    "MAP_ROUTE106",
    "MAP_DEWFORD_TOWN",
    "MAP_DEWFORD_TOWN_POKEMON_CENTER_1F",
    "MAP_DEWFORD_TOWN_HOUSE1",
    "MAP_DEWFORD_TOWN_HOUSE2",
    "MAP_DEWFORD_TOWN_GYM"
   ],
   "levelCap": 19,
   "steps": [
    "Talk to **Mr. Briney** in his cottage and he sails you to Dewford Town. On the way Dad calls you on the PokéNav.",
    "In **Dewford Town**, talk to the fisherman outside the Gym and answer his question to get the **Old Rod**.",
    "In the house by the pier you get a **Silk Scarf**.",
    "Dewford Hall, north of the Pokémon Center, is where the town's trendy phrase spreads; the boy outside lets you change it.",
    "The Gym is dark and lights up a little more for every trainer you beat.",
    "Face **Leader Brawly**: level 16 Machop and Meditite, then a level 19 Makuhita; all three can use Bulk Up.",
    "Win the **Knuckle Badge** (Pokémon up to Lv. 30 obey you, Flash works outside battle) and **TM08 Bulk Up**."
   ],
   "tips": [
    "Flying moves (Taillow, Wingull) and Psychic moves (Ralts) hit all three of Brawly's Pokémon super effectively.",
    "Machop and Makuhita have Guts, which raises their Attack when they have a status condition, so poisoning or burning them backfires.",
    "Meditite sets up Reflect and Light Screen and carries Focus Punch: hit it every turn so the punch fails. It is part Psychic, so Ghost moves hit it super effectively."
   ],
   "bosses": [
    {
     "map": "MAP_DEWFORD_TOWN_GYM",
     "name": "Brawly"
    }
   ],
   "recommended": [
    {
     "species": "Taillow",
     "why": "Wing Attack at 13 is super effective on all three of Brawly's Pokémon; Route 104."
    },
    {
     "species": "Wingull",
     "why": "Wing Attack at 13 plus Water Gun; Routes 103/104."
    },
    {
     "species": "Ralts",
     "why": "Confusion hits Machop and Makuhita hard; Route 102."
    }
   ],
   "unlocks": [
    "Old Rod",
    "Knuckle Badge",
    "TM08 Bulk Up",
    "Flash outside battle"
   ]
  },
  {
   "id": "e08",
   "title": "Route 106 & Granite Cave",
   "summary": "Explore Granite Cave, get HM05 Flash from the Hiker and deliver Devon's Letter to Steven.",
   "areas": [
    "MAP_ROUTE106",
    "MAP_GRANITE_CAVE_1F",
    "MAP_GRANITE_CAVE_B1F",
    "MAP_GRANITE_CAVE_B2F",
    "MAP_GRANITE_CAVE_STEVENS_ROOM",
    "MAP_RUSTBORO_CITY_DEVON_CORP_3F"
   ],
   "levelCap": 19,
   "steps": [
    "Walk west from Dewford onto the beach of **Route 106** and battle the trainers there; the water needs Surf later.",
    "Enter **Granite Cave**. A Hiker near the entrance gives you **HM05 Flash**, and with the Knuckle Badge you can use it to light the lower floors.",
    "Pick up the **Escape Rope** to the west, then climb down to B1F and grab the **Poké Ball** in the dead-end tunnel to the south.",
    "Go down to B2F; a hidden **Everstone** is in the rock on the central upper platform. Then climb back through B1F to the north side of 1F.",
    "Follow the tunnel west, then south to the back chamber, where **Steven** is studying rare stones. Give him the Letter and he gives you **TM47 Steel Wing**.",
    "Back in Dewford, tell Mr. Briney the Letter is delivered: he sails you on toward Slateport.",
    "Optional: Mr. Stone now gives you an **Exp. Share** at Devon Corp. 3F in Rustboro for delivering the Letter."
   ],
   "tips": [
    "Sableye and Mawile both appear on B1F and B2F; Aron is the most common catch at 40%.",
    "Makuhita is 50% of the 1F table and becomes Hariyama at 24, a great answer to Norman.",
    "Some B2F items and the Nosepass hiding in its breakable rocks need the Mach Bike and Rock Smash from later chapters."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Sableye",
     "why": "Dark/Ghost with no weaknesses in Gen 3 and immune to Fighting; Granite Cave B1F/B2F."
    },
    {
     "species": "Makuhita",
     "why": "Huge HP Fighting type that evolves at 24; Granite Cave 1F."
    },
    {
     "species": "Aron",
     "why": "Steel/Rock tank that grows into Aggron; Granite Cave B1F/B2F."
    }
   ],
   "unlocks": [
    "HM05 Flash",
    "TM47 Steel Wing"
   ]
  },
  {
   "id": "e09",
   "title": "Route 109, Slateport City & the Oceanic Museum",
   "summary": "Land on Slateport's beach, deliver the Devon parcel and confront Team Aqua in the museum.",
   "areas": [
    "MAP_ROUTE109",
    "MAP_ROUTE109_SEASHORE_HOUSE",
    "MAP_SLATEPORT_CITY",
    "MAP_SLATEPORT_CITY_STERNS_SHIPYARD_1F",
    "MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_1F",
    "MAP_SLATEPORT_CITY_OCEANIC_MUSEUM_2F",
    "MAP_SLATEPORT_CITY_POKEMON_FAN_CLUB",
    "MAP_SLATEPORT_CITY_POKEMON_CENTER_1F",
    "MAP_SLATEPORT_CITY_MART",
    "MAP_SLATEPORT_CITY_HARBOR",
    "MAP_SLATEPORT_CITY_NAME_RATERS_HOUSE",
    "MAP_SLATEPORT_CITY_BATTLE_TENT_LOBBY"
   ],
   "levelCap": 20,
   "steps": [
    "Mr. Briney drops you on **Route 109**. A girl on the beach gives you **Soft Sand**; beat the three trainers in the **Seashore House** and the owner gives you six **Soda Pop**.",
    "In **Slateport City**, Team Aqua Grunts are lined up outside the Oceanic Museum. At **Stern's Shipyard**, Captain Stern is out and his assistant Dock asks you to take the goods to him at the museum.",
    "Pay the ¥50 entry to the **Oceanic Museum**. On 1F, the Grunt you beat in Rusturf Tunnel begs forgiveness and gives you **TM46 Thief**.",
    "On 2F, two Grunts (Carvanha) attack Captain Stern; beat them one after the other and hand over the Devon Goods. Aqua Leader **Archie** appears, warns you not to interfere and leaves.",
    "Outside, Scott registers himself in your PokéNav.",
    "Around town: the **Pokémon Fan Club** gives a **Soothe Bell** to a friendly lead Pokémon, a woman in the market gives you a **Powder Jar**, and the Name Rater and the Battle Tent are here too.",
    "Buy a **Harbor Mail** at the Poké Mart if you want the Coin Case in Mauville, then head north onto Route 110."
   ],
   "tips": [
    "Old Rod fishing here gives Magikarp and Tentacool; better water catches come with Surf and the Good Rod.",
    "Carvanha on the Grunts' teams have Rough Skin, so contact moves hurt your attacker."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Marill",
     "why": "Evolves into Azumarill at 18, a mid-game monster if it has Huge Power (one of its two abilities); Route 104."
    },
    {
     "species": "Makuhita",
     "why": "Fighting moves are super effective on the museum Grunts' Water/Dark Carvanha (avoid using them on the Zubat); Granite Cave 1F."
    },
    {
     "species": "Shroomish",
     "why": "Grass moves handle Carvanha; Petalburg Woods."
    }
   ]
  },
  {
   "id": "e10",
   "title": "Route 110 & Mauville City",
   "summary": "Climb Route 110, battle your rival for the Itemfinder, get both bikes and battle Wally in Mauville.",
   "areas": [
    "MAP_ROUTE110",
    "MAP_ROUTE110_TRICK_HOUSE_ENTRANCE",
    "MAP_ROUTE110_SEASIDE_CYCLING_ROAD_SOUTH_ENTRANCE",
    "MAP_MAUVILLE_CITY",
    "MAP_MAUVILLE_CITY_BIKE_SHOP",
    "MAP_MAUVILLE_CITY_HOUSE1",
    "MAP_MAUVILLE_CITY_HOUSE2",
    "MAP_MAUVILLE_CITY_GAME_CORNER",
    "MAP_MAUVILLE_CITY_POKEMON_CENTER_1F",
    "MAP_MAUVILLE_CITY_MART"
   ],
   "levelCap": 20,
   "steps": [
    "Walk north on the lower path of **Route 110** (Cycling Road above needs a Bike). If you never registered Professor Birch, he meets you here and registers himself.",
    "At the **Trick House** near the Route 103 junction, find the hidden Trick Master to start the first puzzle; later puzzles open as you earn Badges.",
    "Pass under Cycling Road and keep going north: your rival battles you (two Pokémon at level 18 and their starter's evolution at 20) and then gives you the **Itemfinder**.",
    "In **Mauville City**, visit **Rydel's Cycles**. **Essence change:** Rydel gives you both the **Mach Bike** and the **Acro Bike**.",
    "The man in the house near the Poké Mart gives you **HM06 Rock Smash**.",
    "Outside the Gym, **Wally** wants to prove himself to his uncle and battles you with a level 16 Ralts. Afterwards Scott comes by, and Wally calls you once he gets a PokéNav.",
    "Optional: trade a **Harbor Mail** to the girl in the house next to the Poké Mart for the **Coin Case** to play in the Game Corner."
   ],
   "tips": [
    "Route 110 has both Plusle (7%) and Minun (10%) plus Electrike (30%), Gulpin and Oddish.",
    "The rival's team changes with your starter; the version in this data has a Slugma, Wingull and Grovyle."
   ],
   "bosses": [
    {
     "map": "MAP_ROUTE110",
     "name": "Brendan"
    },
    {
     "map": "MAP_MAUVILLE_CITY",
     "name": "Wally"
    }
   ],
   "recommended": [
    {
     "species": "Poochyena",
     "why": "Bite is super effective on Wally's Psychic Ralts; Routes 101-104."
    },
    {
     "species": "Sableye",
     "why": "Its Dark typing makes it immune to Ralts' Confusion, and Astonish (learned at 13) is super effective on Psychic types; Granite Cave."
    },
    {
     "species": "Electrike",
     "why": "The most common catch on Route 110 (30%); Thunder Wave from level 4 and Spark at 20 make it a useful Electric type, though it has no Electric attack before level 20."
    }
   ],
   "unlocks": [
    "Mach Bike and Acro Bike",
    "HM06 Rock Smash"
   ]
  },
  {
   "id": "e11",
   "title": "Mauville Gym: Wattson",
   "summary": "Ride the electric barriers of Mauville Gym and take the Dynamo Badge.",
   "areas": [
    "MAP_MAUVILLE_CITY",
    "MAP_MAUVILLE_CITY_GYM",
    "MAP_ROUTE111",
    "MAP_ROUTE112"
   ],
   "levelCap": 24,
   "steps": [
    "Inside the Gym, step on the lightning-bolt switches to turn the electric barriers on and off; the southwest switch opens the way to Wattson.",
    "Challenge **Leader Wattson**: Voltorb, Electrike, Magneton and a level 24 Manectric.",
    "Earn the **Dynamo Badge** (Rock Smash works outside battle) and **TM34 Shock Wave**.",
    "With Rock Smash you can now break the rocks north of Mauville on **Route 111**, and with a bike you can ride Seaside Cycling Road on Route 110."
   ],
   "tips": [
    "Voltorb knows Selfdestruct, and Ground types are not immune to it; a Rock type like Geodude takes only half damage from it.",
    "Magneton is Electric/Steel, so Ground attacks deal four times damage.",
    "Rock Smash rocks on Route 111 hide Geodude at levels 5-20."
   ],
   "bosses": [
    {
     "map": "MAP_MAUVILLE_CITY_GYM",
     "name": "Wattson"
    }
   ],
   "recommended": [
    {
     "species": "Geodude",
     "why": "Immune to Electric moves and learns Magnitude at 16; Granite Cave 1F (10%) now, or Rock Smash on Route 111 after this Gym."
    },
    {
     "species": "Oddish",
     "why": "Grass resists Electric and Sleep Powder at 18 controls the fight; Route 110."
    }
   ],
   "unlocks": [
    "Dynamo Badge",
    "TM34 Shock Wave",
    "Rock Smash outside battle"
   ]
  },
  {
   "id": "e12",
   "title": "Route 117, Verdanturf Town & Rusturf Tunnel",
   "summary": "Visit the Day Care and Verdanturf, then reunite the tunnel couple for HM04 Strength.",
   "areas": [
    "MAP_ROUTE117",
    "MAP_ROUTE117_POKEMON_DAY_CARE",
    "MAP_VERDANTURF_TOWN",
    "MAP_VERDANTURF_TOWN_POKEMON_CENTER_1F",
    "MAP_VERDANTURF_TOWN_MART",
    "MAP_VERDANTURF_TOWN_WANDAS_HOUSE",
    "MAP_VERDANTURF_TOWN_FRIENDSHIP_RATERS_HOUSE",
    "MAP_VERDANTURF_TOWN_BATTLE_TENT_LOBBY",
    "MAP_RUSTURF_TUNNEL",
    "MAP_ROUTE116"
   ],
   "levelCap": 24,
   "steps": [
    "West of Mauville on **Route 117** is the **Pokémon Day Care**: leave two compatible Pokémon there to find Eggs.",
    "In **Verdanturf Town**, Scott waits in the Battle Tent lobby. Wally is staying at Wanda's house, where her mother tells you Wanda's boyfriend is digging Rusturf Tunnel.",
    "Enter **Rusturf Tunnel** from Verdanturf and smash the rocks to the northwest: Wanda and her boyfriend are reunited and he gives you **HM04 Strength**.",
    "Leave by the middle exit to reach a new part of Route 116 with an **HP Up** and a hidden **BlackGlasses**; a Devon employee there gives you a **Repeat Ball**.",
    "Return to Mauville and go north onto Route 111."
   ],
   "tips": [
    "Route 117 has Roselia (20%), Oddish, Marill and both Volbeat and Illumise.",
    "Leave a pair at the Day Care to start breeding egg moves early.",
    "The Verdanturf Battle Tent lobby gives away TM45 Attract."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Roselia",
     "why": "Grass/Poison with Mega Drain at 17; strong all the way to Juan; Route 117."
    },
    {
     "species": "Volbeat",
     "why": "Signal Beam at 25 and Tail Glow make it a surprise attacker; Route 117."
    },
    {
     "species": "Marill",
     "why": "Still the best Water option until Surf; Route 117."
    }
   ],
   "unlocks": [
    "HM04 Strength"
   ]
  },
  {
   "id": "e13",
   "title": "Routes 111 & 112 and Fiery Path",
   "summary": "Beat the Winstrate family, find the cable car blocked by Team Magma and cross the Fiery Path.",
   "areas": [
    "MAP_ROUTE111",
    "MAP_ROUTE111_WINSTRATE_FAMILYS_HOUSE",
    "MAP_ROUTE111_OLD_LADYS_REST_STOP",
    "MAP_ROUTE112",
    "MAP_ROUTE112_CABLE_CAR_STATION",
    "MAP_FIERY_PATH"
   ],
   "levelCap": 25,
   "steps": [
    "Break the rocks north of Mauville and walk up **Route 111**. The **Winstrate family** challenges you to four battles in a row with no healing; win them all and Victoria gives you the **Macho Brace**.",
    "Gabby and Ty stop you on the road for a Double Battle and an interview.",
    "The desert is blocked by a sandstorm, so go west onto **Route 112**. Team Magma Grunts block the cable car station.",
    "Go through the **Fiery Path**. The side tunnels with the **Fire Stone** and **TM06 Toxic** are blocked by boulders that need Strength outside battle (Heat Badge).",
    "Come out on north Route 112 and go east onto north **Route 111**. The old lady's rest stop heals your party, and a boy staring at a tree gives you **TM43 Secret Power**.",
    "Continue north to Route 113."
   ],
   "tips": [
    "Fiery Path has Torkoal at a generous 18%, plus Grimer (7%), Koffing, Machop and Numel.",
    "Route 112 has Machop (10%) and Marill alongside the common Numel.",
    "Give the Macho Brace to a Pokémon you are EV training; it halves Speed while held."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Machop",
     "why": "Fighting type that becomes a great Norman counter; Route 112 or Fiery Path."
    },
    {
     "species": "Torkoal",
     "why": "Very bulky Fire type with high Defense; 18% on the Fiery Path."
    },
    {
     "species": "Numel",
     "why": "Fire/Ground that later becomes Camerupt; Route 112."
    }
   ]
  },
  {
   "id": "e14",
   "title": "Route 113, Fallarbor Town, Route 114 & Meteor Falls",
   "summary": "Walk through the ash, visit Fallarbor and witness Team Magma steal the meteorite at Meteor Falls.",
   "areas": [
    "MAP_ROUTE113",
    "MAP_ROUTE113_GLASS_WORKSHOP",
    "MAP_FALLARBOR_TOWN",
    "MAP_FALLARBOR_TOWN_POKEMON_CENTER_1F",
    "MAP_FALLARBOR_TOWN_MART",
    "MAP_FALLARBOR_TOWN_COZMOS_HOUSE",
    "MAP_FALLARBOR_TOWN_MOVE_RELEARNERS_HOUSE",
    "MAP_FALLARBOR_TOWN_BATTLE_TENT_LOBBY",
    "MAP_ROUTE114",
    "MAP_ROUTE114_FOSSIL_MANIACS_HOUSE",
    "MAP_ROUTE114_FOSSIL_MANIACS_TUNNEL",
    "MAP_ROUTE114_LANETTES_HOUSE",
    "MAP_METEOR_FALLS_1F_1R"
   ],
   "levelCap": 25,
   "steps": [
    "On ash-covered **Route 113**, the Glass Workshop owner gives you a **Soot Sack**; walking through ashy grass fills it for glass items.",
    "In **Fallarbor Town**, Lanette is using the Pokémon Center PC and invites you to her house on Route 114. Professor Cozmo is away at Meteor Falls.",
    "The Move Tutor in the northwest house teaches forgotten moves. **Essence change:** he does it for free instead of for a Heart Scale.",
    "On **Route 114**, a man gives you **TM05 Roar** and the Fossil Maniac's little brother gives you **TM28 Dig**. Lanette's house is across the bridge to the south.",
    "Enter **Meteor Falls**: Team Magma Grunts have stolen Professor Cozmo's Meteorite, Archie arrives with Team Aqua, and both teams leave for Mt. Chimney.",
    "Grab the **Moon Stone** on 1F, then go back to Route 112: the Grunts guarding the cable car are gone."
   ],
   "tips": [
    "**Essence change:** Meteor Falls has both **Lunatone and Solrock** (15% each on 1F), so you no longer need to trade for one.",
    "**Essence change:** Route 114 has both **Seviper and Zangoose** (10% each), plus Nuzleaf, Lombre and Swablu.",
    "Route 113 has a 5% Skarmory at level 16; it is excellent defensively for the whole game.",
    "Spinda is 60% of Route 113 grass and every one has a unique spot pattern.",
    "TM23 Iron Tail, the rest of Meteor Falls and its Bagon need Surf and Waterfall."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Lunatone",
     "why": "Rock/Psychic with Confusion and Rock Throw; Meteor Falls 1F (new to this hack)."
    },
    {
     "species": "Skarmory",
     "why": "Steel/Flying wall with tons of resistances; 5% on Route 113."
    },
    {
     "species": "Zangoose",
     "why": "Fast physical Normal attacker with Swords Dance; Route 114 (new to this hack)."
    },
    {
     "species": "Swablu",
     "why": "Becomes Altaria at 35, a Dragon for the late game; Route 114."
    }
   ]
  },
  {
   "id": "e15",
   "title": "Mt. Chimney & Jagged Pass",
   "summary": "Ride the cable car up Mt. Chimney and stop Maxie from tampering with the volcano.",
   "areas": [
    "MAP_ROUTE112_CABLE_CAR_STATION",
    "MAP_MT_CHIMNEY_CABLE_CAR_STATION",
    "MAP_MT_CHIMNEY",
    "MAP_JAGGED_PASS"
   ],
   "levelCap": 25,
   "steps": [
    "Ride the cable car from Route 112 to the top of **Mt. Chimney**, where Team Magma and Team Aqua are fighting all over the summit.",
    "Slip past Archie's skirmish to the northwest and beat the two Magma Grunts guarding the path.",
    "Defeat **Magma Admin Tabitha** (Numel, Poochyena, Numel, Zubat; up to level 22).",
    "Defeat **Magma Leader Maxie** (Mightyena, Zubat, level 25 Camerupt) by the crater. Team Magma leaves, Archie thanks you, and you take the **Meteorite** from the machine.",
    "Walk down **Jagged Pass** to Lavaridge Town; there is a **Burn Heal** by a tree and a hidden **Full Heal** and **Great Ball** on the way.",
    "Optional: Professor Cozmo is back home in Fallarbor and trades **TM27 Return** for the Meteorite."
   ],
   "tips": [
    "Jagged Pass has Spoink and Machop besides Numel.",
    "Camerupt takes four times damage from Water moves."
   ],
   "bosses": [
    {
     "map": "MAP_MT_CHIMNEY",
     "name": "Tabitha"
    },
    {
     "map": "MAP_MT_CHIMNEY",
     "name": "Maxie"
    }
   ],
   "recommended": [
    {
     "species": "Marill",
     "why": "As Azumarill, Water moves wreck Numel and Camerupt; Routes 104/112/117."
    },
    {
     "species": "Lotad",
     "why": "Lombre's Water/Grass typing takes only neutral damage from Fire, and its Water moves hit Fire/Ground Numel and Camerupt four times as hard; Routes 102/114."
    },
    {
     "species": "Makuhita",
     "why": "Fighting moves handle Mightyena and Poochyena; Granite Cave."
    }
   ]
  },
  {
   "id": "e16",
   "title": "Lavaridge Town & Flannery",
   "summary": "Relax in the hot springs town, collect the Wynaut Egg and beat Flannery.",
   "areas": [
    "MAP_LAVARIDGE_TOWN",
    "MAP_LAVARIDGE_TOWN_GYM_1F",
    "MAP_LAVARIDGE_TOWN_GYM_B1F",
    "MAP_LAVARIDGE_TOWN_POKEMON_CENTER_1F",
    "MAP_LAVARIDGE_TOWN_HERB_SHOP",
    "MAP_LAVARIDGE_TOWN_MART",
    "MAP_LAVARIDGE_TOWN_HOUSE"
   ],
   "levelCap": 29,
   "steps": [
    "Keep a party slot free: the old woman by the hot sand baths gives you an **Egg** that hatches into **Wynaut**.",
    "In the Herb Shop, the old man gives you **Charcoal**; the shop sells cheap but bitter herbal medicine.",
    "Lavaridge Gym has two floors linked by puddles and geysers: stepping in water drops you to the basement and a geyser sends you back up.",
    "Beat **Leader Flannery**: Numel, Slugma, Camerupt and a level 29 Torkoal with Overheat.",
    "Win the **Heat Badge** (Pokémon up to Lv. 50 obey you, Strength works outside battle) and **TM50 Overheat**.",
    "Outside, your rival gives you the **Go-Goggles** so you can cross the Route 111 desert.",
    "Leave east over the ledges onto Route 112 and stop after the second jump for a **Nugget**."
   ],
   "tips": [
    "Every one of Flannery's Pokémon has Overheat and all four also carry Sunny Day, which weakens Water moves for five turns.",
    "Torkoal is very bulky physically (140 Defense) but has only 70 Sp. Def, so Water attacks, which are special in this generation, work best.",
    "With Strength you can now reach the Fire Stone and TM06 Toxic in the Fiery Path's side tunnels."
   ],
   "bosses": [
    {
     "map": "MAP_LAVARIDGE_TOWN_GYM_1F",
     "name": "Flannery"
    }
   ],
   "recommended": [
    {
     "species": "Marill",
     "why": "An Azumarill with Thick Fat (one of its two abilities) halves Fire damage, and its Water moves sweep; Route 104."
    },
    {
     "species": "Lotad",
     "why": "Lombre takes neutral Fire damage and its Water moves hit Numel and Camerupt four times as hard; Route 114."
    },
    {
     "species": "Geodude",
     "why": "Graveler (evolves at 25) resists Fire and Rock Throw hits hard; Route 111 Rock Smash."
    },
    {
     "species": "Wingull",
     "why": "Pelipper at 25 brings Water STAB; Routes 103/104."
    }
   ],
   "unlocks": [
    "Heat Badge",
    "TM50 Overheat",
    "Go-Goggles",
    "Strength outside battle"
   ]
  },
  {
   "id": "e17",
   "title": "Petalburg Gym: Norman",
   "summary": "Return home to challenge your father and earn HM03 Surf.",
   "areas": [
    "MAP_PETALBURG_CITY",
    "MAP_PETALBURG_CITY_GYM",
    "MAP_PETALBURG_CITY_WALLYS_HOUSE",
    "MAP_LITTLEROOT_TOWN",
    "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
    "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F"
   ],
   "levelCap": 31,
   "steps": [
    "Travel back to **Petalburg City**: through Rusturf Tunnel to Rustboro, through Meteor Falls, or with Mr. Briney from Route 109.",
    "Each Gym room has one trainer whose strategy is written on the door (Speed, Accuracy, Confusion, Defense, Recovery, Strength, One-Hit KO); beat at least three of them to reach Norman.",
    "Face **Leader Norman**: Spinda, Vigoroth, Linoone and a level 31 Slaking.",
    "Win the **Balance Badge** (Surf works outside battle) and **TM42 Facade**.",
    "Wally's father rushes in and takes you next door, where he gives you **HM03 Surf** as thanks for helping Wally.",
    "From now on trainers you met before ask for rematches through the PokéNav, and Mom gives you an **Amulet Coin** if you visit home.",
    "Mr. Briney no longer ferries you; Surf across the sea yourself."
   ],
   "tips": [
    "Slaking has Truant and only acts every other turn; use the off turns to set up or heal.",
    "Vigoroth is fast and hits hard; a Fighting type with good Defense is ideal.",
    "Linoone carries Belly Drum and Slaking carries Counter, so finish Linoone fast and use special attacks on Slaking."
   ],
   "bosses": [
    {
     "map": "MAP_PETALBURG_CITY_GYM",
     "name": "Norman"
    }
   ],
   "recommended": [
    {
     "species": "Makuhita",
     "why": "Hariyama (24) has huge HP and Fighting STAB; Granite Cave 1F."
    },
    {
     "species": "Shroomish",
     "why": "Breloom learns Mach Punch upon evolving at 23; Petalburg Woods."
    },
    {
     "species": "Machop",
     "why": "Karate Chop and Seismic Toss shred Normal types; Route 112, Fiery Path."
    },
    {
     "species": "Sableye",
     "why": "Ghost typing makes it immune to Normal attacks; Granite Cave."
    }
   ],
   "unlocks": [
    "Balance Badge",
    "TM42 Facade",
    "HM03 Surf"
   ]
  },
  {
   "id": "e18",
   "title": "Surf Detours: Desert, Mirage Tower, New Mauville & Abandoned Ship",
   "summary": "Optional areas opened by Surf and the Go-Goggles, with strong catches and TMs.",
   "areas": [
    "MAP_ROUTE111",
    "MAP_MIRAGE_TOWER_1F",
    "MAP_MIRAGE_TOWER_2F",
    "MAP_MIRAGE_TOWER_3F",
    "MAP_MIRAGE_TOWER_4F",
    "MAP_ROUTE110",
    "MAP_NEW_MAUVILLE_ENTRANCE",
    "MAP_NEW_MAUVILLE_INSIDE",
    "MAP_ROUTE108",
    "MAP_ABANDONED_SHIP_DECK",
    "MAP_ABANDONED_SHIP_CORRIDORS_1F",
    "MAP_ABANDONED_SHIP_ROOMS_1F",
    "MAP_ABANDONED_SHIP_ROOMS2_1F",
    "MAP_ABANDONED_SHIP_CORRIDORS_B1F",
    "MAP_ABANDONED_SHIP_ROOMS_B1F",
    "MAP_ABANDONED_SHIP_ROOMS2_B1F",
    "MAP_ABANDONED_SHIP_ROOM_B1F",
    "MAP_ABANDONED_SHIP_CAPTAINS_OFFICE",
    "MAP_RUSTBORO_CITY_DEVON_CORP_2F",
    "MAP_DEWFORD_TOWN_HALL",
    "MAP_MAUVILLE_CITY",
    "MAP_ROUTE105",
    "MAP_ROUTE107",
    "MAP_ROUTE104"
   ],
   "levelCap": 31,
   "steps": [
    "Surf to Dewford: a man who has just appeared in **Dewford Hall** gives you **TM36 Sludge Bomb**.",
    "Wear the **Go-Goggles** to cross the **Route 111 desert**; pick up **TM37 Sandstorm**.",
    "When **Mirage Tower** appears in the sand, climb it with the Mach Bike and Rock Smash and take the **Root Fossil** or **Claw Fossil**; the tower then sinks with the other one.",
    "Give the fossil to the scientist on **Devon Corp. 2F** in Rustboro, leave the room and come back for a level 20 **Lileep** or **Anorith**.",
    "In Mauville, **Wattson** now waits outside and gives you the **Basement Key**. Surf east under the north end of Cycling Road on Route 110 to **New Mauville**, switch off the generator, and Wattson rewards you with **TM24 Thunderbolt**.",
    "Surf to the **Abandoned Ship** on Route 108: the **Storage Key** from the Captain's Office opens a B1F cabin with **TM13 Ice Beam**. The flooded room needs Dive later.",
    "Surf the sea routes and ponds for items now in reach, such as the **PP Up** on Route 104, a **Rare Candy** on Route 110 and an **HP Up** on Route 111. Surf east from Mauville onto Route 118 when you are ready to continue."
   ],
   "tips": [
    "The desert has Sandshrew, Trapinch (35% each), Baltoy and a rare Cacnea.",
    "New Mauville is full of Magnemite and Voltorb, and three of its item balls are Voltorb in disguise.",
    "Mirage Tower crumbles after you take a fossil, so pick carefully."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Trapinch",
     "why": "Flygon (later) is a fast Ground/Dragon that handles much of the late game; Route 111 desert."
    },
    {
     "species": "Magnemite",
     "why": "Magneton walls Flying types and destroys Winona and Juan; New Mauville."
    },
    {
     "species": "Lileep",
     "why": "Bulky Rock/Grass fossil that resists Water; revived at Devon Corp."
    },
    {
     "species": "Cacnea",
     "why": "Grass/Dark Cacturne helps against Juan and Phoebe; Route 111 desert."
    }
   ]
  },
  {
   "id": "e19",
   "title": "Routes 118 & 119 and the Weather Institute",
   "summary": "Surf east of Mauville, free the Weather Institute from Team Aqua and win HM02 Fly.",
   "areas": [
    "MAP_ROUTE118",
    "MAP_ROUTE119",
    "MAP_ROUTE119_HOUSE",
    "MAP_ROUTE119_WEATHER_INSTITUTE_1F",
    "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
    "MAP_ROUTE123",
    "MAP_ROUTE123_BERRY_MASTERS_HOUSE"
   ],
   "levelCap": 31,
   "steps": [
    "Surf across the river on **Route 118**: the fisherman on the east bank gives you the **Good Rod**, and Gabby and Ty want another Double Battle.",
    "As you leave the beach, **Steven** stops to see how you have grown as a Trainer.",
    "Optional: east on **Route 123**, the Berry Master and his wife give out Berries every day, and a girl gives you **TM19 Giga Drain** if you have a Grass-type Pokémon.",
    "Head north into the tall grass of **Route 119**; a **Leaf Stone** and a **Rare Candy** are on the route.",
    "At the **Weather Institute**, rest in the 1F bed if you need to, beat the Grunts and **Aqua Admin Shelly** (Carvanha and Mightyena, level 28) on 2F. A researcher gives you a **Castform** (level 25).",
    "Cross the bridge north: your rival battles you and gives you **HM02 Fly** (it works outside battle after the next Gym). Scott congratulates you on the way into Fortree."
   ],
   "tips": [
    "Tropius appears in Route 119's grass (9%), and Linoone is common here.",
    "Kecleon hide on Route 119 as static encounters, but you need the Devon Scope to reveal them.",
    "Good Rod on Routes 118 and 119 hooks Carvanha; Sharpedo joins with the Super Rod on Route 118.",
    "Feebas is not part of the normal fishing tables; it only lives on a few special water tiles of Route 119."
   ],
   "bosses": [
    {
     "map": "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
     "name": "Shelly"
    },
    {
     "map": "MAP_ROUTE119",
     "name": "Brendan"
    }
   ],
   "recommended": [
    {
     "species": "Electrike",
     "why": "Manectric (26) cleans up Shelly's Carvanha and the rival's Pelipper; Routes 110/118."
    },
    {
     "species": "Makuhita",
     "why": "Hariyama beats Mightyena and shrugs off Bite; Granite Cave."
    },
    {
     "species": "Shroomish",
     "why": "Breloom covers Carvanha with Grass and Fighting moves; Petalburg Woods."
    },
    {
     "species": "Marill",
     "why": "Azumarill handles the rival's Slugma easily; Routes 104/117."
    }
   ],
   "unlocks": [
    "Good Rod",
    "HM02 Fly",
    "Castform"
   ]
  },
  {
   "id": "e20",
   "title": "Fortree City & Winona",
   "summary": "Get the Devon Scope from Steven on Route 120, then soar past Winona's Flying team.",
   "areas": [
    "MAP_FORTREE_CITY",
    "MAP_FORTREE_CITY_GYM",
    "MAP_FORTREE_CITY_POKEMON_CENTER_1F",
    "MAP_FORTREE_CITY_MART",
    "MAP_FORTREE_CITY_HOUSE1",
    "MAP_FORTREE_CITY_HOUSE2",
    "MAP_FORTREE_CITY_HOUSE3",
    "MAP_FORTREE_CITY_HOUSE4",
    "MAP_FORTREE_CITY_HOUSE5",
    "MAP_FORTREE_CITY_DECORATION_SHOP",
    "MAP_ROUTE120"
   ],
   "levelCap": 33,
   "steps": [
    "In **Fortree City**, something invisible blocks the Gym door.",
    "The Pokémon Center gives you a **Lucky Egg**, and an old woman in a north house gives you **TM10 Hidden Power** if you guess the hand hiding her coin three times in a row.",
    "Walk east onto **Route 120**. On the north bridge, **Steven** uses the **Devon Scope** to reveal a Kecleon; catch or defeat it and he lets you keep the scope.",
    "Back in town, use the Devon Scope on the invisible Kecleon at the Gym door.",
    "Spin the turnstiles to work up to the top of the Gym.",
    "Defeat **Leader Winona**: Swablu, Tropius, Pelipper, Skarmory and a level 33 Altaria.",
    "Earn the **Feather Badge** (Pokémon up to Lv. 70 obey you, Fly works outside battle) and **TM40 Aerial Ace**. Scott calls to congratulate you."
   ],
   "tips": [
    "**Essence change:** the Lucky Egg gift in the Fortree Pokémon Center is not in vanilla Emerald, and it is a big help for training late additions.",
    "Altaria knows Earthquake and Dragon Dance, so do not rely only on Electric types for the last slot.",
    "Skarmory is Steel/Flying, so Electric and Fire moves are the best way through it."
   ],
   "bosses": [
    {
     "map": "MAP_FORTREE_CITY_GYM",
     "name": "Winona"
    }
   ],
   "recommended": [
    {
     "species": "Electrike",
     "why": "Manectric's Spark, or TM24 Thunderbolt from Wattson, handles Pelipper, Skarmory and Swablu; Routes 110/118."
    },
    {
     "species": "Magnemite",
     "why": "Magneton resists Flying and Steel and blasts most of the team; New Mauville."
    },
    {
     "species": "Lunatone",
     "why": "Rock Throw hits the birds and it resists their Normal and Flying moves; Meteor Falls."
    },
    {
     "species": "Solrock",
     "why": "Rock/Psychic with Rock Slide later; Meteor Falls."
    }
   ],
   "unlocks": [
    "Feather Badge",
    "TM40 Aerial Ace",
    "Devon Scope",
    "Fly outside battle"
   ]
  },
  {
   "id": "e21",
   "title": "Routes 120 & 121",
   "summary": "Explore the rest of rainy Route 120 and spot Team Aqua heading for Mt. Pyre on Route 121.",
   "areas": [
    "MAP_ROUTE120",
    "MAP_SCORCHED_SLAB",
    "MAP_ROUTE121"
   ],
   "levelCap": 33,
   "steps": [
    "Explore the rest of **Route 120**: Gabby and Ty wait in the northeast corner, and a Beauty on the plateau near the south end gives you a rare Berry every day.",
    "Surf into **Scorched Slab** in the north lake for **TM11 Sunny Day**.",
    "The Devon Scope also reveals the other invisible Kecleon hiding on Routes 119 and 120.",
    "The **Ancient Tomb** on the southwest plateau is sealed for now.",
    "On **Route 121**, Team Aqua Grunts rush past on their way to Mt. Pyre. Keep going east to Lilycove City."
   ],
   "tips": [
    "Absol lives on Route 120 (8%) and hits very hard with Swords Dance and Slash.",
    "The Safari Zone on Route 121 only lets you in with a Pokéblock Case, which you get in Lilycove."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Absol",
     "why": "Huge Attack and Dark typing for Tate & Liza and Phoebe later; Route 120."
    }
   ]
  },
  {
   "id": "e22",
   "title": "Lilycove City & the Safari Zone",
   "summary": "Get the Pokéblock Case, shop at the Department Store, visit the Safari Zone and head for Mt. Pyre.",
   "areas": [
    "MAP_LILYCOVE_CITY",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_1F",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_2F",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_3F",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_4F",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_5F",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_ROOFTOP",
    "MAP_LILYCOVE_CITY_DEPARTMENT_STORE_ELEVATOR",
    "MAP_LILYCOVE_CITY_CONTEST_LOBBY",
    "MAP_LILYCOVE_CITY_CONTEST_HALL",
    "MAP_LILYCOVE_CITY_LILYCOVE_MUSEUM_1F",
    "MAP_LILYCOVE_CITY_POKEMON_CENTER_1F",
    "MAP_LILYCOVE_CITY_COVE_LILY_MOTEL_1F",
    "MAP_LILYCOVE_CITY_MOVE_DELETERS_HOUSE",
    "MAP_LILYCOVE_CITY_HOUSE2",
    "MAP_LILYCOVE_CITY_HARBOR",
    "MAP_ROUTE121_SAFARI_ZONE_ENTRANCE",
    "MAP_SAFARI_ZONE_SOUTH",
    "MAP_SAFARI_ZONE_SOUTHWEST",
    "MAP_SAFARI_ZONE_NORTH",
    "MAP_SAFARI_ZONE_NORTHWEST",
    "MAP_SAFARI_ZONE_REST_HOUSE"
   ],
   "levelCap": 34,
   "steps": [
    "In **Lilycove City**, talk to the Contest Hall receptionist for a **Pokéblock Case**.",
    "Scott is napping on the upper floor of the **Cove Lily Motel**; talk to him while he is there.",
    "Your rival waits outside the **Department Store** and offers an optional battle with a four-Pokémon team led by a level 34 starter evolution.",
    "Shop the Department Store for TMs, vitamins and battle items. **Essence change:** the 4F TM shop also sells **TM35 Flamethrower** and **TM32 Double Team**.",
    "Pick up **TM44 Rest** from a house and meet the **Move Deleter**; in this hack HM moves can be overwritten normally, so he is optional.",
    "A Grunt and his Wailmer block the cave on the east shore and the sea beyond it.",
    "With the Pokéblock Case, visit the **Safari Zone** on Route 121 (¥500 for 30 Safari Balls). The Acro Bike opens the northern area and the Mach Bike the northwest slope, where **TM22 SolarBeam** is.",
    "Surf south from Route 121 down **Route 122** to Mt. Pyre."
   ],
   "tips": [
    "The rival team in this data is Tropius, Slugma, Pelipper and Grovyle; it changes with your starter.",
    "Safari catches include Pikachu, Wobbuffet, Girafarig, Phanpy, Heracross, Pinsir, Natu, Doduo and Rhyhorn.",
    "The Johto-themed Safari areas (northeast and southeast) are in the data but open only after the Hall of Fame."
   ],
   "bosses": [
    {
     "map": "MAP_LILYCOVE_CITY",
     "name": "Brendan"
    }
   ],
   "recommended": [
    {
     "species": "Electrike",
     "why": "Manectric handles Pelipper and Tropius; Routes 110/118."
    },
    {
     "species": "Taillow",
     "why": "Swellow's Flying moves hit a Grovyle-line rival and Guts boosts its damage; Routes 104/116."
    },
    {
     "species": "Marill",
     "why": "Azumarill sinks Slugma and resists Fire; Routes 104/117."
    },
    {
     "species": "Heracross",
     "why": "Bug/Fighting powerhouse for Sidney and Norman rematches; Safari Zone North."
    },
    {
     "species": "Phanpy",
     "why": "Donphan is a reliable Ground type with Rapid Spin; Safari Zone North."
    }
   ]
  },
  {
   "id": "e23",
   "title": "Mt. Pyre",
   "summary": "Climb the mountain of graves and watch Team Aqua steal the Red Orb.",
   "areas": [
    "MAP_ROUTE122",
    "MAP_MT_PYRE_1F",
    "MAP_MT_PYRE_2F",
    "MAP_MT_PYRE_3F",
    "MAP_MT_PYRE_4F",
    "MAP_MT_PYRE_5F",
    "MAP_MT_PYRE_6F",
    "MAP_MT_PYRE_EXTERIOR",
    "MAP_MT_PYRE_SUMMIT"
   ],
   "levelCap": 32,
   "steps": [
    "Surf to **Mt. Pyre** in the middle of Route 122; an old woman on 1F gives you a **Cleanse Tag**.",
    "Climb the inside floors for items, including **TM30 Shadow Ball** on 6F.",
    "Walk the misty outside path (pick up **TM48 Skill Swap**) to the summit.",
    "Fight your way past four **Team Aqua Grunts** (Carvanha, Zubat, Wailmer; around level 30-32).",
    "Archie takes the **Red Orb** from the altar and leaves. The old woman tells you Team Magma already took the Blue Orb, and gives you the **Magma Emblem** they left behind."
   ],
   "tips": [
    "Mt. Pyre's exterior has Vulpix (30%) and Meditite; pair Vulpix with the Fiery Path Fire Stone for Ninetales.",
    "Chimecho is a 2% encounter at the summit.",
    "Shuppet makes up 90% of the indoor floors, while Duskull is rarer."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Duskull",
     "why": "Dusclops later becomes an incredibly bulky Ghost; Mt. Pyre."
    },
    {
     "species": "Shuppet",
     "why": "Banette has high Attack for Tate & Liza; Mt. Pyre."
    },
    {
     "species": "Vulpix",
     "why": "Ninetales with a Fire Stone adds strong Fire coverage; Mt. Pyre exterior."
    },
    {
     "species": "Meditite",
     "why": "Medicham's Pure Power doubles its Attack; Mt. Pyre exterior."
    }
   ],
   "unlocks": [
    "Magma Emblem"
   ]
  },
  {
   "id": "e24",
   "title": "Magma Hideout",
   "summary": "Use the Magma Emblem in Jagged Pass and stop Maxie deep inside the volcano.",
   "areas": [
    "MAP_JAGGED_PASS",
    "MAP_MAGMA_HIDEOUT_1F",
    "MAP_MAGMA_HIDEOUT_2F_1R",
    "MAP_MAGMA_HIDEOUT_2F_2R",
    "MAP_MAGMA_HIDEOUT_2F_3R",
    "MAP_MAGMA_HIDEOUT_3F_1R",
    "MAP_MAGMA_HIDEOUT_3F_2R",
    "MAP_MAGMA_HIDEOUT_3F_3R",
    "MAP_MAGMA_HIDEOUT_4F"
   ],
   "levelCap": 39,
   "steps": [
    "Fly to Lavaridge and climb **Jagged Pass** with the Acro Bike (or ride the cable car and walk down). At the halfway point the Magma Emblem opens a hidden entrance in the cliff.",
    "Inside, push the boulders with Strength and fight down through the Grunts.",
    "Items on the way include a **Rare Candy**, **Full Restore**, **Max Elixir**, **PP Max**, **Nugget** and **Max Revive**.",
    "On the lowest floor, beat **Magma Admin Tabitha** (up to a level 33 Camerupt).",
    "Maxie raises the Blue Orb and wakes **Groudon**, which escapes. Then defeat **Magma Leader Maxie** (Mightyena, Crobat and a level 39 Camerupt)."
   ],
   "tips": [
    "Inside the hideout you can catch Torkoal (30%) and Graveler.",
    "Maxie's Crobat is fast; an Electric or Psychic attacker removes it quickly."
   ],
   "bosses": [
    {
     "map": "MAP_MAGMA_HIDEOUT_4F",
     "name": "Tabitha"
    },
    {
     "map": "MAP_MAGMA_HIDEOUT_4F",
     "name": "Maxie"
    }
   ],
   "recommended": [
    {
     "species": "Barboach",
     "why": "Whiscash (30) is Water/Ground: immune to Electric and floods Camerupt; Good Rod on Routes 111/114."
    },
    {
     "species": "Marill",
     "why": "Azumarill's Water moves deal four times damage to Camerupt; Routes 104/117."
    },
    {
     "species": "Electrike",
     "why": "Manectric zaps Crobat and Zubat; Routes 110/118."
    },
    {
     "species": "Wingull",
     "why": "Pelipper resists Fire and hits Camerupt with Water; Routes 103/104."
    }
   ]
  },
  {
   "id": "e25",
   "title": "Team Aqua Hideout",
   "summary": "Surf into Team Aqua's base in Lilycove, claim the Master Ball and face Matt.",
   "areas": [
    "MAP_SLATEPORT_CITY",
    "MAP_SLATEPORT_CITY_HARBOR",
    "MAP_LILYCOVE_CITY",
    "MAP_AQUA_HIDEOUT_1F",
    "MAP_AQUA_HIDEOUT_B1F",
    "MAP_AQUA_HIDEOUT_B2F"
   ],
   "levelCap": 34,
   "steps": [
    "Fly to **Slateport**: outside the Harbor, Captain Stern is giving an interview when Archie steals his submarine and mentions his hideout in Lilycove.",
    "Back in Lilycove, surf into Team Aqua's hideout on the east shore and use the warp panels to get around.",
    "In Archie's room on B1F, two of the four items are level 30 **Electrode** in disguise; the others are a **Nugget** and the **Master Ball**.",
    "At the submarine dock on B2F, beat **Aqua Admin Matt** (Mightyena and Golbat, level 34). The battle gives Archie time to escape in the submarine.",
    "Leave the hideout: the Grunt and his Wailmer are gone, so the sea east of Lilycove is open."
   ],
   "tips": [
    "Save the Master Ball for a legendary Pokémon.",
    "Electrode knows Selfdestruct, so lead with a sturdy Pokémon."
   ],
   "bosses": [
    {
     "map": "MAP_AQUA_HIDEOUT_B2F",
     "name": "Matt"
    }
   ],
   "recommended": [
    {
     "species": "Makuhita",
     "why": "Hariyama punches through Mightyena and the Poochyena Grunts; Granite Cave."
    },
    {
     "species": "Electrike",
     "why": "Manectric picks off Golbat, Zubat and Carvanha; Routes 110/118."
    },
    {
     "species": "Lunatone",
     "why": "Psychic and Rock moves both hit Golbat; Meteor Falls."
    }
   ]
  },
  {
   "id": "e26",
   "title": "Mossdeep City & Tate and Liza",
   "summary": "Surf to Mossdeep, get the Super Rod and win the double battle against the twin leaders.",
   "areas": [
    "MAP_ROUTE124",
    "MAP_MOSSDEEP_CITY",
    "MAP_MOSSDEEP_CITY_GYM",
    "MAP_MOSSDEEP_CITY_POKEMON_CENTER_1F",
    "MAP_MOSSDEEP_CITY_MART",
    "MAP_MOSSDEEP_CITY_HOUSE3",
    "MAP_MOSSDEEP_CITY_STEVENS_HOUSE"
   ],
   "levelCap": 42,
   "steps": [
    "Surf east from Lilycove across **Route 124** to **Mossdeep City**.",
    "The fisherman in the house overlooking the Gym gives you the **Super Rod**, and a boy in town gives you a **King's Rock**.",
    "At the **Space Center**, Steven shows you a warning letter from Team Magma, and a Sailor gives you a **Sun Stone**.",
    "In the Gym, step on the switches to turn the spinning obstacles and use the warp panels to reach the leaders.",
    "Win the double battle against **Leaders Tate & Liza**: Claydol, Xatu, Lunatone and Solrock (level 41-42).",
    "Earn the **Mind Badge** (Dive works outside battle) and **TM04 Calm Mind**."
   ],
   "tips": [
    "Lunatone, Solrock and Claydol all have Levitate, so Earthquake will not touch them.",
    "Surf hits both of the twins' Pokémon at once, and three of the four are weak to Water.",
    "Super Rod on Routes 124 and 125 hooks Sharpedo (40%), a perfect Dark/Water attacker for this Gym."
   ],
   "bosses": [
    {
     "map": "MAP_MOSSDEEP_CITY_GYM",
     "name": "Tate & Liza"
    }
   ],
   "recommended": [
    {
     "species": "Sharpedo",
     "why": "Dark and Water STAB hit all four Pokémon super effectively; Super Rod on Routes 118/124/125."
    },
    {
     "species": "Absol",
     "why": "Dark attacks with huge Attack, immune to Psychic; Route 120."
    },
    {
     "species": "Shuppet",
     "why": "Banette's Ghost moves are super effective on Psychic types; Mt. Pyre."
    },
    {
     "species": "Poochyena",
     "why": "Mightyena is immune to Psychic moves and Bite hits hard (Crunch comes at 47); Routes 120/123."
    }
   ],
   "unlocks": [
    "Mind Badge",
    "TM04 Calm Mind",
    "Super Rod"
   ]
  },
  {
   "id": "e27",
   "title": "Mossdeep Space Center & HM08 Dive",
   "summary": "Repel Team Magma's raid on the Space Center alongside Steven and earn Dive.",
   "areas": [
    "MAP_MOSSDEEP_CITY",
    "MAP_MOSSDEEP_CITY_SPACE_CENTER_1F",
    "MAP_MOSSDEEP_CITY_SPACE_CENTER_2F",
    "MAP_MOSSDEEP_CITY_STEVENS_HOUSE",
    "MAP_ROUTE124",
    "MAP_UNDERWATER_ROUTE124",
    "MAP_ROUTE125",
    "MAP_SHOAL_CAVE_LOW_TIDE_ENTRANCE_ROOM",
    "MAP_SHOAL_CAVE_LOW_TIDE_INNER_ROOM",
    "MAP_SHOAL_CAVE_LOW_TIDE_STAIRS_ROOM",
    "MAP_SHOAL_CAVE_LOW_TIDE_LOWER_ROOM",
    "MAP_SHOAL_CAVE_LOW_TIDE_ICE_ROOM",
    "MAP_ROUTE108",
    "MAP_ABANDONED_SHIP_ROOMS_B1F",
    "MAP_ABANDONED_SHIP_HIDDEN_FLOOR_CORRIDORS",
    "MAP_ABANDONED_SHIP_HIDDEN_FLOOR_ROOMS",
    "MAP_SLATEPORT_CITY_HARBOR",
    "MAP_ROUTE127"
   ],
   "levelCap": 44,
   "steps": [
    "After the Gym, Maxie and his Grunts march into the **Space Center** to steal the rocket fuel.",
    "Beat the four Grunts on 1F, then three more back to back on 2F (Mightyena, Numel, Baltoy, Zubat; level 26-32).",
    "Team up with **Steven** (Metang, Skarmory, Aggron) for a double battle against **Maxie** and **Tabitha**.",
    "Visit **Steven's house**: he gives you **HM08 Dive**.",
    "Optional: dive on Route 124 for underwater items, and dive through the flooded cabin of the **Abandoned Ship** to reach its hidden floor (**TM18 Rain Dance** and the **Scanner**). Captain Stern at Slateport Harbor trades a DeepSeaTooth or a DeepSeaScale for the Scanner; **Essence change:** either one evolves Clamperl when used on it.",
    "Optional: **Shoal Cave** on Route 125 changes with the tide. An old man makes a **Shell Bell** from four Shoal Salts and four Shoal Shells, a Black Belt gives you a **Focus Band**, and the ice room holds **TM07 Hail**.",
    "When you are ready, surf south from Mossdeep through **Route 127** to Route 128."
   ],
   "tips": [
    "In the Space Center double battle Maxie has Mightyena 42, Crobat 43 and Camerupt 44, and Tabitha has Camerupt 36, Mightyena 38 and Golbat 40.",
    "Underwater on Route 124 you can catch Clamperl (65%), Chinchou (30%) and a rare Relicanth (5%).",
    "Shoal Cave has Spheal (about 50%) and a 10% Snorunt in the ice room."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Barboach",
     "why": "Whiscash handles Camerupt and ignores Electric attacks; Routes 111/114 Good Rod."
    },
    {
     "species": "Electrike",
     "why": "Manectric picks off Crobat and Zubat; Routes 110/118."
    },
    {
     "species": "Makuhita",
     "why": "Hariyama beats Mightyena; Granite Cave."
    }
   ],
   "unlocks": [
    "HM08 Dive"
   ]
  },
  {
   "id": "e28",
   "title": "Seafloor Cavern",
   "summary": "Dive to Team Aqua's submarine on Route 128 and stop Archie from awakening Kyogre.",
   "areas": [
    "MAP_ROUTE128",
    "MAP_UNDERWATER_ROUTE128",
    "MAP_UNDERWATER_SEAFLOOR_CAVERN",
    "MAP_SEAFLOOR_CAVERN_ENTRANCE",
    "MAP_SEAFLOOR_CAVERN_ROOM1",
    "MAP_SEAFLOOR_CAVERN_ROOM2",
    "MAP_SEAFLOOR_CAVERN_ROOM3",
    "MAP_SEAFLOOR_CAVERN_ROOM4",
    "MAP_SEAFLOOR_CAVERN_ROOM5",
    "MAP_SEAFLOOR_CAVERN_ROOM6",
    "MAP_SEAFLOOR_CAVERN_ROOM7",
    "MAP_SEAFLOOR_CAVERN_ROOM8",
    "MAP_SEAFLOOR_CAVERN_ROOM9"
   ],
   "levelCap": 43,
   "steps": [
    "On **Route 128**, dive into the deep water and follow the trench to the cave; surface next to Captain Stern's stolen submarine inside **Seafloor Cavern**.",
    "Clear the rooms with **Rock Smash** and **Strength**, and ride the currents with Surf.",
    "Partway through, **Aqua Admin Shelly** (Sharpedo and Mightyena, level 37) battles you for payback.",
    "In the deepest room, pick up **TM26 Earthquake** on the high ledge, then battle **Aqua Leader Archie** (Mightyena, Crobat and a level 43 Sharpedo).",
    "The Red Orb wakes **Kyogre** anyway; it escapes and the weather turns wild. Maxie arrives, and the two leaders agree to set things right.",
    "Back on the surface, Steven tells you the strange weather comes from Sootopolis City."
   ],
   "tips": [
    "Boulder puzzles can be reset by leaving and re-entering the room.",
    "Sharpedo has Rough Skin, so special or non-contact attacks are safer.",
    "Route 128's Super Rod table has Corsola (15%) and Luvdisc."
   ],
   "bosses": [
    {
     "map": "MAP_SEAFLOOR_CAVERN_ROOM3",
     "name": "Shelly"
    },
    {
     "map": "MAP_SEAFLOOR_CAVERN_ROOM9",
     "name": "Archie"
    }
   ],
   "recommended": [
    {
     "species": "Electrike",
     "why": "Manectric deals with Sharpedo and Crobat at once; Routes 110/118."
    },
    {
     "species": "Magnemite",
     "why": "Magneton's Electric moves beat both Sharpedo and Crobat; New Mauville."
    },
    {
     "species": "Shroomish",
     "why": "Breloom's Mach Punch and Grass moves crush Sharpedo and Mightyena; Petalburg Woods."
    },
    {
     "species": "Makuhita",
     "why": "Hariyama takes Crunch well and hits back hard; Granite Cave."
    }
   ]
  },
  {
   "id": "e29",
   "title": "Sootopolis City & Sky Pillar",
   "summary": "Dive into Sootopolis, find Wallace and climb Sky Pillar to awaken Rayquaza.",
   "areas": [
    "MAP_ROUTE126",
    "MAP_UNDERWATER_ROUTE126",
    "MAP_UNDERWATER_SOOTOPOLIS_CITY",
    "MAP_SOOTOPOLIS_CITY",
    "MAP_CAVE_OF_ORIGIN_ENTRANCE",
    "MAP_CAVE_OF_ORIGIN_1F",
    "MAP_CAVE_OF_ORIGIN_B1F",
    "MAP_ROUTE129",
    "MAP_ROUTE130",
    "MAP_ROUTE131",
    "MAP_PACIFIDLOG_TOWN",
    "MAP_SKY_PILLAR_OUTSIDE",
    "MAP_SKY_PILLAR_ENTRANCE",
    "MAP_SKY_PILLAR_1F",
    "MAP_SKY_PILLAR_2F",
    "MAP_SKY_PILLAR_3F",
    "MAP_SKY_PILLAR_4F",
    "MAP_SKY_PILLAR_5F",
    "MAP_SKY_PILLAR_TOP"
   ],
   "levelCap": 45,
   "steps": [
    "Dive in the deep water on **Route 126** and surface inside the crater of **Sootopolis City**, where Groudon and Kyogre are fighting.",
    "Surf west from the Gym to meet **Steven**; he takes you to the **Cave of Origin** and asks you to find **Wallace** inside.",
    "Wallace is on B1F. He tells you about Rayquaza and, once you mention Sky Pillar, heads there.",
    "From Route 128, surf south through **Route 129** and **Route 130** to **Route 131**; Sky Pillar stands on the island on its north side.",
    "Wallace opens the door for you. Climb the tower (on 4F, drop through the cracked floor to reach the rest of 3F) and wake **Rayquaza** at the top; it flies off to Sootopolis.",
    "Back in Sootopolis, Rayquaza ends the fight and the weather returns to normal. Wallace gives you **HM07 Waterfall**.",
    "Optional: west of Sky Pillar, **Pacifidlog Town** has a man who gives **TM27 Return** to a friendly lead Pokémon (**TM21 Frustration** to an unfriendly one).",
    "Optional: Rayquaza is back on top of Sky Pillar. Climb it again with the Mach Bike to catch it at level 70, even before the League."
   ],
   "tips": [
    "Route 129 has a 1% surfing Wailord.",
    "Route 130's Mirage Island (Wynaut) only appears on some days.",
    "Sky Pillar has Banette, Claydol, Dusclops and a 6% Altaria on 5F."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Swablu",
     "why": "Altaria (35) is a Dragon type for Juan's Kingdra; Swablu on Routes 114/115 (Altaria itself on Sky Pillar 5F)."
    },
    {
     "species": "Wailmer",
     "why": "Wailord's huge HP and Water Spout; needed for the Regis later; Good Rod almost anywhere at sea."
    },
    {
     "species": "Duskull",
     "why": "Dusclops walls physical attackers; Duskull on Mt. Pyre or Routes 121/123 (Dusclops on Sky Pillar)."
    }
   ],
   "unlocks": [
    "HM07 Waterfall"
   ]
  },
  {
   "id": "e30",
   "title": "Sootopolis Gym: Juan",
   "summary": "Clear the cracking-ice puzzle and defeat Juan for the eighth badge.",
   "areas": [
    "MAP_SOOTOPOLIS_CITY",
    "MAP_SOOTOPOLIS_CITY_GYM_1F",
    "MAP_SOOTOPOLIS_CITY_GYM_B1F",
    "MAP_SOOTOPOLIS_CITY_HOUSE1",
    "MAP_SOOTOPOLIS_CITY_POKEMON_CENTER_1F",
    "MAP_SOOTOPOLIS_CITY_MART"
   ],
   "levelCap": 46,
   "steps": [
    "Get **TM31 Brick Break** from a house in Sootopolis; a girl in the Pokémon Center teaches Double-Edge.",
    "In the Gym, step on every ice tile in a room exactly once to open the stairs; stepping on a cracked tile again drops you to B1F.",
    "Challenge **Leader Juan**: Luvdisc, Whiscash, Sealeo, Crawdaunt and a level 46 Kingdra.",
    "Earn the **Rain Badge** (all Pokémon obey you, Waterfall works outside battle) and **TM03 Water Pulse**.",
    "Optional: with Waterfall, the upper part of Meteor Falls holds **TM02 Dragon Claw**, **TM23 Iron Tail** and the only Bagon."
   ],
   "tips": [
    "Kingdra is Water/Dragon and only weak to Dragon; it carries Ice Beam, Double Team and Rest, so hit it hard and fast.",
    "Whiscash is immune to Electric, so bring a Grass move as well."
   ],
   "bosses": [
    {
     "map": "MAP_SOOTOPOLIS_CITY_GYM_1F",
     "name": "Juan"
    }
   ],
   "recommended": [
    {
     "species": "Electrike",
     "why": "Manectric beats Luvdisc, Sealeo and Crawdaunt; Routes 110/118."
    },
    {
     "species": "Magnemite",
     "why": "Magneton resists Ice and hits the Water types hard, but keep it away from Whiscash's Earthquake; New Mauville."
    },
    {
     "species": "Shroomish",
     "why": "Breloom's Grass moves cover Whiscash and Mach Punch hits Sealeo; Petalburg Woods."
    },
    {
     "species": "Seedot",
     "why": "Shiftry (Leaf Stone on Route 119) brings Grass STAB for Whiscash; Routes 102/114."
    }
   ],
   "unlocks": [
    "Rain Badge",
    "TM03 Water Pulse",
    "Waterfall outside battle"
   ]
  },
  {
   "id": "e31",
   "title": "Ever Grande City & Victory Road",
   "summary": "Surf to Ever Grande, climb its waterfall and fight through Victory Road and Wally.",
   "areas": [
    "MAP_ROUTE128",
    "MAP_EVER_GRANDE_CITY",
    "MAP_EVER_GRANDE_CITY_POKEMON_CENTER_1F",
    "MAP_VICTORY_ROAD_1F",
    "MAP_VICTORY_ROAD_B1F",
    "MAP_VICTORY_ROAD_B2F",
    "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F"
   ],
   "levelCap": 45,
   "steps": [
    "Surf east through Route 128 to **Ever Grande City**, climb the waterfall and heal at the Pokémon Center.",
    "**Victory Road** needs Surf, Strength, Rock Smash and Waterfall; Flash is optional.",
    "On 1F, after crossing the bridges, **Wally** challenges you: Altaria, Delcatty, Roselia, Magneton and a level 45 Gardevoir.",
    "Work through B1F and B2F; a ladder from B2F leads to an isolated cliff on B1F with **TM29 Psychic**.",
    "Exit at the top and follow the path to the **Pokémon League**."
   ],
   "tips": [
    "Victory Road has Hariyama, Lairon, Medicham, Sableye and Mawile at around level 40.",
    "Rock Smash rocks on B1F hide Graveler and Geodude.",
    "Buy plenty of Full Restores and Revives at the League mart before going in."
   ],
   "bosses": [
    {
     "map": "MAP_VICTORY_ROAD_1F",
     "name": "Wally"
    }
   ],
   "recommended": [
    {
     "species": "Carvanha",
     "why": "Sharpedo's Dark moves beat Gardevoir; Good Rod on Routes 118/119."
    },
    {
     "species": "Barboach",
     "why": "Whiscash's Ground moves wipe out Magneton; Routes 111/114."
    },
    {
     "species": "Snorunt",
     "why": "Glalie's Ice moves deal four times damage to Altaria; Shoal Cave ice room."
    }
   ]
  },
  {
   "id": "e32",
   "title": "Elite Four & Champion Wallace",
   "summary": "Beat Sidney, Phoebe, Glacia and Drake back to back, then dethrone Champion Wallace.",
   "areas": [
    "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_1F",
    "MAP_EVER_GRANDE_CITY_POKEMON_LEAGUE_2F",
    "MAP_EVER_GRANDE_CITY_SIDNEYS_ROOM",
    "MAP_EVER_GRANDE_CITY_HALL1",
    "MAP_EVER_GRANDE_CITY_PHOEBES_ROOM",
    "MAP_EVER_GRANDE_CITY_HALL2",
    "MAP_EVER_GRANDE_CITY_GLACIAS_ROOM",
    "MAP_EVER_GRANDE_CITY_HALL3",
    "MAP_EVER_GRANDE_CITY_DRAKES_ROOM",
    "MAP_EVER_GRANDE_CITY_HALL4",
    "MAP_EVER_GRANDE_CITY_CHAMPIONS_ROOM",
    "MAP_EVER_GRANDE_CITY_HALL5",
    "MAP_EVER_GRANDE_CITY_HALL_OF_FAME"
   ],
   "levelCap": 58,
   "steps": [
    "Save, then enter **Sidney's** room: Dark types up to a level 49 Absol.",
    "**Phoebe** uses Ghosts (Dusclops, Banette, Sableye) up to level 51.",
    "**Glacia** brings Sealeo, Glalie and a level 53 Walrein.",
    "**Drake** fields Dragons led by a level 55 Salamence.",
    "Champion **Wallace** closes with Wailord, Tentacruel, Ludicolo, Whiscash, Gyarados and a level 58 Milotic.",
    "Enter the **Hall of Fame** and roll the credits."
   ],
   "tips": [
    "You cannot leave between Elite Four battles, so bring healing items.",
    "Electric and Grass attacks cover most of Wallace's team; Ludicolo and Whiscash need other answers.",
    "Ice moves are your best bet against Drake's Altaria, Flygon and Salamence.",
    "All Gym Leader, Elite Four and Champion teams in this data match vanilla Emerald."
   ],
   "bosses": [
    {
     "map": "MAP_EVER_GRANDE_CITY_SIDNEYS_ROOM",
     "name": "Sidney"
    },
    {
     "map": "MAP_EVER_GRANDE_CITY_PHOEBES_ROOM",
     "name": "Phoebe"
    },
    {
     "map": "MAP_EVER_GRANDE_CITY_GLACIAS_ROOM",
     "name": "Glacia"
    },
    {
     "map": "MAP_EVER_GRANDE_CITY_DRAKES_ROOM",
     "name": "Drake"
    },
    {
     "map": "MAP_EVER_GRANDE_CITY_CHAMPIONS_ROOM",
     "name": "Wallace"
    }
   ],
   "recommended": [
    {
     "species": "Makuhita",
     "why": "Hariyama beats most of Sidney's Dark team and Glacia's Ice types; Granite Cave or Victory Road."
    },
    {
     "species": "Carvanha",
     "why": "Sharpedo's Dark moves handle Phoebe's Ghosts; Good Rod on Routes 118/119."
    },
    {
     "species": "Electrike",
     "why": "Manectric covers Wallace's Water types and Glacia's Sealeo; Routes 110/118."
    },
    {
     "species": "Snorunt",
     "why": "Glalie's Ice Beam is the key to Drake's Dragons; Shoal Cave."
    }
   ],
   "unlocks": [
    "Hall of Fame",
    "Post-game"
   ]
  }
 ],
 "postgame": [
  {
   "id": "p01",
   "title": "After the Credits: Gifts, Beldum & the Roaming Eon Pokémon",
   "summary": "Collect post-game gifts in Littleroot and Mossdeep and set a Latias or Latios loose in Hoenn.",
   "areas": [
    "MAP_LITTLEROOT_TOWN",
    "MAP_LITTLEROOT_TOWN_BRENDANS_HOUSE_1F",
    "MAP_LITTLEROOT_TOWN_MAYS_HOUSE_1F",
    "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB",
    "MAP_MOSSDEEP_CITY_STEVENS_HOUSE"
   ],
   "levelCap": 50,
   "steps": [
    "You wake up at home; Dad gives you the **S.S. Ticket** for the S.S. Tidal.",
    "When the TV report asks about a Pokémon's colour, your answer decides whether **Latias** (red) or **Latios** (blue) roams Hoenn.",
    "Birch upgrades your Pokédex to National Mode; once you complete the Hoenn Pokédex he gives you all three Johto starters (**Chikorita**, **Cyndaquil** and **Totodile**, level 5), a hack change from vanilla's one.",
    "Fly to Mossdeep and take the **Beldum** Steven left in his house.",
    "Hunt the roaming Eon Pokémon with fast Pokémon, Mean Look users or the Master Ball."
   ],
   "tips": [
    "The roamer flees immediately; a Pokémon with Mean Look (Golbat, Dusclops) or a Master Ball makes it far easier.",
    "Beldum only knows Take Down until it evolves at 20, so use the Exp. Share or Lucky Egg."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Beldum",
     "why": "Metagross is one of the strongest Pokémon in the game; Steven's house."
    },
    {
     "species": "Golbat",
     "why": "Mean Look traps the roaming Eon Pokémon; many caves."
    },
    {
     "species": "Chikorita",
     "why": "All three Johto starters are yours after completing the Hoenn Pokédex; Birch's lab."
    }
   ]
  },
  {
   "id": "p02",
   "title": "The Battle Frontier",
   "summary": "Ride the S.S. Tidal to the Battle Frontier and pick up the hack's special gifts.",
   "areas": [
    "MAP_SLATEPORT_CITY_HARBOR",
    "MAP_LILYCOVE_CITY_HARBOR",
    "MAP_SS_TIDAL_CORRIDOR",
    "MAP_SS_TIDAL_ROOMS",
    "MAP_SS_TIDAL_LOWER_DECK",
    "MAP_BATTLE_FRONTIER_OUTSIDE_WEST",
    "MAP_BATTLE_FRONTIER_OUTSIDE_EAST",
    "MAP_BATTLE_FRONTIER_RECEPTION_GATE",
    "MAP_BATTLE_FRONTIER_POKEMON_CENTER_1F",
    "MAP_BATTLE_FRONTIER_SCOTTS_HOUSE",
    "MAP_BATTLE_FRONTIER_BATTLE_TOWER_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_DOME_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_PALACE_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_ARENA_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_FACTORY_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_PIKE_LOBBY",
    "MAP_BATTLE_FRONTIER_BATTLE_PYRAMID_LOBBY",
    "MAP_BATTLE_FRONTIER_EXCHANGE_SERVICE_CORNER",
    "MAP_ARTISAN_CAVE_1F",
    "MAP_ARTISAN_CAVE_B1F"
   ],
   "levelCap": 50,
   "steps": [
    "Show the S.S. Ticket at Slateport or Lilycove harbour and sail to the **Battle Frontier**; grab **TM49 Snatch** on board.",
    "In the Frontier's Pokémon Center, Sharon gives you the **Eon Ticket**, **Aurora Ticket**, **Mystic Ticket** and **Old Sea Map**; Greg gives a level 70 **Jirachi** once you show the Hoenn Pokédex diploma from Lilycove's Cove Lily Motel.",
    "Visit **Scott's house** for rare berries as your Frontier record grows.",
    "Challenge the seven facilities to earn Battle Points and Silver/Gold Symbols.",
    "Spend BP at the **Exchange Service Corner** on held items, vitamins and decorations.",
    "Surf around the east side to **Artisan Cave** to catch Smeargle (levels 40-50)."
   ],
   "tips": [
    "Hack change: all four event items are free here and Jirachi only needs the Hoenn Pokédex diploma, so every event island and Mythical is obtainable without Mystery Gift.",
    "Smeargle can Sketch any move it sees, which makes it a great support Pokémon."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Jirachi",
     "why": "Level 70 Steel/Psychic gift with great typing; Frontier Pokémon Center once you have the Hoenn Pokédex diploma."
    },
    {
     "species": "Smeargle",
     "why": "Sketch lets you build a custom support set; Artisan Cave."
    },
    {
     "species": "Beldum",
     "why": "Metagross shines in Frontier level 50 battles; Steven's house."
    }
   ],
   "unlocks": [
    "Jirachi",
    "Eon Ticket",
    "Aurora Ticket",
    "Mystic Ticket",
    "Old Sea Map"
   ]
  },
  {
   "id": "p03",
   "title": "Southern Island",
   "summary": "Use the Eon Ticket to meet the second Eon Pokémon on Southern Island.",
   "areas": [
    "MAP_LILYCOVE_CITY_HARBOR",
    "MAP_SLATEPORT_CITY_HARBOR",
    "MAP_SS_TIDAL_ROOMS",
    "MAP_SOUTHERN_ISLAND_EXTERIOR",
    "MAP_SOUTHERN_ISLAND_INTERIOR"
   ],
   "levelCap": 50,
   "steps": [
    "Board the S.S. Tidal with the **Eon Ticket** and choose Southern Island.",
    "Walk to the island's centre to find whichever of **Latias** or **Latios** is not roaming.",
    "Save first, then weaken it and throw Ultra Balls or Timer Balls.",
    "Sail back to Lilycove when you are done; the island can only be visited with the ticket."
   ],
   "tips": [
    "The Eon Pokémon here is level 50 and holds a Soul Dew.",
    "Catching both Eon Pokémon in one save is possible because the other one roams."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Breloom",
     "why": "Stun Spore keeps the target paralysed for easier throws; evolve Shroomish from Petalburg Woods."
    },
    {
     "species": "Golbat",
     "why": "Mean Look stops a fleeing target and Confuse Ray slows it; caves."
    }
   ]
  },
  {
   "id": "p04",
   "title": "Sky Pillar: Rayquaza",
   "summary": "Return to the crumbling Sky Pillar on the Mach Bike and catch Rayquaza.",
   "areas": [
    "MAP_ROUTE131",
    "MAP_SKY_PILLAR_OUTSIDE",
    "MAP_SKY_PILLAR_ENTRANCE",
    "MAP_SKY_PILLAR_1F",
    "MAP_SKY_PILLAR_2F",
    "MAP_SKY_PILLAR_3F",
    "MAP_SKY_PILLAR_4F",
    "MAP_SKY_PILLAR_5F",
    "MAP_SKY_PILLAR_TOP"
   ],
   "levelCap": 70,
   "steps": [
    "Fly to Pacifidlog and surf to **Sky Pillar** on Route 131.",
    "The floors have cracked since your last visit; ride the **Mach Bike** at full speed over cracked tiles.",
    "At the summit, save and battle the level 70 **Rayquaza**.",
    "Put it to sleep or paralyse it, then use Ultra Balls, Timer Balls or the Master Ball."
   ],
   "tips": [
    "Stopping on a cracked tile drops you to the floor below; plan straight lines.",
    "Ice moves do four times damage, so avoid them while catching."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Shroomish",
     "why": "Breloom's Stun Spore keeps Rayquaza still for catching; Petalburg Woods."
    },
    {
     "species": "Skarmory",
     "why": "Resists Dragon and Flying hits while you throw balls; Route 113."
    },
    {
     "species": "Aron",
     "why": "Aggron's Steel typing walls Rayquaza's attacks; Granite Cave."
    }
   ]
  },
  {
   "id": "p05",
   "title": "Weather Institute: Kyogre & Groudon",
   "summary": "Track abnormal weather to the Marine Cave and Terra Cave to catch the two titans.",
   "areas": [
    "MAP_ROUTE119_WEATHER_INSTITUTE_2F",
    "MAP_ROUTE105",
    "MAP_ROUTE125",
    "MAP_ROUTE127",
    "MAP_ROUTE129",
    "MAP_MARINE_CAVE_ENTRANCE",
    "MAP_MARINE_CAVE_END",
    "MAP_ROUTE114",
    "MAP_ROUTE115",
    "MAP_ROUTE116",
    "MAP_ROUTE118",
    "MAP_TERRA_CAVE_ENTRANCE",
    "MAP_TERRA_CAVE_END"
   ],
   "levelCap": 70,
   "steps": [
    "Talk to the scientist on **Weather Institute 2F**; he reports a heavy rain or a drought somewhere in Hoenn.",
    "Heavy rain marks the **Marine Cave**: Dive in the stormy area on Route 105, 125, 127 or 129.",
    "Drought marks the **Terra Cave**: look for the cave opening on Route 114, 115, 116 or 118.",
    "Catch **Kyogre** or **Groudon**, then ask the scientist again for the other's location."
   ],
   "tips": [
    "The cave location moves around, so check the Institute again if you cannot find it.",
    "Neither cave has a marker for the legendary in this site's data; save before the battle."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Lotad",
     "why": "Ludicolo absorbs Kyogre's rain-boosted attacks well; Routes 102/114."
    },
    {
     "species": "Wailmer",
     "why": "Wailord's massive HP survives Groudon's attacks; fishing everywhere."
    },
    {
     "species": "Golbat",
     "why": "Mean Look and Confuse Ray help secure the catch; caves."
    }
   ]
  },
  {
   "id": "p06",
   "title": "Sealed Chamber & the Legendary Golems",
   "summary": "Read the braille in the Sealed Chamber to open the tombs of Regirock, Regice and Registeel.",
   "areas": [
    "MAP_ROUTE134",
    "MAP_UNDERWATER_ROUTE134",
    "MAP_UNDERWATER_SEALED_CHAMBER",
    "MAP_SEALED_CHAMBER_OUTER_ROOM",
    "MAP_SEALED_CHAMBER_INNER_ROOM",
    "MAP_ROUTE111",
    "MAP_DESERT_RUINS",
    "MAP_ROUTE105",
    "MAP_ISLAND_CAVE",
    "MAP_ROUTE120",
    "MAP_ANCIENT_TOMB"
   ],
   "levelCap": 40,
   "steps": [
    "Dive on **Route 134** to find the underwater entrance to the **Sealed Chamber**.",
    "Read the braille in the outer room; using **Dig** on the marked wall opens the inner room.",
    "In the inner room, put **Relicanth** first and **Wailord** last in your party and read the tablet; the tombs open.",
    "**Desert Ruins** (Route 111): follow the braille's step directions and use Rock Smash for **Regirock**.",
    "**Island Cave** (Route 105): stand still until the door opens for **Regice**.",
    "**Ancient Tomb** (Route 120): use Fly from the centre of the room for **Registeel**."
   ],
   "tips": [
    "All three Regis are level 40 statics in this data; save before each battle.",
    "Relicanth is a 5% underwater encounter on Routes 124 and 126; Wailord is a 1% surfer on Route 129 or a level 40 Wailmer evolution."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Relicanth",
     "why": "Required to open the Regi tombs; underwater Routes 124/126."
    },
    {
     "species": "Wailmer",
     "why": "Evolve it into the Wailord the puzzle requires; fishing at sea."
    },
    {
     "species": "Shroomish",
     "why": "Breloom's Stun Spore keeps the Regis paralysed; Petalburg Woods."
    }
   ]
  },
  {
   "id": "p07",
   "title": "Event Islands: Mew, Deoxys, Lugia & Ho-Oh",
   "summary": "Use the tickets from the Battle Frontier to visit Faraway Island, Birth Island and Navel Rock.",
   "areas": [
    "MAP_LILYCOVE_CITY_HARBOR",
    "MAP_SS_TIDAL_ROOMS",
    "MAP_FARAWAY_ISLAND_ENTRANCE",
    "MAP_FARAWAY_ISLAND_INTERIOR",
    "MAP_BIRTH_ISLAND_HARBOR",
    "MAP_BIRTH_ISLAND_EXTERIOR",
    "MAP_NAVEL_ROCK_EXTERIOR",
    "MAP_NAVEL_ROCK_ENTRANCE",
    "MAP_NAVEL_ROCK_B1F",
    "MAP_NAVEL_ROCK_UP1",
    "MAP_NAVEL_ROCK_UP2",
    "MAP_NAVEL_ROCK_UP3",
    "MAP_NAVEL_ROCK_UP4",
    "MAP_NAVEL_ROCK_TOP",
    "MAP_NAVEL_ROCK_BOTTOM"
   ],
   "levelCap": 70,
   "steps": [
    "With the **Old Sea Map**, sail to **Faraway Island** and chase **Mew** through the tall grass.",
    "With the **Aurora Ticket**, visit **Birth Island** and push the triangle in the right pattern to summon **Deoxys**.",
    "With the **Mystic Ticket**, travel to **Navel Rock**: climb up for **Ho-Oh** and go down for **Lugia**.",
    "Pick up the hidden **Sacred Ash** at the top of Navel Rock."
   ],
   "tips": [
    "Mew moves when you move; corner it against the grass edges before touching it.",
    "Mew and Deoxys are level 30; Ho-Oh and Lugia are level 70."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Golbat",
     "why": "Mean Look stops Mew and the Navel Rock birds from escaping turns; caves."
    },
    {
     "species": "Shroomish",
     "why": "Status support with Stun Spore and Leech Seed; Petalburg Woods."
    }
   ]
  },
  {
   "id": "p08",
   "title": "Meteor Falls Depths: Bagon & Steven",
   "summary": "Waterfall into the back of Meteor Falls to catch Bagon and battle Steven's level 78 team.",
   "areas": [
    "MAP_METEOR_FALLS_1F_1R",
    "MAP_METEOR_FALLS_1F_2R",
    "MAP_METEOR_FALLS_B1F_1R",
    "MAP_METEOR_FALLS_B1F_2R",
    "MAP_METEOR_FALLS_STEVENS_CAVE"
   ],
   "levelCap": 78,
   "steps": [
    "Use **Waterfall** inside Meteor Falls to reach the back rooms.",
    "Catch **Bagon** (25%) in the lower back room and pick up **TM02 Dragon Claw**.",
    "Find the hidden side cave where **Steven** waits.",
    "Battle Steven: Skarmory, Claydol, Aggron, Cradily, Armaldo and a level 78 Metagross."
   ],
   "tips": [
    "Ground and Water moves cover most of Steven's team, but Skarmory and Claydol ignore Ground.",
    "The back rooms also have Golbat, Lunatone and Solrock in the high 30s."
   ],
   "bosses": [
    {
     "map": "MAP_METEOR_FALLS_STEVENS_CAVE",
     "name": "Steven"
    }
   ],
   "recommended": [
    {
     "species": "Groudon",
     "why": "Earthquake devastates Aggron, Metagross and Armaldo; Terra Cave."
    },
    {
     "species": "Kyogre",
     "why": "Rain-boosted Water moves crush Aggron, Claydol and Armaldo; Marine Cave."
    },
    {
     "species": "Magnemite",
     "why": "Magneton covers Skarmory and resists much of the team; New Mauville."
    }
   ]
  },
  {
   "id": "p09",
   "title": "Gym Leader & Wally Rematches",
   "summary": "Use PokéNav Match Call to rematch the Gym Leaders and Wally with much stronger teams.",
   "areas": [
    "MAP_RUSTBORO_CITY_GYM",
    "MAP_DEWFORD_TOWN_GYM",
    "MAP_MAUVILLE_CITY_GYM",
    "MAP_LAVARIDGE_TOWN_GYM_1F",
    "MAP_PETALBURG_CITY_GYM",
    "MAP_FORTREE_CITY_GYM",
    "MAP_MOSSDEEP_CITY_GYM",
    "MAP_SOOTOPOLIS_CITY_GYM_1F",
    "MAP_VICTORY_ROAD_1F",
    "MAP_TRAINER_HILL_ENTRANCE"
   ],
   "levelCap": 66,
   "steps": [
    "After the Hall of Fame, Gym Leaders call you through the **PokéNav** when they are ready for a rematch.",
    "Each leader has up to four rematch tiers, adding Kanto and Johto Pokémon (Roxanne's fossils, Norman's Blissey, Winona's Dragonite and more).",
    "Final tiers reach level 52-66; Juan's level 66 Kingdra is the toughest ace.",
    "Wally can also be rematched at Victory Road, up to a level 57 Gardevoir.",
    "Try **Trainer Hill** for timed floor-by-floor battle challenges."
   ],
   "tips": [
    "Rematch teams in this data match vanilla Emerald's rematch rosters.",
    "Brawly's last tier adds Hitmonlee, Hitmonchan and Hitmontop around Hariyama."
   ],
   "bosses": [
    {
     "map": "MAP_RUSTBORO_CITY_GYM",
     "name": "Roxanne"
    },
    {
     "map": "MAP_DEWFORD_TOWN_GYM",
     "name": "Brawly"
    },
    {
     "map": "MAP_MAUVILLE_CITY_GYM",
     "name": "Wattson"
    },
    {
     "map": "MAP_LAVARIDGE_TOWN_GYM_1F",
     "name": "Flannery"
    },
    {
     "map": "MAP_PETALBURG_CITY_GYM",
     "name": "Norman"
    },
    {
     "map": "MAP_FORTREE_CITY_GYM",
     "name": "Winona"
    },
    {
     "map": "MAP_MOSSDEEP_CITY_GYM",
     "name": "Tate & Liza"
    },
    {
     "map": "MAP_SOOTOPOLIS_CITY_GYM_1F",
     "name": "Juan"
    },
    {
     "map": "MAP_VICTORY_ROAD_1F",
     "name": "Wally"
    }
   ],
   "recommended": [
    {
     "species": "Beldum",
     "why": "Metagross resists a huge range of attacks; Steven's house."
    },
    {
     "species": "Bagon",
     "why": "Salamence hits nearly everything hard; Meteor Falls B1F."
    },
    {
     "species": "Trapinch",
     "why": "Flygon is immune to Electric and its Ground moves hit Wattson and Flannery hard; Route 111 desert."
    }
   ]
  },
  {
   "id": "p10",
   "title": "Safari Zone Expansion, Altering Cave & Mirage Island",
   "summary": "Catch Johto Pokémon in the new Safari areas and the Altering Cave, and look for Mirage Island's Wynaut.",
   "areas": [
    "MAP_ROUTE121_SAFARI_ZONE_ENTRANCE",
    "MAP_SAFARI_ZONE_NORTHEAST",
    "MAP_SAFARI_ZONE_SOUTHEAST",
    "MAP_ROUTE103",
    "MAP_ALTERING_CAVE",
    "MAP_ROUTE130"
   ],
   "levelCap": 40,
   "steps": [
    "The Safari Zone's **northeast** and **southeast** areas open after the Hall of Fame.",
    "Northeast: Aipom, Teddiursa, Sunkern, Ledyba, Hoothoot, Pineco, Houndour and Miltank, plus Shuckle under Rock Smash rocks.",
    "Southeast: Mareep, Sunkern, Spinarak, Snubbull, Stantler and Gligar, with Wooper, Quagsire and Remoraid in the water.",
    "Surf north on Route 103 to the **Altering Cave**.",
    "On Route 130, check for **Mirage Island**, where Wynaut lives at levels 5-50."
   ],
   "tips": [
    "Hack change: Altering Cave's table holds Mareep, Houndour, Stantler, Shuckle, Teddiursa, Smeargle, Aipom and Pineco instead of only Zubat.",
    "Octillery is a 1% Super Rod catch in the southeast Safari area.",
    "The **Desert Underpass** (Route 114, Fossil Maniac's tunnel) holds the two Hoenn starters you did not pick at level 5, plus the fossil you left behind."
   ],
   "bosses": [],
   "recommended": [
    {
     "species": "Heracross",
     "why": "Strong Bug/Fighting attacker; Safari Zone North."
    },
    {
     "species": "Absol",
     "why": "Dark attacker for Frontier teams; Route 120."
    }
   ]
  }
 ]
};
