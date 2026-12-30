// Static guide data: trophies, 100% stats, sub-checklists, fastest route & map layers
const STAGES = {
  1: { name: "Stage 1: Welcome to Leonida! Main Story", desc: "Play through Chapters 1–5 at your own pace. Zero missables." },
  2: { name: "Stage 2: Strangers & Freaks", desc: "Complete character questlines & 8 of 9 Stranger strands." },
  3: { name: "Stage 3: Clean-up & Miscellaneous Trophies", desc: "One-off tasks, combat feats, robberies, properties & Easter eggs." },
  4: { name: "Stage 4: Grind Towards 100% Completion", desc: "Unlock the 100% checklist after the story and clear all collectibles & challenges." },
  5: { name: "Stage 5: Platinum! Leonida Legend", desc: "Unlock all 54 other trophies." }
};

const TROPHIES = [
  // STAGE 1: STORY (12)
  { id:"just-like-paradise", stage:1, title:"Just Like Paradise", grade:"Bronze", gs:15, rarity:"98.98%", hidden:true, tags:["Story"],
    desc:"Complete Gone Fishing.",
    tips:"Automatic story trophy after completing the 2nd main mission in Chapter 1 ('Gone Fishing'), where Jason and Cal rescue Donnie from the Kingfishers using Brian's seaplane." },
  { id:"paradise-lost", stage:1, title:"Paradise Lost", grade:"Bronze", gs:15, rarity:"82.95%", hidden:true, tags:["Story"],
    desc:"Complete Chapter 1.",
    tips:"Automatic story trophy after completing the final Chapter 1 mission, 'Discharge Time' (escaping the Vice City hospital toward Kelly County)." },
  { id:"ts-ass-drug-money", stage:1, title:"T**s Ass Drug Money", grade:"Bronze", gs:15, rarity:"70.49%", hidden:true, tags:["Story"],
    desc:"Complete Chapter 2.",
    tips:"Automatic story trophy after completing the final Chapter 2 mission, 'Checking Out' (escaping the Starlet Motel ambush)." },
  { id:"trust", stage:1, title:"Trust", grade:"Bronze", gs:15, rarity:"78.03%", hidden:true, tags:["Story"],
    desc:"Complete Breakfast Run.",
    tips:"Automatic story trophy after completing the 8th main mission in Chapter 2, 'Breakfast Run' (introduces the Heist / Robbery system)." },
  { id:"vice-city-baby", stage:1, title:"Vice City, Baby!", grade:"Bronze", gs:15, rarity:"36.20%", hidden:true, tags:["Story"],
    desc:"Complete Chapter 3.",
    tips:"Automatic story trophy after completing 'The Cartel Heist' and waking up at Y Hotel on Ocean Beach." },
  { id:"break-the-bank", stage:1, title:"Break the Bank", grade:"Bronze", gs:15, rarity:"36.34%", hidden:true, tags:["Story"],
    desc:"Complete The Cartel Heist.",
    tips:"Automatic story trophy after robbing the Sinfrontera National Bank with Raul's squad at the end of Chapter 3." },
  { id:"family-matters", stage:1, title:"Family Matters", grade:"Bronze", gs:15, rarity:"26.54%", hidden:true, tags:["Story"],
    desc:"Complete Child's Play.",
    tips:"Automatic story trophy after completing Chapter 4's 17th mission, 'Child's Play' (rescuing Rafa and chasing down Gustavo)." },
  { id:"dwnfall", stage:1, title:"DWNFALL", grade:"Bronze", gs:15, rarity:"24.32%", hidden:true, tags:["Story"],
    desc:"Complete Headliners.",
    tips:"Automatic story trophy after completing Chapter 4's 18th mission, 'Headliners' (Real Dimez show security at VYB)." },
  { id:"hi-jacked", stage:1, title:"Hi-Jacked", grade:"Bronze", gs:15, rarity:"24.05%", hidden:true, tags:["Story"],
    desc:"Complete VCIA Takedown.",
    tips:"Automatic story trophy after completing Chapter 4's 23rd mission, 'VCIA Takedown' (airport plane & van hijackings)." },
  { id:"top-of-the-world-ma", stage:1, title:"Top Of The World, Ma", grade:"Bronze", gs:15, rarity:"22.06%", hidden:true, tags:["Story"],
    desc:"Complete Chapter 4.",
    tips:"Automatic story trophy after completing 'Starting from Zero'. Note: 'Sunset' is the point of no return for Chapter 4." },
  { id:"snow-storm", stage:1, title:"Snow Storm", grade:"Bronze", gs:15, rarity:"21.58%", hidden:true, tags:["Story"],
    desc:"Complete Operation Savage Glory.",
    tips:"Automatic story trophy after Chapter 5's 5th mission, 'Operation Savage Glory' (the Coast Guard Cargobob cocaine heist)." },
  { id:"you-gotta-know-when-to-get-off", stage:1, title:"You Gotta Know When to Get Off", grade:"Gold", gs:50, rarity:"20.18%", hidden:true, tags:["Story"],
    desc:"Complete the final mission.",
    tips:"Complete Chapter 5 finale 'The End of the Road'. Unlocks the 100% Checklist (Pause → Progress → Stats → 100% Completion) and Cheats. Returns you pre-finale afterward; endings don't block any trophies." },

  // STAGE 2: STRANGERS & FREAKS (6)
  { id:"road-to-rehabilitation", stage:2, title:"Road to Rehabilitation", grade:"Bronze", gs:15, rarity:"36.33%", hidden:true, tags:["Side Quest"],
    desc:"Complete the final mission for Andy.",
    tips:"Unlocks after Ch. 3 'Mami Knows Best' & 'Car Service' when Andy texts Lucia. Missions: Climbing The Cellerichain (1-3) → Pay the Cellerica fee ($5,000) → Peach! → Read the label → Puff Puff Pass (defend Andy & kill Cecilia)." },
  { id:"this-was-no-boat-accident", stage:2, title:"This Was No Boat Accident", grade:"Bronze", gs:15, rarity:"31.33%", hidden:true, tags:["Side Quest"],
    desc:"Complete the final mission for Kenton.",
    tips:"Unlocks after Ch. 1 'Island Dreams' (Kenton pauses after Ch. 1 and returns late Ch. 2). Find the first 3 marked Kenton Sets with scuba + metal detector → Check in with Kenton → complete 'Maritime Dispute' in Gambit Bay." },
  { id:"the-lone-rider", stage:2, title:"The Lone Rider", grade:"Bronze", gs:15, rarity:"30.51%", hidden:true, tags:["Side Quest"],
    desc:"Complete the final mission for Billy.",
    tips:"Unlocks after Ch. 2 'Coffee Break' at Thrillbilly Mud Club. Missions: Thrillbillies → Twist Wrist, Smash, Grab → Mall Rats (late Ch. 3+) → The Impaler (reply to Wyman) → Hometown Heroes (both Jason & Lucia)." },
  { id:"supply-and-demand", stage:2, title:"Supply & Demand", grade:"Bronze", gs:15, rarity:"17.00%", hidden:true, tags:["Side Quest"],
    desc:"Complete the final mission for Randy.",
    tips:"Unlocks after Ch. 3 'Clonin' Keys, Makin' G's' (Key Cloner). Use WAiNK to scan high-end cars for Randy's Wish List (deliver pristine for bigger payouts toward $200k Vehicles Fenced), then finish Coquette D10 → Dale Mamba → Mansion Thrax → 'Delivery Day'." },
  { id:"spin-on-this", stage:2, title:"Spin On This!", grade:"Bronze", gs:15, rarity:"25.52%", hidden:true, tags:["Side Quest"],
    desc:"Complete the final mission for Tyrone.",
    tips:"Jason-only questline after Ch. 3 'Here, Kitty Kitty'. Destroy 10–15 of the 20 Synthetic Kitty Litter Labs (shoot purple beakers), then finish 'Spin On This!' (shoot to lure clerk out, loot key, go down stairs behind counter, plant explosives, chase Rocky)." },
  { id:"strangers-and-freaks", stage:2, title:"Strangers & Freaks", grade:"Silver", gs:30, rarity:"10.01%", hidden:false, tags:["Side Quest"],
    desc:"Complete 8 mission strands for strangers across the state of Leonida.",
    tips:"9 strands exist: Freddie, Kirk, Dodo, Alvan, Dr Merle, Papa AudaCity, Pilot Pete (Jason), Kyle [BUGGY/MISSABLE if killed early or plane crashed], and Yago. Complete any 8 (recommended: skip Kyle if needed). Track all 9 in the Sub-Checklists tab!" },

  // STAGE 3: CLEAN-UP & MISC (19)
  { id:"baited-my-tackle", stage:3, title:"Baited My Tackle", grade:"Bronze", gs:10, rarity:"57.25%", hidden:false, tags:["Side Quest"],
    desc:"Beat Cal in a fishing challenge.",
    tips:"After picking up Lucia from prison, Cal texts Jason to catch a stoplight parrotfish > 0.9kg (2lbs). Grab rod & boat from Kenton's Docks, use Focus to spot fish hotspots, catch it, and text Cal the photo." },
  { id:"stick-fiddler", stage:3, title:"Stick Fiddler", grade:"Bronze", gs:10, rarity:"18.71%", hidden:false, tags:["Misc"],
    desc:"Complete an arcade game.",
    tips:"Play 'Bang! For Your Buck' at The Rusty Anchor (15 bars have it). Shoot bucks, avoid does, reload during empty screens, aim for headshots & combos to hit $250,000+ across stages 1–2 to unlock and clear stage 3." },
  { id:"hot-together", stage:3, title:"Hot Together", grade:"Bronze", gs:20, rarity:"41.41%", hidden:false, tags:["Misc"],
    desc:"Lose a 4 star Wanted Level with your partner and escape the heat.",
    tips:"After Ch. 2 'Coffee Break', hold Right D-Pad + Triangle to meet up with your partner. Combine with Retail Therapy or Maximum Withdrawal, OR steal a plane from VCIA / fly over restricted airspace and fly low/far." },
  { id:"retail-therapy", stage:3, title:"Retail Therapy", grade:"Bronze", gs:20, rarity:"17.99%", hidden:false, tags:["Misc"],
    desc:"Rob 3 shops back-to-back with your partner without losing your Wanted Level.",
    tips:"Call your partner, pick 3 Stick-Ups or Smash 'N' Grabs close together, and rob just the cash drawer or safe at each before your Wanted Level clears. Escape after the 3rd store." },
  { id:"gunslinger", stage:3, title:"Gunslinger", grade:"Bronze", gs:10, rarity:"13.29%", hidden:false, tags:["Misc"],
    desc:"Take down 5 enemies in a single use of Combat Focus.",
    tips:"Cannot deactivate & reactivate Focus. Get Positive Mental Attitude first for longer Focus, fill bar, pop Adrenaline, manual save, and go to Nova Auto Junkyard (M7 Illegal Operation) where 5 enemies sit around one table." },
  { id:"catch-me-if-you-can", stage:3, title:"Catch Me If You Can", grade:"Bronze", gs:15, rarity:"13.82%", hidden:true, tags:["Misc"],
    desc:"Make an unscheduled departure at VCIA.",
    tips:"At Vice City International Airport, find a commercial passenger plane connected to a boarding bridge at a departure gate. Climb the stairs next to the bridge, break into the door, enter cockpit, reverse, taxi, take off, and fly away." },
  { id:"challenging-tank", stage:3, title:"Challenging Tank", grade:"Bronze", gs:15, rarity:"11.24%", hidden:true, tags:["Misc"],
    desc:"Kinda hot in these Rhinos.",
    tips:"Save first! Go to Mile Zero Air Station (island west of the Keys), head to the southern end of the military base, jump in a Rhino tank, and shoot enemies while inside it." },
  { id:"sneakthief", stage:3, title:"Sneakthief", grade:"Bronze", gs:10, rarity:"23.55%", hidden:false, tags:["Misc"],
    desc:"Rob a jewelry store without being detected.",
    tips:"Unlocks after Ch. 3 'Yasmani's Jewelry Jobs' (Snap Gun). Best spot: Richardson Jewelry & Diamonds (Vice City). Snap Gun the rear door → crouch & disable wall security panel → destroy office DVR → grab sticky-note safe code → loot safe only & exit rear." },
  { id:"a-classic-blitz-play", stage:3, title:"A Classic Blitz Play", grade:"Bronze", gs:10, rarity:"16.00%", hidden:false, tags:["Misc"],
    desc:"Rob an Armored Truck and escape.",
    tips:"Either sticky-bomb an armored truck's rear doors in Vice City and escape, OR follow an armored truck (buy $10k tip from Yasmani in Ch. 4+) into a Bank Vault robbery and escape — both count!" },
  { id:"the-goodtime-state", stage:3, title:"The Goodtime State", grade:"Bronze", gs:20, rarity:"9.38%", hidden:false, tags:["Misc"],
    desc:"Explore all of Leonida.",
    tips:"Grab a plane and fly over remaining blacked-out areas around the outskirts of the map (great to pair with air stunts). Pops slightly before 100.0% pixel reveal." },
  { id:"in-the-beginning", stage:3, title:"In The Beginning…", grade:"Bronze", gs:10, rarity:"15.92%", hidden:true, tags:["Misc"],
    desc:"Enjoy a cocktail with a view on Ocean Beach.",
    tips:"GTA: Vice City homage. Go to the Ocean View Rooftop Bar on Ocean Beach, buy an Apple Martini, and drink it while standing by the bar." },
  { id:"capital-offense", stage:3, title:"Capital Offense", grade:"Bronze", gs:15, rarity:"25.99%", hidden:true, tags:["Misc"],
    desc:"Smash your way out of a vehicle showroom in classic style.",
    tips:"GTA III homage. After Ch. 3 'Clonin' Keys, Makin' G's', go to the vehicle showroom in southern Vice City, use Key Cloner on the specific BLUE Banshee inside, and drive straight through the glass window." },
  { id:"lets-go-bowling", stage:3, title:"Let’s Go Bowling", grade:"Bronze", gs:15, rarity:"53.37%", hidden:true, tags:["Misc"],
    desc:"Follow-through at the Kolt & Associates' bowling alley.",
    tips:"At Kingpin Bowling (Port Gellhorn, unlocks Ch. 2 'Hit Kingpin Bowling'), loot ALL 3 key valuables: 1) Crowex Octane 'Orca' Watch, 2) Gutterball Moreland 850 Shotgun, 3) Locked Safe (code: 0300 or sticky bomb), then escape." },
  { id:"personal-best", stage:3, title:"Personal Best", grade:"Bronze", gs:15, rarity:"32.52%", hidden:true, tags:["Misc"],
    desc:"A partnership with mass appeal.",
    tips:"Get BOTH Jason and Lucia to Strength Level 4. Call your partner, go to a gym, buy & eat protein bars from the vending machine (give one to partner), lift weights (pink heart), sleep next day, repeat ~12 times." },
  { id:"bad-luck-i-guess", stage:3, title:"Bad Luck, I Guess", grade:"Bronze", gs:15, rarity:"15.11%", hidden:true, tags:["Misc"],
    desc:"Second time's the charm.",
    tips:"After Ch. 3 'Credit Check', go as LUCIA SOLO (no Jason) to the Payday Loans store in Little Cuba, Vice City. Loot all 3 cash drawers behind the counter and escape the cops ON FOOT without entering any vehicle." },
  { id:"the-truth-is-out-there", stage:3, title:"The Truth Is Out There", grade:"Bronze", gs:15, rarity:"38.22%", hidden:true, tags:["Side Quest"],
    desc:"What the hell just happened?",
    tips:"Go SOLO (no partner) to the dirt roads NW of Starlet Motel (Kelly County) after 2:00 AM. Find an abandoned car with flashing lights (random spawn, leave & return if missing), follow trail to UFO, help abducted woman, walk back to her car." },
  { id:"ten-pin", stage:3, title:"Ten Pin", grade:"Bronze", gs:15, rarity:"12.56%", hidden:true, tags:["Misc"],
    desc:"Bowl 'em over with a melee drive-by.",
    tips:"Kick 10 different pedestrians within 60 seconds while riding a motorcycle (press Square). Head to crowded Ocean Beach on a medium-speed bike and don't spam Square so you don't drain stamina." },
  { id:"little-boxes", stage:3, title:"Little Boxes", grade:"Bronze", gs:15, rarity:"29.52%", hidden:false, tags:["Misc"],
    desc:"Purchase all garage properties.",
    tips:"Wait until you unlock BuckMe Gold for a 20% discount ($160,000 total instead of $200,000). Buy all 8 garages via the Vice City Real Estate app. Store 'n' Bolt unlocks after Ch. 3 'Dubious Provenance'." },
  { id:"on-the-spot", stage:3, title:"On the Spot", grade:"Bronze", gs:15, rarity:"24.99%", hidden:false, tags:["Misc"],
    desc:"Register 10 vehicles to the Scooter Bros app.",
    tips:"Do this after Little Boxes so you have garage slots. WAiNK scan 10 DIFFERENT cheap vehicles and register them with Moses (early game) or at any Pay 'N' Spray (Ch. 3+)." },

  // STAGE 4: 100% GRIND (17)
  { id:"positive-mental-attitude", stage:4, title:"Positive Mental Attitude", grade:"Bronze", gs:10, rarity:"11.52%", hidden:false, tags:["Collectable"],
    desc:"Meditate at every spot across Leonida.",
    tips:"NOT missable! Do Ch. 1 Key Lento meditation OR Ch. 2 'Learn to meditate together' with 1 character (1/18). Then meditate at the next 8 spots with BOTH Jason & Lucia (17/18). Finally, Ascent Mountain on Mt. Kalaga unlocks for both together (18/18). Permanently boosts Focus!" },
  { id:"fair-game", stage:4, title:"Fair Game", grade:"Bronze", gs:15, rarity:"12.00%", hidden:true, tags:["Collectable"],
    desc:"Hunt a unique animal for Bret.",
    tips:"Jason-only, unlocked after Ch. 2 'Coffee Break' ('Veteran Hunted'). Fastest: after Bret's 2nd Target Deck, he texts about a Unique Buck on Snapmatic. Use Wortham W-22 or Killtelligence SM-69, Focus for hotspot, kill & photo-text Bret. Also Target Decks 13–15 are unique animals." },
  { id:"pest-control", stage:4, title:"Pest Control", grade:"Bronze", gs:20, rarity:"19.26%", hidden:false, tags:["Collectable"],
    desc:"Rob an Illegal Operation belonging to each gang.",
    tips:"9 gangs total (39 ops, or 40 w/ Ultimate Edition). Loot ALL key valuables (not just killing enemies) at 1 op from each of the 9 gangs: Kingfishers, Kolt & Associates, M7, La Polilla Negra, Final Chapter, San4San, PTT Youngin$, The Guardia Brothers, Criminals." },
  { id:"maximum-withdrawal", stage:4, title:"Maximum Withdrawal", grade:"Silver", gs:40, rarity:"10.27%", hidden:false, tags:["Collectable"],
    desc:"Rob 5 Bank Vaults and escape.",
    tips:"8 Big Banks have vaults (need all 8 for 100%). Unlocks Ch. 4 'That's Where the Money Is...'. Buy $10k armored truck tips from Yasmani, follow truck until guard opens vault, bring partner to carry extra bags, escape 4-star heat." },
  { id:"dime-on-the-dollar", stage:4, title:"Dime on the Dollar", grade:"Bronze", gs:20, rarity:"27.17%", hidden:false, tags:["Collectable"],
    desc:"Earn $250,000 laundering Marked Bills through your contacts.",
    tips:"Wait for Ch. 4 Bank Vaults — each vault yields $50k–$100k+ in Marked Bills. Fence them through your contacts (Yasmani tips speed this up)." },
  { id:"treat-yo-self", stage:4, title:"Treat Yo Self", grade:"Bronze", gs:15, rarity:"48.77%", hidden:false, tags:["Misc"],
    desc:"Spend $100,000 across all shops.",
    tips:"Real estate does NOT count. Spend $100k across weapon, clothing, tattoo, mod shops, and barbers after beating the story (or manual-save, buy stuff, pop trophy, reload save)." },
  { id:"master-of-none", stage:4, title:"Master of None", grade:"Bronze", gs:20, rarity:"9.33%", hidden:false, tags:["Collectable","Buggy"],
    desc:"Try each type of activity once.",
    tips:"BUGGY NOTE: Hunting sometimes fails to count, so do the other 9 of 10 types! Types: Fishing, Hunting, Mini-Golf (9-hole works), Basketball (1 hoop), Pool (vs opponent, pot 8-ball), Vehicle Race (win 1), Drone Time Trial, Shooting Range, Video Game, Base Jump." },
  { id:"top-fun", stage:4, title:"Top Fun", grade:"Bronze", gs:15, rarity:"6.78%", hidden:false, tags:["Collectable","Grind"],
    desc:"Win a Top Fun Drone Race at every location.",
    tips:"14 locations × 3 stages = 42 races (beat par on Stages 1 & 2 to unlock 3; for 100% finish all 42; for this trophy beat 1 par at all 14). PRO TRICK: Hold Left Stick strictly forward, steer only with Right Stick, and use First-Person View (Touchpad)." },
  { id:"earn-cash-not-kudos", stage:4, title:"Earn Cash, Not Kudos", grade:"Bronze", gs:20, rarity:"10.66%", hidden:false, tags:["Collectable"],
    desc:"Win 20 different races.",
    tips:"Must say 'Races' (not challenges/trials). 40 exist (30 needed for 100%). Beat heavy AI rubber-banding by staying behind 1st place for ~70% of the race, then using nitrous at the end. Easiest tarmac set: Hit 'N' Run VC (9) + Gellhorn Motorsports Park (11)." },
  { id:"the-shootist", stage:4, title:"The Shootist", grade:"Silver", gs:40, rarity:"10.24%", hidden:false, tags:["Collectable","Grind"],
    desc:"Earn a gold medal in all Shooting Range challenges.",
    tips:"42 challenges across Rodgers Ranch (24) & Griffin Shooting Range (18). Get Positive Mental Attitude first! Learn fixed target spawns, reload while running between stages, shoot bears/zombies/aliens in body first then headshot. Swap R1/R2 on PS5 for single-tap SMG/AR shots!" },
  { id:"dont-touch-my-deck", stage:4, title:"Don't Touch My Deck", grade:"Silver", gs:30, rarity:"4.68%", hidden:false, tags:["Collectable"],
    desc:"Complete 3 Collectible Card sets.",
    tips:"18 sets (480 cards total). Fastest 3-set combo = Backyard Wrestling (12) + Delights Dancers (18) + any 24-card set = 54 cards. For 100% (15 sets), skip 3 of the 36-card sets = 372 cards." },
  { id:"you-wainker", stage:4, title:"You WAiNKer!", grade:"Silver", gs:30, rarity:"4.58%", hidden:false, tags:["Collectable","Grind"],
    desc:"WAiNK It at 100 locations.",
    tips:"108 locations across 5 types: Landmarks (31), Curiosities (35), Sculptures (23), Peewees Billboards (4), No Flusher Tags (15, 10 scannable). Hold D-Pad Up → hold R1 to scan. Need 100/108 for both trophy and 100%." },
  { id:"whip-it-good", stage:4, title:"Whip It Good", grade:"Bronze", gs:30, rarity:"70.23%", hidden:false, tags:["Collectable"],
    desc:"Discover 100 vehicles.",
    tips:"No need to drive/own — just scan different vehicles with the WAiNK app (D-Pad Up + R1)! Boats, helicopters, planes & motorcycles count. 100 for trophy, 200 (of 557) for 100%." },
  { id:"cunning-stunts", stage:4, title:"Cunning Stunts", grade:"Silver", gs:40, rarity:"3.03%", hidden:false, tags:["Collectable","Grind"],
    desc:"Complete 250 Stunts.",
    tips:"397 total: Stunt Jumps (130), Under the Bridge (202), Knife Flights (40), Base Jumps (25). Par time NOT needed. Need 250 for trophy, 300 for 100%. SAVE BEFORE EVERY STUNT! Use Sanchez/Alvino dirt bikes on land & Bottcher Buzzard heli for bridges." },
  { id:"one-last-thing", stage:4, title:"One Last Thing", grade:"Bronze", gs:5, rarity:"3.05%", hidden:false, tags:["Collectable"],
    desc:"Complete 50 Challenges.",
    tips:"80 challenges (8 categories × 10). Need 50 for trophy, 70 for 100%. Leave until the very end of your 100% grind — most finish passively. Skip the 10 hardest RNG/precision ones (Helipad Flyovers, Train Jump/Landing, Double Hole in One, 8-Ball Break, etc.)." },
  { id:"actions-speak-louder", stage:4, title:"Actions Speak Louder", grade:"Bronze", gs:15, rarity:"11.48%", hidden:true, tags:["Misc"],
    desc:"Choices made (for better or worse).",
    tips:"Perform 500 cumulative Criminal Profile actions (undetected robberies, destroying evidence, incapacitating/killing, escaping robberies). Check HUD Notifications → Criminal Profile. Wait until after 100% checklist; if still short, save & rampage, then reload." },
  { id:"a-long-road", stage:4, title:"A Long Road", grade:"Gold", gs:100, rarity:"2.17%", hidden:false, tags:["Collectable","Grind"],
    desc:"Attain 100% Completion.",
    tips:"Complete all 35 requirements in Pause → Progress → Stats → 100% Completion (12 Story & Tasks, 20 Exploration & Activities, 3 Discovery). Use the '100% Completion Stats' tab in this checklist to track every counter!" },

  // STAGE 5: PLATINUM (1)
  { id:"vice-got-a-price", stage:5, title:"Vice Got a Price!", grade:"Platinum", gs:0, rarity:"2.12%", hidden:false, tags:["Platinum"],
    desc:"Congratulations! You're a Leonida Legend.",
    tips:"Automatically unlocks once all 54 other trophies in Grand Theft Auto VI are earned." }
];

