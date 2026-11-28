// Batch 1 vehicle pages (Nov 27 2026): the ten most-driven vehicles in Badr's own footage that had no page.
// Facts: 2+ independent sources each (research_notes/vehicles-batch1-nov27.json; Badr's footage counts as one).
// Photos: Badr's own PS5 captures (stills-index.json in the footage work folder), only where a frame passed the bar.
// Usage: node build/stats/vehicles-batch1-2026-11-27.js   then node build/build.js vehicles
const fs = require('fs'), path = require('path');
const ign = JSON.parse(fs.readFileSync(path.join(__dirname, 'vehicles-ign.json'), 'utf8'));
const f1 = v => parseFloat(v).toFixed(1);
const money = v => '$' + Number(String(v).replace(/,/g, '')).toLocaleString('en-US');
const DATE = '2026-11-27';

// Same row shape as vehicles-entry-stats.js
function ignRow(name) {
  const r = ign.find(x => x[0] === name); if (!r) throw new Error('not in IGN data: ' + name);
  const label = /^\d\d /.test(r[0]) ? '’' + r[0] : r[0];
  const parts = [`Speed ${f1(r[5])}, Acceleration ${f1(r[6])}, Asphalt ${f1(r[7])}, Off-Road ${f1(r[8])}, Strength ${f1(r[9])} out of 10.`];
  if (r[3]) parts.push(`Fence value ${money(r[3])}${r[4] ? `, registration ${money(r[4])}` : ''}.`);
  if (r[2]) parts.push(`Tracker: ${r[2]}.`);
  parts.push('Figures from an in-game WAiNK scan.');
  return { key: 'WAiNK Stats', value: `${r[1]} ${label} · ${r[12]}`, sub: parts.join(' ') };
}
const statsRow = (value, s, extra) => ({ key: 'WAiNK Stats', value, sub: `Speed ${s[0]}, Acceleration ${s[1]}, Asphalt ${s[2]}, Off-Road ${s[3]}, Strength ${s[4]} out of 10. ${extra}Figures from an in-game WAiNK scan.` });
const photo = (slug, alt) => ({ src: `/assets/images/${slug}-gta-6-vehicle-01.jpg`, alt, width: '1920', height: '1080' });

const E = [];

