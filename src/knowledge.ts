export const path = [
  [
    'Winding',
    'Give it energy.',
    'Drag the crown or tap it to wind. A little shaft called the stem carries that twist to a set of gears. In an automatic, a swinging weight can also wind the spring as your wrist moves.',
  ],
  [
    'Mainspring',
    'Store the twist.',
    'The coiled strip inside the barrel tightens as you wind. As it relaxes, it turns the barrel. Power reserve is how long that stored energy can keep the watch going. Try running it down, then wind again.',
  ],
  [
    'Gear train',
    'Trade force for speed.',
    'Follow the gold wheels to the left. Each large wheel drives a smaller pinion. The barrel turns slowly, but the fourth wheel often makes one turn a minute to carry the seconds hand.',
  ],
  [
    'Escapement',
    'Let one tooth go.',
    'Look for two red stones on the fork. One holds the escape wheel, then releases it as the other catches. Each release gives the balance a small push. That contact makes the tick.',
  ],
  [
    'Balance',
    'Keep the rhythm.',
    'The fine hairspring pulls the balance wheel back towards centre. In this example it swings from one side to the other 5½ times a second. Two beats make one full oscillation.',
  ],
]
export const stages = [
  [
    'Mainplate',
    'Start with a foundation.',
    'A rigid plate keeps the wheel centres exactly where they belong. Even a tiny misalignment can waste the spring’s energy.',
    [
      ['Mainplate', 'Machined recesses give each wheel and spring room to move.'],
      ['Jewel', 'A polished synthetic ruby supports a pivot with very little friction.'],
      ['Screw', 'A tiny fastener holds a plate or bridge in position.'],
    ],
  ],
  [
    'Winding system',
    'Store a little energy.',
    'The stem turns the winding wheels. They turn the arbor at the centre of the barrel, curling the spring tighter.',
    [
      ['Crown', 'The knob you hold to wind the watch or set the time.'],
      ['Stem', 'This shaft takes the twist of the crown into the movement.'],
      ['Mainspring', 'A long, thin strip of spring metal stores the twist.'],
      ['Barrel', 'A toothed drum houses the spring and drives the train.'],
    ],
  ],
  [
    'Wheel train',
    'Carry the power.',
    'Each wheel shares an axle with a small gear called a pinion. Successive pairs allow the hands to move at different speeds.',
    [
      ['Centre wheel', 'Typically makes one turn an hour to drive the minute display.'],
      ['Third wheel', 'Connects the centre and fourth wheels and changes the speed.'],
      ['Fourth wheel', 'Often completes one rotation per minute.'],
      ['Escape wheel', 'The last wheel waits for the fork to let it move.'],
    ],
  ],
  [
    'Pallet fork',
    'Catch and release.',
    'A lever rocks between two positions. Its polished stones lock the escape wheel in turn so the whole spring cannot unwind at once.',
    [
      ['Lever', 'The forked end receives the impulse jewel on the balance.'],
      ['Pallet stones', 'The two red faces take turns holding the escape wheel teeth.'],
    ],
  ],
  [
    'Balance assembly',
    'Set the tempo.',
    'Now the lever has a partner. The balance swings back and forth as the hairspring coils and uncoils. Slow it down in How it works.',
    [
      ['Balance wheel', 'The inertia of this weighted rim helps set the period of each swing.'],
      ['Hairspring', 'This delicate spiral returns the balance to its rest position.'],
      ['Balance bridge', 'Supports the upper end of the balance staff.'],
    ],
  ],
  [
    'Automatic module',
    'Let the wrist wind it.',
    'Turn the watch over in your mind. On the back, a heavy semicircle swings with the wrist. Its gears send energy back to the barrel.',
    [
      ['Rotor', 'The weighted half-disc turns about a central bearing as you move.'],
      ['Reversing wheels', 'These route either direction of rotor motion into one winding direction.'],
    ],
  ],
  [
    'Dial and case',
    'Bring time to the surface.',
    'On the front, the hands fit over concentric shafts. A date ring passes under a window. The crystal protects this small landscape.',
    [
      ['Dial', 'The face above the movement carries hour markers and a minute scale.'],
      ['Hands', 'Nested pipes let the hour and minute hands turn at different speeds.'],
      ['Calendar', 'A mechanism advances the numbered ring once a day.'],
      ['Case and crystal', 'The metal shell and transparent cover enclose the movement.'],
    ],
  ],
] as const
export const guide: Record<string, string[][]> = {
  'Start here': [
    [
      'How do I read a watch?',
      'Ask three questions. What powers it? What can it do? What do I see? A Speedtimer can be solar quartz, a chronograph and a panda all at once. Those names describe different things.',
    ],
    [
      'Choosing a first watch',
      'Start with an ordinary day. For a watch you can pick up after weeks away, consider quartz or solar. If you enjoy a daily ritual, try hand winding. Try both on your wrist and check the time in dim light.',
    ],
    [
      'Fit and proportions',
      'Diameter measures across the case, usually excluding the crown. Lug-to-lug measures the span along your wrist. Check that the lugs sit inside its edges and the crown doesn’t dig in when you bend your hand.',
    ],
    [
      'New, pre-owned or vintage?',
      'Budget for maintenance as well as the watch. For older pieces, ask about replaced parts, service history and a recent pressure test. A faded dial can be charming. Moisture under the crystal needs attention.',
    ],
    [
      'Reference, calibre and serial',
      'A reference identifies a model or variation. A calibre names the movement inside. A serial identifies an individual watch. Keep that last number private when sharing photos.',
    ],
    [
      'Why do two watches cost so differently?',
      'Look at the edges of the hands, how the bracelet bends and how reflections travel across the case. Finishing takes time. Rarity, brand and demand also affect price. A modest quartz can keep excellent time.',
    ],
  ],
  Movements: [
    [
      'Mechanical and hand-wound',
      'A wound spring pushes gears. A balance and escapement pace them. In a hand-wound watch, you supply the energy through the crown. Wind gently and stop at firm resistance.',
    ],
    [
      'Automatic and winding',
      'A rotor winds a mechanical watch as you move. Many automatics also allow hand winding. Follow the manual for crown direction and screw-down operation. The motion stores energy even when you aren’t looking at the time.',
    ],
    [
      'Power reserve',
      'The running time left before the spring runs down. Set a fully wound 70-hour watch aside on Friday evening and it should still be ticking Monday morning. A partly wound one may stop sooner.',
    ],
    [
      'Quartz and solar',
      'A circuit counts the vibrations of a quartz crystal. A battery powers it. A solar watch uses light to replenish a rechargeable cell. Its dial may have hands or digital numerals.',
    ],
    [
      'Kinetic and hybrid',
      'A kinetic quartz watch turns wrist motion into electricity for a storage cell. A hybrid smartwatch pairs hands with electronic features. Ask what drives the hands and what needs charging.',
    ],
    [
      'Spring Drive',
      'A mainspring drives the train. A generator powers a quartz timing circuit, which controls an electromagnetic brake. The seconds hand moves continuously.',
    ],
    [
      'Beats, hertz and sweep',
      'A 4 Hz balance makes four complete cycles per second. Each has two beats, giving eight little steps per second or 28,800 vibrations per hour. Some quartz hands also sweep, so motion alone cannot identify a movement.',
    ],
    [
      'Chronometer',
      'A watch or movement tested to a defined accuracy standard. A chronograph measures intervals. A watch can be both.',
    ],
  ],
  'Styles & functions': [
    [
      'Diver and bezel',
      'A dive watch is built for underwater legibility and water resistance. A typical timing bezel turns one way and a luminous marker shows zero. A diver-style case alone says little about suitability for diving.',
    ],
    [
      'Panda and reverse panda',
      'A panda pairs dark counters with a light dial. A reverse panda flips them. Either colour scheme can appear on a quartz or mechanical chronograph.',
    ],
    [
      'Chronograph and tachymeter',
      'A stopwatch built into a watch. Pushers usually start, stop and reset it. A tachymeter converts the seconds to cover one unit of distance into units per hour.',
    ],
    [
      'GMT and world time',
      'A GMT hand commonly points to a 24-hour scale for home time. A world timer pairs a city ring with a 24-hour disc to show many places at once. Check daylight saving separately.',
    ],
    [
      'Moon phase and day/night',
      'A moon phase follows a roughly 29.53-day cycle. A day/night display takes just 24 hours and helps you set a calendar without mistaking noon for midnight.',
    ],
    [
      'Date, annual and perpetual calendars',
      'A simple date usually counts to 31 every month. An annual calendar knows the 30-day months but needs help after February. A perpetual calendar also tracks the leap-year cycle, usually needing correction in 2100.',
    ],
    [
      'Dress, field and pilot',
      'Dress watches tend to slip under a cuff. Field watches favour tough cases and easy-to-read numbers. Pilot designs often use broad hands, strong contrast and a large crown. These styles can overlap.',
    ],
    [
      'Digital and connected',
      'Digital describes a display in numbers. A smartwatch adds software and sensors. A digital watch can be completely offline, and a connected watch can have traditional hands.',
    ],
    [
      'Complications and tourbillons',
      'A complication adds a function such as an alarm or second time zone. A tourbillon rotates the regulating parts in a cage to average certain positional errors. Look for the entire cage turning.',
    ],
  ],
  'Anatomy & care': [
    [
      'Case, lugs and spring bars',
      'The case protects the movement. Lugs project from it. A spring-loaded bar often holds the strap between the lugs. Check the attachment if you feel play.',
    ],
    [
      'Crystal, dial and lume',
      'The crystal is the transparent cover, often acrylic, mineral glass or sapphire. The dial beneath carries the markings. Modern luminous paint stores light and slowly releases it in the dark.',
    ],
    [
      'How do I clean my watch?',
      'Start with a soft dry microfibre cloth. If the maker permits washing and water resistance is confirmed, secure the crown, use mild soapy water and a soft brush on the metal bracelet, rinse gently and dry. Keep leather dry.',
    ],
    [
      'Water resistance and seals',
      'A depth marking describes testing under specific conditions. Seals age. Check the manual and have resistance tested before water use, especially with vintage watches. Avoid operating the crown or pushers underwater unless specifically allowed.',
    ],
    [
      'Setting the date safely',
      'Many calendars engage gears around midnight. Before using a quick-set date, check your manual for its restricted hours. Never force a resistant crown.',
    ],
    [
      'Magnetism and shocks',
      'Keep the watch away from strong magnets such as speaker drivers and magnetic clasps. A sudden rate change after exposure or a shock is a reason to have it checked.',
    ],
    [
      'When is service due?',
      'Consult the maker for your model. Condensation, grinding while winding or a sudden loss of reserve deserve prompt attention. Leave opening the case, oils and pressure testing to a watchmaker.',
    ],
  ],
}
export const countries = [
  ['Switzerland', 'Rolex', 'Submariner · elapsed time', 'Formex', 'Essence · suspended case'],
  ['Japan', 'Grand Seiko', 'Snowflake · Spring Drive', 'Kuoe', 'Old Smith · vintage proportions'],
  [
    'Germany',
    'Glashütte Original',
    'PanoMaticLunar · off-centre dial',
    'Dornblüth & Sohn',
    '99.1 · hand finishing',
  ],
  ['France', 'Cartier', 'Tank · rectangular case', 'Baltic', 'Aquascaphe · vintage dive design'],
  ['United Kingdom', 'Bremont', 'Supermarine · tool watch', 'Farer', 'Lander · colourful GMT'],
  [
    'United States',
    'Bulova',
    'Lunar Pilot · high-frequency quartz',
    'Lorier',
    'Neptune · acrylic crystal',
  ],
]
export const eras = [
  [
    1996,
    'Two rhythms',
    'Battery quartz and mechanical watches share the wrist. Compare a typical one-second tick with the smaller steps of a mechanical hand.',
  ],
  [
    1999,
    'A continuous glide',
    'Seiko brings Spring Drive to market. A mainspring supplies power while a quartz reference sets the pace.',
  ],
  [
    1999,
    'A different impulse',
    'Omega introduces the Co-Axial escapement in the De Ville. George Daniels’ design reduces sliding friction at impulse.',
  ],
  [
    2005,
    'Snow in the dial',
    'Grand Seiko pairs its textured Snowflake dial with a gliding seconds hand. A familiar mechanism becomes part of the landscape.',
  ],
  [
    2006,
    'A silicon spring',
    'Patek Philippe introduces its Spiromax balance spring. Silicon lets watchmakers shape the spring precisely and resist magnetic interference.',
  ],
  [
    2012,
    'Time from satellites',
    'The Seiko Astron GPS Solar combines light charging with satellite time and location signals to adjust to a new zone.',
  ],
  [
    2015,
    'A screen on the wrist',
    'Apple Watch arrives. Software can change the dial, track activity and bring notifications to the wrist.',
  ],
  [
    2017,
    'Collectors fund a microbrand',
    'Baltic launches its first watches on Kickstarter. Collectors can help a design reach production by backing it before it ships.',
  ],
  [
    2021,
    'Steel flows into the bracelet',
    'The Tissot PRX revival brings back a seventies silhouette. The first bracelet links continue the lines of the case.',
  ],
  [
    2026,
    'Choose your ritual',
    'Today a collector can alternate between charging a screen at night, winding a spring before breakfast and letting light power a watch. Which fits your day?',
  ],
]

