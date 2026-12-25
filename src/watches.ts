export type Pin = [string, number, number, string]
export type Watch = {
  id: string
  maker: string
  name: string
  origin: string
  type: string
  ref: string
  story: string
  intro: string
  url: string
  specs: string[]
  pins: Pin[]
  experiment: string
  prompt: string
}
export const watches: Watch[] = [
  {
    id: 'sub',
    maker: 'Rolex',
    name: 'Submariner',
    origin: 'Switzerland',
    type: 'Dive watch',
    ref: '124060',
    story:
      'A dive watch born in 1953. Its rotating bezel turns a simple minute hand into an underwater timer.',
    intro:
      'Imagine slipping beneath the surface at 10:10. How long have you been down? Line up the triangle with the minute hand before you descend. Now the hand reads elapsed minutes directly off the ring.',
    specs: ['41 mm', 'Automatic · 3230', '≈ 70 hours', '300 m'],
    url: 'https://www.rolex.com/watches/submariner/m124060-0001',
    pins: [
      [
        'Ceramic bezel',
        73,
        29,
        'This outer ring turns counterclockwise. An accidental nudge in that direction makes the elapsed time look longer, a conservative error. The bright pip marks zero.',
      ],
      [
        'Screw-down crown',
        96,
        50,
        'Unscrewed, this little knob lets you wind and set the watch. Screwed down, it helps seal the opening where the stem enters the case.',
      ],
      [
        'Oyster bracelet',
        61,
        89,
        'Look for three broad links across each row. A sliding extension inside the clasp lets the bracelet fit over a wetsuit.',
      ],
    ],
    experiment: 'Time a dive',
    prompt:
      'Move time forward. Read from the triangle to the moving minute hand. This is a reading exercise only.',
  },
  {
    id: 'panda',
    maker: 'Seiko',
    name: 'Speedtimer',
    origin: 'Japan',
    type: 'Chronograph',
    ref: 'SSC813',
    story:
      'Three dark counters on a light dial give this solar chronograph its nickname. Collectors call it a panda.',
    intro:
      'Panda describes the colours. Chronograph describes the built-in stopwatch. Here the long centre hand waits for a race to start while a small hand at nine keeps ordinary seconds.',
    specs: ['39 mm', 'Solar quartz · V192', '≈ 6 months', '100 m'],
    url: 'https://www.seikowatches.com/middleeast-en/products/prospex/ssc813',
    pins: [
      [
        'Start / stop',
        90,
        31,
        'The upper pusher starts the stopwatch. Press again to freeze the result while the watch keeps telling the time. The lower pusher resets it once stopped.',
      ],
      [
        'Panda dial',
        68,
        49,
        'Dark subdials stand out against a pale face. Swap those colours and collectors call it a reverse panda. The counter at three shows 24-hour time.',
      ],
      [
        'Tachymeter',
        72,
        68,
        'Time one kilometre. If it takes 30 seconds, the centre hand points to 120 on this scale. That is your average speed in kilometres per hour.',
      ],
    ],
    experiment: 'Run the stopwatch',
    prompt:
      'Time one kilometre. Stop the centre hand and read your average speed from the gold tachymeter scale. The small hand keeps ordinary seconds.',
  },
  {
    id: 'moon',
    maker: 'Longines',
    name: 'Moonphase',
    origin: 'Switzerland',
    type: 'Dress watch',
    ref: 'L2.909.4.78.3',
    story:
      'A small window follows the Moon across a silver dial. One cycle takes a little over 29½ days.',
    intro:
      'Look just above six. The Moon sits on a slowly turning disc. Two curved edges hide part of its face as it passes, tracing the changing amount of sunlight we see reflected from the Moon.',
    specs: ['40 mm', 'Automatic · L899', 'Up to 72 hours', '30 m'],
    url: 'https://www.longines.com/p/watch-the-longines-master-collection-moonphase-l2-909-4-78-3',
    pins: [
      [
        'Minute track',
        71,
        32,
        'The fine divisions around the dial let you read minutes precisely. Each longer mark lines up with an hour numeral.',
      ],
      [
        'Blued hands',
        61,
        40,
        'The blue steel catches the light at a different angle from the textured dial. A thin hand can stay legible without covering the numbers.',
      ],
      [
        'Moon phase',
        47,
        59,
        'The opening shows the Moon. The tiny hand around it reads the date from a separate scale of 1 to 31. Two calendars share a single circle.',
      ],
    ],
    experiment: 'Follow a lunar month',
    prompt:
      'Scrub through two cycles. A traditional 59-tooth disc carries two moons and advances one tooth a day. Its 29½-day approximation slowly drifts from the sky.',
  },
  {
    id: 'gmt',
    maker: 'Rolex',
    name: 'GMT-Master II',
    origin: 'Switzerland',
    type: 'GMT watch',
    ref: '126710BLRO',
    story: 'One dial, two places. A red arrow keeps home time while the hour hand travels with you.',
    intro:
      'The short hour hand makes two laps each day. The arrow makes just one. Read the arrow against the outer 24-hour scale and you can tell morning from evening back home.',
    specs: ['40 mm', 'Automatic · 3285', '≈ 70 hours', '100 m'],
    url: 'https://www.rolex.com/watches/gmt-master-ii/m126710blro-0001',
    pins: [
      [
        '24-hour bezel',
        73,
        29,
        'Blue and red divide the scale into night and day. This colour pairing earned the bezel its “Pepsi” nickname. Turn the ring in either direction to read another zone.',
      ],
      [
        'Cyclops lens',
        69,
        51,
        'A magnifier over the date window makes the number easier to read. Here the date follows the local hour hand.',
      ],
      [
        'Jubilee bracelet',
        60,
        88,
        'Five links run across this flexible bracelet. The three slim polished links down the middle catch different slivers of light as the wrist bends.',
      ],
    ],
    experiment: 'Cross time zones',
    prompt:
      'Home stays at 10:00 on the red 24-hour scale. Jump the short local hand in whole hours and see when the day changes.',
  },
  {
    id: 'snow',
    maker: 'Grand Seiko',
    name: 'Snowflake',
    origin: 'Japan',
    type: 'Spring Drive',
    ref: 'SBGA211',
    story: 'A blue hand glides across a dial inspired by windblown snow in the mountains of Shinshu.',
    intro:
      'A spring drives the hands and generates a tiny electric current. A quartz reference tells an electromagnetic brake when to slow the train. The result is a continuous glide.',
    specs: ['41 mm', 'Spring Drive · 9R65', '≈ 72 hours', '100 m'],
    url: 'https://www.grand-seiko.com/us-en/collections/SBGA211G',
    pins: [
      [
        'Hour marker',
        62,
        31,
        'Each polished facet acts like a tiny mirror. Turn the watch and one face goes dark while another lights up. The markers stay distinct against the white dial.',
      ],
      [
        'Date window',
        76,
        50,
        'A numbered ring sits just beneath this opening. It advances once a day, driven by the same train that carries the hours.',
      ],
      [
        'Power reserve',
        34,
        56,
        'This small fan shows how much running time is left in the mainspring. Wear the watch and the automatic rotor winds it back up.',
      ],
    ],
    experiment: 'Watch the glide',
    prompt: 'Compare three ways of regulating the seconds hand. Watch the tips cross each graduation.',
  },

  {
    id: 'field',
    maker: 'Hamilton',
    name: 'Khaki Field',
    origin: 'Switzerland',
    type: 'Field watch',
    ref: 'H69439931',
    story:
      'A hand-wound field watch with two rings of numbers. The inner scale makes afternoon time easy to read.',
    intro:
      'The Khaki Field Mechanical leaves the dial open and legible. Its two scales share a single hour hand. A matte case cuts reflections, and winding the crown each morning becomes part of putting it on.',
    specs: ['38 mm', 'Hand-wound · H-50', '≈ 80 hours', '50 m'],
    url: 'https://www.hamiltonwatch.com/en-int/h69439931-khaki-field-mechanical.html',
    pins: [
      [
        'NATO strap',
        60,
        15,
        'A fabric pass-through strap runs behind the case and can keep the watch on your wrist if one spring bar fails.',
      ],
      [
        '24-hour scale',
        69,
        47,
        'Pair the outer 3 with the inner 15. The same hand position means 3 am or 3 pm. You supply the time of day.',
      ],
      [
        'Lug',
        71,
        70,
        'This projection holds one end of a spring bar. The distance between the top and bottom lug tips affects how the watch sits on your wrist.',
      ],
    ],
    experiment: 'Read both rings',
    prompt:
      'Choose an hour after noon. Follow the same hand to the inner ring for 24-hour time. At midnight, read 00.',
  },
]