const PCT_STATS = [
  // Story & Tasks (12)
  { id:"story", cat:"Story & Tasks", name:"Story Completion (%)", trophyReq:"100%", req100:100, total:100, unit:"%", step:5, note:"Unlocks 100% Checklist after Ch. 5 'The End of the Road'. ~50% of total 100% weight." },
  { id:"optional-tasks", cat:"Story & Tasks", name:"Optional Tasks Completed", trophyReq:"—", req100:100, total:150, step:5, note:"Strangers, Randy Wish List, Tyrone Kitty Litter Labs & side tasks all count." },
  { id:"gang-ops", cat:"Story & Tasks", name:"Gang Operations Cleared", trophyReq:"9 (1/gang)", req100:39, total:40, step:1, note:"Loot ALL key valuables at 39 of 39 ops (40 if Ultimate Edition). Linked: Pest Control." },
  { id:"bank-jobs", cat:"Story & Tasks", name:"Bank Jobs Fully Completed", trophyReq:"—", req100:22, total:22, step:1, note:"14 regular banks + 8 big banks. Loot cash drawers & safes (can split runs)." },
  { id:"payday-loans", cat:"Story & Tasks", name:"Payday Loan Jobs Completed", trophyReq:"—", req100:7, total:7, step:1, note:"Unlocks Ch. 3 'Credit Check'. Loot cash drawer & safe." },
  { id:"smash-n-grabs", cat:"Story & Tasks", name:"Smash 'N' Grabs Fully Completed", trophyReq:"—", req100:34, total:35, step:1, note:"All but 1! Break & pick up every glass-case jewel (use Focus); bringing partner buys time." },
  { id:"stick-ups", cat:"Story & Tasks", name:"Stick Ups Fully Completed", trophyReq:"—", req100:50, total:91, step:5, note:"PSNProfiles in-game stat: 50/91 (IGN table lists 100). Safes + cash drawers." },
  { id:"narcotics-fenced", cat:"Story & Tasks", name:"Narcotics Fenced ($)", trophyReq:"—", req100:100000, total:100000, unit:"$", step:10000, note:"Sell drugs from Illegal Operations (ideally to Tyrone for best payout)." },
  { id:"jewelry-fenced", cat:"Story & Tasks", name:"Jewelry Fenced ($)", trophyReq:"—", req100:100000, total:100000, unit:"$", step:10000, note:"Naturally met by selling Smash 'N' Grab loot." },
  { id:"marked-bills", cat:"Story & Tasks", name:"Marked Bills Fenced ($)", trophyReq:"$250,000", req100:250000, total:250000, unit:"$", step:25000, note:"Linked: Dime on the Dollar. Bank Vaults give $50k–$100k+ each." },
  { id:"vaults-hit", cat:"Story & Tasks", name:"Vaults Hit", trophyReq:"5", req100:8, total:8, step:1, note:"Linked: Maximum Withdrawal (5). Buy $10k armored truck tips from Yasmani." },
  { id:"vehicles-fenced", cat:"Story & Tasks", name:"Vehicles Fenced ($)", trophyReq:"—", req100:200000, total:200000, unit:"$", step:20000, note:"Naturally met by completing Randy's Wish List (Supply & Demand)." },

  // Exploration & Activities (20)
  { id:"kenton-sets", cat:"Exploration & Activities", name:"Kenton Treasure Sets Complete", trophyReq:"3 (quest)", req100:5, total:7, step:1, note:"7 sets (+1 tutorial doesn't count). First 3 start Kenton's questline; do 2 more." },
  { id:"card-sets", cat:"Exploration & Activities", name:"Collectible Card Sets Found", trophyReq:"3 sets", req100:15, total:18, step:1, note:"Linked: Don't Touch My Deck (3). Skip 3×36-card sets = 372 cards total." },
  { id:"waink-scans", cat:"Exploration & Activities", name:"WAiNK Locations Scanned", trophyReq:"100", req100:100, total:108, step:5, note:"Linked: You WAiNKer!. 31 Landmarks, 35 Curiosities, 23 Sculptures, 4 Billboards, 15 Tags." },
  { id:"underwater", cat:"Exploration & Activities", name:"Underwater Discoveries Found", trophyReq:"—", req100:33, total:33, step:1, note:"Bring scuba gear! Must find all 33." },
  { id:"magazines", cat:"Exploration & Activities", name:"Magazines, Books & Comics Found", trophyReq:"—", req100:30, total:34, step:1, note:"27 Magazines/Comics + 7 Book Swaps = 34 total; any 30 count." },
  { id:"meditations", cat:"Exploration & Activities", name:"Meditation Spots Completed", trophyReq:"18", req100:15, total:18, step:1, note:"Linked: Positive Mental Attitude requires all 18 (10 spots, 8 w/ both chars)." },
  { id:"flamingos", cat:"Exploration & Activities", name:"Cocaine Flamingos Destroyed", trophyReq:"—", req100:100, total:125, step:5, note:"Use Focus in clusters; cocaine-filled flamingo shows a hit marker when shot." },
  { id:"playlists", cat:"Exploration & Activities", name:"Unique Playlists Completed", trophyReq:"—", req100:2, total:2, step:1, note:"1) Sniper of La Perle (4 WAiNK posters), 2) The Vault nightclub poster." },
  { id:"styles", cat:"Exploration & Activities", name:"Discovered Styles", trophyReq:"—", req100:70, total:79, step:5, note:"13 Jason Mags + 15 Lucia Mags + 17 Tattoo Mags (WAiNK) + 34 Luxury Watches." },
  { id:"races-won", cat:"Exploration & Activities", name:"Unique Races Won (Gold)", trophyReq:"20", req100:30, total:40, step:1, note:"Linked: Earn Cash, Not Kudos (20). Stay behind 70% of race then nitrous!" },
  { id:"race-challenges", cat:"Exploration & Activities", name:"Race Challenge Gold Medals", trophyReq:"—", req100:10, total:13, step:1, note:"Separate from vehicle races; skip any 3." },
  { id:"shooting-ranges", cat:"Exploration & Activities", name:"Shooting Range Gold Medals", trophyReq:"42", req100:42, total:42, step:1, note:"Linked: The Shootist. 24 at Rodgers Ranch + 18 at Griffin Shooting Range." },
  { id:"video-games", cat:"Exploration & Activities", name:"Video Games Played", trophyReq:"1 beaten", req100:4, total:4, step:1, note:"3 on JoyStation TV (Tenebrae Lux, Street Trash III, Time Jackers) + Bang! For Your Buck." },
  { id:"pool", cat:"Exploration & Activities", name:"Pool Opponents Defeated", trophyReq:"—", req100:5, total:7, step:1, note:"Requires cash on hand (BuckMe won't work)." },
  { id:"minigolf", cat:"Exploration & Activities", name:"Mini Golf Locations Played", trophyReq:"—", req100:2, total:3, step:1, note:"Play & finish 9-hole games at any 2 of the 3 courses; score doesn't matter." },
  { id:"basketball", cat:"Exploration & Activities", name:"Basketball Hoops", trophyReq:"1", req100:90, total:100, step:5, note:"Make a shot at 90 of 100 hoops. Use Focus to nail timing!" },
  { id:"drone-trials", cat:"Exploration & Activities", name:"Top Fun Drone Time Trials", trophyReq:"14", req100:42, total:42, step:1, note:"Linked: Top Fun. 14 locations × 3 races. Need par on 28 (stages 1 & 2)." },
  { id:"stunts", cat:"Exploration & Activities", name:"Stunts Completed", trophyReq:"250", req100:300, total:397, step:10, note:"Linked: Cunning Stunts (250). 130 Jumps, 202 Bridges, 40 Knife Flights, 25 Base Jumps." },
  { id:"challenges", cat:"Exploration & Activities", name:"Challenges Completed", trophyReq:"50", req100:70, total:80, step:5, note:"Linked: One Last Thing (50). 8 categories × 10; skip 10 hardest." },
  { id:"bret-decks", cat:"Exploration & Activities", name:"Bret's Target Decks", trophyReq:"1 unique", req100:15, total:15, step:1, note:"Jason-only. 12 animal sets + 3 unique animals. Use Focus for purple animal trails." },

  // Discovery (3)
  { id:"vehicles-discovered", cat:"Discovery", name:"Base Model Vehicles Discovered", trophyReq:"100", req100:200, total:557, step:10, note:"Linked: Whip It Good (100). WAiNK scan cars, bikes, boats, planes & helis." },
  { id:"weapons", cat:"Discovery", name:"Standard Issue Weapons Owned", trophyReq:"—", req100:50, total:66, step:5, note:"Buy at Ammu-Nations: 53 Firearms, 9 Melee, 4 Explosives (any 50)." },
  { id:"animals", cat:"Discovery", name:"Animals Studied", trophyReq:"—", req100:100, total:255, step:5, note:"Equip Field Glasses/Scope + hold R1 to study (no hunting needed; breeds count!)." }
];

