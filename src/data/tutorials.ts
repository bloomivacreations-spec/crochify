import { Tutorial } from '../types';
import stepMagicRingHandsImg from '../assets/images/step_magic_ring_hands_1795882124913.jpg';
import stepMagicRingStitchesImg from '../assets/images/step_magic_ring_stitches_1795882127055.jpg';
import stepInvisibleDecreaseImg from '../assets/images/step_invisible_decrease_1795882127852.jpg';
import stepPatternReadingDeskImg from '../assets/images/step_pattern_reading_desk_1795882129642.jpg';
import stepWetBlockingPinsImg from '../assets/images/step_wet_blocking_pins_1795882129843.jpg';
import stepCrochetSeamAssemblyImg from '../assets/images/step_crochet_seam_assembly_1795882131279.jpg';

export const TUTORIALS: Tutorial[] = [
  {
    id: 'tut-1',
    slug: 'magic-ring-masterclass',
    title: 'The Magic Ring (Adjustable Loop) Masterclass',
    subcategory: 'Beginner Tutorials',
    readTime: '6 min read',
    difficulty: 'Beginner',
    description: 'Learn the foundational technique for every amigurumi project and circular granny square with zero gaps in the center.',
    summary: 'The magic ring (or adjustable loop) is the single most important skill for clean amigurumi, circular hats, and center-out blankets. This masterclass breaks down the finger wrap, loop pull, and tension lock step-by-step.',
    image: stepMagicRingHandsImg,
    toolsNeeded: [
      'Medium worsted weight yarn (light color recommended for visibility)',
      '4.0 mm or 5.0 mm crochet hook',
      'Stitch marker',
      'Yarn needle'
    ],
    keyTips: [
      'Leave a 10 cm (4 inch) yarn tail before forming your initial finger cross loop.',
      'Never pull the ring completely tight until you have completed round 1 and counted your stitches.',
      'Always weave the center tail into the stitches in alternating directions so the hole never works itself open during washing.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Forming the Yarn Wrap Over Fingers',
        description: 'Drape the working yarn over your index and middle fingers, leaving a 10 cm tail facing down toward your palm. Wrap the yarn up and over your fingers from front to back, crossing over the first strand to create an "X" on the top of your fingers.',
        tip: 'Hold the crossed "X" securely with your thumb against your ring finger.',
        image: stepMagicRingHandsImg,
        imageCaption: 'Cross the working yarn over your fingers in a clean X before sliding the hook underneath.'
      },
      {
        stepNumber: 2,
        title: 'Inserting the Hook and Pulling the Loop',
        description: 'Insert your crochet hook under the front lower strand of the "X" from right to left. Catch the upper back strand with your hook tip and pull it forward under the first strand. Rotate your hook slightly upward so you have a loop on your hook.',
        tip: 'Keep this loop relaxed; pulling too tight here will make the chain 1 difficult.',
        diagramId: 'magic-ring-pull-loop',
        imageCaption: 'Slide the hook under the front strand, catch the back strand, and rotate upward.'
      },
      {
        stepNumber: 3,
        title: 'Locking Chain (The Anchor)',
        description: 'Yarn over with your working yarn and draw it through the loop on your hook. This creates 1 chain stitch, locking your adjustable loop in place. Note: In US single crochet patterns, this chain does not count as a stitch.',
        tip: 'Slide the ring off your fingers now while maintaining a gentle grip on the base of the chain.',
        diagramId: 'magic-ring-lock-chain',
        imageCaption: 'Work 1 anchor chain stitch to stabilize the loop before sliding it off your fingers.'
      },
      {
        stepNumber: 4,
        title: 'Crocheting Single Crochets Over the Double Strand',
        description: 'Insert your hook through the center of the ring, ensuring you go under BOTH the main circle loop and the yarn tail strand. Yarn over, pull up a loop (2 loops on hook), yarn over and pull through both loops. You have completed 1 single crochet! Repeat 5 more times for a standard 6-sc amigurumi start.',
        tip: 'Both the circle and tail must be enclosed inside your stitches.',
        image: stepMagicRingStitchesImg,
        imageCaption: 'Work all 6 single crochet stitches neatly over both the ring loop and the yarn tail.'
      },
      {
        stepNumber: 5,
        title: 'The Satisfying Cinch & Closing',
        description: 'Count your 6 V-shaped stitches on the edge to confirm count. Hold the worked stitches between your fingers and gently pull the yarn tail until the center hole closes completely with zero daylight showing.',
        tip: 'Place a locking stitch marker in the 6th stitch to mark your round end.',
        diagramId: 'magic-ring-cinch',
        imageCaption: 'Pull the short tail gently to close the center completely and clip a marker into stitch 6.'
      }
    ]
  },
  {
    id: 'tut-2',
    slug: 'invisible-decrease-amigurumi',
    title: 'The Invisible Decrease Technique for Amigurumi',
    subcategory: 'Crochet Stitches',
    readTime: '5 min read',
    difficulty: 'Easy',
    description: 'Transform your crochet toys from bumpy to seamlessly smooth with the signature invisible decrease (inv dec).',
    summary: 'Standard single crochet decreases (sc2tog) often leave noticeable bumps, ridges, and loose stuffing gaps in 3D stuffed toys. The invisible decrease eliminates gaping holes and makes stitch shaping completely imperceptible.',
    image: stepInvisibleDecreaseImg,
    toolsNeeded: [
      'DK or Sport weight cotton yarn',
      '2.5 mm or 3.0 mm crochet hook'
    ],
    keyTips: [
      'Only insert your hook into the FRONT loops of the two stitches, never the full V.',
      'Maintain tight, consistent tension on your working yarn as you pull through the front loops.',
      'Invisible decreases are best used on the right side of continuous spiral rounds.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Locating the Front Loops',
        description: 'Look at the top of the next two stitches. Each stitch forms a "V". The loop closest to you on the outside of your work is the Front Loop (FLO).',
        tip: 'Tilt your work slightly toward yourself to see both loops clearly.',
        diagramId: 'inv-dec-front-loops',
        imageCaption: 'Identify the two Front Loops (FLO) facing you while leaving the back loops untouched.'
      },
      {
        stepNumber: 2,
        title: 'Picking up First and Second Front Loops',
        description: 'Insert the hook from bottom-to-top through the front loop of the first stitch only. Without yarning over, swing the hook tip downward and insert through the front loop of the second stitch.',
        tip: 'You will now have 3 loops sitting on your crochet hook: your original working loop plus the 2 front loops.',
        image: stepInvisibleDecreaseImg,
        imageCaption: 'Slide the hook tip cleanly under the front loops of both adjacent stitches.'
      },
      {
        stepNumber: 3,
        title: 'Yarn Over and Draw Through Front Loops',
        description: 'Yarn over your hook with working yarn and gently draw the loop through the first two front loops on your hook. You will now have 2 loops remaining on your hook.',
        tip: 'Keep your hook parallel to the fabric to avoid stretching the loops out.',
        diagramId: 'inv-dec-draw-through',
        imageCaption: 'Draw your yarn-over smoothly through the 2 front loops so 2 loops remain on the hook.'
      },
      {
        stepNumber: 4,
        title: 'Final Yarn Over and Complete Stitch',
        description: 'Yarn over once more and draw through the remaining 2 loops on your hook. The decrease is finished, looking identical to a regular single crochet stitch!',
        tip: 'Notice how the back loops left behind the fabric naturally hold the fiberfill stuffing inside!',
        image: '/images/teddy_bear_baby_rattle_face_detail.jpg',
        imageCaption: 'Finished amigurumi head shaped with invisible decreases — smooth stitches with zero stuffing gaps.'
      }
    ]
  },
  {
    id: 'tut-3',
    slug: 'how-to-read-crochet-patterns',
    title: 'How to Read Crochet Patterns & Abbreviations Like a Pro',
    subcategory: 'Beginner Tutorials',
    readTime: '8 min read',
    difficulty: 'Beginner',
    description: 'Demystify parentheses, brackets, asterisks, and repeat symbols so you can crochet any designer pattern with confidence.',
    summary: 'Crochet patterns can feel like a foreign language when you first start. This comprehensive breakdown teaches you US vs UK terminology, repeat notations, row math, and gauge checks.',
    image: stepPatternReadingDeskImg,
    toolsNeeded: [
      'A printed or digital crochet pattern',
      'Highlighter or notes app',
      'Row counter or paper tally sheet'
    ],
    keyTips: [
      'Check whether the designer uses US or UK terms before making your first stitch.',
      'Asterisks (*) denote repeating sequences: everything between * and ; is worked multiple times.',
      'Numbers in brackets at the end of a round (e.g. [36]) always indicate your target stitch count.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Decoding the Anatomy of a Pattern',
        description: 'Every well-written pattern begins with Materials, Gauge, Finished Dimensions, and an Abbreviations glossary. Never skip the gauge swatch, particularly for garments and fitted baby booties!',
        tip: 'If your swatch is too small, go up a hook size; if too big, go down half a millimeter.',
        image: stepPatternReadingDeskImg,
        imageCaption: 'Measure your gauge swatch with a rigid ruler and keep hooks, markers, and notes organized before starting.'
      },
      {
        stepNumber: 2,
        title: 'US vs. UK Terminology Key',
        description: 'US Single Crochet (sc) = UK Double Crochet (dc). US Half Double (hdc) = UK Half Treble (htr). US Double Crochet (dc) = UK Treble (tr). MyCrochify patterns display both or provide an instant toggle.',
        tip: 'Bookmark the abbreviation table on any pattern page for quick one-tap lookup.',
        diagramId: 'us-uk-stitch-chart',
        imageCaption: 'Visual side-by-side comparison of stitch heights and US-to-UK terminology equivalents.'
      },
      {
        stepNumber: 3,
        title: 'Brackets, Parentheses & Asterisks',
        description: '[2 sc, inc] x 6 means you work 2 single crochets in consecutive stitches, followed by an increase (2 sc in one stitch), repeating that entire 3-stitch bracket 6 times for a total of 24 stitches.',
        tip: 'Count your stitches at the end of every increase and decrease round!',
        diagramId: 'pattern-repeat-anatomy',
        imageCaption: 'Color-coded breakdown of repeat brackets, multipliers, and end-of-round target stitch counts.'
      }
    ]
  },
  {
    id: 'tut-4',
    slug: 'blocking-crochet-lacework',
    title: 'The Art of Blocking: From Bumpy to Boutique Finish',
    subcategory: 'Advanced Techniques',
    readTime: '7 min read',
    difficulty: 'Intermediate',
    description: 'Unlock crisp stitch definition, open up lace shell motifs, and give blankets straight edges with steam and wet blocking.',
    summary: 'Blocking is the magical transformative step that elevates handmade crochet from homemade to luxury heirloom quality. Learn the difference between wet blocking for wool, steam blocking for acrylics, and pin-blocking for lace blankets.',
    image: stepWetBlockingPinsImg,
    toolsNeeded: [
      'Interlocking foam blocking tiles with grid markings',
      'Rust-proof stainless steel T-pins',
      'Gentle no-rinse wool wash (e.g., Eucalan)',
      'Clean white bath towels',
      'Garment steamer or steam iron'
    ],
    keyTips: [
      'Never touch a hot iron directly to acrylic yarn; the high heat will melt ("kill") the synthetic fibers.',
      'Use rust-proof pins only—cheap pins will leave permanent orange rust spots on wet cream and pastel yarn.',
      'Measure diagonally as well as width and length to ensure square corners on blankets.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Gentle Bath Soak',
        description: 'Submerge your finished piece in lukewarm water mixed with a capful of gentle wool wash for 15-20 minutes. Do not wring or agitate roughly.',
        tip: 'Squeeze water out gently between your palms without twisting.',
        diagramId: 'blocking-bath-soak',
        imageCaption: 'Soak in lukewarm 30°C water with gentle no-rinse wash for 15–20 minutes without agitating.'
      },
      {
        stepNumber: 2,
        title: 'The Towel Roll Method',
        description: 'Lay a large clean towel flat, spread your crochet item on top, and roll the towel up like a sushi roll. Step gently along the rolled towel to press excess moisture into the towel.',
        tip: 'This removes 80% of moisture safely without stretching delicate lace stitches.',
        diagramId: 'blocking-towel-roll',
        imageCaption: 'Roll your damp piece flat inside a clean bath towel and press gently to remove excess water.'
      },
      {
        stepNumber: 3,
        title: 'Pinning to Measurements on Grid Mats',
        description: 'Transfer item to blocking mats. Pin the 4 corners first to the schematic measurements. Then pin out every scallop fan or picot point along the borders using grid lines as your straight guide.',
        tip: 'Allow 24 to 36 hours to dry thoroughly before unpinning.',
        image: stepWetBlockingPinsImg,
        imageCaption: 'Pin corners squarely along mat grid lines using rust-proof T-pins to open up scalloped borders.'
      }
    ]
  },
  {
    id: 'tut-be-my-baby-blanket-guide',
    slug: 'be-my-baby-blanket-masterclass',
    title: 'The Be My Baby Blanket: Complete Stitch Masterclass & Colorwork Guide',
    subcategory: 'Step-by-Step Projects',
    readTime: '8 min read',
    difficulty: 'Easy',
    description: 'A comprehensive guide to mastering the 4-dc cluster, airy V-stitches, continuous color carrying, and the delicate scalloped border.',
    summary: 'The iconic Be My Baby Blanket combines four pastel cotton tones across an 8-row textured sequence. Learn how to carry color along the selvedge without cutting yarn, maintain consistent stitch tension across lace rows, and wet-block the finished heirloom to perfection.',
    image: '/images/be_my_baby_blanket.jpg',
    toolsNeeded: [
      '5.0 mm (US H/8) crochet hook (ergonomic handle recommended)',
      'Worsted weight combed cotton in 4 shades (Dark Linen, Orchid Pink, White, Pale Pink)',
      'Tapestry yarn needle',
      '4 locking stitch markers',
      'Tape measure'
    ],
    keyTips: [
      'Do not cut your yarn when changing colors every 2 rows. Carry the unused strands loosely along the side edge; the Round 1 border will encase them completely.',
      'Always switch yarn colors on the final yarn over of the previous row for a crisp, invisible transition line.',
      'When working Row 4 (4-dc Clusters), draw each loop up to the full height of a double crochet to give your clusters a plump, three-dimensional pop.',
      'Check your width after Row 2: you should have 118 stitches measuring approximately 36 inches across.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Mastering the 4-dc Cluster (4 dc Cl)',
        description: 'Yarn over, insert your hook into the indicated ch-2 space, yarn over and draw up a loop to the height of a double crochet. Yarn over and pull through 2 loops on your hook (2 loops remain). Repeat this process 3 more times in the exact same chain space until you have 5 loops resting on your hook. Finally, yarn over and pull smoothly through all 5 loops at once.',
        tip: 'Keep your hook parallel to the working edge when pulling through all 5 loops to prevent snagging.',
        image: '/images/be_my_baby_blanket_swatch.jpg',
        imageCaption: 'Close-up swatch showing plump 4-dc cluster rows paired with crisp eyelet lace transitions.'
      },
      {
        stepNumber: 2,
        title: 'Carrying Yarn Seamlessly Along the Edge',
        description: 'Because color changes occur every 2 rows, cutting and weaving in 72 sets of yarn tails would be exhausting. Instead, carry the inactive colors up along the side edge. When you complete a 2-row color block, simply drop the working strand and pick up the next color from below on the final turning yarn over.',
        tip: 'Do not pull carried strands too tight; leave a relaxed slight slack so the side edge does not pucker.',
        diagramId: 'yarn-carry-edge',
        imageCaption: 'Carry unused pastel strands neatly up the selvedge edge so Round 1 of the border hides every float.'
      },
      {
        stepNumber: 3,
        title: 'Airy V-Stitch & Shell Geometry',
        description: 'Rows 6 through 10 transition from dense clusters into openwork lace. The V-stitch (dc, ch 1, dc) creates anchor points for the subsequent 2-dc groups, which then bloom into full shells (2 dc, ch 2, 2 dc) in Row 9. In Row 10, chain-2 bridges flatten the scallops in preparation for the back-loop return rows.',
        tip: 'Ensure your chain-1 spaces are distinct; count your 59 V-stitches before proceeding to Row 7.',
        diagramId: 'v-stitch-shell-chart',
        imageCaption: 'International stitch symbol diagram illustrating how Row 6 V-stitches bloom into Row 9 shells.'
      },
      {
        stepNumber: 4,
        title: 'Working the 2-Round Framing Border',
        description: 'The two-round border is the crown of this blanket. Round 1 in Dark Linen uses 153 evenly spaced half double crochets down each side, neatly encasing all carried yarn floats inside the stitches. Round 2 in Pale Pink introduces a rhythmic scalloped picot edge: [2 dc in next st, ch 2, skip st, sc, ch 2, sl st].',
        tip: 'Work 3 hdc in each corner in Round 1 to ensure the corners lie flat and never curl inward.',
        image: '/images/be_my_baby_blanket.jpg',
        imageCaption: 'Finished Be My Baby Blanket displaying the two-round Dark Linen and Pale Pink scalloped frame.'
      }
    ]
  },
  {
    id: 'tut-circle-to-square-blanket',
    slug: 'circle-to-square-crochet-masterclass',
    title: 'The Circle-to-Square Technique: Crocheting Pastel Polka Dot Baby Blankets',
    subcategory: 'Step-by-Step Projects',
    readTime: '7 min read',
    difficulty: 'Easy',
    description: 'Learn the geometric trick to turning flat circular discs into crisp 90-degree square motifs with back-loop relief borders.',
    summary: 'The iconic polka-dot carousel baby blanket achieves its graphic appeal by taking colorful circular centers and boxing them into neat squares. In this project guide, we explore maintaining a completely flat circle, establishing the back-loop framed edge, and sewing 99 motifs together with invisible seams.',
    image: '/images/patons_polka_dot_blanket.jpg',
    toolsNeeded: [
      '5.0 mm (US H/8) crochet hook',
      'DK weight pastel yarn in 5 rainbow shades + crisp white framing yarn',
      'Tapestry yarn needle with large eye',
      'Blocking board and rust-proof T-pins'
    ],
    keyTips: [
      'In Round 1, ensure your initial 10 single crochets into the ring are not overly tight, otherwise Round 2 will bowl upward.',
      'Round 5 must be worked strictly into the back loop only (scbl). This leaves the front loop unworked on the surface, creating a distinct framed border around each pastel dot.',
      'In Round 6, the corner consists of (1 hdc, ch 2, 1 hdc) worked into a single stitch, while the side edges use alternating stitch heights: 3 hdc, 3 sc, 3 hdc.',
      'Weave your ends on each motif as you complete them rather than waiting until all 99 squares are finished!'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Forming Flat, Balanced Circular Centers',
        description: 'Start with ch 4 joined with a sl st to form a ring. Work 10 sc in round 1, then expand methodically: 20 sc in round 2 (increase every stitch), 30 sc in round 3 (increase every 2nd stitch), and 40 sc in round 4 (increase every 3rd stitch). This constant 10-stitch increase per round keeps the circle mathematically flat without ruffling or cupping.',
        tip: 'Fasten off your pastel color cleanly on round 4 with an invisible needle join if desired.',
        diagramId: 'circle-increase-math',
        imageCaption: 'Expand by exactly 10 stitches every round (10 → 20 → 30 → 40 sc) for a completely flat disc.'
      },
      {
        stepNumber: 2,
        title: 'The Back-Loop Relief Ridge',
        description: 'Join White (MC) with a slip stitch into the back loop of any single crochet. Ch 1, and work 1 sc into the back loop only of all 40 stitches around. This creates a sharp, tailored relief ridge that frames the colored circle like a picture frame.',
        tip: 'Keep your working tension uniform on this round so the diameter matches exactly across all 99 motifs.',
        image: '/images/patons_polka_dot_blanket_detail.jpg',
        imageCaption: 'Close-up detail showing the crisp white back-loop relief ridge framing each pastel circle.'
      },
      {
        stepNumber: 3,
        title: 'Squaring the Circle with Graduated Heights',
        description: 'A circle curves inward towards the center along the sides and outward at the diagonals. To create flat straight edges, we use shorter single crochets in the center of each side, taller half double crochets near the corners, and (hdc, ch 2, hdc) at the apex corner. This fills in the geometry into a precise 3¾" [9.5 cm] square.',
        tip: 'Measure your first square with a ruler to confirm gauge before crocheting all 99.',
        diagramId: 'square-the-circle',
        imageCaption: 'Graduated stitch heights transform the round disc into four straight sides and 90° corners.'
      },
      {
        stepNumber: 4,
        title: 'Invisible Mattress Stitch Assembly',
        description: 'Lay out your motifs in the 9-by-11 diagonal grid layout. Pin motif pairs right sides together and sew through the back loops using White yarn. Work in long continuous vertical channels first, then horizontal channels for smooth, bulk-free cross intersections.',
        tip: 'Finish with the 2-round edging in Aqua and Sky Blue to tie the pastel palette together beautifully.',
        image: stepCrochetSeamAssemblyImg,
        imageCaption: 'Weave your blunt tapestry needle back and forth through the back loops for an invisible flat seam.'
      }
    ]
  },
  {
    id: 'tut-gingham-crochet-blanket',
    slug: 'how-to-crochet-gingham-plaid-baby-blanket',
    title: 'The Gingham Crochet Guide: Crafting Optical Plaid with 3 Yarn Values',
    subcategory: 'Step-by-Step Projects',
    readTime: '6 min read',
    difficulty: 'Easy',
    description: 'Learn how to create realistic gingham buffalo check plaid using 49 modular eyelet granny squares in Dark Blue, Light Blue, and White.',
    summary: 'Gingham is an optical design phenomenon created when two solid colors (Dark Blue and White) intersect with a shared midtone blend (Light Blue). This masterclass breaks down crocheting identical 5-inch eyelet squares, the 7x7 gingham matrix assembly, and the delicate 4-round scalloped border.',
    image: '/images/bernat_gingham_baby_blanket.jpg',
    toolsNeeded: [
      '4.0 mm (US G/6) crochet hook',
      'DK weight soft baby yarn in Dark Blue (A), Light Blue (B), and White (C)',
      'Tapestry yarn needle with large blunt eye',
      'Blocking pins and foam grid tiles'
    ],
    keyTips: [
      'The optical secret of gingham is maintaining the exact 3-value contrast: Dark Blue is your darkest value, White is your lightest value, and Light Blue acts as the optical blend where they overlap.',
      'Count your stitches on Round 5: each side must have exactly 21 single crochets (including corner stitches) so that all 49 motifs line up stitch-for-stitch during seaming.',
      'When sewing motifs together, always use Contrast B (Light Blue) thread. Because Light Blue borders every square on the blanket, it blends invisibly into both dark and light squares.',
      'In Round 4 of the border, relax your tension on the 5 double crochet shells to give your scallops a rounded, ruffled drape.'
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Crocheting the 5-Inch Eyelet Motif',
        description: 'Start with a ch 4 ring. Round 1 creates 4 corner spaces separated by 4-dc groups. Rounds 2 through 4 systematically expand the square using (2 dc, ch 3, 2 dc) in each corner and ch-2 eyelet windows along each side. Round 5 finishes the square with solid single crochets, yielding a pristine 5" [12.5 cm] block.',
        tip: 'Check your motif size after making your first square to ensure gauge before completing all 49.',
        image: '/images/bernat_gingham_baby_blanket_detail.jpg',
        imageCaption: 'Close-up of the 5-inch eyelet granny squares showing clean Round 5 single crochet borders.'
      },
      {
        stepNumber: 2,
        title: 'The 3-Value Quantity Breakdown',
        description: 'For a balanced 7x7 grid (49 squares total), crochet exactly: 16 Dark Blue motifs (A), 24 Light Blue motifs (B), and 9 White motifs (C). Notice that Light Blue represents almost half of the total squares—this is what creates the continuous woven plaid illusion.',
        tip: 'Stack each color separately and steam block in neat stacks before assembly.',
        diagramId: 'gingham-3-value',
        imageCaption: 'Exact square ratio: 16 Dark Blue + 24 Light Blue + 9 White creates the woven buffalo-plaid illusion.'
      },
      {
        stepNumber: 3,
        title: 'Assembling the 7x7 Gingham Matrix',
        description: 'Staging your squares correctly is crucial: Odd rows (1, 3, 5, 7) alternate Dark Blue and Light Blue: [A, B, A, B, A, B, A]. Even rows (2, 4, 6) alternate Light Blue and White: [B, C, B, C, B, C, B]. Join using Light Blue yarn with right sides facing, working vertical columns first and horizontal rows second.',
        tip: 'Work through back loops only for completely flat seams that lie comfortable and smooth against baby skin.',
        diagramId: 'gingham-7x7-matrix',
        imageCaption: 'Full 7×7 gingham matrix showing alternating odd (A-B) and even (B-C) color rows.'
      },
      {
        stepNumber: 4,
        title: 'The 4-Round Scalloped Border Frame',
        description: 'Join White in any corner. Round 1 works 21 sc along each motif side (600 sc total). Round 2 establishes an eyelet grid [2 dc, ch 1, skip 1]. Round 3 forms chain-4 arches, and Round 4 crowns the blanket with 5-dc scallop fans worked into alternating arches.',
        tip: 'Steam block the finished blanket to 38 x 38 inches [96.5 x 96.5 cm] for crisp heirloom presentation.',
        image: '/images/bernat_gingham_baby_blanket.jpg',
        imageCaption: 'Completed Bernat Gingham Heirloom Baby Blanket framed by the crisp white 4-round scallop border.'
      }
    ]
  }
];