export const atlasNotes = [
  [
    'Engineering the interface',
    'Look at two ways Swiss makers handle physical contact.',
    'The knurled edge and minute markings make the Submariner’s ring easy to grip and read. Try the one-way bezel above.',
    'The Essence suspends its inner case on springs. Notice how its four case screws become part of the design.',
  ],
  [
    'Texture and scale',
    'Two Japanese approaches to capturing a place and time.',
    'A textured white dial recalls Shinshu snow. Moving light reveals the surface while a blue hand glides over it.',
    'Kyoto’s Kuoe revisits compact field watches. Look at the spacing of the Old Smith numerals on a small dial.',
  ],
  [
    'Composing the movement',
    'Two German designs make the layout of the mechanism part of the pleasure.',
    'Follow the asymmetric circles of the PanoMaticLunar. Time, seconds, date and Moon each have their own space.',
    'Turn the 99.1 over. Engraving and finishing give the broad plate a second composition to study.',
  ],
  [
    'Shape and proportion',
    'Two Paris-rooted houses use very different outlines to frame the dial.',
    'On a Tank, trace the case rails from lug to lug. The rectangular minute track echoes their straight edges.',
    'On the Aquascaphe Classic, the narrow bezel and domed crystal frame a deep circular dial.',
  ],
  [
    'Colour as information',
    'British tool and travel watches use contrast to guide the eye.',
    'The Supermarine places bold luminous shapes against a dark dial to keep the hands distinct from the timing ring.',
    'On the Lander, follow the accent colour of the extra hand to the 24-hour scale. It separates home time from local time.',
  ],
  [
    'Revisiting tool watches',
    'These American brands take different paths back to mid-century instruments.',
    'The Lunar Pilot revisits a space chronograph using high-frequency quartz. Look for the two long pushers.',
    'The Neptune uses acrylic for the soft edge reflections of an earlier dive watch. Notice how the outer markers bend when viewed at an angle.',
  ],
]
export const emblems = [
  'M-14 -13V13M-20 -6L-14 -13L-8 -6M3 10L18 -8M4 -7L17 8',
  'M-20 0Q-10 -26 0 0T20 0',
  'M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',
  'M0 -21V21M-18 -11L18 11M-18 11L18 -11M-5 -16L0 -11L5 -16',
  'M0 0a4 4 0 1 0 4 4a8 8 0 1 0 -8 8a12 12 0 1 0 -12 -12a16 16 0 1 0 16 -16',
  'M-19 0H19M0 -19V19M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0',
  'M-13 -15H13V15H-13ZM-6 -19H6M-6 19H6M0 -9V0L7 3',
  'M-21 10H-11V-4H-21ZM-5 10H5V-13H-5ZM11 10H21V-20H11Z',
  'M-10 -21V21M10 -21V21M-10 -15H10M-10 15H10M-14 -10H14V10H-14Z',
  'M0 -20V0L16 -10M-6 14L-2 18L10 5',
]
