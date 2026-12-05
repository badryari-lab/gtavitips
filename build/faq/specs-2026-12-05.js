// FAQ round Dec 5 2026: full post-launch radio list (SEO scan long tail #1, Badr: "doe dan de radiostations-pagina").
// Facts kept where 2+ independent sources agree (Rockstar's game credits as read by two separate databases, plus three
// station guides). Hosts use their on-air names, as Rockstar's credits do. Left out on purpose: real identities behind
// the personas, the exact song count (742 / ~800 / 872 depending on the source), where each unlock poster hangs, and a
// pirate station only one source reports.
const L = (href, txt) => `<a href="${href}" style="color:var(--blue)">${txt}</a>`;
const SRC = 'Rockstar Games, game credits and Newswire; GTA VI, in-game';
module.exports = [
{
  slug: 'gta-6-radio-stations', q: 'How Many Radio Stations Are in GTA 6?', h1: 'Every Radio Station in GTA 6',
  title: 'GTA 6 Radio Stations: All 23 Stations, Hosts and Genres | GTAVITIPS',
  desc: 'All 23 GTA 6 radio stations with genre and hosts: 21 music stations, 2 talk stations, the station you unlock by scanning a poster, and the six that return.',
  source: SRC,
  answer: [`<strong>23 stations.</strong> 22 are on the radio wheel from the first drive: 20 music stations and 2 talk stations. The 23rd, The Vault Radio, joins the wheel once you scan its poster. Between them the music stations carry more than 700 songs, and some songs play on more than one station.`,
    `Radio plays in every vehicle and on foot, through the earbuds on Jason's and Lucia's phones. On-demand podcasts sit next to the radio on the phone. They are not stations, so they are not in the count.`,
    { table: { title: 'The Dial', head: ['Station', 'Genre', 'Hosts'], rows: [
      ['Flash FM', 'Pop', 'Robyn and Alex'],
      ['Vice City FM', '1980s pop', 'DJ Al and Madame Brigitte'],
      ['V-Rock', 'Classic rock', 'The Buck and Skipper McD'],
      ['Emotion 98.3', 'Soft rock and power ballads', 'Doug Van Dyke'],
      ['The Chamber 106.6', 'Metal', 'DJ Kerry, DJ Tom and Big Fan Brian'],
      ['Back Country Radio', 'Country', 'MW and Delta Dawne, with Mud Dog Mike reporting from the Grassrivers'],
      ['Dirty South Classics', 'Southern hip-hop', 'Trick and Trina'],
      ['VCRR', 'Rap', 'DJ JT and DJ Stevie, plus the morning show Early AF'],
      ['Cocoteo FM', 'Modern Latin: reggaeton, dembow, bachata', 'El Martillo and La Gata'],
      ['Radio La Ola', 'Classic Latin and salsa', 'Emilio and Gloria'],
      ['AfroBank FM', 'African music, classics to amapiano', 'Burna and Palmsy'],
      ['Honey FM', '1990s R&amp;B', 'Chilli and T-Boz, plus the Liquid City segment with Liquid Wilson'],
      ['Radio On-U', 'Dub and reggae', 'Adrian Sherwood'],
      ['Gloriana Blues Radio', 'Blues', 'DJ Buddy and DJ Keith'],
      ['Worldwide FM', 'Jazz, soul and world', 'Gilles Peterson'],
      ['Leonida Jazz Radio', 'Jazz', 'DJ Randy and DJ Stanley, plus The Nook with Yussef Dayes'],
      ['Symphony FM', 'Classical', 'Yuja'],
      ['CircoLoco Records Radio', 'House and techno', 'DJ Seth and DJ Antonio'],
      ['Stockyard FM', 'Indie dance and electronic', 'Victoria and Harrison'],
      ['Kaleidoscope FM', 'International pop and rarities', 'DJ Dicky'],
      ['The Wipe', 'Talk', 'El Otro Lado, Ask Dr. Nita and She Got Assets'],
      ['WKTT', 'Talk', 'The Richard Bastion Show and Hit the Bricks'],
      ['The Vault Radio', 'House and electronic (unlockable)', 'DJ Pretzel'],
    ] } },
    `Six names come back from earlier games: Flash FM, V-Rock and Emotion 98.3 from Vice City, Vice City FM from the Liberty City episodes, WKTT from GTA IV and Worldwide FM from GTA V. The rest are new. Rockstar named the first six stations on the Newswire in October; ${L('/news/gta-6-radio-stations', 'what it said then')} is still on the site.`,
  ],
  related: [
    { q: 'How do you unlock The Vault Radio?', html: 'Scan its poster with your phone. The station is added to the radio wheel straight away.', source: 'GTA VI, in-game' },
    { q: 'Is there a hidden playlist?', html: 'Yes. The Sniper of La Perle, a Haitian and Caribbean selection, also unlocks by scanning posters. It lands in On Demand on the phone as a playlist, not on the radio wheel.', source: 'GTA VI, in-game' },
    { q: 'Which GTA 6 stations are talk radio?', html: 'Two: The Wipe, a call-in satire station, and WKTT, which returns from GTA IV.', source: SRC },
    { q: 'Can you listen to the radio on foot?', html: 'Yes. Radio and podcasts keep playing through the earbuds connected to Jason\'s and Lucia\'s phones.', source: 'Rockstar Newswire' },
  ],
  more: ['what-song-is-in-the-gta-6-launch-trailer', 'gta-6-100-percent-completion'],
  card: { label: 'Radio', big: '23', sub: 'Stations, The Vault Radio included' },
  intel: [['/news/gta-6-radio-stations', 'Six Stations: Leonida on the Dial'], ['/news/gta-6-original-score-justice', 'Justice Scores Leonida'], ['/news/gta-6-out-now', 'Leonida Is Open: GTA VI Is Out']],
  index: { section: 'gameplay', q: 'How many radio stations are in GTA 6?', short: '23: 20 music and 2 talk stations on the wheel from the start, plus The Vault Radio once you scan its poster.' },
},
];