E.push({
  slug: 'maibatsu-manchez', titleParts: ['Maibatsu', 'Manchez'],
  title: 'Maibatsu Manchez Location | GTA 6 Vehicle | GTAVITIPS',
  desc: 'Maibatsu Manchez in GTA 6: the dirt bike you can rent and keep at the Thrillbilly Mud Club, its stats, standouts and the Tropical Manchez.',
  sub: 'Light, loud and happiest off the tarmac. **The Manchez goes where the road gives up.**',
  stats: [
    { key: 'Type', value: 'Dirt Bike' },
    { key: 'Brand', value: '[Maibatsu](/gameplay/brands/maibatsu)', sub: 'Same maker as the Sanchez. The Manchez is its motocross bike.' },
    { key: 'Real-World Basis', value: 'KTM 500cc dirt bike', sub: 'Single-cylinder motocross build with long-travel suspension.' },
    statsRow('Maibatsu Manchez · Motorcycle', ['3.9', '5.8', '5.2', '7.7', '4.0'], 'Registration $2,700. No tracker. '),
    { key: 'How to Get', value: 'Rent it for $200, keep it', sub: "Rooster's Rentals at the Thrillbilly Mud Club in Kelly County rents it during a story job there. Nobody asks for it back." },
    { key: 'Standouts', value: 'Pacific Manchez, MyWays Manchez', sub: 'Pacific: pink and blue, behind a gas station shop in South Kelly County. MyWays: covered in activist stickers, dumped on a bridge near Grayson.' },
  ],
  conns: [
    ['/gameplay/vehicles/maibatsu-sanchez', 'Dirt Bike', 'Maibatsu Sanchez', 'The other Maibatsu dirt bike. Rents for $50 more at the same counter.'],
    ['/gameplay/locations/kelly-county', 'Location', 'Kelly County', 'Home of the Thrillbilly Mud Club and Dirt Merchants, the dirt bike shop.'],
    ['/gameplay/activities/mudding', 'Activity', 'Mudding', 'The mud club crowd. The Manchez was built for their ground.'],
    ['/gameplay/gangs-and-factions/ptt-youngins', 'Faction', 'PTT Youngin$', 'The Tropical Manchez waits inside their goods store warehouse.'],
    ['/gameplay/brands/maibatsu', 'Brand', 'Maibatsu', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/maibatsu-sanchez', 'Maibatsu Sanchez'], ['/gameplay/vehicles/dinka-72-enduro', "Dinka '72 Enduro"]],
  sbEx: [['/gameplay/locations/kelly-county', 'Kelly County'], ['/gameplay/activities/mudding', 'Mudding']],
  body: `Mud, sand, a dry canal bank. The Manchez does not care. It weighs next to nothing, and its off-road handling is as good as any bike in Leonida.

The cheapest way in is a rental. **Rooster's Rentals at the Thrillbilly Mud Club in [Kelly County](/gameplay/locations/kelly-county) hands one over for $200 during a story job there, and you never have to bring it back.** Otherwise they sit parked around Port Gellhorn and Mount Kalaga. No tracker, so registration is $2,700 and Moses takes one without a fuss. Dirt Merchants in Kelly County is the shop that knows what to do with it.

**Tropical Manchez.** Ultimate Edition owners get a teal and pink Manchez, and it is quicker than the stock bike. It is parked inside the PTT Youngin$ goods store warehouse in Southside, Vice City, next to the garage door. Raid the store, ride it out.

Two one-offs are worth the detour: the Pacific Manchez behind a gas station shop in South Kelly County, and the MyWays Manchez, plastered in stickers and left on a bridge near Grayson.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'willard-92-grouse', titleParts: ["Willard '92", 'Grouse'],
  title: "Willard '92 Grouse Location | GTA 6 Vehicle | GTAVITIPS",
  desc: "Willard '92 Grouse in GTA 6: where the wedge-shaped sedan is common, its WAiNK stats, registration cost and the two Demolition Derby standouts.",
  sub: 'A tired family sedan with a wedge for a nose. **Nobody looks twice at a Grouse, and that is the point.**',
  img: photo('willard-92-grouse', "A grey Willard '92 Grouse turning across a sunny Vice City street, GTA 6"),
  stats: [
    { key: 'Type', value: 'Sedan' },
    { key: 'Brand', value: 'Willard', sub: 'Old American badge. Cheap cars for people with somewhere to be.' },
    { key: 'Real-World Basis', value: '1992 to 1995 Buick Skylark', sub: 'The wedge-nosed sixth-generation Skylark.', wikiUrl: 'https://en.wikipedia.org/wiki/Buick_Skylark', wikiLabel: 'Wikipedia' },
    ignRow('92 Grouse'),
    { key: 'Where to Find', value: 'Ambrosia and Port Gellhorn', sub: 'Most common in traffic and on driveways there. No tracker, so Moses buys it.' },
    { key: 'Standouts', value: 'Getaway Grouse, Thirsty Grouse', sub: 'Demolition Derby builds. Getaway: in a garage in Ambrosia. Thirsty: modified and reinforced, at a gas station in Moreau.' },
  ],
  conns: [
    ['/gameplay/locations/ambrosia', 'Location', 'Ambrosia', 'Grouse country. Every other driveway has one.'],
    ['/gameplay/locations/port-gellhorn', 'Location', 'Port Gellhorn', 'The other place it turns up in numbers.'],
    ['/gameplay/vehicles/declasse-20-impaler', 'Sedan', "Declasse '20 Impaler", 'The same job, almost thirty years newer.'],
    ['/gameplay/characters/moses-watkins', 'Character', 'Moses Watkins', 'No tracker on a Grouse. Moses will take it.'],
  ],
  sbDb: [['/gameplay/vehicles/declasse-20-impaler', "Declasse '20 Impaler"], ['/gameplay/vehicles/vapid-stanier', "'55 Vapid Stanier"]],
  sbEx: [['/gameplay/locations/ambrosia', 'Ambrosia'], ['/gameplay/locations/port-gellhorn', 'Port Gellhorn']],
  body: `The Grouse is a 1992 sedan that has done every school run and night shift since. Wedge nose, flat flanks, room for four. It is slow, but it is everywhere, and a car that is everywhere is a car nobody remembers.

**Look in [Ambrosia](/gameplay/locations/ambrosia) and [Port Gellhorn](/gameplay/locations/port-gellhorn).** That is where they cluster, in traffic and parked outside houses. There is no tracker, so registration costs $1,400 and [Moses](/gameplay/characters/moses-watkins) takes one without a scan coming back dirty.

Two one-offs carry the Demolition Derby treatment: the Getaway Grouse, shut in a garage in Ambrosia, and the Thirsty Grouse, modified and reinforced, waiting at a gas station in Moreau.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'dinka-72-enduro', titleParts: ["Dinka '72", 'Enduro'],
  title: "Dinka '72 Enduro Location | GTA 6 Vehicle | GTAVITIPS",
  desc: "Dinka '72 Enduro in GTA 6: the 1970s trail bike, the Ultimate Edition Army Enduro under Jason's house in Key Lento, and where regular ones park.",
  sub: 'A 1970s trail bike with knobbly tyres and nothing to prove. **Road or dirt, it shrugs.**',
  stats: [
    { key: 'Type', value: 'Trail Bike' },
    { key: 'Brand', value: '[Dinka](/gameplay/brands/dinka)', sub: 'Japanese maker. The Enduro is its old-school dual-sport.' },
    { key: 'Real-World Basis', value: '1970s Honda XL trail bike', sub: 'Classic single-cylinder dual-sport. The exact model is anyone’s guess.' },
    { key: 'How to Get', value: 'Army Enduro: Ultimate Edition, Chapter 1', sub: "Parked under Jason's stilt house in Key Lento, next to the Crest Kayak. Regular Enduros park around Ambrosia and on Kelly County roads." },
  ],
  conns: [
    ['/gameplay/characters/jason-duval', 'Character', 'Jason Duval', 'The Army Enduro waits under his house.'],
    ['/gameplay/locations/key-lento', 'Location', 'Key Lento', "Jason's stilt house, and the bike parked beneath it."],
    ['/gameplay/vehicles/maibatsu-manchez', 'Dirt Bike', 'Maibatsu Manchez', 'The modern answer. Lighter, built for mud.'],
    ['/gameplay/brands/dinka', 'Brand', 'Dinka', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/maibatsu-manchez', 'Maibatsu Manchez'], ['/gameplay/vehicles/maibatsu-sanchez', 'Maibatsu Sanchez']],
  sbEx: [['/gameplay/characters/jason-duval', 'Jason Duval'], ['/gameplay/locations/key-lento', 'Key Lento']],
  body: `The Enduro was built in 1972 for a rider who wanted one bike for the commute and the fire road. Tall seat, round headlight, knobbly tyres. It is no race bike, and it was never meant to be.

**Ultimate Edition owners get an Army Enduro in olive fatigue paint.** It is parked under [Jason's](/gameplay/characters/jason-duval) stilt house in [Key Lento](/gameplay/locations/key-lento), beside the Crest Kayak, and it is there from early in Chapter 1.

The stock Enduro is no edition exclusive. They park around Ambrosia at night and turn up on the back roads of Kelly County. Dirt bike shops handle the upgrades.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'declasse-98-burrito', titleParts: ["Declasse '98", 'Burrito'],
  title: "Declasse '98 Burrito Location | GTA 6 Vehicle | GTAVITIPS",
  desc: "Declasse '98 Burrito in GTA 6: the full-size cargo van, its WAiNK stats and registration cost, and where to find the Bugstars Burrito.",
  sub: 'Full-size, slab-sided and slow. **The Burrito moves whatever you need moved, and nobody asks what.**',
  img: photo('declasse-98-burrito', "A white Declasse '98 Burrito cargo van with a door seal on a quiet country road, GTA 6"),
  stats: [
    { key: 'Type', value: 'Cargo Van' },
    { key: 'Brand', value: '[Declasse](/gameplay/brands/declasse)', sub: 'Workhorse American maker. The Burrito has been its van for decades.' },
    { key: 'Real-World Basis', value: '1996 to 2002 Chevrolet Express', sub: 'The first-generation Express full-size van.', wikiUrl: 'https://en.wikipedia.org/wiki/Chevrolet_Express', wikiLabel: 'Wikipedia' },
    ignRow('98 Burrito'),
    { key: 'Where to Find', value: 'Traffic and car parks', sub: 'No fixed spawn. Take one off the street and register it with Moses or at a Pay ’n’ Spray.' },
    { key: 'Standouts', value: 'Bugstars Burrito, Truther Burrito', sub: 'Bugstars: the fumigation van parked outside a house in Capri.' },
  ],
  conns: [
    ['/gameplay/vehicles/vapid-speedo', 'Van', 'Vapid Speedo', 'The smaller, newer van. Half the trades in Vice City drive one.'],
    ['/gameplay/vehicles/bravado-rumpo-custom', 'Van', 'Bravado Rumpo Custom', 'Another van, with more attitude.'],
    ['/gameplay/locations/capri', 'Location', 'Capri', 'Where the Bugstars Burrito is parked.'],
    ['/gameplay/characters/moses-watkins', 'Character', 'Moses Watkins', 'No tracker. Moses registers it.'],
    ['/gameplay/brands/declasse', 'Brand', 'Declasse', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/vapid-speedo', 'Vapid Speedo'], ['/gameplay/vehicles/bravado-rumpo-custom', 'Bravado Rumpo Custom']],
  sbEx: [['/gameplay/locations/capri', 'Capri'], ['/gameplay/characters/moses-watkins', 'Moses Watkins']],
  body: `The Burrito has been hauling Leonida's stuff since the Vice City days. This one is a 1998: tall roof, long body, a cargo bay you could live in. It is slow, and it does not pretend otherwise.

**There is no fixed spot.** Burritos are in traffic and in work yards all over the state, so take the next one you see. No tracker means registration at $8,000 through [Moses](/gameplay/characters/moses-watkins) or a Pay ’n’ Spray.

The one-off worth finding is the Bugstars Burrito, the fumigation company van, parked outside a house in [Capri](/gameplay/locations/capri). A second standout, the Truther Burrito, is out there too.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'lure-predator-l35p', titleParts: ['Lure Predator', 'L35P'],
  title: 'Lure Predator L35P | GTA 6 Boat | GTAVITIPS',
  desc: "Lure Predator L35P in GTA 6: the twin-engine fishing boat, its police version, the Cold Case standout in Watson Bay and Cal's own L35P.",
  sub: 'Twin outboards, a T-top and a cooler full of bait. **The L35P is the boat Leonida actually fishes from.**',
  img: photo('lure-predator-l35p', 'A Lure Predator L35P centre-console fishing boat cutting past a container barge on open water, GTA 6'),
  stats: [
    { key: 'Type', value: 'Centre-Console Fishing Boat' },
    { key: 'Brand', value: 'Lure Predator', sub: 'A new boat maker, built around sport fishing.' },
    { key: 'Real-World Basis', value: 'Contender 25T and 24S', sub: 'Offshore centre-console sport-fishing boats with twin outboards.' },
    { key: 'Versions', value: 'Civilian, police', sub: 'The police standout Cold Case L35P is lost in the swamps of Watson Bay.' },
    { key: 'Cal’s L35P', value: 'At Cal’s dock', sub: 'Cal Hampton keeps his own L35P tied up at his place. It is his boat, used for story jobs.' },
  ],
  conns: [
    ['/gameplay/characters/cal-hampton', 'Character', 'Cal Hampton', 'Owns one and treats it better than most people.'],
    ['/gameplay/activities/fishing', 'Activity', 'Fishing', 'What the L35P was built for.'],
    ['/gameplay/vehicles/shitzu-squalo', 'Speedboat', 'Shitzu Squalo', 'Faster, flashier, worse for fishing.'],
    ['/gameplay/vehicles/nagasaki-dinghy', 'Boat', 'Nagasaki Dinghy', 'The inflatable alternative.'],
  ],
  sbDb: [['/gameplay/vehicles/shitzu-squalo', 'Shitzu Squalo'], ['/gameplay/vehicles/shitzu-tropic', 'Shitzu Tropic']],
  sbEx: [['/gameplay/characters/cal-hampton', 'Cal Hampton'], ['/gameplay/activities/fishing', 'Fishing']],
  body: `The L35P is a 2009 centre-console with two outboards hanging off the back. Small, quick and reliable, built to get a fishing crew out past the reef and home before the weather turns.

Lure Predator is a new name on the water. The L35P is its everyday boat, and it has a police version as well. The one-off to look for is the Cold Case L35P, a police boat lost somewhere in the swamps of Watson Bay.

**[Cal Hampton](/gameplay/characters/cal-hampton) runs his own L35P** from the dock at his place. It is his boat, not one you buy, but you will spend time on it.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'vapid-speedo', titleParts: ['Vapid', 'Speedo'],
  title: 'Vapid Speedo Location | GTA 6 Vehicle | GTAVITIPS',
  desc: 'Vapid Speedo in GTA 6: the midsize work van, its WAiNK stats, registration cost, tracker and where it parks most often.',
  sub: 'Logo on the side, contractor at the wheel. **Half the trades in Vice City drive a Speedo.**',
  stats: [
    { key: 'Type', value: 'Cargo Van' },
    { key: 'Brand', value: '[Vapid](/gameplay/brands/vapid)', sub: 'GTA’s Ford equivalent. The Speedo is its work van.' },
    statsRow('Vapid Speedo · Van', ['3.4', '3.6', '3.1', '3.6', '3.0'], 'Registration $6,750. '),
    { key: 'Tracker', value: 'Depends on the van', sub: 'Some carry a standard tracker, some none. Scan it with the WAiNK app before you take it to Moses.' },
    { key: 'Where to Find', value: 'Traffic, Gloriana Key car park', sub: 'Not sold anywhere. Very common in Ambrosia and Emerald Springs.' },
  ],
  conns: [
    ['/gameplay/vehicles/declasse-98-burrito', 'Van', "Declasse '98 Burrito", 'Bigger, older, slower. The other van on every job site.'],
    ['/gameplay/vehicles/bravado-rumpo-custom', 'Van', 'Bravado Rumpo Custom', 'The van with attitude.'],
    ['/gameplay/locations/ambrosia', 'Location', 'Ambrosia', 'Speedos everywhere.'],
    ['/gameplay/characters/moses-watkins', 'Character', 'Moses Watkins', 'Takes the clean ones. Scan first.'],
    ['/gameplay/brands/vapid', 'Brand', 'Vapid', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/declasse-98-burrito', "Declasse '98 Burrito"], ['/gameplay/vehicles/bravado-rumpo-custom', 'Bravado Rumpo Custom']],
  sbEx: [['/gameplay/locations/ambrosia', 'Ambrosia'], ['/gameplay/characters/moses-watkins', 'Moses Watkins']],
  body: `The Speedo has been delivering parcels and fixing air conditioners since Liberty City. This is the 2015 shape: rear-wheel drive, high roof, room for a crew and their tools. It is slow and it will not win a chase.

**You will never pay for one.** They are in traffic all day, and the Gloriana Key car park is the surest place to find one parked. [Ambrosia](/gameplay/locations/ambrosia) and Emerald Springs are full of them.

**Check the tracker before you deliver.** Some Speedos carry a standard tracker and some carry nothing, so scan it with WAiNK first. Clean ones register for $6,750 or go to [Moses](/gameplay/characters/moses-watkins).

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'karin-allander', titleParts: ['Karin', 'Allander'],
  title: 'Karin Allander Location | GTA 6 Vehicle | GTAVITIPS',
  desc: 'Karin Allander in GTA 6: the compact crossover SUV all over Leonida traffic, its WAiNK stats, registration cost and where to take it.',
  sub: 'Compact, sensible, beige inside. **The Allander is the car Leonida buys when it stops dreaming.**',
  img: photo('karin-allander', 'A dark grey Karin Allander compact SUV driving down a palm-lined residential street, GTA 6'),
  stats: [
    { key: 'Type', value: 'Compact SUV' },
    { key: 'Brand', value: '[Karin](/gameplay/brands/karin)', sub: 'Japanese maker. The Allander is its crossover.' },
    { key: 'Real-World Basis', value: 'Fifth-generation Toyota RAV4', sub: 'The 2019-on RAV4 compact crossover.', wikiUrl: 'https://en.wikipedia.org/wiki/Toyota_RAV4', wikiLabel: 'Wikipedia' },
    ignRow('Allander'),
    { key: 'Where to Find', value: 'Everywhere in traffic', sub: 'No dealer. Take one from the street. Tuner shops do the upgrades.' },
  ],
  conns: [
    ['/gameplay/vehicles/karin-rebel', 'Pickup', 'Karin Rebel', 'Same badge, rougher life.'],
    ['/gameplay/vehicles/gallivanter-baller', 'SUV', 'Gallivanter Baller', 'Where the Allander driver wants to end up.'],
    ['/gameplay/activities/vehicle-customization', 'Activity', 'Vehicle Customization', 'Tuner shops know what to do with it.'],
    ['/gameplay/brands/karin', 'Brand', 'Karin', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/karin-rebel', 'Karin Rebel'], ['/gameplay/vehicles/karin-sultan', 'Karin Sultan']],
  sbEx: [['/gameplay/activities/vehicle-customization', 'Vehicle Customization'], ['/gameplay/brands/karin', 'Karin']],
  body: `Every suburb in Leonida has an Allander in the driveway. It is a 2019 compact SUV, tall enough for a gravel road, small enough to park outside the pharmacy. Unremarkable, and very easy to steal without anyone looking up.

**There is no dealer, and you do not need one.** They fill the traffic. Its fence value is low, so a buyer will not pay much for it, but it registers cheaply and it blends in.

Tuner shops are its specialists if you want it to be more than a school-run car.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'lcc-avarus', titleParts: ['LCC', 'Avarus'],
  title: 'LCC Avarus and Monarch Avarus | GTA 6 Vehicle | GTAVITIPS',
  desc: 'LCC Avarus in GTA 6: the chopper, its WAiNK stats, the Monarch Avarus at the Thirsty Wolf biker bar near Lake Leonida and the other standouts.',
  sub: 'Long fork, low seat, loud pipes. **The Avarus is a chopper for riders who want to be heard first.**',
  stats: [
    { key: 'Type', value: 'Chopper' },
    { key: 'Brand', value: 'LCC', sub: 'Liberty City Cycles. Custom bikes, made to be looked at.' },
    statsRow('LCC Avarus · Motorcycle', ['3.6', '4.7', '4.8', '2.7', '4.0'], ''),
    { key: 'Monarch Avarus', value: 'Thirsty Wolf, near Lake Leonida', sub: 'One-off purple Avarus belonging to the Final Chapter, at their biker bar on SR-27. Unlocked, no tracker. Speed 4.9, Acceleration 5.4, Asphalt 4.8, Off-Road 3.1, Strength 4.0.' },
    { key: 'Other Standouts', value: 'Final Chapter, Hellraiser, Midnight Sun', sub: 'Final Chapter Avarus: a house in Ambrosia. Hellraiser: outside a bar in Millport. Midnight Sun: a garage in Hamlet.' },
  ],
  conns: [
    ['/gameplay/gangs-and-factions/final-chapter', 'Faction', 'Final Chapter', 'Their bikes. The Monarch is parked at their bar.'],
    ['/gameplay/locations/lake-leonida', 'Location', 'Lake Leonida', 'The Thirsty Wolf sits on SR-27 near the lake.'],
    ['/gameplay/locations/millport', 'Location', 'Millport', 'Where the Hellraiser Avarus waits outside a bar.'],
    ['/gameplay/locations/hamlet', 'Location', 'Hamlet', 'The Midnight Sun Avarus, shut in a garage.'],
    ['/gameplay/vehicles/western-nightblade', 'Motorcycle', 'Western Nightblade', 'Another cruiser with the same attitude.'],
  ],
  sbDb: [['/gameplay/vehicles/western-nightblade', 'Western Nightblade'], ['/gameplay/vehicles/maibatsu-manchez', 'Maibatsu Manchez']],
  sbEx: [['/gameplay/gangs-and-factions/final-chapter', 'Final Chapter'], ['/gameplay/locations/lake-leonida', 'Lake Leonida']],
  body: `The Avarus is a 2007 chopper out of Liberty City Cycles. Raked fork, fat rear tyre, a seat that sits you almost on the road. It is not quick and it hates dirt, but nobody rides one to be quick.

**The one to steal is the Monarch Avarus.** It is a purple one-off that belongs to the [Final Chapter](/gameplay/gangs-and-factions/final-chapter), parked at the Thirsty Wolf, their biker bar on SR-27 near [Lake Leonida](/gameplay/locations/lake-leonida). It is unlocked, has no tracker, and is clearly faster than a stock Avarus.

Three more one-offs are out there: the Final Chapter Avarus at a house in Ambrosia, the Hellraiser Avarus outside a bar in [Millport](/gameplay/locations/millport), and the Midnight Sun Avarus in a garage in [Hamlet](/gameplay/locations/hamlet).

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'bf-77-bandito', titleParts: ["BF '77", 'Bandito'],
  title: "BF '77 Bandito Location | GTA 6 Vehicle | GTAVITIPS",
  desc: "BF '77 Bandito in GTA 6: the one-seat dune buggy Moses wants from Buckskin Swamp, its WAiNK stats and the Blood Moon Bandito in Hamlet.",
  sub: 'A roll cage, an engine and one seat. **The Bandito was built for mud and nothing else.**',
  img: photo('bf-77-bandito', "A BF '77 Bandito dune buggy splashing through a flooded swamp track on a bright day, GTA 6"),
  stats: [
    { key: 'Type', value: 'Dune Buggy' },
    { key: 'Brand', value: 'BF', sub: 'Small maker of light, odd vehicles.' },
    ignRow('77 Bandito'),
    { key: 'How to Get', value: 'Moses job, Chapter 2', sub: 'Steal Vehicles for Moses: the silver buggy lapping a dirt loop in north-east Buckskin Swamp, Kelly County. Moses pays around $3,350.' },
    { key: 'Standout', value: 'Blood Moon Bandito', sub: 'A beat-up buggy under a tent beside Boone Speedway in Hamlet. Unlocked, no tracker.' },
  ],
  conns: [
    ['/gameplay/characters/moses-watkins', 'Character', 'Moses Watkins', 'Puts a Bandito on his list and pays well for it.'],
    ['/gameplay/locations/kelly-county', 'Location', 'Kelly County', 'Buckskin Swamp, where the target buggy runs its laps.'],
    ['/gameplay/locations/hamlet', 'Location', 'Hamlet', 'The Blood Moon Bandito waits by the speedway.'],
    ['/gameplay/vehicles/vapid-dominator-buggy', 'Off-Road', "'67 Vapid Dominator Buggy", 'The other buggy in Leonida. Heavier, prettier.'],
    ['/gameplay/activities/mudding', 'Activity', 'Mudding', 'Its natural habitat.'],
  ],
  sbDb: [['/gameplay/vehicles/vapid-dominator-buggy', "'67 Vapid Dominator Buggy"], ['/gameplay/vehicles/maibatsu-manchez', 'Maibatsu Manchez']],
  sbEx: [['/gameplay/characters/moses-watkins', 'Moses Watkins'], ['/gameplay/locations/kelly-county', 'Kelly County']],
  body: `The Bandito is a 1977 dune buggy stripped to the bone: a tube frame, a single seat, big tyres and an engine in the back. On tarmac it is nothing special. **Off the road it is ridiculous**, and it skims a flooded swamp track like the water is not there.

**[Moses](/gameplay/characters/moses-watkins) wants one.** In Chapter 2 his Steal Vehicles list includes a silver Bandito that does laps on a dirt loop in north-east Buckskin Swamp, [Kelly County](/gameplay/locations/kelly-county). Stop the driver, take the buggy, bring it in clean. He pays around $3,350.

The one-off is the Blood Moon Bandito, battered and parked under a tent beside Boone Speedway in [Hamlet](/gameplay/locations/hamlet). No lock, no tracker.

Source: GTA VI, in-game.`,
});

E.push({
  slug: 'declasse-20-impaler', titleParts: ["Declasse '20", 'Impaler'],
  title: "Declasse '20 Impaler Location | GTA 6 Vehicle | GTAVITIPS",
  desc: "Declasse '20 Impaler in GTA 6: the modern family sedan, its WAiNK stats, fence value and registration cost, and how to tell it from older Impalers.",
  sub: 'Big, white and forgettable. **The Impaler is the sedan you rent at the airport and never think about again.**',
  img: photo('declasse-20-impaler', "A white Declasse '20 Impaler sedan parked in a sunny Vice City car park, GTA 6"),
  stats: [
    { key: 'Type', value: 'Full-Size Sedan' },
    { key: 'Brand', value: '[Declasse](/gameplay/brands/declasse)', sub: 'Workhorse American maker. The Impaler badge goes back decades.' },
    { key: 'Real-World Basis', value: 'Tenth-generation Chevrolet Impala', sub: 'The 2014 to 2020 Impala.', wikiUrl: 'https://en.wikipedia.org/wiki/Chevrolet_Impala_(tenth_generation)', wikiLabel: 'Wikipedia' },
    ignRow('20 Impaler'),
    { key: 'Check the Year', value: "'20 on the card", sub: 'Older Impalers from the 1980s and 1990s also drive around. The name card tells you which one you are in.' },
  ],
  conns: [
    ['/gameplay/vehicles/willard-92-grouse', 'Sedan', "Willard '92 Grouse", 'The same job, almost thirty years older.'],
    ['/gameplay/vehicles/vapid-stanier', 'Classic Car', "'55 Vapid Stanier", 'What a family sedan looked like before this one.'],
    ['/gameplay/vehicles/declasse-tulip', 'Classic Car', 'Declasse Tulip', 'Same maker, more style.'],
    ['/gameplay/brands/declasse', 'Brand', 'Declasse', 'The maker.'],
  ],
  sbDb: [['/gameplay/vehicles/willard-92-grouse', "Willard '92 Grouse"], ['/gameplay/vehicles/declasse-tulip', 'Declasse Tulip']],
  sbEx: [['/gameplay/brands/declasse', 'Declasse']],
  body: `The '20 Impaler is front-wheel drive, four doors and a big boot. It is the newest car to wear the badge, and it drives like a rental. That is its use. **A white Impaler disappears into Vice City traffic.**

Take one when you need something that does not stand out. Fence value is $1,595 and registration $5,400.

Read the name card when you get in. Older Impalers from the 1980s and 1990s share the streets, and they are different cars.

Source: GTA VI, in-game.`,
});

// ---- write data files ----
for (const e of E) {
  const fm = {
    slug: e.slug, titleParts: e.titleParts,
    seo: Object.assign({ title: e.title, description: e.desc, ogDescription: e.desc },
      e.img ? { ogImage: 'https://gtavitips.com' + e.img.src } : { ogImagePlaceholder: e.slug + '-gta-6-vehicle.jpg' },
      { jsonLdHeadline: `${e.titleParts.join(' ')} - GTA 6 Vehicle`, jsonLdDescription: e.desc, dateModified: DATE }),
    heroSubtitle: e.sub,
  };
  // Own captures go in `photo` (small, click to enlarge beside the first paragraph), not the hero (Badr, Nov 27 2026).
  if (e.img) fm.photo = e.img;
  fm.statBlock = e.stats; fm.gallery = [];
  fm.connections = e.conns.map(([url, type, name, desc]) => ({ url, type, name, desc }));
  fm.sidebarDatabase = [{ url: '/gameplay/vehicles', label: 'All Vehicles' }, ...e.sbDb.map(([url, label]) => ({ url, label }))];
  fm.sidebarExplore = e.sbEx.map(([url, label]) => ({ url, label }));
  if (e.desc.length > 160) console.warn('desc >160:', e.slug, e.desc.length);
  if (e.title.length > 70) console.warn('title >70:', e.slug, e.title.length);
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'vehicles', e.slug + '.md'), JSON.stringify(fm, null, 2) + '\n---\n' + e.body + '\n');
  console.log('wrote', e.slug);
}