const SUBLISTS = [
  {
    id:"strangers",
    title:"Strangers & Freaks — 9 Mission Strands (Need 8 for Trophy)",
    items:[
      { id:"sf-freddie", name:"Freddie's Questline", meta:"2 missions: Check out Freddie's Compound → Retest Freddie's Defences (unlocks hurricane weather)" },
      { id:"sf-kirk", name:"Kirk's Questline", meta:"Inspect flyer (e.g. Rusty Anchor) & call → Search for Skunk Ape → Tree Effigies (3) → Help Kirk find Mr. Mangrove" },
      { id:"sf-dodo", name:"Dodo Questline", meta:"5 missions: Check out protests → Bring Out the Chimp → Sisters of the Sea → Twin Flames (Lucia) → Dodo, Rise! (Lucia)" },
      { id:"sf-alvan", name:"Alvan's Questline", meta:"Inspect missing persons posters in Port Gellhorn → Gellhorn's Missing Tourists → Missing Person (bring partner to avoid kidnap)" },
      { id:"sf-merle", name:"Dr Merle's Questline", meta:"WAiNK scan No Flusher Poster (e.g. Nine1Nine toilets) → reply TRUTH → The Final Flush (grants permanent stamina buff)" },
      { id:"sf-papa", name:"Papa AudaCity", meta:"6 missions: Unknown Stuntman → Trial by Tire → Quit Your Job, Sell Your House → AudaCity Stunts → Catching a Whale → The Audacity" },
      { id:"sf-pete", name:"Pilot Pete's Questline (Jason Only)", meta:"Unlocks Ch. 4 after 'Pool Day': 5 plane package-drop missions" },
      { id:"sf-kyle", name:"Kyle's Questline ⚠️ MISSABLE / BUGGY", meta:"Flyer at Starlet Motel → McKittrick Farm → Collect Chemicals → Buddy?. Don't kill Kyle early or crash his plane! (Skip this one if bugged)" },
      { id:"sf-yago", name:"Yago's Questline", meta:"Unlocks Ch. 3 after 'Dealer's Choice': Join a Street Race → Bumper to Bumper → Race Against Yago → Brother to Brother" }
    ]
  },
  {
    id:"gangs",
    title:"39 Gang Illegal Operations (9 Gangs — Need 1/Gang for Pest Control, 39 for 100%)",
    mapLayer:"gangs",
    groups:[
      { gang:"Kingfishers (3)", items:[
        { id:"op-kf-1", pinIds:["gang-operation-002"], safeCode:"6769 (Sticky OK)", name:"Sunrise RV Park", meta:"Pelican Valley • High Security • Bait shop dock safe: 6769; park office safe: Break Open", valuables:["Dock Safe (Code: 6769)","Office Safe (Break Open)","Kingfishers Akulus Revolver"] },
        { id:"op-kf-2", pinIds:["gang-operation-003"], safeCode:"Break Open", name:"Manatee Hotel", meta:"Grassrivers • High Security • Guest room past gap on side table", valuables:["Guest Safe (Break Open)","Kingfishers Laird 350 Sniper"] },
        { id:"op-kf-3", pinIds:["gang-operation-001"], safeCode:"No Safe", name:"Fishing Shacks", meta:"Grassrivers (Wetman Bay) • High Security", valuables:["Kingfishers W-22 Small Game Rifle"] }
      ]},
      { gang:"Kolt & Associates (5)", items:[
        { id:"op-ka-1", pinIds:["gang-operation-007"], safeCode:"6823 (Sticky OK)", name:"Brooks Boatworks", meta:"Port Gellhorn • High • Pool table warehouse safe: 6823; waterfront office: Break Open", valuables:["Warehouse Safe (6823)","Office Safe (Break Open)","Vapid Smuggler Caracara","Clunker 556 AR"] },
        { id:"op-ka-2", pinIds:["gang-operation-004"], safeCode:"0300", name:"Kingpin Bowling (Let's Go Bowling)", meta:"Port Gellhorn • High • Storage door → left back office safe: 0300", valuables:["Office Safe (Code: 0300)","Gutterball Moreland 850 Shotgun","Crowex Octane 'Orca' Watch"] },
        { id:"op-ka-3", pinIds:["gang-operation-006"], safeCode:"6969", name:"La Cascara Motel", meta:"Port Gellhorn • High • Top floor lieutenant's room past wire-mesh gate", valuables:["Lt. Room Safe (Code: 6969)","Vapid Firebug Dominator","Scrapper VF5C SMG"] },
        { id:"op-ka-4", pinIds:["gang-operation-008"], safeCode:"Break Open", name:"Stash House", meta:"Port Gellhorn • Medium • Next to kitchen (holds 6823 note for Brooks Boatworks)", valuables:["Kitchen Safe (Break Open)","Kolt & Associates 556 AR"] },
        { id:"op-ka-5", pinIds:["gang-operation-005"], safeCode:"Break Open", name:"June Warehouse", meta:"Port Gellhorn • High • Main garage back wall next to SMG case", valuables:["Garage Safe (Break Open)","Kolt & Associates Vatra SMG","Vapid Truth & Justice Caracara"] }
      ]},
      { gang:"M7 (2)", items:[
        { id:"op-m7-1", pinIds:["gang-operation-009"], safeCode:"7777", name:"Nova Auto Junkyard (Best for Gunslinger)", meta:"Hamlet • High • South office next to garage (code on wall)", valuables:["Garage Safe (Code: 7777)","Marabunta Grande KZ-59 AR","Albany Teniente Manana"] },
        { id:"op-m7-2", pinIds:["gang-operation-010"], safeCode:"Break Open (x2)", name:"Weed Grow", meta:"East Lummox County • High • South warehouse office + RV behind excavator", valuables:["Warehouse Safe (Break Open)","RV Safe (Break Open)","Marabunta Grande Type 9 SMG","Albany Verdant Buccaneer"] }
      ]},
      { gang:"La Polilla Negra (2)", items:[
        { id:"op-lp-1", pinIds:["gang-operation-011"], safeCode:"1886 (or 1887)", name:"Palmer Fishing Warehouse", meta:"Bobcat Key • High • Upstairs lounge corner (try 1886, or check PC)", valuables:["Upstairs Safe (1886 / 1887)","La Polilla Negra KZ-59 AR","Crowex Octane 'Elite' Watch"] },
        { id:"op-lp-2", pinIds:["gang-operation-042"], safeCode:"1819", name:"Watson Bay Safehouse", meta:"Watson Bay • High • Upstairs kitchen beneath microwave", valuables:["Kitchen Safe (Code: 1819)","La Polilla Negra VF-G1 AR","B&G Ark Royal Quantum Watch","Canis Black Moth Kamacho"] }
      ]},
      { gang:"Final Chapter (4)", items:[
        { id:"op-fc-1", pinIds:["gang-operation-034"], safeCode:"Break Open", name:"Hog Stars Garage", meta:"Ambrosia • High • Office beside shotgun display, under Sprunk fridge shelf", valuables:["Office Safe (Break Open)","Final Chapter Shortstraw Shotgun","Bravado Devil's Rope"] },
        { id:"op-fc-2", pinIds:["gang-operation-014"], safeCode:"Break Open", name:"Irons Building Supply", meta:"Ambrosia • High • 2nd floor office desk", valuables:["2F Desk Safe (Break Open)","Final Chapter KVGA-12 Shotgun"] },
        { id:"op-fc-3", pinIds:["gang-operation-012"], safeCode:"2121", name:"Farm Fix Meth Lab", meta:"Belville (McKittrick Farm) • High • Upstairs office corner", valuables:["Upstairs Safe (Code: 2121)","Throttler Vero Shotgun","Western Searing Zombie Bobber"] },
        { id:"op-fc-4", pinIds:["gang-operation-013"], safeCode:"1982", name:"Biker Hideout", meta:"Belville (The Thirsty Wolf) • High • Back room beyond pool table", valuables:["Back Room Safe (Code: 1982)","LCC Monarch Avarus","Ride Free H&L .38 Revolver"] }
      ]},
      { gang:"San4San (5)", items:[
        { id:"op-s4-1", pinIds:["gang-operation-016"], safeCode:"No Safe", name:"La Perle Trap House", meta:"La Perle • High", valuables:["Pegassi Charred Toros","Chromium W-10 SMG"] },
        { id:"op-s4-2", pinIds:["gang-operation-018"], safeCode:"4444", name:"Janjak's Garage", meta:"La Perle • High • Back office tall safe (note on fridge)", valuables:["Office Safe (Code: 4444)","Declasse Pink Gin Tulip","San4San KZ-59 AR"] },
        { id:"op-s4-3", pinIds:["gang-operation-015"], safeCode:"Break Open", name:"Sound4Sound Studio", meta:"Stockyard • High • Audio control room table", valuables:["Control Room Safe (Break Open)","San4San K17 Pistol","Buckingham Bourbon Windsor"] },
        { id:"op-s4-4", pinIds:["gang-operation-019"], safeCode:"Break Open", name:"Parlor Apartments", meta:"Rockridge • High • Back living room, right of TV", valuables:["Living Room Safe (Break Open)","San4San Gorse 425 Shotgun"] },
        { id:"op-s4-5", pinIds:["gang-operation-017"], safeCode:"Break Open → 4124", name:"Illegal Sneaker Trade (Drip Drops)", meta:"La Perle • Low • Break Open staff safe for note 4124 → upstairs alley safe", valuables:["Staff Safe (Break Open → 4124)","Alley Apt Safe (Code: 4124)"] }
      ]},
      { gang:"PTT Youngin$ (3 — 1 Ultimate Edition Optional)", items:[
        { id:"op-pt-1", pinIds:["gang-operation-020"], safeCode:"No Safe", name:"Kamar Devon Community Center", meta:"Southside • High", valuables:["Novak Laurent Argonaut Watch","PTT Youngin$ K17 Pistol"] },
        { id:"op-pt-2", pinIds:["gang-operation-021"], safeCode:"No Safe", name:"Southside Trap House", meta:"Southside • Medium", valuables:["B&G Ark Royal Ashore Watch"] },
        { id:"op-pt-3", pinIds:["gang-operation-039"], safeCode:"Break Open", name:"Illegal Goods Store* (Ultimate Edition)", meta:"Southside (Krystal Inc.) • High • Back-office window table via roof hatch", valuables:["Office Safe (Break Open)","Eris Fresh DSG9 SMG","Maibatsu Tropical Manchez"] }
      ]},
      { gang:"The Guardia Brothers (3)", items:[
        { id:"op-gb-1", pinIds:["gang-operation-022"], safeCode:"8046 (Sticky OK)", name:"Saber Shipping Yard", meta:"Little Cuba • High • Wood-paneled waterfront office", valuables:["Yard Office Safe (Code: 8046)","Dundreary Cherry Bomb Chino","The Guardian ES9 Pistol"] },
        { id:"op-gb-2", pinIds:["gang-operation-024"], safeCode:"1122", name:"Saber Shipping Facility", meta:"Balsero • High • Yellow lift to roof → upstairs room off stairwell", valuables:["Upstairs Safe (1122 if shut)","B&G Ark Royal Ashore Watch","Guardia Brothers VF5 SMG"] },
        { id:"op-gb-3", pinIds:["gang-operation-023"], safeCode:"1965 (Sticky OK)", name:"Casa Guardia", meta:"Little Cuba • High • Upstairs by windows near Cuban flag", valuables:["Upstairs Safe (Code: 1965)","Crowex Ambassador Watch","Guardia Brothers FRA AR","Benefactor Nightlight Schafter"] }
      ]},
      { gang:"Criminals (13)", items:[
        { id:"op-cr-1", pinIds:["gang-operation-026"], safeCode:"Hold Interact", name:"Slator Towing Inc", meta:"Salton • High • Climb unwired wall by gate → yard office safe", valuables:["Yard Office Safe (Hold Interact)","Imponte Bloodbath Phoenix"] },
        { id:"op-cr-2", pinIds:["gang-operation-036"], safeCode:"Break Open (x2)", name:"Vespucci Mansion", meta:"Vespucci Island • High • Upstairs staircase → right → 2 safes in armory", valuables:["Armory Safe 1 (Break Open)","Armory Safe 2 (Break Open)","Kingpin Heathen AR","Royal Ruby Emerus"] },
        { id:"op-cr-3", pinIds:["gang-operation-038"], safeCode:"Break Open", name:"Industrial Weed Grow", meta:"North Mariana County • High • Upper walkway to west office", valuables:["West Office Safe (Break Open)","Chronic Vatra SMG","Vapid Cultivator Sandking"] },
        { id:"op-cr-4", pinIds:["gang-operation-028"], safeCode:"9256", name:"Leonida Carrier Warehouse", meta:"Balsero • High • Climb to roof → drop hatch → back office", valuables:["Back Office Safe (Code: 9256)","Crowex Octane 'Midas' Watch","GRX 556 AR","Canis Gunrunner Kamacho"] },
        { id:"op-cr-5", pinIds:["gang-operation-031"], safeCode:"Break Open", name:"Backroom Weed Front (Pearl House)", meta:"Port Gellhorn • Low • White rear service door → left side of grow room", valuables:["Grow Room Safe (Break Open)"] },
        { id:"op-cr-6", pinIds:["gang-operation-030"], safeCode:"Break Open", name:"Gas Station Meth Front (247 Gas)", meta:"Emerald Springs • Low • Service entrance → stockroom filing cabinet", valuables:["Stockroom Safe (Break Open)"] },
        { id:"op-cr-7", pinIds:["gang-operation-027"], safeCode:"5800 (Sticky OK)", name:"Chatfield Storage & Logistics", meta:"Waxman Island • High • Exterior stairs to upstairs site office", valuables:["Site Office Safe (Code: 5800)","Quarter Mile ES9 Pistol","Progen Purple Drank Emerus"] },
        { id:"op-cr-8", pinIds:["gang-operation-041"], safeCode:"Break Open", name:"Mill Station Radar Base", meta:"Grassrivers • High • Double doors by weapons shelf → right office", valuables:["Office Safe (Break Open)","Hostile Super400 Shotgun"] },
        { id:"op-cr-9", pinIds:["gang-operation-025"], safeCode:"Safecrack", name:"Exotic Animals Front (Three Sheets)", meta:"Key Lento • Medium • Staff door behind counter → back room", valuables:["Back-Room Safe (Safecrack)"] },
        { id:"op-cr-10", pinIds:["gang-operation-032"], safeCode:"Save-Specific Note", name:"Carter Mining Boathouse", meta:"Bonanza • High • Left as you enter; read note on nearby worktable for code", valuables:["Entrance Safe (Worktable Note Code)"] },
        { id:"op-cr-11", pinIds:["gang-operation-033"], safeCode:"Break Open", name:"Walker Farm", meta:"Frogswater • High • North awning → beside security monitors", valuables:["Monitor Safe (Break Open)"] },
        { id:"op-cr-12", pinIds:["gang-operation-029"], safeCode:"Door 1426 → Break", name:"Cigar Import Front (Palmis Liquor)", meta:"La Perle • Low • Keypad 1426 on back-room door → Break Open safe", valuables:["Back-Room Safe (Door 1426 + Break Open)"] },
        { id:"op-cr-13", pinIds:["gang-operation-037"], safeCode:"Break Open", name:"Ocean Beach Lab", meta:"Ocean Beach • Medium • Alley beside salon → past weapon case to back room", valuables:["Back-Room Safe (Break Open)","Zodiac Nipper .38 Pistol"] }
      ]}
    ]
  },
  {
    id:"cards",
    title:"18 Collectible Card Sets (Need 3 for Trophy, 15 for 100%)",
    mapLayer:"cards3",
    items:[
      { id:"cs-1", mapLayer:"card-cs-1", pinType:"Backyard Wrestling card", cardGoal:12, name:"Backyard Wrestling (12 cards)", meta:"Smallest set — all 12 exact fixed locations verified against IGN" },
      { id:"cs-2", mapLayer:"card-cs-2", pinType:"Delights card", cardGoal:18, name:"Delights Dancers (18 cards)", meta:"2nd smallest set — all 18 exact fixed locations verified against IGN" },
      { id:"cs-3", mapLayer:"card-cs-3", pinType:"Americas Next Top Hooker card", cardGoal:24, name:"America's Next Top Hooker (24 cards)", meta:"24-card tier" },
      { id:"cs-4", mapLayer:"card-cs-4", pinType:"Vice City Flamingos card", cardGoal:24, name:"Vice City Flamingos (24 cards)", meta:"24-card tier" },
      { id:"cs-5", mapLayer:"card-cs-5", pinType:"Vice City Narcos card", cardGoal:24, name:"Vice City Narcos (24 cards)", meta:"24-card tier" },
      { id:"cs-6", mapLayer:"card-cs-6", pinType:"Vice City Manatees card", cardGoal:24, name:"Vice City Manatees (24 cards)", meta:"24-card tier" },
      { id:"cs-7", mapLayer:"card-cs-7", pinType:"Liberty City Swingers card", cardGoal:24, name:"Liberty City Swingers (24 cards)", meta:"24-card tier" },
      { id:"cs-8", mapLayer:"card-cs-8", pinType:"Liberty City Penetrators card", cardGoal:24, name:"Liberty City Penetrators (24 cards)", meta:"24-card tier" },
      { id:"cs-9", mapLayer:"card-cs-9", pinType:"Liberty City Wrath card", cardGoal:24, name:"Liberty City Wrath (24 cards)", meta:"24-card tier" },
      { id:"cs-10", mapLayer:"card-cs-10", pinType:"Los Santos Corkers card", cardGoal:24, name:"Los Santos Corkers (24 cards)", meta:"24-card tier — all 24 exact fixed locations verified against IGN" },
      { id:"cs-11", mapLayer:"card-cs-11", pinType:"Los Santos Panic card", cardGoal:24, name:"Los Santos Panic (24 cards)", meta:"24-card tier" },
      { id:"cs-12", mapLayer:"card-cs-12", pinType:"Los Santos Pounders card", cardGoal:24, name:"Los Santos Pounders (24 cards)", meta:"24-card tier" },
      { id:"cs-13", mapLayer:"card-cs-13", pinType:"Vice City Club De Futbol card", cardGoal:30, name:"Vice City Club De Fútbol (30 cards)", meta:"30-card tier" },
      { id:"cs-14", mapLayer:"card-cs-14", pinType:"Jack Of Hearts card", cardGoal:36, name:"Jack of Hearts Dancers (36 cards)", meta:"36-card tier — consider skipping up to 3 from this tier" },
      { id:"cs-15", mapLayer:"card-cs-15", pinType:"Nine1nine card", cardGoal:36, name:"Nine1Nine Dancers (36 cards)", meta:"36-card tier" },
      { id:"cs-16", mapLayer:"card-cs-16", pinType:"Legends Of Ratface card", cardGoal:36, name:"The Legends of Ratface (36 cards)", meta:"36-card tier" },
      { id:"cs-17", mapLayer:"card-cs-17", pinType:"Right Wing card", cardGoal:36, name:"Right Wing: America's Hero (36 cards)", meta:"36-card tier" },
      { id:"cs-18", mapLayer:"card-cs-18", pinType:"Ed Comics card", cardGoal:36, name:"Ed Comics Universe (36 cards)", meta:"36-card tier" }
    ]
  },
  {
    id:"drones",
    title:"14 Top Fun Drone Locations (42 Races for 100%, 14 Par Times for Trophy)",
    mapLayer:"drones",
    items:[
      { id:"dr-1", pinIds:["drone-race-019","drone-race-020","drone-race-021"], name:"Vice Beach — Leaf Links", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-2", pinIds:["drone-race-031","drone-race-032","drone-race-033"], name:"Downtown — Future Leonida Art Museum", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-3", pinIds:["drone-race-034","drone-race-035","drone-race-036"], name:"Dalton Island — Avarice Petroleum", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-4", pinIds:["drone-race-013","drone-race-014","drone-race-015"], name:"Waning Sands — Hot Skidz", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-5", pinIds:["drone-race-025","drone-race-026","drone-race-027"], name:"Balsero — Navitrak", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-6", pinIds:["drone-race-016","drone-race-017","drone-race-018"], name:"Ambrosia — Captain O'Malley Marina", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-7", pinIds:["drone-race-004","drone-race-005","drone-race-006"], name:"Millport — Millport", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-8", pinIds:["drone-race-022","drone-race-023","drone-race-024"], name:"Buckskin Swamp — Kowaachobee Village", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-9", pinIds:["drone-race-040","drone-race-041","drone-race-042"], name:"Hamlet — Deep Roots", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-10", pinIds:["drone-race-037","drone-race-038","drone-race-039"], name:"Watson Bay — Leonida RC Raceway", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-11", pinIds:["drone-race-028","drone-race-029","drone-race-030"], name:"Capri — Capri Train Station", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-12", pinIds:["drone-race-010","drone-race-011","drone-race-012"], name:"Port Gellhorn — Manifest Canyon", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-13", pinIds:["drone-race-001","drone-race-002","drone-race-003"], name:"Moreau Sawmill — Abandoned Mining Pit", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" },
      { id:"dr-14", pinIds:["drone-race-007","drone-race-008","drone-race-009"], name:"Draper Island — Draper Island Terminal", meta:"Beat Stage 1 & 2 par times, finish Stage 3 (3 races)" }
    ]
  },
  {
    id:"ranges",
    title:"42 Shooting Range Gold Medals (Rodgers Ranch & Griffin Shooting Range)",
    groups:[
      { gang:"Rodgers Ranch & Shooting Range — Port Gellhorn (24 Golds)", items:[
        { id:"sr-r1b", name:"Hunting Range — Beginner (Pistol)", meta:"Headshots = bullseye; shoot bear body multiple times first" },
        { id:"sr-r1i", name:"Hunting Range — Intermediate (Shotgun)", meta:"Always go straight for bullseye (1-shot)" },
        { id:"sr-r1a", name:"Hunting Range — Advanced (Tactical Rifle)", meta:"Keep multiplier alive, body shots on bear then bullseye" },
        { id:"sr-r1m", name:"Hunting Range — Master (Pistol)", meta:"Don't miss; body shots on bear then bullseye" },
        { id:"sr-r2b", name:"Zombie Range — Beginner (SMG)", meta:"Swap R1/R2 to fire single shots; body shots then headshot!" },
        { id:"sr-r2i", name:"Zombie Range — Intermediate (Shotgun)", meta:"Easier than Beginner/Advanced" },
        { id:"sr-r2a", name:"Zombie Range — Advanced (Assault Rifle)", meta:"Swap R1/R2 to fire single shots; body shots then headshot!" },
        { id:"sr-r2m", name:"Zombie Range — Master (Shotgun)", meta:"Aim for quick bullseyes/headshots" },
        { id:"sr-r3b", name:"Market Range — Beginner (Pistol)", meta:"Forgiving; use Focus for accuracy" },
        { id:"sr-r3i", name:"Market Range — Intermediate (Pistol)", meta:"Hit bullseyes & maintain multiplier" },
        { id:"sr-r3a", name:"Market Range — Advanced (Pistol)", meta:"Hit bullseyes & use Focus" },
        { id:"sr-r3m", name:"Market Range — Master (Pistol)", meta:"Hit bullseyes & use Focus" },
        { id:"sr-r4b", name:"Cops & Robbers — Beginner (Sniper)", meta:"Shoot robbers only; fixed layout" },
        { id:"sr-r4i", name:"Cops & Robbers — Intermediate (Sniper)", meta:"Reload during pauses between waves" },
        { id:"sr-r4a", name:"Cops & Robbers — Advanced (Sniper)", meta:"Use Focus for consecutive headshots" },
        { id:"sr-r4m", name:"Cops & Robbers — Master (Sniper)", meta:"Memorize spawn order & manage reloads" },
        { id:"sr-r5b", name:"Saloon Range — Beginner (Revolver)", meta:"1 body shot + headshot on tough/fast targets" },
        { id:"sr-r5i", name:"Saloon Range — Intermediate (Tactical Rifle)", meta:"Fixed layout; save Focus for dense waves" },
        { id:"sr-r5a", name:"Saloon Range — Advanced (Revolver)", meta:"1 body shot + headshot; watch quick despawns" },
        { id:"sr-r5m", name:"Saloon Range — Master (Tactical Rifle)", meta:"Save Focus for clusters appearing in quick succession" },
        { id:"sr-r6b", name:"Alien Range — Beginner (Pistol / Revolver)", meta:"2 body shots + bullseye" },
        { id:"sr-r6i", name:"Alien Range — Intermediate (Pistol / Revolver)", meta:"2 body shots + bullseye" },
        { id:"sr-r6a", name:"Alien Range — Advanced (SMG / Assault Rifle)", meta:"Swap R1/R2 for single shots!" },
        { id:"sr-r6m", name:"Alien Range — Master (Pistol / Revolver)", meta:"2 body shots + bullseye on every target" }
      ]},
      { gang:"Griffin Shooting Range — Balsero (18 Golds)", items:[
        { id:"sr-g1b", name:"3-Point Range — Beginner", meta:"Reload while running between stages" },
        { id:"sr-g1i", name:"3-Point Range — Intermediate", meta:"Use Focus on tricky targets" },
        { id:"sr-g1a", name:"3-Point Range — Advanced", meta:"Reload while running between stages" },
        { id:"sr-g2i", name:"Maze Range — Intermediate", meta:"Bullseyes grant crucial bonus time" },
        { id:"sr-g2a", name:"Maze Range — Advanced", meta:"Save Focus for high-quantity target rooms" },
        { id:"sr-g2m", name:"Maze Range — Master", meta:"Memorize layout + chain bullseyes & Focus" },
        { id:"sr-g3i", name:"Compound Range — Intermediate", meta:"Reload while moving between stages" },
        { id:"sr-g3a", name:"Compound Range — Advanced", meta:"Never run dry mid-Focus" },
        { id:"sr-g3m", name:"Compound Range — Master", meta:"Memorize layout + hit bullseyes" },
        { id:"sr-g4i", name:"Villa Range — Intermediate", meta:"Targets spawn in identical spots on all difficulties" },
        { id:"sr-g4a", name:"Villa Range — Advanced", meta:"Save Focus for big courtyard cluster" },
        { id:"sr-g4m", name:"Villa Range — Master", meta:"Route efficiently & Focus courtyard" },
        { id:"sr-g5b", name:"Loop Range — Beginner", meta:"Save Focus for spinning windmill targets" },
        { id:"sr-g5i", name:"Loop Range — Intermediate", meta:"Windmills are priority; normal targets forgiving" },
        { id:"sr-g5a", name:"Loop Range — Advanced", meta:"Manage reloads & Focus windmills" },
        { id:"sr-g6b", name:"Hook Range — Beginner", meta:"Lead shots slightly earlier on windmill targets" },
        { id:"sr-g6i", name:"Hook Range — Intermediate", meta:"Save Focus for windmills" },
        { id:"sr-g6a", name:"Hook Range — Advanced", meta:"Shoot windmills earlier than expected + bullseyes" }
      ]}
    ]
  },
  {
    id:"garages",
    title:"8 Garage Properties — Little Boxes ($200k Standard / $160k w/ BuckMe Gold)",
    mapLayer:"garages",
    items:[
      { id:"ga-1", pinIds:["garage-002"], name:"Mitchel Auto Center", meta:"Port Gellhorn • $5,000 standard • $4,000 w/ BuckMe Gold" },
      { id:"ga-2", pinIds:["garage-005"], name:"Persistence Road Garage", meta:"Belville • $9,500 standard • $7,600 w/ BuckMe Gold" },
      { id:"ga-3", pinIds:["garage-003"], name:"7th Avenue Garage", meta:"Vice City • $15,000 standard • $12,000 w/ BuckMe Gold" },
      { id:"ga-4", pinIds:["garage-009"], name:"Store 'n' Bolt", meta:"Ambrosia • $21,000 standard • $16,800 w/ BuckMe Gold (Unlocks after Ch. 3 'Dubious Provenance')" },
      { id:"ga-5", pinIds:["garage-006"], name:"Wyatt Motors", meta:"Ambrosia • $27,000 standard • $21,600 w/ BuckMe Gold" },
      { id:"ga-6", pinIds:["garage-004"], name:"Vela Rota Drive Garage", meta:"Capri • $30,000 standard • $24,000 w/ BuckMe Gold" },
      { id:"ga-7", pinIds:["garage-007"], name:"Bonita Court Garage", meta:"Vice Beach • $42,500 standard • $34,000 w/ BuckMe Gold" },
      { id:"ga-8", pinIds:["garage-008"], name:"Atlantic Court Garage", meta:"Vice Beach • $50,000 standard • $40,000 w/ BuckMe Gold" }
    ]
  },
  {
    id:"activities",
    title:"10 Activity Types — Master of None (Need 9/10; Hunting can bug)",
    items:[
      { id:"ac-1", name:"Fishing", meta:"Use Focus to see hotspots, cast line & reel in a catch" },
      { id:"ac-2", name:"Hunting (⚠️ Buggy)", meta:"Ch. 2 Bret tutorial deer; if it doesn't count, complete the other 9" },
      { id:"ac-3", name:"Mini-Golf", meta:"Finish a 9-hole game (Dino Golf has no receptionist; just grab a club)" },
      { id:"ac-4", name:"Basketball", meta:"Shoot 1 hoop (likely done at Jason's Key Lento home in Ch. 1)" },
      { id:"ac-5", name:"Pool (vs Opponent)", meta:"Must play an opponent (e.g. The Rusty Anchor), not solo" },
      { id:"ac-6", name:"Vehicle Race", meta:"Win 1 race (must say 'Race', not challenge/trial)" },
      { id:"ac-7", name:"Drone Time Trial", meta:"Finish 1 Top Fun Drone Race" },
      { id:"ac-8", name:"Shooting Range", meta:"Complete 1 challenge at Rodgers Ranch or Griffin Shooting Range" },
      { id:"ac-9", name:"Video Game", meta:"Ch. 1 w/ Cal or play 1 round of 'Bang! For Your Buck' at Rusty Anchor" },
      { id:"ac-10", name:"Base Jumping", meta:"Parachute through checkpoints and land (par time not required)" }
    ]
  },
  {
    id:"meditations",
    title:"Meditation Spots — Positive Mental Attitude (10 Spots / 18 Total Entries)",
    mapLayer:"meditation",
    items:[
      { id:"md-1", pinIds:["meditation-002","meditation-011"], syncAny:true, name:"Jason's House / Learn to Meditate Together", meta:"Key Lento porch (Ch. 1, 7–9 AM) OR Port Gellhorn woods (Ch. 2) — 1 character (1/18)" },
      { id:"md-2", pinIds:["meditation-003"], name:"Smooth Sand Meditation (Belpoint, W. of Capri)", meta:"Sandbar off north tip of Belpoint — meditate as Jason + Lucia (3/18)" },
      { id:"md-3", pinIds:["meditation-004"], name:"Worn Stone Meditation (Camp Moonflower, Kelly Co.)", meta:"Emerald River bank below camp, colorful planks — Jason + Lucia (5/18)" },
      { id:"md-4", pinIds:["meditation-001"], name:"Swamp Meditation (Buckskin Swamp)", meta:"Wooden dock by lookout tower (bring boat/airboat) — Jason + Lucia (7/18)" },
      { id:"md-5", pinIds:["meditation-009"], name:"Seaside Meditation (Vinewood Beach, E. of Waning Sands)", meta:"Rocky outcrop by lit lantern — Jason + Lucia (9/18)" },
      { id:"md-6", pinIds:["meditation-005"], name:"Red Rocks Meditation (Manifest Canyon)", meta:"Rocks south of road by railway bridge — Jason + Lucia (11/18)" },
      { id:"md-7", pinIds:["meditation-008"], name:"Waterfall Meditation (NW of Tallaloko)", meta:"Flat rock facing falls inside double stone circle — Jason + Lucia (13/18)" },
      { id:"md-8", pinIds:["meditation-007"], name:"Jutting Cliff Meditation (Kalaga Reservoir / Mt. Kalaga)", meta:"Flat slab NW of ridge lookout tower north of Redshaw's — Jason + Lucia (15/18)" },
      { id:"md-9", pinIds:["meditation-006"], name:"Water Wheel Meditation (Lawton Co. Paper Mill, S. Moreau)", meta:"Low brick wall across water from ruined wheel — Jason + Lucia (17/18)" },
      { id:"md-10", pinIds:["meditation-010"], name:"Ascent Meditation (Summit of Mount Kalaga)", meta:"Appears only after all 8 world spots done by both; meditate together (18/18)" }
    ]
  },
  {
    id:"bret",
    title:"Bret's 15 Target Decks — 100% Completion & Fair Game (Jason Only, ~$94,460)",
    mapLayer:"bret",
    groups:[
      { gang:"Standard Animal Decks 1–12 (~$44,460 + Weapons & Hunting Outfit)", items:[
        { id:"bt-1", pinIds:["target-deck-001"], name:"Deck 1: Adrenal Glands and Venison", meta:"~$885 + Wortham W-22 Rifle • Deliver to Bret's processing room", valuables:["Whitetail Doe","Whitetail Buck"] },
        { id:"bt-2", pinIds:["target-deck-002"], name:"Deck 2: Hog Endocrine Glands", meta:"~$2,350 • Spotted Skunk spawns at night", valuables:["Leonida Wild White Tom","Eastern Spotted Skunk (Night)","Wild Boar"] },
        { id:"bt-3", pinIds:["target-deck-003"], name:"Deck 3: Cane Toad Venom Glands", meta:"~$920 • Use Wortham W-22 for Pristine", valuables:["Cane Toad","Nutria","Nile Monitor"] },
        { id:"bt-4", pinIds:["target-deck-004"], name:"Deck 4: Rattlesnake Venom & Armadillo Shell", meta:"~$3,100 + Killtelligence Hunting Outfit (slower animal detection)", valuables:["Golden Fox","Eastern Diamondback Rattlesnake","Nine-Banded Armadillo"] },
        { id:"bt-5", pinIds:["target-deck-005"], name:"Deck 5: Black Fur and Predator Glands", meta:"~$7,250 • Highest-paying standard deck", valuables:["Northern Black Coyote","Black Fox","Leonida Black Panther"] },
        { id:"bt-6", pinIds:["target-deck-006"], name:"Deck 6: Crocodile Meat & Cottonmouth Glands", meta:"~$1,100 • Photograph large Crocodile for Bret's crew", valuables:["American Crocodile","Leonida Cottonmouth","Marsh Rabbit"] },
        { id:"bt-7", pinIds:["target-deck-007"], name:"Deck 7: White Fur and Feathers", meta:"~$3,755 • Albino Raccoon spawns at night", valuables:["Northern Albino Raccoon (Night)","Canada Goose","North American White River Otter"] },
        { id:"bt-8", pinIds:["target-deck-008"], name:"Deck 8: Boar Meat and Bear Meat", meta:"~$3,500 • Opossum at night; SM-69/Tactical Rifle on Bear", valuables:["Gloriana Opossum (Night)","Spotted Wild Boar","American Black Bear"] },
        { id:"bt-9", pinIds:["target-deck-009"], name:"Deck 9: Turtle Shells and Iguana Genes", meta:"~$5,100 + Shrewsberry SMS-01 + Killtelligence Shirt", valuables:["Gulf Coast Box Turtle","Blue Axanthic Iguana","Leonida Black Bobcat"] },
        { id:"bt-10", pinIds:["target-deck-010"], name:"Deck 10: Musk Glands and Gator Skin", meta:"~$5,600 • Photograph large Albino Alligator", valuables:["Round-Tailed Muskrat","Albino American Alligator","Mosaic Mottled Duck"] },
        { id:"bt-11", pinIds:["target-deck-011"], name:"Deck 11: Iguana Glands and Turtle Meat", meta:"~$4,000 • Use W-22 on Iguana & Turtle, SM-69 on Buck", valuables:["Super Red Iguana","Softshell Turtle","Piebald Whitetail Buck"] },
        { id:"bt-12", pinIds:["target-deck-012"], name:"Deck 12: Rare Pelts and Rarer Glands", meta:"~$6,900 • Unlocks Unique Animal Decks 13–15 after delivery", valuables:["Northern Silver Coyote","Soot-Spotted Cottontail Rabbit","Albino Spectacled Caiman"] }
      ]},
      { gang:"Unique Animal Decks 13–15 ($50,000 + Fair Game Trophy + Bret's Rebel Truck)", items:[
        { id:"bt-13", pinIds:["hunting-091"], name:"Deck 13: Snapmatic Panther (Unique)", meta:"~$15,000 • Middle of Belpoint Island (W. of Capri) — photo for Bret's team", valuables:["Unique Panther (Belpoint Island)"] },
        { id:"bt-14", pinIds:["hunting-062"], name:"Deck 14: Snapmatic Coyote (Unique)", meta:"~$16,750 • Fields north of Belville — carry carcass to Bret", valuables:["Unique Coyote (N. of Belville)"] },
        { id:"bt-15", pinIds:["hunting-063"], name:"Deck 15: Snapmatic White Fox (Unique)", meta:"~$18,250 + Bret's Rebel Truck • Near How Dairy / N. Emerald Springs — carry to Bret", valuables:["Unique White Fox (N. Emerald Springs)"] }
      ]}
    ]
  },
  {
    id:"banks",
    title:"22 Bank Jobs & 8 Big Bank Vaults — Maximum Withdrawal & 100% Completion",
    mapLayer:"allbanks",
    groups:[
      { gang:"8 Big Banks with Vaults (Need 5 for Trophy, 8 for 100%)", items:[
        { id:"bn-big-1", pinIds:["bank-020"], mapLayer:"bigbanks", name:"Fleeca - Tequesta (Big Bank)", meta:"Tequesta • Follow armored truck (or $10k Yasmani tip) + bring partner" },
        { id:"bn-big-2", pinIds:["bank-019"], mapLayer:"bigbanks", name:"Fleeca - VCIA (Big Bank)", meta:"VCIA • Vault + cash drawers & safe" },
        { id:"bn-big-3", pinIds:["bank-022"], mapLayer:"bigbanks", name:"Fleeca - Downtown (Big Bank)", meta:"Downtown • Vault + cash drawers & safe" },
        { id:"bn-big-4", pinIds:["bank-021"], mapLayer:"bigbanks", name:"Lombank - Downtown (Big Bank)", meta:"Downtown • Vault + cash drawers & safe (~$135k–$205k payout)" },
        { id:"bn-big-5", pinIds:["bank-002"], mapLayer:"bigbanks", name:"Fleeca - Ocean Beach (Big Bank)", meta:"Ocean Beach • Vault + cash drawers & safe" },
        { id:"bn-big-6", pinIds:["bank-023"], mapLayer:"bigbanks", name:"Lombank - Ocean Beach (Big Bank 1)", meta:"Ocean Beach • Vault + cash drawers & safe" },
        { id:"bn-big-7", pinIds:["bank-024"], mapLayer:"bigbanks", name:"Lombank - Ocean Beach (Big Bank 2)", meta:"Ocean Beach • Vault + cash drawers & safe" },
        { id:"bn-big-8", pinIds:["bank-025"], mapLayer:"bigbanks", name:"Shorefront - Ocean Beach (Big Bank)", meta:"Ocean Beach • Vault + cash drawers & safe" }
      ]},
      { gang:"14 Regular Banks (Need all 22/22 for 100% Bank Jobs)", items:[
        { id:"bn-reg-1", pinIds:["bank-001"], name:"Fleeca - Washington Beach", meta:"Vice Beach • Cash drawers & safe" },
        { id:"bn-reg-2", pinIds:["bank-006"], name:"Fleeca - Key Lento", meta:"Key Lento • Cash drawers & safe (Code: 1747)" },
        { id:"bn-reg-3", pinIds:["bank-007"], name:"Shorefront - Watson Bay", meta:"Watson Bay • Cash drawers & safe" },
        { id:"bn-reg-4", pinIds:["bank-008"], name:"Gibson Brothers Bank", meta:"Capri • Cash drawers & safe" },
        { id:"bn-reg-5", pinIds:["bank-009"], name:"Lombank - Peacock Bay", meta:"Vice City • Cash drawers & safe" },
        { id:"bn-reg-6", pinIds:["bank-010"], name:"Fleeca - Peacock Bay", meta:"Vice City • Cash drawers & safe" },
        { id:"bn-reg-7", pinIds:["bank-011"], name:"Shorefront - Downtown", meta:"Downtown • Cash drawers & safe" },
        { id:"bn-reg-8", pinIds:["bank-012"], name:"Shorefront - Rockridge", meta:"Rockridge • Cash drawers & safe" },
        { id:"bn-reg-9", pinIds:["bank-013"], name:"Lombank - Bayside", meta:"Bayside • Cash drawers & safe" },
        { id:"bn-reg-10", pinIds:["bank-014"], name:"Lombank - Ocean Beach", meta:"Ocean Beach • Cash drawers & safe" },
        { id:"bn-reg-11", pinIds:["bank-015"], name:"Fleeca - Ocean Beach", meta:"Ocean Beach • Cash drawers & safe" },
        { id:"bn-reg-12", pinIds:["bank-016"], name:"Shorefront - Ocean Beach", meta:"Ocean Beach • Cash drawers & safe" },
        { id:"bn-reg-13", pinIds:["bank-017"], name:"Druthers State Bank", meta:"Belville • Cash drawers & safe" },
        { id:"bn-reg-14", pinIds:["bank-018"], name:"Shorefront - Ambrosia", meta:"Ambrosia • Cash drawers & safe" }
      ]}
    ]
  },
  {
    id:"payday",
    title:"7 Payday Loan Jobs — Bad Luck, I Guess & 100% Completion (7/7)",
    mapLayer:"payday",
    items:[
      { id:"pd-1", pinIds:["payday-loan-004"], name:"Payday Loans Store - Little Cuba", meta:"Vice City • Use Lucia SOLO & escape ON FOOT for 'Bad Luck, I Guess'!" },
      { id:"pd-2", pinIds:["payday-loan-001"], name:"Quick Buck - Hamlet", meta:"Hamlet • Loot cash drawer & safe" },
      { id:"pd-3", pinIds:["payday-loan-002"], name:"Payline Loans 247", meta:"Hamlet • Loot cash drawer & safe" },
      { id:"pd-4", pinIds:["payday-loan-003"], name:"Payday Loans Store - Southside", meta:"Vice City • Loot cash drawer & safe" },
      { id:"pd-5", pinIds:["payday-loan-005"], name:"Payday Loans Store - Rockridge", meta:"Vice City • Loot cash drawer & safe" },
      { id:"pd-6", pinIds:["payday-loan-006"], name:"Quick Buck - La Perle", meta:"Vice City • Loot cash drawer & safe" },
      { id:"pd-7", pinIds:["payday-loan-007"], name:"Cash Flow", meta:"Port Gellhorn • Loot cash drawer & safe" }
    ]
  },
  {
    id:"kenton",
    title:"7 Kenton Treasure Sets (Shipwrecks) — Need 3 for Quest, 5 for 100%",
    mapLayer:"kenton",
    items:[
      { id:"kt-1", pinIds:["shipwreck-001"], name:"Nuestra Señora de la Ética Laxa", meta:"Scuba + Metal Detector • Tutorial doesn't count; clear any 5 of these 7 sets" },
      { id:"kt-2", pinIds:["shipwreck-002"], name:"Nuestra Señora de la Noche", meta:"7 treasures on wreck • Bring scuba gear" },
      { id:"kt-3", pinIds:["shipwreck-003"], name:"Bobcat Dive Site", meta:"6 treasures on wreck • Bring scuba gear" },
      { id:"kt-4", pinIds:["shipwreck-004"], name:"Urca de Cinco Torres", meta:"6 treasures on wreck • Bring scuba gear" },
      { id:"kt-5", pinIds:["shipwreck-005"], name:"Nuestra Señora Lujuriosa", meta:"Shipwreck treasure set • Bring scuba gear" },
      { id:"kt-6", pinIds:["shipwreck-006"], name:"Urca de Santa Sierra", meta:"Shipwreck treasure set • Bring scuba gear" },
      { id:"kt-7", pinIds:["shipwreck-007"], name:"Belpoint Strait", meta:"6 treasures on wreck • Bring scuba gear" }
    ]
  },
  {
    id:"playlists",
    title:"2 Unique Playlists — 100% Completion (2/2)",
    mapLayer:"playlists",
    items:[
      { id:"pl-1", pinIds:["playlist-004","playlist-003","playlist-002","playlist-001"], name:"The Sniper of La Perle (On Demand)", meta:"WAiNK-scan 4 posters across La Perle / Crosstown", valuables:["Poster 1","Poster 2","Poster 3","Poster 4"] },
      { id:"pl-2", pinIds:["playlist-007","playlist-005","playlist-006"], syncAny:true, name:"The Vault (Radio Station)", meta:"WAiNK-scan poster inside The Vault nightclub in Vice City" }
    ]
  },
  {
    id:"videogames",
    title:"4 Video Games Played — Stick Fiddler & 100% Completion (4/4)",
    mapLayer:"arcade",
    items:[
      { id:"vg-1", pinIds:["arcade-030"], syncAny:true, name:"Bang! For Your Buck (Arcade)", meta:"Fastest game to beat for 'Stick Fiddler' — guaranteed at The Rusty Anchor (Key Lento)" },
      { id:"vg-2", name:"Tenebrae Lux (JoyStation TV)", meta:"Play on safehouse TV (likely played with Cal in Ch. 1)" },
      { id:"vg-3", pinIds:["arcade-004"], syncAny:true, name:"Street Trash III: De-Zombifier (JoyStation / Arcade)", meta:"Play on safehouse TV or arcade cabinet (only need to play, not beat)" },
      { id:"vg-4", name:"Time Jackers: Rewind (JoyStation TV)", meta:"Play on safehouse TV (only need to play, not beat)" }
    ]
  },
  {
    id:"pool",
    title:"7 Pool Opponents — 100% Completion (Need 5/7, Cash Only)",
    mapLayer:"pool",
    items:[
      { id:"po-1", pinIds:["pool-015"], name:"Rusty Anchor Opponent", meta:"Key Lento • Bring cash (BuckMe won't work)" },
      { id:"po-2", pinIds:["pool-002"], name:"Jacob's Tavern Opponent", meta:"Bring cash & defeat opponent" },
      { id:"po-3", pinIds:["pool-004"], name:"The Thirsty Wolf Opponent", meta:"Belville • Bring cash & defeat opponent" },
      { id:"po-4", pinIds:["pool-005"], name:"Delights Opponent", meta:"Port Gellhorn • Bring cash & defeat opponent" },
      { id:"po-5", pinIds:["pool-006"], name:"Kowaachobee Opponent", meta:"Buckskin Swamp • Bring cash & defeat opponent" },
      { id:"po-6", pinIds:["pool-008"], name:"Zotico's Opponent", meta:"Vice City • Bring cash & defeat opponent" },
      { id:"po-7", pinIds:["pool-014"], name:"Skeeter's Bar Opponent", meta:"Hamlet • Bring cash & defeat opponent" }
    ]
  },
  {
    id:"minigolf",
    title:"3 Mini Golf Locations — 100% Completion (Need 2/3, 9-Hole OK)",
    mapLayer:"minigolf",
    items:[
      { id:"mg-1", pinIds:["mini-golf-001"], name:"Dino Golf Challenge", meta:"Ambrosia • No receptionist — pick up a club & finish 9 holes" },
      { id:"mg-2", pinIds:["mini-golf-002"], name:"Frontier Adventure Golf", meta:"Waning Sands • Finish a 9-hole game (score doesn't matter)" },
      { id:"mg-3", pinIds:["mini-golf-003"], name:"King Gator Adventure Golf", meta:"Finish a 9-hole game (score doesn't matter)" }
    ]
  },
  {
    id:"racechallenges",
    title:"13 Race Challenges — 100% Gold Medals (Need 10/13)",
    mapLayer:"racechallenges",
    items:[
      { id:"rc-1", pinIds:["race-001"], name:"Mount Kalaga - Cycling Trial", meta:"Mt. Kalaga • Gold Medal" },
      { id:"rc-2", pinIds:["race-008"], name:"Waning Sands - Motocross Stunt Run", meta:"Waning Sands • Gold Medal" },
      { id:"rc-3", pinIds:["race-009"], name:"Thrillbilly Mud Club - Oval Trial", meta:"Gold Medal" },
      { id:"rc-4", pinIds:["race-010"], name:"Thrillbilly Mud Club - Drag Trial", meta:"Gold Medal" },
      { id:"rc-5", pinIds:["race-013"], name:"Thrillbilly Mud Club - Swamp Run Trial", meta:"Gold Medal" },
      { id:"rc-6", pinIds:["race-014"], name:"Thrillbilly Mud Club - Air Time Stunt Run", meta:"Gold Medal" },
      { id:"rc-7", pinIds:["race-015"], name:"Thrillbilly Mud Club - Hill Climb Trial", meta:"Gold Medal" },
      { id:"rc-8", pinIds:["race-025"], name:"Thrillbilly Mud Club - Dirt Track Trial", meta:"Ambrosia • Gold Medal" },
      { id:"rc-9", pinIds:["race-024"], name:"Ambrosia Raceway - Raceway Trial", meta:"Ambrosia • Gold Medal" },
      { id:"rc-10", pinIds:["race-026"], name:"Gellhorn Raceway - Dragway Trial", meta:"Port Gellhorn • Gold Medal" },
      { id:"rc-11", pinIds:["race-036"], name:"Gellhorn Raceway - Raceway Trial", meta:"Port Gellhorn • Gold Medal" },
      { id:"rc-12", pinIds:["race-050"], name:"Hamlet - BMX Stunt Run", meta:"Hamlet • Gold Medal" },
      { id:"rc-13", pinIds:["race-051"], name:"Boone Speedway - Speedway Trial", meta:"Hamlet • Gold Medal" }
    ]
  },
  {
    id:"races",
    title:"40 Unique Races — Earn Cash, Not Kudos (20) & 100% Completion (30)",
    mapLayer:"races",
    groups:[
      { gang:"Hit 'N' Run VC (9 Tarmac Races — Recommended)", items:[
        { id:"ra-1", pinIds:["race-039"], name:"Hit 'N' Run VC - Little Cuba Run", meta:"Vice City • Hold back ~70%, then nitrous!" },
        { id:"ra-2", pinIds:["race-040"], name:"Hit 'N' Run VC - Mural Tour", meta:"Vice City • Tarmac" },
        { id:"ra-3", pinIds:["race-041"], name:"Hit 'N' Run VC - Beach Blast", meta:"Vice Beach • Tarmac" },
        { id:"ra-4", pinIds:["race-042"], name:"Hit 'N' Run VC - Rialto Run", meta:"Vice Beach • Tarmac" },
        { id:"ra-5", pinIds:["race-043"], name:"Hit 'N' Run VC - Airport Run", meta:"Vice City • Tarmac" },
        { id:"ra-6", pinIds:["race-044"], name:"Hit 'N' Run VC - Freeway Run", meta:"Vice City • Tarmac" },
        { id:"ra-7", pinIds:["race-045"], name:"Hit 'N' Run VC - Shoreline", meta:"Vice City • Tarmac" },
        { id:"ra-8", pinIds:["race-046"], name:"Hit 'N' Run VC - The Tunnel", meta:"Gloriana Key • Tarmac" },
        { id:"ra-9", pinIds:["race-047"], name:"Hit 'N' Run VC - Port Cruise", meta:"Gloriana Key • Tarmac" }
      ]},
      { gang:"Gellhorn Raceway (11 Races — Recommended)", items:[
        { id:"ra-10", pinIds:["race-027"], name:"Gellhorn Raceway - Long Loop", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-11", pinIds:["race-028"], name:"Gellhorn Raceway - Intermediate Loop CCW", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-12", pinIds:["race-029"], name:"Gellhorn Raceway - Short Loop", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-13", pinIds:["race-030"], name:"Gellhorn Raceway - Basic Loop", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-14", pinIds:["race-032"], name:"Gellhorn Raceway - Full Loop CCW", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-15", pinIds:["race-033"], name:"Gellhorn Raceway - Long Loop CCW", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-16", pinIds:["race-034"], name:"Gellhorn Raceway - Short Loop CCW", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-17", pinIds:["race-035"], name:"Gellhorn Raceway - Full Loop", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-18", pinIds:["race-037"], name:"Gellhorn Raceway - Intermediate Loop", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-19", pinIds:["race-038"], name:"Gellhorn Raceway - Basic Loop CCW", meta:"Port Gellhorn • Tarmac" },
        { id:"ra-20", pinIds:["race-055"], name:"Gellhorn Raceway - Rallycross Loop", meta:"Port Gellhorn" }
      ]},
      { gang:"Thrillbilly Mud Club (8 Races)", items:[
        { id:"ra-21", pinIds:["race-011"], name:"Thrillbilly Mud Club - Skid Loop", meta:"Off-road" },
        { id:"ra-22", pinIds:["race-012"], name:"Thrillbilly Mud Club - Figure 8 Blitz", meta:"Off-road" },
        { id:"ra-23", pinIds:["race-018"], name:"Thrillbilly Mud Club - Big Mud", meta:"Off-road" },
        { id:"ra-24", pinIds:["race-019"], name:"Thrillbilly Mud Club - Hog Hustle", meta:"Off-road" },
        { id:"ra-25", pinIds:["race-020"], name:"Thrillbilly Mud Club - Muck Scramble", meta:"Off-road" },
        { id:"ra-26", pinIds:["race-021"], name:"Thrillbilly Mud Club - Dirt Slam", meta:"Off-road" },
        { id:"ra-27", pinIds:["race-022"], name:"Thrillbilly Mud Club - Sludge Rush", meta:"Off-road" },
        { id:"ra-28", pinIds:["race-023"], name:"Thrillbilly Mud Club - Trash Dash", meta:"Off-road" }
      ]},
      { gang:"Animal Crackers, Ambrosia & Boone Speedway (12 Races)", items:[
        { id:"ra-29", pinIds:["race-002"], name:"Animal Crackers - Mountainside", meta:"Off-road" },
        { id:"ra-30", pinIds:["race-003"], name:"Animal Crackers - Strip Mine", meta:"Off-road" },
        { id:"ra-31", pinIds:["race-004"], name:"Animal Crackers - Red Canyon Run", meta:"Off-road" },
        { id:"ra-32", pinIds:["race-005"], name:"Animal Crackers - Farm Tour", meta:"Off-road" },
        { id:"ra-33", pinIds:["race-006"], name:"Animal Crackers - Log Jam", meta:"Off-road" },
        { id:"ra-34", pinIds:["race-007"], name:"Animal Crackers - Golf Tour", meta:"Off-road" },
        { id:"ra-35", pinIds:["race-048"], name:"Animal Crackers - Wetlands Circuit", meta:"Off-road" },
        { id:"ra-36", pinIds:["race-049"], name:"Animal Crackers - Landfill", meta:"Off-road" },
        { id:"ra-37", pinIds:["race-016"], name:"Ambrosia Raceway - Oval", meta:"Ambrosia" },
        { id:"ra-38", pinIds:["race-017"], name:"Ambrosia Raceway - Figure 8", meta:"Ambrosia" },
        { id:"ra-39", pinIds:["race-052"], name:"Boone Speedway - Oval", meta:"Hamlet" },
        { id:"ra-40", pinIds:["race-053"], name:"Boone Speedway - Figure 8", meta:"Hamlet" }
      ]}
    ]
  }
];

const ROUTE_META = {
  "just-like-paradise": { optOrder: 1, mins: 1000, est: "Story (Ch. 1)", why: "Main story is 50% of 100% Completion and unlocks the map & checklist. Scan unfamiliar cars/animals with WAiNK as you play!", combo: "Story Progression" },
  "paradise-lost": { optOrder: 2, mins: 1001, est: "Story (Ch. 1)", why: "Automatic Ch. 1 completion.", combo: "Story Progression" },
  "trust": { optOrder: 3, mins: 1002, est: "Story (Ch. 2)", why: "Unlocks Robbery / Heist mechanics.", combo: "Story Progression" },
  "ts-ass-drug-money": { optOrder: 4, mins: 1003, est: "Story (Ch. 2)", why: "Automatic Ch. 2 completion.", combo: "Story Progression" },
  "break-the-bank": { optOrder: 5, mins: 1004, est: "Story (Ch. 3)", why: "Automatic Ch. 3 heist milestone.", combo: "Story Progression" },
  "vice-city-baby": { optOrder: 6, mins: 1005, est: "Story (Ch. 3)", why: "Automatic Ch. 3 completion.", combo: "Story Progression" },
  "family-matters": { optOrder: 7, mins: 1006, est: "Story (Ch. 4)", why: "Automatic Ch. 4 milestone.", combo: "Story Progression" },
  "dwnfall": { optOrder: 8, mins: 1007, est: "Story (Ch. 4)", why: "Automatic Ch. 4 milestone.", combo: "Story Progression" },
  "hi-jacked": { optOrder: 9, mins: 1008, est: "Story (Ch. 4)", why: "Unlocks Yasmani's Bank Vault / Armored Truck tips right after!", combo: "Story Progression" },
  "top-of-the-world-ma": { optOrder: 10, mins: 1009, est: "Story (Ch. 4)", why: "Automatic Ch. 4 completion.", combo: "Story Progression" },
  "snow-storm": { optOrder: 11, mins: 1010, est: "Story (Ch. 5)", why: "Automatic Ch. 5 milestone.", combo: "Story Progression" },
  "you-gotta-know-when-to-get-off": { optOrder: 12, mins: 1011, est: "Story Finale (Ch. 5)", why: "Unlocks the in-game 100% Checklist (Pause → Progress → Stats → 100% Completion) so you can track exact counts!", combo: "Unlocks 100% Tracker" },

  // QUICK WINS (1–8 MIN EACH)
  "in-the-beginning": { optOrder: 13, mins: 1, quickWin: true, est: "~1 min", why: "Easiest 1-minute trophy in the game — walk up to Ocean View Rooftop Bar and drink an Apple Martini.", combo: "Quick Win" },
  "capital-offense": { optOrder: 14, mins: 2, quickWin: true, est: "~2 min", why: "2-minute win — Key Cloner on the blue Banshee in southern Vice City showroom & smash through the glass.", combo: "Quick Win" },
  "ten-pin": { optOrder: 15, mins: 2, quickWin: true, est: "~2 min", why: "2-minute win — kick 10 pedestrians in 60s on a bike along crowded Ocean Beach.", combo: "Quick Win" },
  "treat-yo-self": { optOrder: 16, mins: 2, quickWin: true, est: "~2 min", why: "2-minute win — spend $100k across weapon/clothing/mod/tattoo shops (or save, buy, pop trophy, reload!).", combo: "Quick Win" },
  "little-boxes": { optOrder: 17, mins: 3, quickWin: true, est: "~3 min", why: "3-minute phone buy — get all 8 garages WITH BuckMe Gold's 20% discount ($160k vs $200k) to unlock slots for On the Spot.", combo: "Unlocks On the Spot" },
  "on-the-spot": { optOrder: 18, mins: 8, quickWin: true, est: "~8 min", why: "Right after buying all 8 garages, WAiNK-scan 10 cheap unique cars and register them at any Pay 'N' Spray.", combo: "Pair w/ Whip It Good scans" },
  "catch-me-if-you-can": { optOrder: 19, mins: 3, quickWin: true, est: "~3 min", why: "3-minute win — climb boarding-bridge stairs at VCIA into a commercial jet & take off.", combo: "Quick Win" },
  "challenging-tank": { optOrder: 20, mins: 3, quickWin: true, est: "~3 min", why: "3-minute win — grab Rhino tank at south Mile Zero Air Station (also grab a Buzzard heli nearby for stunts!).", combo: "Near Buzzard Heli Spawn" },
  "bad-luck-i-guess": { optOrder: 21, mins: 4, quickWin: true, est: "~4 min", why: "4-minute win — go as Lucia solo to Little Cuba Payday Loans, loot 3 drawers & escape on foot.", combo: "Feeds 7/7 Payday Loans" },
  "baited-my-tackle": { optOrder: 22, mins: 4, quickWin: true, est: "~4 min", why: "4-minute win — Focus for fish hotspot near Kenton's Docks, catch >0.9kg stoplight parrotfish & photo Cal.", combo: "Counts toward Master of None" },
  "sneakthief": { optOrder: 23, mins: 5, quickWin: true, est: "~5 min", why: "5-minute win — Richardson Jewelry & Diamonds rear-door Snap Gun → wall panel → DVR → sticky-note safe → leave quietly.", combo: "Feeds Jewelry Fenced" },
  "lets-go-bowling": { optOrder: 24, mins: 5, quickWin: true, est: "~5 min", why: "5-minute win — Port Gellhorn Kingpin Bowling (safe code 0300) also clears Kolt & Associates for Pest Control!", combo: "Pest Control (Kolt) + Watch Style" },
  "retail-therapy": { optOrder: 25, mins: 5, quickWin: true, est: "~5 min", why: "5-minute win — call your partner and hit 3 close Stick-Up drawers/safes back-to-back without losing your Wanted Level.", combo: "Partner Stack + Stick Ups" },
  "the-truth-is-out-there": { optOrder: 26, mins: 5, quickWin: true, est: "~5 min", why: "5-minute Easter egg — solo after 2 AM on dirt roads NW of Starlet Motel → UFO encounter.", combo: "Quick Win" },
  "stick-fiddler": { optOrder: 27, mins: 6, quickWin: true, est: "~6 min", why: "6-minute win — play Bang! For Your Buck at Rusty Anchor; knocks out 1 of 4 Video Games & Master of None!", combo: "Master of None + 4/4 Video Games" },
  "fair-game": { optOrder: 28, mins: 6, quickWin: true, est: "~6 min", why: "6-minute hunt — Jason-only Unique Buck photo after Bret's 2nd Target Deck (also progresses 15/15 Bret Decks).", combo: "Feeds 15/15 Bret Decks" },

  // PERMANENT FOCUS BUFF + FAST COMBO STACKS
  "positive-mental-attitude": { optOrder: 29, mins: 35, est: "~35 min", why: "GET THIS BUFF BEFORE GUNSLINGER & SHOOTING RANGES: Permanently extends Focus to Level 4, making 5-kill Focus and 42 Golds way easier.", combo: "Focus Buff + 18/15 Meditations" },
  "gunslinger": { optOrder: 30, mins: 3, quickWin: true, est: "~3 min", why: "Now effortless with Level 4 Focus! Hit Nova Auto Junkyard (M7) where 5 enemies sit around one table (also clears M7 for Pest Control).", combo: "Pest Control (M7)" },
  "maximum-withdrawal": { optOrder: 31, mins: 35, est: "~35 min", why: "STACK 4 TROPHIES AT ONCE: Call your partner, buy $10k armored truck tips from Yasmani, hit 5+ Bank Vaults, and escape 4-star heat!", combo: "4-in-1: Blitz Play + Hot Together + Dime on Dollar" },
  "a-classic-blitz-play": { optOrder: 32, mins: 1, quickWin: true, est: "0–5 min", why: "Auto-unlocks when following Yasmani's armored truck into a Bank Vault and escaping.", combo: "Stacked w/ Maximum Withdrawal" },
  "hot-together": { optOrder: 33, mins: 1, quickWin: true, est: "0–5 min", why: "Auto-unlocks when escaping the 4-star Bank Vault heat alongside your partner.", combo: "Stacked w/ Maximum Withdrawal" },
  "dime-on-the-dollar": { optOrder: 34, mins: 15, est: "~15 min", why: "Launder the $50k–$100k+ Marked Bills from each Bank Vault to hit $250k fast.", combo: "Stacked w/ Maximum Withdrawal" },
  "personal-best": { optOrder: 35, mins: 15, est: "~15 min", why: "Fast partner gym loop: buy/eat protein bars + lift pink-heart weights + sleep ×12 to hit Strength 4 on both.", combo: "Quick Gym Grind" },
  "the-goodtime-state": { optOrder: 36, mins: 15, est: "~15 min", why: "Fly around Leonida's outer fog — combine with Under the Bridge & Knife Flight air stunts!", combo: "Stack w/ Cunning Stunts" },
  "whip-it-good": { optOrder: 37, mins: 20, est: "~20 min", why: "WAiNK-scan cars, bikes, boats & planes in Ocean Beach / Capri / VCIA (100 trophy, 200 for 100%).", combo: "Discovery 100%" },

  // MEDIUM QUESTLINES & GANG CLEANUP
  "this-was-no-boat-accident": { optOrder: 38, mins: 45, est: "~45 min", why: "Completes 3 of 5 required Kenton Treasure Sets toward 100% Completion.", combo: "Feeds 5/7 Kenton Sets" },
  "pest-control": { optOrder: 39, mins: 45, est: "~45 min", why: "Clear 1 op from the remaining 7 gangs (loot ALL key valuables). Nets Luxury Watches for Discovered Styles & Narcotics.", combo: "Feeds 39/39 Gang Ops + Styles" },
  "the-lone-rider": { optOrder: 40, mins: 60, est: "~1 hr", why: "Billy's questline gives armored truck & smash 'n' grab progress toward Optional Tasks.", combo: "Feeds Optional Tasks" },
  "road-to-rehabilitation": { optOrder: 41, mins: 60, est: "~1 hr", why: "Lucia's Andy questline toward Optional Tasks.", combo: "Feeds Optional Tasks" },
  "spin-on-this": { optOrder: 42, mins: 60, est: "~1 hr", why: "Jason-only Tyrone questline — labs also feed Optional Tasks & $100k Narcotics Fenced.", combo: "Feeds Narcotics Fenced" },
  "supply-and-demand": { optOrder: 43, mins: 90, est: "~1.5 hrs", why: "Completing Randy's Wish List naturally clears the $200,000 Vehicles Fenced 100% stat!", combo: "Clears $200k Vehicles Fenced" },
  "strangers-and-freaks": { optOrder: 44, mins: 270, est: "~4–5 hrs", why: "Do Dr. Merle's strand first for a permanent Stamina buff! Complete 8 of 9 strands (skip Kyle's if buggy/risky) — knocks out most of 100 Optional Tasks.", combo: "Stamina Buff + Optional Tasks" },
  "master-of-none": { optOrder: 45, mins: 10, quickWin: true, est: "~10 min", why: "Finish whichever of the 9 non-buggy activity types you haven't touched yet (skip Hunting if bugged).", combo: "Quick Cleanup" },

  // LONG 100% GRINDS & PASSIVE MOP-UP LAST
  "earn-cash-not-kudos": { optOrder: 46, mins: 90, est: "~1.5 hrs", why: "Stay <1st place for ~70% of each race to beat AI rubber-banding, then pop nitrous near the finish (20 trophy / 30 for 100%).", combo: "Feeds 30/40 Races" },
  "top-fun": { optOrder: 47, mins: 120, est: "~2 hrs", why: "Hold Left Stick strictly forward, steer only with Right Stick, and toggle First-Person (Touchpad). 14 locations × 3 stages = 42 for 100%.", combo: "Feeds 42/42 Drone Trials" },
  "the-shootist": { optOrder: 48, mins: 120, est: "~2 hrs", why: "With max Focus, swap R1/R2 on PS5 for single-tap SMG/AR shots and reload between waves. Clears 42/42 for 100% too!", combo: "Clears 42/42 Shooting Ranges" },
  "you-wainker": { optOrder: 49, mins: 150, est: "~2.5 hrs", why: "Scan 100 of 108 locations using the interactive map (skip 8 annoying ones).", combo: "Clears 100/108 WAiNK" },
  "cunning-stunts": { optOrder: 50, mins: 300, est: "~5 hrs", why: "FASTEST STUNT ROUTE: Do 202 Under the Bridges (Buzzard heli) + 40 Knife Flights + 25 Base Jumps = 267 (trophy!) + 33 easy Stunt Jumps = 300 (100%!). Skip 97 hardest ramp jumps!", combo: "Stack w/ Goodtime State + Master of None" },
  "dont-touch-my-deck": { optOrder: 51, mins: 480, est: "~45m (3) / ~8h (15)", why: "FASTEST SETS: Backyard Wrestling (12) + Delights Dancers (18) + any 24-card set = 54 cards. For 100% (15/18), skip 3×36-card sets (372 cards).", combo: "Feeds 15/18 Card Sets" },
  "one-last-thing": { optOrder: 52, mins: 60, est: "~1 hr mop-up", why: "WAIT UNTIL LAST: Most of the 50/70 challenges unlock passively during the rest of the grind! Skip the 10 hardest RNG ones.", combo: "Feeds 70/80 Challenges" },
  "actions-speak-louder": { optOrder: 53, mins: 12, est: "~10 min mop-up", why: "WAIT UNTIL LAST: Check after everything else — if under 500 Criminal Profile actions, manual save, go on a rampage, pop trophy, reload.", combo: "Passive Cleanup" },
  "a-long-road": { optOrder: 54, mins: 2000, est: "Remaining 100% items", why: "Open Pause → Progress → Stats → 100% Completion and finish any remaining counters in the '100% Stats' tab.", combo: "Final 100% Push" },
  "vice-got-a-price": { optOrder: 55, mins: 9999, est: "PLATINUM!", why: "All 54 other trophies unlocked — welcome to Leonida Legend!", combo: "Platinum" }
};

for (const t of TROPHIES) {
  const m = ROUTE_META[t.id] || {};
  t.optOrder = m.optOrder || 99;
  t.mins = m.mins ?? 999;
  t.quickWin = !!m.quickWin;
  t.est = m.est || "";
  t.why = m.why || "";
  t.combo = m.combo || "";
}

const COMBO_STACKS = [
  { name: "Partner Heist 4-in-1 Stack", ids: ["maximum-withdrawal", "a-classic-blitz-play", "hot-together", "dime-on-the-dollar"],
    desc: "Call partner → buy $10k armored truck tips from Yasmani → hit 5+ Bank Vaults → escape 4-star heat → launder Marked Bills." },
  { name: "Illegal Ops + Misc Stack", ids: ["lets-go-bowling", "gunslinger", "pest-control"],
    desc: "Kingpin Bowling (0300) clears Kolt & Associates; Nova Auto Junkyard 5-kill Focus clears M7; then hit 7 other gangs." },
  { name: "Air Map + Fastest 300 Stunts", ids: ["the-goodtime-state", "cunning-stunts"],
    desc: "Reveal remaining map fog while flying a Buzzard/plane for 202 Under the Bridges + 40 Knife Flights + 25 Base Jumps." },
  { name: "Buffs Before Hard Skill Challenges", ids: ["positive-mental-attitude", "the-shootist", "gunslinger"],
    desc: "Complete all Meditations first for a permanent Focus boost before tackling 42 Shooting Range golds & Gunslinger." }
];


const MAP_LAYERS = {
  meditation: { label: "Meditation Spots (11)", types: ["Meditation spot"], ign: "29196" },
  gangs: { label: "Gang Illegal Operations (40)", types: ["Gang operation"], ign: "29133,29134,29135,29136,29137,29138,29139,29140,29141" },
  bigbanks: { label: "Big Banks / Vaults (8)", types: ["Bank"], nameIncludes: "big bank", ign: "29023" },
  allbanks: { label: "All Banks (22)", types: ["Bank"], ign: "29022,29023" },
  drones: { label: "Top Fun Drone Races (42)", types: ["Drone race"], ign: "29142" },
  ranges: { label: "Shooting Ranges (12 Medal Courses)", types: ["Shooting range"], ids: ["shooting-range-001","shooting-range-002","shooting-range-003","shooting-range-005","shooting-range-006","shooting-range-007","shooting-range-008","shooting-range-009","shooting-range-010","shooting-range-011","shooting-range-012","shooting-range-013"], ign: "29017" },
  garages: { label: "Purchasable Garages", types: ["Garage"], nameExcludes: "paradise garage", ign: "29062" },
  payday: { label: "Payday Loans (7)", types: ["Payday loan"], ign: "29024" },
  jewelry: { label: "Smash 'N' Grabs / Jewelry (35)", types: ["Smash 'n' Grab"], ign: "29025,29026" },
  waink: { label: "WAiNK Locations (108)", types: ["WAiNK landmark", "WAiNK curiosity", "WAiNK sculpture", "Waink Noflusher"], ign: "29065,29066,29067,29152,29153" },
  cards3: { label: "Fastest 3 Card Sets (54 Fixed Cards)", types: ["Backyard Wrestling card", "Delights card", "Los Santos Corkers card"], ign: "29177,29113,29167" },
  cardsall: { label: "All 18 Collectible Card Sets (488 Pins)", types: ["Backyard Wrestling card","Delights card","Americas Next Top Hooker card","Vice City Flamingos card","Vice City Narcos card","Vice City Manatees card","Liberty City Swingers card","Liberty City Penetrators card","Liberty City Wrath card","Los Santos Corkers card","Los Santos Panic card","Los Santos Pounders card","Vice City Club De Futbol card","Jack Of Hearts card","Nine1nine card","Legends Of Ratface card","Right Wing card","Ed Comics card"], ign: "29167,29168,29169,29170,29171,29172,29173,29174,29175,29176,29177,29178,29112,29113,29114,29179,29180,29181" },
  "card-cs-1": { label: "Backyard Wrestling Card Set (Need 12)", types: ["Backyard Wrestling card"], ign: "29177" },
  "card-cs-2": { label: "Delights Dancers Card Set (Need 18)", types: ["Delights card"], ign: "29113" },
  "card-cs-3": { label: "America's Next Top Hooker Card Set (Need 24)", types: ["Americas Next Top Hooker card"], ign: "29178" },
  "card-cs-4": { label: "Vice City Flamingos Card Set (Need 24)", types: ["Vice City Flamingos card"], ign: "29168" },
  "card-cs-5": { label: "Vice City Narcos Card Set (Need 24)", types: ["Vice City Narcos card"], ign: "29170" },
  "card-cs-6": { label: "Vice City Manatees Card Set (Need 24)", types: ["Vice City Manatees card"], ign: "29173" },
  "card-cs-7": { label: "Liberty City Swingers Card Set (Need 24)", types: ["Liberty City Swingers card"], ign: "29169" },
  "card-cs-8": { label: "Liberty City Penetrators Card Set (Need 24)", types: ["Liberty City Penetrators card"], ign: "29172" },
  "card-cs-9": { label: "Liberty City Wrath Card Set (Need 24)", types: ["Liberty City Wrath card"], ign: "29175" },
  "card-cs-10": { label: "Los Santos Corkers Card Set (Need 24)", types: ["Los Santos Corkers card"], ign: "29167" },
  "card-cs-11": { label: "Los Santos Panic Card Set (Need 24)", types: ["Los Santos Panic card"], ign: "29171" },
  "card-cs-12": { label: "Los Santos Pounders Card Set (Need 24)", types: ["Los Santos Pounders card"], ign: "29174" },
  "card-cs-13": { label: "Vice City Club De Fútbol Card Set (Need 30)", types: ["Vice City Club De Futbol card"], ign: "29176" },
  "card-cs-14": { label: "Jack of Hearts Dancers Card Set (Need 36)", types: ["Jack Of Hearts card"], ign: "29112" },
  "card-cs-15": { label: "Nine1Nine Dancers Card Set (Need 36)", types: ["Nine1nine card"], ign: "29114" },
  "card-cs-16": { label: "The Legends of Ratface Card Set (Need 36)", types: ["Legends Of Ratface card"], ign: "29181" },
  "card-cs-17": { label: "Right Wing: America's Hero Card Set (Need 36)", types: ["Right Wing card"], ign: "29179" },
  "card-cs-18": { label: "Ed Comics Universe Card Set (Need 36)", types: ["Ed Comics card"], ign: "29180" },
  stunts: { label: "All Stunts (397)", types: ["Under the bridge", "Knife flight", "BASE jump", "Stunt jump"], ign: "29060,29059,29057,29019" },
  flamingos: { label: "Cocaine Flamingos (132)", types: ["Cocaine Flamingo"], ign: "29182" },
  underwater: { label: "Underwater Discoveries (33)", types: ["Underwater discovery"], ign: "29150" },
  kenton: { label: "Shipwrecks & Kenton Treasures", types: ["Shipwreck", "Treasure"], ign: "29148,29149" },
  kittylabs: { label: "Kitty Litter Labs (20)", types: ["Kitty Litter Lab"], ign: "29216" },
  bret: { label: "Bret's 15 Target Decks (Jason Only)", types: ["Target deck"], ign: "" },
  playlists: { label: "Unique Playlists (7 Posters)", types: ["Unique playlist"], ign: "29143" },
  arcade: { label: "Arcade Cabinets (31)", types: ["Arcade"], ign: "29028" },
  pool: { label: "Pool Opponents (7)", types: ["Pool"], nameIncludes: "opponent", ign: "29061" },
  minigolf: { label: "Mini Golf Courses (3)", types: ["Mini golf"], ign: "29015" },
  racechallenges: { label: "Race Challenges (13 Trials)", types: ["Race"], ids: ["race-001","race-008","race-009","race-010","race-013","race-014","race-015","race-024","race-025","race-026","race-036","race-050","race-051"], ign: "29085" },
  races: { label: "Unique Vehicle Races (40)", types: ["Race"], ids: ["race-002","race-003","race-004","race-005","race-006","race-007","race-011","race-012","race-016","race-017","race-018","race-019","race-020","race-021","race-022","race-023","race-027","race-028","race-029","race-030","race-032","race-033","race-034","race-035","race-037","race-038","race-039","race-040","race-041","race-042","race-043","race-044","race-045","race-046","race-047","race-048","race-049","race-052","race-053","race-055"], ign: "29088,29091,29086,29087,29089,29090" },
  gyms: { label: "Public Gyms (9)", types: ["Gym"], ids: ["gym-001","gym-002","gym-004","gym-005","gym-006","gym-007","gym-008","gym-009","gym-010"], ign: "29030" },
  strangers: { label: "Strangers & Freaks Starts", types: ["Side Mission"], ign: "" }
};

const TROPHY_MAP = {
  "positive-mental-attitude": { layer: "meditation", title: "All 11 Meditation Spot Pins (Need 18 entries across 10 spots)" },
  "little-boxes": { layer: "garages", title: "Garage Properties on Leonida Map" },
  "on-the-spot": { custom: { types: ["Garage"], ign: "29029,29062" }, title: "Garages & Pay 'N' Sprays" },
  "this-was-no-boat-accident": { layer: "kenton", title: "Shipwrecks & Kenton Treasure Sets" },
  "spin-on-this": { layer: "kittylabs", title: "Kitty Litter Labs (20 optional locations — Jason Only)" },
  "strangers-and-freaks": { layer: "strangers", title: "Strangers & Freaks Starting Locations" },
  "maximum-withdrawal": { layer: "bigbanks", title: "All 8 Big Bank Vaults" },
  "a-classic-blitz-play": { layer: "bigbanks", title: "Big Banks (Armored Truck Destinations)" },
  "dime-on-the-dollar": { layer: "bigbanks", title: "Big Bank Vaults ($50k–$100k+ Marked Bills)" },
  "lets-go-bowling": { custom: { names: ["Kingpin Bowling"], ign: "29134" }, title: "Kingpin Bowling (Port Gellhorn — Safe Code 0300)" },
  "gunslinger": { custom: { names: ["M7: Nova Auto Junkyard"], ign: "29135" }, title: "Nova Auto Junkyard (M7 — 5 Enemies at Table)" },
  "pest-control": { layer: "gangs", title: "All 40 Gang Illegal Operations (Need 1 from each of 9 Gangs)" },
  "sneakthief": { custom: { names: ["Richardson Jewelry & Diamonds"], types: ["Smash 'n' Grab"], ign: "29025,29026" }, title: "Richardson Jewelry & Diamonds + All Smash 'N' Grabs" },
  "bad-luck-i-guess": { custom: { names: ["Payday Loans Store - Little Cuba"], types: ["Payday loan"], ign: "29024" }, title: "Little Cuba Payday Loans (Lucia Solo, Escape on Foot)" },
  "in-the-beginning": { custom: { names: ["Ocean View Rooftop Bar"], ign: "29055" }, title: "Ocean View Rooftop Bar (Ocean Beach)" },
  "capital-offense": { custom: { names: ["Bravado Banshee (Randy's request)"], ign: "29096" }, title: "Southern Vice City Showroom (Blue Banshee)" },
  "challenging-tank": { custom: { names: ["Mile Zero Air Station"], ign: "27128" }, title: "Mile Zero Air Station (Rhino Tank — South Base)" },
  "catch-me-if-you-can": { custom: { names: ["Vice City International Airport"], ign: "27128" }, title: "Vice City International Airport (Boarding Bridge Jet)" },
  "the-truth-is-out-there": { custom: { names: ["UFO Event: Suspicious Car", "Starlet Motel"] }, title: "UFO Encounter NW of Starlet Motel (Solo after 2 AM)" },
  "stick-fiddler": { custom: { names: ["The Rusty Anchor"], types: ["Arcade"], ign: "29028" }, title: "The Rusty Anchor & Arcade Machines" },
  "baited-my-tackle": { custom: { names: ["Kenton"], types: ["Fishing spot"], ign: "29099" }, title: "Kenton's Docks & Fishing Hotspots" },
  "fair-game": { layer: "bret", title: "Bret's 15 Target Decks (Jason Only — Decks 13–15 are Unique Animals)" },
  "personal-best": { layer: "gyms", title: "All Gyms Across Leonida" },
  "cunning-stunts": { layer: "stunts", title: "All 397 Stunts (202 Bridges + 40 Knife + 25 Base + 130 Jumps)" },
  "the-shootist": { layer: "ranges", title: "Rodgers Ranch & Griffin Shooting Ranges (42 Challenges)" },
  "top-fun": { layer: "drones", title: "All 14 Top Fun Drone Locations (42 Races)" },
  "dont-touch-my-deck": { layer: "cards3", title: "Fastest 3 Collectible Card Sets (54 Cards Needed)" },
  "you-wainker": { layer: "waink", title: "WAiNK Scannable Locations (Need 100)" },
  "earn-cash-not-kudos": { layer: "races", title: "All 40 Unique Vehicle Races (Need 20 for Trophy, 30 for 100%)" },
  "master-of-none": { custom: { types: ["Shooting range", "Drone race", "Mini golf", "Pool", "Arcade", "Fishing spot", "BASE jump"], ign: "27125" }, title: "Activity Locations (Pick 9 of 10 Types)" }
};

const MEDITATION_PIN_ORDER = [
  "meditation-002", "meditation-011", "meditation-003", "meditation-004",
  "meditation-001", "meditation-009", "meditation-005", "meditation-008",
  "meditation-007", "meditation-006", "meditation-010"
];

const BRET_PIN_ORDER = [
  "target-deck-001", "target-deck-002", "target-deck-003", "target-deck-004",
  "target-deck-005", "target-deck-006", "target-deck-007", "target-deck-008",
  "target-deck-009", "target-deck-010", "target-deck-011", "target-deck-012",
  "hunting-091", "hunting-062", "hunting-063"
];


const SYNCED_PCT_LABELS = {
  "story": "Synced w/ Story Finale trophy",
  "gang-ops": "Synced w/ Sub-Checklists & Map",
  "card-sets": "Synced w/ Sub-Checklists & Map",
  "shooting-ranges": "Synced w/ Sub-Checklists",
  "meditations": "Synced w/ Sub-Checklists & Map",
  "drone-trials": "Synced w/ Sub-Checklists & Map",
  "waink-scans": "Synced w/ Map pins",
  "underwater": "Synced w/ Map pins",
  "flamingos": "Synced w/ Map pins",
  "stunts": "Synced w/ Map pins",
  "payday-loans": "Synced w/ Sub-Checklists & Map",
  "smash-n-grabs": "Synced w/ Map pins",
  "bank-jobs": "Synced w/ Sub-Checklists & Map",
  "vaults-hit": "Synced w/ Sub-Checklists & Map",
  "kenton-sets": "Synced w/ Sub-Checklists & Map",
  "playlists": "Synced w/ Sub-Checklists & Map",
  "video-games": "Synced w/ Sub-Checklists",
  "pool": "Synced w/ Sub-Checklists & Map",
  "minigolf": "Synced w/ Sub-Checklists & Map",
  "race-challenges": "Synced w/ Sub-Checklists & Map",
  "races-won": "Synced w/ Sub-Checklists & Map",
  "bret-decks": "Synced w/ Sub-Checklists & Map"
};

