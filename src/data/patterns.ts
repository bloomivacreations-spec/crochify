import { Pattern } from '../types';
import crochetMarketToteImg from '../assets/images/crochet_market_tote_1795878492725.jpg';
import daisyGrannyBagImg from '../assets/images/daisy_granny_bag_1795878493530.jpg';
import wovenCrossbodyBagImg from '../assets/images/woven_crossbody_bag_1795878493467.jpg';
import raffiaBeachToteImg from '../assets/images/raffia_beach_tote_1795878495144.jpg';

import { WOODLAND_FRIENDS_CLASSIC } from './woodlandFriends';

import { SWEET_BUNNY_SLIPPERS } from './sweetBunnySlippers';

import { BEAR_BABY_BOOTIES } from './bearBabyBooties';

import { PLUSH_ANIMAL_BOOTIES } from './plushAnimalBooties';

import { LADYBUG_PONCHO } from './ladybugPoncho';

import { SNOWMAN_CAPE } from './snowmanCape';

export const PATTERNS: Pattern[] = [
  SNOWMAN_CAPE,
  LADYBUG_PONCHO,
  PLUSH_ANIMAL_BOOTIES,
  BEAR_BABY_BOOTIES,
  SWEET_BUNNY_SLIPPERS,
  WOODLAND_FRIENDS_CLASSIC,
  {
    id: 'pat-monpetitviolon-lavender-booties',
    slug: 'lavender-petal-ribbon-crochet-baby-booties',
    title: 'Lavender Petal Ribbon Baby Booties',
    category: 'baby-crochet',
    subcategory: 'Baby Booties',
    description: 'Exquisite French-style baby booties featuring candy-striped lavender & pink V-stitch textured toes, eyelet ribbon ties, and flared petal cuffs.',
    fullDescription: 'Give tiny toes a touch of Parisian elegance with the Lavender Petal Ribbon Baby Booties (designed by Vita Apala / Mon Petit Violon). Handcrafted in breathable 100% cotton, these heirloom booties showcase a rhythmic two-tone V-stitch texture in soft lavender and baby pink. An eyelet ribbon casing weaves around the ankle to secure a silky lilac satin bow that ensures booties stay gently on baby’s feet, crowned with dramatic (3 hdc, ch 3, 3 hdc) flared petal scallop cuffs. Sized for 0–6 months (approx. 10 cm [4 inches] sole length), this pattern is quick to work and creates a breathtaking baby shower or christening gift.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '2 - 3 hours',
    hookSize: '3.25 mm (US D/3)',
    yarnWeight: 'Sport (#2) or Light Worsted / DK (#3)',
    yarnDetails: '100% Cotton Yarn (e.g., Phildar Détente or Drops Safran 50g / 175 yds): 20g Main Color (Lavender) and 10g Contrasting Color (Baby Pink)',
    gauge: '4 sts = 2 cm (5 sts = 1 inch) using 3.25 mm (US D/3) hook',
    finishedSize: '0–6 months (approx. 10 cm [4 inches] foot length)',
    materials: [
      '100% Breathable Cotton Yarn (Sport / DK weight):',
      '  - Main Color (Lavender): approx. 20g (Cuff, heel & stripes)',
      '  - Contrasting Color (Baby Pink): approx. 10g (Toe stripes)',
      'Crochet Hook: 3.25 mm (US D/3) or size needed to obtain gauge',
      'Two satin ribbons: 50 cm [20 inches] long each (approx. ⅜" / 10 mm wide in lavender or pink)',
      'Yarn tapestry needle for weaving ends and joining heel'
    ],
    abbreviations: [
      { abbr: 'V-st', name: 'V-Stitch', meaning: '(1 hdc, ch 1, 1 hdc) in indicated stitch or space' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sp(s)', name: 'Space(s)', meaning: 'Space formed by chains in previous round' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Toe & Foot Textured Rounds (Rounds 1–11)',
        notes: 'Toe is worked in continuous rounds, alternating Lavender and Baby Pink without cutting threads.',
        steps: [
          {
            stepNumber: 1,
            label: 'Toe Cap Setup (Rounds 1–3)',
            instruction: 'Begin with Main Color (Lavender). Ch 2, sl st in first ch to form ring. Round 1: Ch 1, 9 hdc in ring; join with sl st in ch-1 (10 hdc). Round 2: Ch 1, 2 hdc in each st around; join with sl st in ch-1 space (20 hdc). Change to Contrasting Color (Baby Pink) for striped version (carry yarn inside without cutting).',
            stitchCount: '20 hdc'
          },
          {
            stepNumber: 2,
            label: 'V-Stitch Texture Setup (Round 4)',
            instruction: 'With Pink, ch 1, *(skip next st, 1 hdc, ch 1, 1 hdc in same st)* 10 times; join with sl st in first ch-1 space (10 V-stitch clusters). Change to Lavender.',
            stitchCount: '10 V-stitch clusters'
          },
          {
            stepNumber: 3,
            label: 'Striped Foot Rounds (Rounds 5–11)',
            instruction: 'Ch 1, *(1 hdc, ch 1, 1 hdc) in each ch-1 space around*; join with sl st in first ch-1 space. Alternate Lavender and Pink on every round without cutting yarn for 7 rounds total.',
            stitchCount: '10 V-stitch clusters'
          }
        ]
      },
      {
        sectionTitle: 'Heel Rows & Heel Seam (Rows 1–6)',
        notes: 'Work back and forth across 8 V-stitches using Main Color (Lavender) only, leaving the top 2 instep V-stitches open.',
        steps: [
          {
            stepNumber: 4,
            label: 'Heel Flap (Rows 1–6 in Main Color)',
            instruction: 'Row 1: With Lavender only, ch 1, *(1 hdc, ch 1, 1 hdc) in ch-1 space*, rep from * 7 times more (8 V-stitch clusters across heel), turn. Rows 2–6: Ch 1, *(1 hdc, ch 1, 1 hdc) in each ch-1 space across*, turn. Repeat for 6 rows total.',
            stitchCount: '8 V-stitches worked across 6 rows'
          },
          {
            stepNumber: 5,
            label: 'Seamless Heel Seam',
            instruction: 'Turn bootie inside out. Align both sides of the heel flap. Using your hook, slip stitch through all 4 loops across the back seam to close the heel. Fasten off.',
            stitchCount: 'Heel joined securely'
          }
        ]
      },
      {
        sectionTitle: 'Ankle Ribbon Eyelet & Flared Scallop Cuff (Rounds 1–5)',
        notes: 'Eyelet row creates clean threading holes for the satin ribbon, finished with dramatic flared petal scallops.',
        steps: [
          {
            stepNumber: 6,
            label: 'Ankle Opening & Ribbon Eyelets (Rounds 1 & 2)',
            instruction: 'Turn right side out. Begin in the middle of the back heel seam with Lavender: Round 1: Ch 1, sc evenly around the ankle opening (approx. 28 sc); join with sl st in ch-1. Round 2: Ch 2, skip next st, 1 hdc, *(ch 1, skip next st, 1 hdc)* rep around the ankle; join with sl st in 2nd ch of beg ch-2. (Eyelet ribbon holes completed).',
            stitchCount: '14 ribbon eyelet holes'
          },
          {
            stepNumber: 7,
            label: 'Scallop Base & Flared Petal Shells (Rounds 3–5)',
            instruction: 'Round 3: Ch 1, sc in each st around; join with sl st in first st. Round 4: *(Ch 3, skip next st, sl st in next st)* repeat around entire circumference to form scallop foundation loops. Round 5: *(3 hdc, ch 3, 3 hdc) in each ch-3 loop, sl st in slip stitch of previous round* around the entire cuff. Join with sl st and fasten off.',
            stitchCount: 'Flared petal scallop collar'
          }
        ]
      },
      {
        sectionTitle: 'Ribbon Ties & Styling',
        notes: 'Silky satin ribbons secure the booties comfortably onto active baby feet.',
        steps: [
          {
            stepNumber: 8,
            label: 'Threading Ribbon Bows',
            instruction: 'Weave in all yarn tails on the inside of the bootie. Using a yarn needle or safety pin, thread a 50 cm silky lilac satin ribbon through the Round 2 eyelet holes of each bootie. Tie into a graceful bow at center front.',
            stitchCount: 'Satin ribbon bow tied'
          },
          {
            stepNumber: 9,
            label: 'Second Bootie & Pair Finishing',
            instruction: 'Repeat all steps to complete the second bootie. Block lightly if desired. The pair is ready for luxury newborn gifting!',
            stitchCount: 'Pair of heirloom baby booties (0–6 mos)'
          }
        ]
      }
    ],
    image: '/images/lavender_ribbon_baby_booties.jpg',
    galleryImages: [
      '/images/lavender_ribbon_baby_booties.jpg',
      '/images/lavender_ribbon_baby_booties_cuff_detail.jpg',
      '/images/lavender_ribbon_baby_booties_toe_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 421,
    pdfPageCount: 2,
    pdfUrl: '/patterns/lavender_baby_booties.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-maisie-ruth-cozy-steps-booties',
    slug: 'cozy-steps-fast-crochet-baby-booties',
    title: 'Cozy Steps Fast Crochet Baby Booties',
    category: 'baby-crochet',
    subcategory: 'Baby Booties',
    description: 'Super-fast and easy folded-cuff baby booties with a structured oval sole, seamless back-loop ridge transition, and snug stay-on ribbed cuffs.',
    fullDescription: 'Keep tiny toes toasty and snug with the Cozy Steps Booties (designed by Amanda at Maisie and Ruth, also known as the Fast Crochet Baby Booties). Celebrated by crocheters worldwide for their speedy one-sitting construction and foolproof "stay-on" design, these booties feature a sturdy oval double-crochet sole, an architectural back-loop-only transition ridge, centered toe decreases that hug baby’s instep, and a stretchy folded-down ribbed cuff. Worked seamlessly in one piece from the sole upwards, they require zero seaming and just 40 to 80 yards of yarn. Written across 8 comprehensive sizes from Newborn all the way up to 2 Years (3" to 5.75" sole lengths), making them the perfect quick baby shower gift or hospital newborn set.',
    isPremium: false,
    difficulty: 'Beginner',
    estimatedTime: '1 - 2 hours',
    hookSize: '3.0 mm (Newborn), 3.5 mm (0–3m), 4.0 mm (3–6m), 5.0 mm (6–9m & 12m), 5.5 mm (9–12m & 18m), or 6.0 mm (2 yrs)',
    yarnWeight: 'DK / Light (#3) for Newborn to 3–6 mos; Worsted / Aran (#4) for 6–9 mos to 2 yrs',
    yarnDetails: 'Stylecraft Bambino DK (100% Premium Acrylic; 100g / 293 yds / 268m) or Caron Simply Soft / Paintbox Yarns Simply Aran (100% Acrylic; 170g / 315 yds / 288m): 1 ball (approx. 40 to 80 yds) in Mustard Yellow, Camel Beige, Mint Seafoam, or Soft White',
    gauge: 'First 3 rounds of the sole should match the target sole length for your size: Newborn: 3" [8 cm]; 0–3 mos: 3.5" [9 cm]; 3–6 mos: 4" [10 cm]; 6–9 mos: 4.25" [11 cm]; 9–12 mos: 4.5" [11.5 cm]; 12 mos: 4.75" [12 cm]; 18 mos: 5.25" [13 cm]; 2 yrs: 5.75" [14.5 cm]',
    finishedSize: 'Sole Length: Newborn (3" [8 cm]), 0–3 mos (3.5" [9 cm]), 3–6 mos (4" [10 cm]), 6–9 mos (4.25" [11 cm]), 9–12 mos (4.5" [11.5 cm]), 12 mos (4.75" [12 cm]), 18 mos (5.25" [13 cm]), 2 yrs (5.75" [14.5 cm])',
    materials: [
      'DK (#3) or Worsted (#4) soft baby yarn (approx. 40–80 yards depending on size): 1 ball Mustard Yellow (or color of choice)',
      'Crochet Hook: 3.0 mm, 3.5 mm, 4.0 mm, 5.0 mm, 5.5 mm, or 6.0 mm (according to size chosen)',
      'Yarn tapestry needle for weaving ends',
      'Tape measure and 2 locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yo, draw through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'BLdc', name: 'Double Crochet Back Loop Only', meaning: 'Work double crochet inserting hook strictly into the back loop of the stitch to create an anchor ridge' },
      { abbr: 'dc2tog', name: 'Double Crochet 2 Together', meaning: '[yo, insert hook in next st, yo, pull up loop, yo, pull through 2 loops] twice, yo, pull through all 3 loops (toe decrease)' },
      { abbr: 'FPdc / BPdc', name: 'Front Post / Back Post Double Crochet', meaning: 'Work double crochet around the vertical post of the stitch to form elastic ribs' },
      { abbr: 'st / sts', name: 'Stitch / Stitches', meaning: 'Standard stitch count units' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of bootie' }
    ],
    instructions: [
      {
        sectionTitle: 'Sole Foundation (Make 2)',
        notes: 'Sole is worked in continuous oval rounds around both sides of the foundation chain. Check sole length after round 3 to verify correct fit.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Chain & Round 1 (Oval Base)',
            instruction: 'Ch 10 (11, 12, 13, 14, 15, 16, 17). Work 2 hdc in 3rd ch from hook, hdc in next 6 (7, 8, 9, 10, 11, 12, 13) chs. Work 6 hdc in the last chain stitch (turning around the curved toe corner). Working along opposite side of foundation chain: hdc in next 6 (7, 8, 9, 10, 11, 12, 13) chs, 3 hdc in the very first starting ch. Join with sl st to top of beg ch-2. Gently pull beginning tail to close center chain gap.',
            stitchCount: 'Oval sole foundation'
          },
          {
            stepNumber: 2,
            label: 'Sole Round 2 (Heel & Toe Increases)',
            instruction: 'Ch 2, 2 hdc in first 2 sts, hdc in next 6 sts, 2 hdc in each of next 6 corner sts around toe curve, hdc in next 6 sts, 2 hdc in each of last 3 sts. Join with sl st to top of beg ch-2.',
            stitchCount: 'Widened oval curve'
          },
          {
            stepNumber: 3,
            label: 'Sole Round 3 (Final Oval Sole Perimeter)',
            instruction: 'Ch 2, hdc in first st, 2 hdc in next st, hdc in next 6 sts, *2 hdc in next st, hdc in next st; rep from * 5 times around toe curve, hdc in next 6 sts, *2 hdc in next st, hdc in next st; rep around heel. Join with sl st to top of beg ch-2. Check sole length now against size chart.',
            stitchCount: 'Target sole length: 3" to 5.75"'
          }
        ]
      },
      {
        sectionTitle: 'Sole-to-Upper Ridge & Sides',
        notes: 'Working into the back loops creates an architectural welt ridge that keeps the bottom flat.',
        steps: [
          {
            stepNumber: 4,
            label: 'Round 4: Back Loop Ridge (BLdc)',
            instruction: 'Ch 2 (does not count as st), working strictly in Back Loop Only (BLO), work 1 dc in each stitch around entire sole perimeter. Join with sl st to first dc. (The unworked front loops form a crisp baseline border).',
            stitchCount: 'Even circular wall'
          },
          {
            stepNumber: 5,
            label: 'Round 5: Bootie Lower Wall',
            instruction: 'Ch 2, work 1 standard dc (through both loops) in each stitch around. Join with sl st to first dc.',
            stitchCount: 'Straight side height'
          }
        ]
      },
      {
        sectionTitle: 'Vamp & Toe Decreases (Instep Shaping)',
        notes: 'Centered double crochet decreases pull in the fabric to form a snug, rounded toe box.',
        steps: [
          {
            stepNumber: 6,
            label: 'Round 6: First Toe Decrease Round',
            instruction: 'Ch 2, dc in next 9 (10, 11, 12, 13, 14, 15, 16) sts to front toe area. Work dc2tog 8 (8, 9, 9, 10, 10, 11, 11) times across the front toe curve. Dc in remaining sts around heel. Join with sl st to first dc.',
            stitchCount: 'Tapered instep curve'
          },
          {
            stepNumber: 7,
            label: 'Round 7: Second Toe Decrease Round',
            instruction: 'Ch 2, dc in next 8 (9, 10, 11, 12, 13, 14, 15) sts. Work dc2tog 4 (4, 5, 5, 5, 5, 6, 6) times across center toe to sculpt the rounded toe box. Dc in remaining sts to end of round. Join with sl st to first dc.',
            stitchCount: 'Snug fitted toe dome'
          }
        ]
      },
      {
        sectionTitle: 'Ankle & Ribbed Fold-Down Cuff',
        notes: 'The ribbed collar hugs the ankle gently so the booties stay on active baby feet.',
        steps: [
          {
            stepNumber: 8,
            label: 'Round 8: Ankle Collar Base',
            instruction: 'Ch 2, work 1 dc in each remaining stitch around the ankle opening (establishing a stable collar that prevents slippage). Join with sl st to first dc.',
            stitchCount: 'Snug ankle opening'
          },
          {
            stepNumber: 9,
            label: 'Rounds 9–12: Stretchy Ribbed Fold-Over Cuff',
            instruction: 'Ch 2, *FPdc around next st, BPdc around next st; rep from * alternating front and back post stitches around (or work in back loops only for ribbed fold). Repeat for 3 to 4 rounds until cuff measures approx. 2" to 2.5" [5 to 6.5 cm] high. Join with sl st to first st.',
            stitchCount: 'Plush ribbed cuff height'
          },
          {
            stepNumber: 10,
            label: 'Finishing & Folding',
            instruction: 'Fasten off leaving a 6" tail. Weave in all yarn tails neatly on the inside with a tapestry needle. Fold the ribbed ankle cuff down halfway over the ankle wall to reveal the plush chunky cuff. Repeat entire process for the second bootie!',
            stitchCount: 'Pair of stay-on baby booties'
          }
        ]
      }
    ],
    image: '/images/cozy_steps_baby_booties.jpg',
    galleryImages: [
      '/images/cozy_steps_baby_booties.jpg',
      '/images/cozy_steps_baby_booties_on_baby.jpg',
      '/images/cozy_steps_baby_booties_sole_detail.jpg',
      '/images/cozy_steps_baby_booties_cuff_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 534,
    pdfPageCount: 4,
    pdfUrl: '/patterns/cozy_steps_baby_booties.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-maisie-ruth-sunny-stitches-hat',
    slug: 'sunny-stitches-sunburst-crochet-bucket-hat',
    title: 'Sunny Stitches Sunburst Bucket Hat',
    category: 'baby-crochet',
    subcategory: 'Baby Hats & Bonnets',
    description: 'A cheerful retro sunburst granny square bucket hat featuring five vibrant floral squares, a granny cluster crown, and a structured sun-flare brim with delicate scallop edging.',
    fullDescription: 'The Sunny Stitches Sunburst Bucket Hat (designed by Amanda at Maisie and Ruth) brings vintage charm and sunshine vibes to your little one’s wardrobe! Crocheted with lightweight DK cotton-blend yarn in bright joyful shades (sunshine yellow, sky blue, lilac purple, bubblegum pink, and crisp white), this hat combines five classic sunburst granny squares (worked with puff stitches and 4-dc cluster petals) joined into a headband cylinder, an easy decreasing granny cluster crown, and a softly flared bucket brim finished with an eye-catching white scallop trim. Sized across 6 head circumferences: 0–3 months (15" / 38 cm), 3–6 months (16" / 41 cm), 6–12 months (17.5" / 44.5 cm), 1–3 years / Toddler (19" / 48 cm), 3–10 years / Child (20" / 51 cm), and Teen / Adult (22" / 56 cm).',
    isPremium: false,
    difficulty: 'Intermediate',
    estimatedTime: '4 - 6 hours',
    hookSize: '3.5 mm (US E-4), 4.0 mm (US G-6), 4.5 mm (US 7), or 5.0 mm (US H-8) according to size gauge',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: 'Sirdar Stories DK or Paintbox Yarns Cotton DK (60% Cotton, 40% Acrylic; 50g / 140m / 153 yds per ball): 1 ball Sunshine Yellow (Color A), 1 ball Sky Blue (Color B), 1 ball Bubblegum Pink (Color C), 1 ball Lilac Purple (Color D), and 1 ball Bright White (Color E)',
    gauge: 'Each 4-round Sunburst Granny Square measures: 0–3 mos: 3.25" [8.25 cm]; 3–6 mos: 3.5" [9 cm]; 6–12 mos: 3.75" [9.5 cm]; 1–3 yrs: 4" [10 cm]; 3–10 yrs: 4.25" [11 cm]; Teen/Adult: 4.5" [11.5 cm]',
    finishedSize: 'Circumference: 0–3 mos: 15" [38 cm]; 3–6 mos: 16" [41 cm]; 6–12 mos: 17.5" [44.5 cm]; 1–3 yrs: 19" [48 cm]; 3–10 yrs: 20" [51 cm]; Teen/Adult: 22" [56 cm]. Total hat height: 6" to 8.5" [15 to 21.5 cm]',
    materials: [
      'DK / Light Worsted #3 cotton-blend yarn (50g / 140m per ball):',
      '  - Sunshine Yellow (Color A): 1 ball (Flower center ring)',
      '  - Sky Blue (Color B): 1 ball (Round 2 puff stitches)',
      '  - Bubblegum Pink (Color C): 1 ball (Round 3 cluster petals)',
      '  - Lilac Purple (Color D): 1 ball (Round 4 granny squaring, crown rounds & brim)',
      '  - Bright White (Color E): 1 ball (Granny frame edging & scalloped brim trim)',
      'Crochet Hook: 3.5 mm (0–3 mos), 4.0 mm (3–6 mos), 4.5 mm (6–12 mos / 1–3 yrs), or 5.0 mm (3–10 yrs / Adult)',
      'Yarn tapestry needle for seaming and weaving ends',
      'Measuring tape and stitch markers'
    ],
    abbreviations: [
      { abbr: 'mr / adj-ring', name: 'Magic Ring', meaning: 'Adjustable foundation loop worked seamlessly in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yo, draw through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'tr', name: 'Treble Crochet', meaning: 'Yarn over twice, insert hook, pull up loop, [yo, pull through 2 loops] 3 times' },
      { abbr: 'puff', name: 'Puff Stitch', meaning: '[yo, insert hook in st, yo, pull up loop to height of dc] 3 times (7 loops on hook), yo, draw through all 7 loops, ch 1 to lock' },
      { abbr: '4-dc-cl', name: '4-dc Cluster Petal', meaning: '[yo, insert hook in ch-sp, yo, pull up loop, yo, pull through 2 loops] 4 times (5 loops on hook), yo, draw through all 5 loops' },
      { abbr: 'sp / sps', name: 'Space / Spaces', meaning: 'Chain space between stitch clusters' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of fabric' }
    ],
    instructions: [
      {
        sectionTitle: 'Sunburst Granny Squares (Make 5)',
        notes: 'Make 5 identical sunburst squares for the hat cylinder band. Change hook size according to your chosen hat size to achieve the target square dimensions.',
        steps: [
          {
            stepNumber: 1,
            label: 'Round 1: Flower Center (Color A)',
            instruction: 'With Sunshine Yellow (Color A), create a magic ring, ch 3 (counts as 1st dc), work 15 dc into ring; join with sl st to top of beg ch-3. Gently pull tail to close center hole. Fasten off Color A. (16 dc total).',
            stitchCount: '16 dc'
          },
          {
            stepNumber: 2,
            label: 'Round 2: Puff Stitch Ring (Color B)',
            instruction: 'Join Sky Blue (Color B) with a sl st in any stitch between dc posts. Ch 1, *work puff stitch in st, ch 1; rep from * in each stitch around (16 puff stitches, 16 ch-1 spaces). Join with sl st to top of first puff stitch. Fasten off Color B.',
            stitchCount: '16 puff stitches, 16 ch-1 sps'
          },
          {
            stepNumber: 3,
            label: 'Round 3: 4-dc Cluster Petals (Color C)',
            instruction: 'Join Bubblegum Pink (Color C) in any ch-1 space. Ch 2, work 4-dc cluster in same sp, ch 2, *4-dc cluster in next ch-1 sp, ch 2; rep from * in every ch-1 space around. Join with sl st to top of first cluster. Fasten off Color C.',
            stitchCount: '16 cluster petals, 16 ch-2 sps'
          },
          {
            stepNumber: 4,
            label: 'Round 4: Squaring the Circle (Color D or E)',
            instruction: 'Join framing yarn (Lilac Purple or White) in any ch-2 space. Corner: ch 4 (counts as tr), 1 tr, ch 2, 2 tr in same space. *Along side: [3 dc in next ch-2 sp, 3 hdc in next ch-2 sp, 3 dc in next ch-2 sp]. Next Corner: (2 tr, ch 2, 2 tr) in next sp; rep from * 2 more times, then work side stitches along 4th edge; join with sl st to 4th ch of beg ch-4. Fasten off and wet block squares to shape.',
            stitchCount: '4 corners (2 tr, ch 2, 2 tr) + 12 side 3-st groups'
          }
        ]
      },
      {
        sectionTitle: 'Joining Squares into Hat Cylinder Band',
        notes: 'The 5 squares form the circumference band of the bucket hat.',
        steps: [
          {
            stepNumber: 5,
            label: 'Cylinder Seaming',
            instruction: 'Lay the 5 finished sunburst squares side-by-side with Right Sides facing up. Align the corner spaces and matching stitches. Using a tapestry needle with Color D (or a crochet hook working a flat slip-stitch seam through back loops only), join Square 1 to Square 2 along adjacent edges. Continue joining Squares 3, 4, and 5 into a horizontal strip. Finally, join Square 5 to Square 1 to create a continuous 5-square cylinder ring.',
            stitchCount: 'Continuous 5-square cylinder'
          }
        ]
      },
      {
        sectionTitle: 'Crown Shaping (Top of Hat)',
        notes: 'Worked directly into the upper perimeter of the 5-square cylinder in continuous joined rounds, gradually decreasing to close the top dome.',
        steps: [
          {
            stepNumber: 6,
            label: 'Crown Round 1: Foundation Granny Clusters',
            instruction: 'With RS facing, join Color D (or chosen crown color) in any upper ch-2 corner space. Ch 3 (counts as dc), 2 dc in same space. Work 3 dc in each space across the top edge of each square and 1 dc in each square-joining seam around (yielding 7 cluster groups per square = 35 granny clusters total around). Join with sl st to top of beg ch-3.',
            stitchCount: '35 granny clusters (105 dc)'
          },
          {
            stepNumber: 7,
            label: 'Crown Rounds 2–3: Straight & Even Rounds',
            instruction: 'Round 2: Sl st into first space between clusters, ch 3, 2 dc in same sp. Work 3 dc in each space between clusters around (35 clusters); join with sl st to beg ch-3. (For larger sizes 3–10 yrs and Adult, repeat for 1 additional even round before decreasing).',
            stitchCount: '35 clusters'
          },
          {
            stepNumber: 8,
            label: 'Crown Rounds 4–6: Decrease Dome & Top Closure',
            instruction: 'Round 4: *Work 3 dc in next 5 spaces, 2 dc in next space; rep from * around (decreases to 30 clusters). Round 5: *Work 2 dc in each space between clusters around (decreases to 60 dc). Round 6: Work dc2tog around (30 sts). Round 7: Work dc2tog around (15 sts). Fasten off leaving a 10" yarn tail. Thread tail onto tapestry needle, weave through front loops of remaining stitches, pull firmly to cinch the crown opening closed, and knot securely on WS.',
            stitchCount: 'Smooth closed dome'
          }
        ]
      },
      {
        sectionTitle: 'Sunburst Flared Brim & Picot Scallop Border',
        notes: 'Worked into the bottom edge of the 5-square cylinder, expanding gracefully outward into a structured summer bucket brim.',
        steps: [
          {
            stepNumber: 9,
            label: 'Brim Round 1: Foundation Clusters',
            instruction: 'Flip hat upside down to work into the opposite bottom edge of the 5-square cylinder. Join Color D (or matching brim yarn) in any space. Ch 3, 2 dc in same sp. Work 3 dc into each space between clusters along bottom of squares (35 clusters). Join with sl st to top of beg ch-3.',
            stitchCount: '35 clusters'
          },
          {
            stepNumber: 10,
            label: 'Brim Rounds 2–3: Increasing Flare',
            instruction: 'Round 2: Sl st into first sp, ch 3, 2 dc in same sp, ch 1, *3 dc in next sp, ch 1; rep from * around (35 clusters, 35 ch-1 sps). Round 3: Sl st into first ch-1 sp, ch 3, 2 dc in same sp, *3 dc in next ch-1 sp; rep from * around. For Child/Adult sizes: work [3 dc, ch 1, 3 dc] in every 5th space to give extra sun shade flare.',
            stitchCount: 'Flared bucket brim'
          },
          {
            stepNumber: 11,
            label: 'Round 4: Final Brim Shaping & Contrast Scallop Edge',
            instruction: 'Round 4: Work 1 round of dc in each st around, join and fasten off Color D. Round 5 (Scalloped Edging): Join Color E (Bright White) in any st. *Sc in st, ch 2, 2 dc in same st, skip 2 sts, sl st in next st; rep from * all the way around the brim perimeter. Join with sl st to first sc. Fasten off and weave in all yarn tails neatly with a tapestry needle.',
            stitchCount: 'Decorative scalloped picot edge'
          }
        ]
      }
    ],
    image: '/images/sunny_stitches_sunburst_bucket_hat.jpg',
    galleryImages: [
      '/images/sunny_stitches_sunburst_bucket_hat.jpg',
      '/images/sunny_stitches_sunburst_bucket_hat_square_detail.jpg',
      '/images/sunny_stitches_sunburst_bucket_hat_brim_detail.jpg'
    ],
    featured: true,
    trending: true,
    seasonal: 'summer',
    rating: 4.98,
    reviewCount: 387,
    pdfPageCount: 6,
    pdfUrl: '/patterns/sunny_stitches_bucket_hat.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-maisie-ruth-willow-ridge-beanie',
    slug: 'willow-ridge-easy-crochet-baby-beanie',
    title: 'Willow Ridge Easy Textured Baby Beanie',
    category: 'baby-crochet',
    subcategory: 'Baby Hats & Bonnets',
    description: 'A cozy modern baby beanie featuring the textured piqué ridge stitch worked top-down, a neat stretchy brim, and a plush faux-fur pom-pom on top.',
    fullDescription: 'The Willow Ridge Beanie (designed by Amanda at Maisie and Ruth) is a delightful, modern top-down baby hat celebrated for its rich tactile ridges and quick beginner-friendly construction. Worked in the round starting with standard flat double crochet crown increases, the body seamlessly transitions into the signature piqué stitch—created with an intuitive "Special Cluster" (SPcl: 1 dc and 1 hdc worked into the same stitch)—forming dense, insulating diagonal textured ribs. Finished with a clean single crochet / slip stitch brim and crowned with a luxurious detachable faux-fur pom-pom. Written across 8 comprehensive sizes from Newborn up to Adult Large, making it a beloved choice for matching parent-and-baby gifts, hospital take-home sets, and cozy autumn/winter wardrobes.',
    isPremium: false,
    difficulty: 'Beginner',
    estimatedTime: '2 - 4 hours',
    hookSize: '4.0 mm (US G-6), 4.5 mm (US 7), 5.0 mm (US H-8), or 5.5 mm (US I-9) according to size',
    yarnWeight: 'DK / Light (#3) for Newborn to 3–6 mos; Worsted / Aran (#4) for 6–12 mos to Adult',
    yarnDetails: 'Stylecraft Bambino DK (100% Premium Acrylic; 100g / 293 yds / 268m) or Caron Simply Soft / Paintbox Yarns Simply Aran (100% Acrylic; 170g / 315 yds / 288m): 1 ball (approx. 70 to 140 yds) in Mustard Yellow, Camel Beige, Mint Seafoam, or Dusty Rose',
    gauge: 'Crown circle diameter after round 3/4 matches size gauge: Newborn: 3.5" [9 cm] after Rnd 3 (4.0 mm hook); 0–3 mos: 4" [10 cm] after Rnd 3 (4.5 mm hook); 3–6 mos: 4.5" [11.5 cm] after Rnd 4 (5.0 mm hook); 6–12 mos / 1–2y: 4.75" [12 cm] after Rnd 4 (5.0 mm hook). Texture gauge: 4 SPcl groups = 3" [7.5 cm]',
    finishedSize: 'Circumference: Newborn (12.5" [32 cm]), 0–3 mos (14" [35.5 cm]), 3–6 mos (15" [38 cm]), 6–12 mos (16.5" [42 cm]), 1–2 yrs (18" [45.5 cm]), 3–10 yrs (19.5" [49.5 cm]), Adult M (21" [53 cm]), Adult L (22.5" [57 cm]). Height (excluding pom-pom): 5" to 8.5" [12.5 to 21.5 cm]',
    materials: [
      'Yarn (approx. 70–140 yards): Stylecraft Bambino DK for baby sizes or Caron Simply Soft / Paintbox Aran for older baby & toddler sizes in chosen solid shade (Mustard, Camel, Mint, or Rose)',
      'Crochet Hook: 4.0 mm (Newborn), 4.5 mm (0–3 mos), 5.0 mm (3–6 mos & 6–12 mos / 1–2y), or 5.5 mm (Child / Adult)',
      'Fluffy faux-fur pom-pom (approx. 8–10 cm diameter) with snap button or attachment tie',
      'Yarn tapestry needle for weaving ends and sewing button/pom-pom',
      'Measuring tape and locking stitch marker'
    ],
    abbreviations: [
      { abbr: 'mr / adj-ring', name: 'Magic Ring', meaning: 'Adjustable foundation loop worked seamlessly in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'SPcl', name: 'Special Cluster', meaning: 'Work 1 dc and 1 hdc into the same designated stitch' },
      { abbr: 'sk', name: 'Skip', meaning: 'Skip indicated stitch or chain' },
      { abbr: 'st / sts', name: 'Stitch / Stitches', meaning: 'Standard stitch count units' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of fabric' }
    ],
    instructions: [
      {
        sectionTitle: 'Crown Increases (Top-Down Foundation)',
        notes: 'Hat is worked seamlessly in the round from the crown apex downwards. Ch 2 at start of round does not count as a stitch.',
        steps: [
          {
            stepNumber: 1,
            label: 'Round 1: Foundation Ring',
            instruction: 'Make a magic ring, ch 2, work 11 (11, 12, 12, 12, 12, 12, 12) dc into ring. Pull tail gently to close center hole completely. Join with sl st to first dc.',
            stitchCount: '11 or 12 dc'
          },
          {
            stepNumber: 2,
            label: 'Round 2: Double Increase',
            instruction: 'Ch 2, work 2 dc in each stitch around. Join with sl st to first dc.',
            stitchCount: '22 or 24 dc'
          },
          {
            stepNumber: 3,
            label: 'Round 3: Expanding Crown',
            instruction: 'Ch 2, *2 dc in first st, 1 dc in next st; rep from * around. Join with sl st to first dc. (Measures approx. 3.5" [9 cm] for Newborn; 4" [10 cm] for 0–3 mos).',
            stitchCount: '33 or 36 dc'
          },
          {
            stepNumber: 4,
            label: 'Round 4: Final Crown Increase (3–6 mos and up)',
            instruction: 'For 3–6 mos through Adult sizes: Ch 2, *2 dc in first st, 1 dc in next 2 sts; rep from * around. Join with sl st to first dc (44 or 48 dc). For Child/Adult sizes: work 1 additional increase round [2 dc, dc in next 3 sts] if needed to meet target crown diameter (approx. 5"–6").',
            stitchCount: '44 to 48 dc'
          }
        ]
      },
      {
        sectionTitle: 'Textured Piqué Ridge Body (Special Clusters)',
        notes: 'Transition into the signature piqué stitch. Each SPcl (1 dc and 1 hdc in the same st) creates a soft diagonal textured rib.',
        steps: [
          {
            stepNumber: 5,
            label: 'Piqué Body Round 1: Cluster Setup',
            instruction: 'Ch 1 (does not count as st), work SPcl (1 dc, 1 hdc) into the very first st at base of ch-1, skip next st, *SPcl in next st, skip next st; rep from * around. Join with sl st to first dc of beg SPcl.',
            stitchCount: 'Alternating SPcl groups'
          },
          {
            stepNumber: 6,
            label: 'Piqué Body Rounds: Textured Ribs',
            instruction: 'Ch 1, *SPcl into the space between the dc and hdc of the previous round cluster, skip next st; rep from * around in continuous pattern. Join with sl st to top of first SPcl. Repeat for 6 (7, 8, 10, 11, 13, 15, 17) rounds total until beanie reaches approx. 1" [2.5 cm] shorter than desired total height.',
            stitchCount: 'Even, textured diagonal ridges'
          }
        ]
      },
      {
        sectionTitle: 'Fitted Brim & Faux Fur Pom-Pom Topper',
        notes: 'Finished with a clean non-stretching single crochet/slip stitch brim and topped with a fluffy pom-pom.',
        steps: [
          {
            stepNumber: 7,
            label: 'Brim Rounds 1–2: Single Crochet Edge',
            instruction: 'Ch 1, sc in each stitch around; join with sl st to first sc. Repeat for a second round of sc (working in back loops only for subtle ribbed elasticity).',
            stitchCount: 'Fitted brim base'
          },
          {
            stepNumber: 8,
            label: 'Brim Round 3: Slip Stitch Finishing',
            instruction: 'Ch 1, loosely work 1 sl st in each sc around the brim edge for a clean, stable border. Fasten off and weave in all yarn tails securely on WS with a tapestry needle.',
            stitchCount: 'Clean elastic brim finish'
          },
          {
            stepNumber: 9,
            label: 'Attaching Faux Fur Pom-Pom',
            instruction: 'Sew the metal snap button (or tie cords) securely to the inside center of the crown apex. Snap on the fluffy faux fur pom-pom. Gently fluff with your fingers or a cool hairdryer for full plush volume.',
            stitchCount: 'Finished luxury pom-pom beanie'
          }
        ]
      }
    ],
    image: '/images/willow_ridge_baby_beanie.jpg',
    galleryImages: [
      '/images/willow_ridge_baby_beanie.jpg',
      '/images/willow_ridge_baby_beanie_stitch_detail.jpg',
      '/images/willow_ridge_baby_beanie_pompom_detail.jpg'
    ],
    featured: true,
    trending: true,
    seasonal: 'winter',
    rating: 4.99,
    reviewCount: 512,
    pdfPageCount: 5,
    pdfUrl: '/patterns/willow_ridge_baby_beanie.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-red-heart-sweet-bunny-hat',
    slug: 'red-heart-sweet-bunny-earflap-baby-hat',
    title: 'Sweet Bunny Earflap Baby Beanie',
    category: 'baby-crochet',
    subcategory: 'Baby Hats & Bonnets',
    description: 'An adorable heirloom bunny hat in soft off-white with rose blush pink-lined floppy ears, a 12-petal blossom accent, earflaps, and braided tassel ties.',
    fullDescription: 'Make every milestone photo irresistible with the Sweet Bunny Hat (Red Heart RHC0216-019039M / LW4393, designed by Salena Baca). Crocheted in velvety-soft Red Heart Soft yarn in gentle Off White and Rose Blush pink, this whimsical baby beanie features cozy tapered earflaps, long floppy two-tone bunny ears, a dimensional 12-petal flower appliqué, and two-tone braided earflap ties with fluffy tassels. Sized across 4 circumferences: Small (14"), Medium (16"), Large (18"), and X-Large (20") to comfortably fit preemies, newborns, infants, and toddlers from 0 to 24 months.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '3 - 5 hours',
    hookSize: '5.5 mm (US I-9)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'RED HEART® Soft® (solid 5 oz/141g; 256 yd/234m): 1 ball 4601 Off White (Color A) and 1 ball 9770 Rose Blush (Color B)',
    gauge: '14 sts and 6 rows = 4" x 3¼" [10 x 8.5 cm] in double crochet using 5.5 mm (US I-9) hook',
    finishedSize: 'Circumference at brim: Small 14" [35.5 cm] (newborn), Medium 16" [40.5 cm] (0–6 mos), Large 18" [45.5 cm] (6–12 mos), X-Large 20" [51 cm] (12–24 mos)',
    materials: [
      'RED HEART® Soft® Worsted Medium #4 yarn:',
      '  - 4601 Off White (Color A): 1 ball (Main beanie crown, body & outer ears)',
      '  - 9770 Rose Blush (Color B): 1 ball (Inner ears, 12-petal flower, brim edging & braids)',
      'Susan Bates® Crochet Hook: 5.5 mm [US I-9] or size needed to obtain gauge',
      'Yarn tapestry needle for joining ears and weaving ends',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'adj-ring', name: 'Adjustable Ring', meaning: 'Magic loop technique for working seamlessly in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Crown & Main Hat Body',
        notes: 'Hat is worked in joined rounds from the crown top down in Color A (Off White). Sized for Small (14" [35.5 cm]), Medium (16" [40.5 cm]), Large (18" [45.5 cm]), and X-Large (20" [51 cm]). Instructions for larger sizes are in parentheses.',
        steps: [
          {
            stepNumber: 1,
            label: 'Crown Foundation & Increases (Rounds 1–4)',
            instruction: 'With A (Off White), make an adjustable ring, ch 1. Round 1 (RS): Work 12 dc in ring; join with sl st in first dc (12 dc). Pull tail gently to close ring. Round 2: Ch 1, 2 dc in each st around; join with sl st (24 dc). Round 3: Ch 1, dc in first st, 2 dc in next st, *dc in next st, 2 dc in next st; rep from * around; join (36 dc). Round 4: Ch 1, dc in first 2 sts, 2 dc in next st, *dc in next 2 sts, 2 dc in next st; rep from * around; join (48 dc).',
            stitchCount: '48 dc (flat crown)'
          },
          {
            stepNumber: 2,
            label: 'Size Circumference Expansion & Body Rounds',
            instruction: 'Size Small: Rounds 5–11: Ch 1, dc in each st around; join (48 dc). Size Medium: Round 5: (dc in next 5 sts, 2 dc in next) around; join (56 dc). Rounds 6–12: dc in each st around; join. Size Large: Round 5: (dc in next 3 sts, 2 dc in next) around; join (60 dc). Round 6: (dc in next 14 sts, 2 dc in next) around; join (64 dc). Rounds 7–12: dc in each st around. Size X-Large: Round 5: (dc in next 3 sts, 2 dc in next) around (60 dc). Round 6: (dc in next 4 sts, 2 dc in next) around; join (72 dc). Rounds 7–13: dc in each st around. Do not fasten off.',
            stitchCount: '48 (56, 64, 72) dc'
          }
        ]
      },
      {
        sectionTitle: 'Right & Left Earflaps and Pink Brim Edging',
        notes: 'Earflaps are worked in tapered double crochet rows, followed by a continuous Rose Blush single crochet perimeter edging.',
        steps: [
          {
            stepNumber: 3,
            label: 'Right Earflap (All Sizes)',
            instruction: 'Row 1: Ch 2 (counts as first dc here and throughout), skip next st, dc in next 5 sts, skip next st, dc in next st; leave remaining sts unworked, turn (7 dc). Row 2: Ch 2, skip next st, dc in next 3 sts, skip next st, dc in last st, turn (5 dc). Row 3: Ch 2, skip next st, dc in next st, skip next st, dc in last st (3 dc). Fasten off.',
            stitchCount: '3 dc (tapered point)'
          },
          {
            stepNumber: 4,
            label: 'Left Earflap & Rose Blush Edging',
            instruction: 'With RS facing and back seam to the right, count to the left from right earflap and place marker on 21st (25th, 29th, 33rd) st. Join A with sl st in marked st and work Rows 1–3 same as right earflap. Edging: Join B (Rose Blush) with sc in center st at back of hat between earflaps, ch 1, sc in each st around working 3 sc in end of each row of earflap; join with sl st in first sc. Fasten off.',
            stitchCount: 'Rose blush perimeter trim'
          }
        ]
      },
      {
        sectionTitle: '3D Floppy Bunny Ears & Rose Blossom',
        notes: 'Each ear is made with two layers (Off White outer, Rose Blush inner) crocheted together for natural floppy body.',
        steps: [
          {
            stepNumber: 5,
            label: 'Floppy Bunny Ears (Make 2)',
            instruction: 'Outer Ear (Off White A): Leaving a 6" [15 cm] tail, ch 17. Row 1: Dc in 4th ch from hook and next 12 ch, 6 dc in last ch; working on opposite side of foundation ch, skip first ch, dc in next 13 ch, ch 2 (counts as dc), sl st in last ch (34 dc). Fasten off leaving 6" tail. Inner Ear (Rose Blush B): Work same as outer ear. Joining: Hold wrong sides together; working through both thicknesses with Color A, sc in first dc, sc evenly around ear perimeter, working last sc in top of last ch-2. Fasten off leaving 6" tail.',
            stitchCount: '2 finished floppy two-tone bunny ears'
          },
          {
            stepNumber: 6,
            label: '12-Petal Flower Blossom',
            instruction: 'With B (Rose Blush), make adjustable ring, ch 1. Round 1 (RS): Work 12 hdc in loop; join with sl st in first hdc (12 hdc). Round 2: [Sl st, ch 2, dc, ch 2, sl st] in every st around (petal made); join with sl st in first st (12 petals). Fasten off leaving sewing tail.',
            stitchCount: '12-petal dimensional blossom'
          }
        ]
      },
      {
        sectionTitle: 'Assembly & Braided Ties',
        notes: 'Two-tone braided ties and ear attachment complete the cozy keepsake.',
        steps: [
          {
            stepNumber: 7,
            label: 'Attaching Floppy Ears & Flower',
            instruction: 'Flatten hat and place stitch markers on each side edge at Round 3. Using Color A tails, pull through Rounds 3 and 4 to the wrong side and knot together to create a gently cupped ear base. Pull Color B tails to wrong side 3 stitches behind and knot securely. Repeat for second ear. Sew the 12-petal flower beside the ear as shown in photo.',
            stitchCount: 'Ears & flower securely attached'
          },
          {
            stepNumber: 8,
            label: 'Two-Tone Braided Earflap Ties',
            instruction: 'Cut 6 strands of Color A (Off White) and 3 strands of Color B (Rose Blush), each 28" [71 cm] long. Group into 3 hanks of 3 strands each. Thread through the bottom row of the earflap and fold over so strands are doubled (6 strands per hank). Braid the doubled hanks until 4" [10 cm] remain, tie an overhand knot tightly, and trim tassel ends evenly.',
            stitchCount: '2 braided tassel ties'
          },
          {
            stepNumber: 9,
            label: 'Final Finishing',
            instruction: 'Weave in all remaining yarn tails on the wrong side of the hat using a tapestry needle. Hat is ready for nursery wear or milestone baby photography!',
            stitchCount: 'Finished heirloom bunny hat'
          }
        ]
      }
    ],
    image: '/images/red_heart_sweet_bunny_baby_hat.jpg',
    galleryImages: [
      '/images/red_heart_sweet_bunny_baby_hat.jpg',
      '/images/red_heart_sweet_bunny_baby_hat_ear_detail.jpg',
      '/images/red_heart_sweet_bunny_baby_hat_baby_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 348,
    pdfPageCount: 2,
    pdfUrl: '/patterns/red_heart_sweet_bunny_baby_hat.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-red-heart-panda-baby-hat',
    slug: 'red-heart-panda-earflap-baby-hat',
    title: 'Panda Earflap Baby Beanie',
    category: 'baby-crochet',
    subcategory: 'Baby Hats & Bonnets',
    description: 'An irresistibly cute black-and-white panda hat featuring cozy earflaps, braided pom-pom ties, 3D curved ears, button eyes, and embroidered details.',
    fullDescription: 'Keep tiny ears toasty and sweet with the Panda Baby Hat (Red Heart LW4404, designed by Salena Baca). Crocheted in classic Soft White and Black with washable, durable Red Heart Super Saver, this beanie features cozy earflaps with braided tassel ties, 3D curved ears, and an expressive appliquéd panda face complete with glossy white button pupils and a button nose. Sized for Small (16"), Medium (18"), and Large (20") to fit infants and toddlers from 0 to 24 months.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '3 - 5 hours',
    hookSize: '5.5 mm (US I-9)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'RED HEART® Super Saver® (7 oz/198g, 364 yds/333m): 1 skein 316 Soft White (Color A) and 1 skein 312 Black (Color B)',
    gauge: '13 sts and 7½ rounds = 4" [10 cm] in double crochet using 5.5 mm (US I-9) hook',
    finishedSize: 'Circumference at brim: Small 16" [40.5 cm] (0–6 mos), Medium 18" [45.5 cm] (6–12 mos), Large 20" [51 cm] (12–24 mos)',
    materials: [
      'RED HEART® Super Saver® Worsted Medium #4 yarn:',
      '  - 316 Soft White (Color A): 1 skein (Main crown & face)',
      '  - 312 Black (Color B): 1 skein (Brim, earflaps, 3D ears, eyes & braids)',
      'Susan Bates® Crochet Hook: 5.5 mm [US I-9] or size needed to obtain gauge',
      'Two ¾" [19 mm] white buttons for eyes',
      'Yarn tapestry needle for seaming and facial embroidery',
      '4 locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'adj-ring', name: 'Adjustable Ring', meaning: 'Magic loop technique for working seamlessly in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Crown & Main Hat Body',
        notes: 'Hat is worked in joined rounds from the crown down. Sized for Small (16" [40.5 cm]), Medium (18" [45.5 cm]), and Large (20" [51 cm]). Instructions for larger sizes are in parentheses.',
        steps: [
          {
            stepNumber: 1,
            label: 'Crown Foundation & Increases (Rounds 1–4)',
            instruction: 'With A (Soft White), make an adjustable ring, ch 1. Round 1 (RS): Work 12 hdc in ring; join with sl st in first st (12 hdc). Pull tail to close ring. Round 2: Ch 1, 2 hdc in each st around; join with sl st (24 hdc). Round 3: Ch 1, dc in first st, 2 dc in next st, [dc in next st, 2 dc in next st] 11 times; join with sl st (36 dc). Round 4: Ch 1, dc in first 2 sts, 2 dc in next st, [dc in next 2 sts, 2 dc in next st] 11 times; join with sl st (48 dc).',
            stitchCount: '48 dc (flat crown)'
          },
          {
            stepNumber: 2,
            label: 'Size Circumference Expansion (Round 5)',
            instruction: 'Round 5: Ch 1, dc in first 7 (3, 3) sts, 2 dc in next st, [dc in next 7 (3, 3) sts, 2 dc in next st] 5 (11, 11) times; join with sl st in first st—54 (60, 60) dc. (Size Large only: Work Round 6: Ch 1, dc in first 9 sts, 2 dc in next st, [dc in next 9 sts, 2 dc in next st] 5 times; join—66 dc).',
            stitchCount: '54 (60, 66) dc'
          },
          {
            stepNumber: 3,
            label: 'Hat Body & Contrasting Black Brim',
            instruction: 'Sizes Small & Medium: Rounds 6–10 (11): Ch 1, dc in each st around; change to Color B (Black); join. Rounds 11 (12) and 12 (13): Ch 1, dc in each st around; join. (Size Large: Rounds 7–12 in Color A; Rounds 13–14 in Color B). Do not fasten off.',
            stitchCount: 'Hat body completed with black brim'
          }
        ]
      },
      {
        sectionTitle: 'Right & Left Earflaps',
        notes: 'Earflaps are worked directly from the brim edge in back-and-forth tapered double crochet rows.',
        steps: [
          {
            stepNumber: 4,
            label: 'Right Earflap (Rows 1–3)',
            instruction: 'Row 1: Ch 2 (counts as first dc here and throughout), skip next st, dc in next 5 sts, skip next st, dc in next st; leave remaining sts unworked, turn (7 dc). Row 2: Ch 2, skip next st, dc in next 3 sts, skip next st, dc in last st, turn (5 dc). Row 3: Ch 2, skip next st, dc in next st, skip next st, dc in last st, turn (3 dc). Fasten off.',
            stitchCount: '3 dc (tapered point)'
          },
          {
            stepNumber: 5,
            label: 'Left Earflap & Perimeter Edging',
            instruction: 'With RS of right earflap facing and back seam to the right, count to the left from earflap and place marker on 25th (29th, 33rd) st. Join B with sl st in marked st and work Rows 1–3 same as right earflap. Edging: With RS facing, join B with sc at center back between earflaps, sc in each st around entire brim and work 3 sc in the end of each earflap row; join with sl st in first sc. Fasten off.',
            stitchCount: 'Neat perimeter sc finish'
          }
        ]
      },
      {
        sectionTitle: '3D Curved Ears, Eyes & Nose Appliques',
        notes: 'Panda facial features are crocheted separately and sewn firmly onto the white front section.',
        steps: [
          {
            stepNumber: 6,
            label: '3D Curved Ears (Make 2)',
            instruction: 'With B, make adjustable ring, ch 1. Round 1 (RS): Work 10 hdc in ring; join (10 hdc). Round 2: Ch 1, hdc in first st, 2 hdc in next st, [hdc in next st, 2 hdc in next st] 4 times; join (15 hdc). Round 3: Ch 1, hdc in each st around; join. Round 4: Ch 1, sc in each st around; join (15 sc). Fasten off leaving a long sewing tail. Flatten each ear and sew between Rounds 2 and 4 on each side of hat.',
            stitchCount: 'Pair of 3D curved panda ears'
          },
          {
            stepNumber: 7,
            label: 'Panda Nose',
            instruction: 'With B, make adjustable ring, ch 1. Round 1: Work 10 hdc in ring; join with sl st in first st (10 hdc). Pull tail to tighten ring. Fasten off leaving a long tail. Center nose neatly between eyes in the white section and sew in place.',
            stitchCount: 'Sculpted nose circle'
          },
          {
            stepNumber: 8,
            label: 'Oval Eye Patches & Button Pupils (Make 2)',
            instruction: 'With B, ch 7. Round 1: Sc in 2nd ch from hook and in next 4 ch, 5 hdc in last ch; working on opposite side of foundation ch, sc in first 5 ch, 2 sc in last ch; join with sl st in first st (17 sts). Round 2: Ch 1, 2 sc in first st, sc in next 4 sts, 2 hdc in next 5 sts, sc in next 5 sts, 2 sc in last 2 sts; join (25 sts). Fasten off leaving tail. Sew eye patches angled outward on either side of nose. Sew ¾" white buttons to eye patches with Black yarn.',
            stitchCount: '2 button-eyed panda eye patches'
          }
        ]
      },
      {
        sectionTitle: 'Braided Ties & Finishing',
        notes: 'Chunky braided ties with fluffy tassel knots keep the hat snug and comfortable.',
        steps: [
          {
            stepNumber: 9,
            label: 'Braided Earflap Ties (Make 2)',
            instruction: 'Cut nine 28" [71 cm] strands of Black B. Separate into 3 hanks of 3 strands each. Thread each hank through the last row of the earflap and fold over so strands are doubled (6 strands per hank). Braid the doubled hanks until 4" [10 cm] of strands remain, tie an overhand knot tightly, and trim tassel ends evenly.',
            stitchCount: '2 braided pom-pom tassel ties'
          },
          {
            stepNumber: 10,
            label: 'Finishing & Weaving Ends',
            instruction: 'Weave in all remaining yarn tails on the wrong side of the hat using a tapestry needle. The hat is ready for nursery adventures or baby shower gifting!',
            stitchCount: 'Finished heirloom panda hat'
          }
        ]
      }
    ],
    image: '/images/red_heart_panda_baby_hat.jpg',
    galleryImages: [
      '/images/red_heart_panda_baby_hat.jpg',
      '/images/red_heart_panda_baby_hat_face_detail.jpg',
      '/images/red_heart_panda_baby_hat_lifestyle.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 294,
    pdfPageCount: 2,
    pdfUrl: '/patterns/red_heart_panda_baby_hat.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-maisie-ruth-delightful-days-dress',
    slug: 'delightful-days-sunburst-crochet-dress',
    title: 'Delightful Days Sunburst Crochet Dress',
    category: 'baby-crochet',
    subcategory: 'Baby Clothes',
    description: 'A breezy retro sunburst granny square sundress featuring vibrant floral motifs along the empire bodice, an A-line granny cluster flared skirt with contrast hemline, and sweet shoulder bow ties.',
    fullDescription: 'Light, joyful, and effortlessly stylish, the Delightful Days Dress (designed by Amanda at Maisie and Ruth) is the ultimate vintage-inspired summer sundress for babies, toddlers, and little girls. Constructed with breathable lightweight #3 / DK cotton yarn, the dress begins with a striking empire-waist bodice made of vibrant sunburst granny squares (with puff stitch rings and 4-dc cluster floral petals). The airy flared skirt is crocheted in continuous rounds of classic granny clusters, highlighted by a crisp white accent row and finished with a delicate scalloped hem. Comfortable crocheted shoulder tie straps adjust with graceful bows for a tailored fit that grows with your child. Written across 7 comprehensive sizes from newborn up to 10 years (0–6m, 6–12m, 1–2y, 3–4y, 5–6y, 7–8y, and 9–10y).',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '6 - 10 hours',
    hookSize: '3.5 mm (US E-4) and 4.0 mm (US G-6) or size needed to obtain gauge',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: 'Sirdar Stories DK or Paintbox Yarns Cotton DK (60% Cotton, 40% Acrylic, or 100% Cotton; 50g / 140m / 153 yds): 3 (4, 5, 6, 7, 8, 9) balls Main Color (Lilac Purple or Bubblegum Pink), plus 1 ball each of Sunshine Yellow (Color A), Sky Blue (Color B), Secondary Contrast (Color C), and Bright White (Color D) for sunburst motifs and accent hem',
    gauge: '4-round Sunburst Granny Square = 3.5" x 3.5" [9 x 9 cm] with 4.0 mm hook (or 3.25" [8.25 cm] with 3.5 mm hook for smaller sizes); Skirt stitch gauge: 5 granny clusters and 9 rounds = 4" [10 cm] in cluster pattern',
    finishedSize: 'Chest: 0–6m (18" [46 cm]), 6–12m (19.5" [49.5 cm]), 1–2y (21" [53 cm]), 3–4y (23" [58.5 cm]), 5–6y (25" [63.5 cm]), 7–8y (27.5" [70 cm]), 9–10y (30" [76 cm]). Length (excluding ties): 14" to 26.5" [35.5 to 67 cm]',
    materials: [
      'DK / Light Worsted #3 cotton or cotton-blend yarn (50g / 140m per ball):',
      '  - Main Color (Lilac Purple or Bubblegum Pink): 3 (4, 5, 6, 7, 8, 9) balls (Empire bodice frame, skirt body & shoulder ties)',
      '  - Sunshine Yellow (Color A): 1 ball (Flower center eyes)',
      '  - Sky Blue (Color B): 1 ball (Round 2 puff stitches)',
      '  - Contrast Accent Pink/Lilac (Color C): 1 ball (Round 3 cluster petals)',
      '  - Bright White (Color D): 1 ball (Granny square frames, lower accent stripe & hem scallops)',
      'Crochet Hooks: 3.5 mm (US E-4) and 4.0 mm (US G-6) or size needed to meet gauge',
      'Yarn tapestry needle for joining squares and weaving ends',
      'Measuring tape and locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'mr / adj-ring', name: 'Magic Ring', meaning: 'Adjustable foundation ring worked seamlessly in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yo, draw through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'tr', name: 'Treble Crochet', meaning: 'Yarn over twice, insert hook, pull up loop, [yo, pull through 2 loops] 3 times' },
      { abbr: 'puff', name: 'Puff Stitch', meaning: '[yo, insert hook in st, yo, pull up loop to height of dc] 3 times (7 loops on hook), yo, draw through all 7 loops, ch 1 to lock' },
      { abbr: '4-dc-cl', name: '4-dc Cluster Petal', meaning: '[yo, insert hook in ch-sp, yo, pull up loop, yo, pull through 2 loops] 4 times (5 loops on hook), yo, draw through all 5 loops' },
      { abbr: 'granny-cl', name: 'Granny Cluster', meaning: '3 double crochet stitches worked into the same chain space' },
      { abbr: 'ch-sp', name: 'Chain Space', meaning: 'Space formed by chains between stitch groups' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of garment' }
    ],
    instructions: [
      {
        sectionTitle: 'Sunburst Granny Square Bodice Motifs',
        notes: 'Make 6 (6, 6, 8, 8, 8, 10) sunburst granny squares according to size. Use 3.5 mm hook for 0–6m and 4.0 mm hook for all larger sizes.',
        steps: [
          {
            stepNumber: 1,
            label: 'Round 1: Floral Center (Color A)',
            instruction: 'With Sunshine Yellow (Color A), create a magic ring, ch 3 (counts as 1st dc), work 15 dc into ring; join with sl st to top of beg ch-3. Gently pull yarn tail to close ring tightly. Fasten off Color A. (16 dc total).',
            stitchCount: '16 dc'
          },
          {
            stepNumber: 2,
            label: 'Round 2: Puff Stitch Ring (Color B)',
            instruction: 'Join Sky Blue (Color B) in any stitch between dc posts. Ch 1, *work puff stitch in st, ch 1; rep from * in each stitch around (16 puff stitches, 16 ch-1 spaces). Join with sl st to top of first puff. Fasten off Color B.',
            stitchCount: '16 puff stitches, 16 ch-1 sps'
          },
          {
            stepNumber: 3,
            label: 'Round 3: 4-dc Cluster Petals (Color C)',
            instruction: 'Join Contrast Pink/Lilac (Color C) in any ch-1 space. Ch 2, work 4-dc cluster in same sp, ch 2, *4-dc cluster in next ch-1 sp, ch 2; rep from * in each ch-1 space around. Join with sl st to top of first cluster. Fasten off Color C.',
            stitchCount: '16 cluster petals, 16 ch-2 sps'
          },
          {
            stepNumber: 4,
            label: 'Round 4: Squaring the Circle (Color D or Main Color)',
            instruction: 'Join Bright White (or Main Color) in any ch-2 space. Corner: ch 4 (counts as tr), 1 tr, ch 2, 2 tr in same space. *Along side: [3 dc in next ch-2 sp, 3 hdc in next ch-2 sp, 3 dc in next ch-2 sp]. Next Corner: (2 tr, ch 2, 2 tr) in next sp; rep from * 2 more times, then work side stitches along 4th edge; join with sl st to 4th ch of beg ch-4. Fasten off and wet block squares flat.',
            stitchCount: '4 corners (2 tr, ch 2, 2 tr) + 12 side 3-st groups'
          }
        ]
      },
      {
        sectionTitle: 'Bodice Band Assembly & Neckline Edging',
        notes: 'The squares form the empire-waist bodice band around the child’s chest.',
        steps: [
          {
            stepNumber: 5,
            label: 'Assembling the Bodice Ring',
            instruction: 'Lay the completed sunburst squares in a horizontal line with Right Sides facing up (3 front, 3 back for smaller sizes; 4 front, 4 back for mid sizes). Align corner spaces and matching stitches. Using a tapestry needle with Main Color (or a crochet hook working flat slip stitches through back loops only), join adjacent squares together into a continuous strip. Finally, join the two outer ends together to form a circular bodice ring.',
            stitchCount: 'Circular 6 (6, 6, 8, 8, 8, 10)-square bodice ring'
          },
          {
            stepNumber: 6,
            label: 'Top Bodice & Armhole Edging',
            instruction: 'With RS facing, join Main Color at a side seam along the top edge of the bodice band. Round 1: Ch 1, work 1 sc in each stitch and 1 sc in each joined corner seam around the entire upper perimeter. Join with sl st to first sc. Round 2: Ch 1, sc in each st around; join with sl st. Fasten off.',
            stitchCount: 'Neat, non-curling top neckline edge'
          }
        ]
      },
      {
        sectionTitle: 'A-Line Granny Cluster Flared Skirt',
        notes: 'Worked directly into the bottom edge of the bodice ring in continuous rounds, widening gently into an A-line sundress skirt.',
        steps: [
          {
            stepNumber: 7,
            label: 'Skirt Foundation Round 1',
            instruction: 'Turn bodice upside down with RS facing out. Join Main Color with sl st in any space between squares along the lower edge. Ch 3 (counts as dc), 2 dc in same space (first granny cluster), ch 1. *Work 3 dc in next space, ch 1; rep from * across bottom edge of all squares, working [3 dc, ch 1, 3 dc] in every corner space to initiate the A-line flare. Join with sl st to top of beg ch-3.',
            stitchCount: 'Granny cluster skirt base'
          },
          {
            stepNumber: 8,
            label: 'Skirt Body Rounds (Main Color)',
            instruction: 'Sl st into first ch-1 space, ch 3, 2 dc in same sp, ch 1, *3 dc in next ch-1 sp, ch 1; rep from * around; join with sl st to top of beg ch-3. Repeat for 12 (14, 18, 22, 26, 30, 34) rounds total in Main Color until skirt reaches approx. 1.5" [4 cm] above desired hemline. (To customize length or add flare, work increase clusters [3 dc, ch 1, 3 dc] every 5th round along side edges).',
            stitchCount: 'Continuous flowing granny clusters'
          },
          {
            stepNumber: 9,
            label: 'Contrast Accent Stripe (Color D - White)',
            instruction: 'Fasten off Main Color. Join Bright White in any ch-1 space. Ch 3, 2 dc in same sp, ch 1, *3 dc in next ch-1 sp, ch 1; rep from * around; join with sl st to top of beg ch-3. Fasten off Bright White.',
            stitchCount: '1 crisp white contrast cluster row'
          },
          {
            stepNumber: 10,
            label: 'Lower Hemline & Scalloped Shell Trim',
            instruction: 'Rejoin Main Color in any ch-1 space. Round 1: Ch 3, 2 dc in same sp, ch 1, *3 dc in next ch-1 sp, ch 1; rep around; join with sl st to top of beg ch-3. Round 2 (Scallop Shell Edge): Ch 1, *sc in first st, skip 1 st, 5 dc in next st (shell), skip 1 st, sl st in next st; rep from * around the entire lower hem. Join with sl st to first sc, fasten off, and weave in ends.',
            stitchCount: 'Delicate wavy scallop hem'
          }
        ]
      },
      {
        sectionTitle: 'Adjustable Bow Tie Shoulder Straps',
        notes: 'Four tie cords (two front, two back) allow customizable fit and tie into dainty bows at each shoulder.',
        steps: [
          {
            stepNumber: 11,
            label: 'Crocheting the Shoulder Ties (Make 4)',
            instruction: 'Lay dress flat. Mark the inner and outer seam points of the center front square (and corresponding points on back square) for strap placement. Join Main Color with sl st at marked front position along top edge. Ch 45 (50, 55, 60, 65, 70, 75) for a sturdy tie cord (approx. 9"–12" [23–30 cm] long). Sl st in 2nd ch from hook and in each chain back to bodice edge, sl st into bodice to anchor securely. Fasten off. Repeat for the remaining 3 strap locations (1 front, 2 back). Tie front and back cords together into sweet shoulder bows.',
            stitchCount: '4 secure shoulder tie straps'
          }
        ]
      }
    ],
    image: '/images/delightful_days_sunburst_dress.jpg',
    galleryImages: [
      '/images/delightful_days_sunburst_dress.jpg',
      '/images/delightful_days_sunburst_dress_bodice_detail.jpg',
      '/images/delightful_days_sunburst_dress_skirt_detail.jpg'
    ],
    featured: true,
    trending: true,
    seasonal: 'summer',
    rating: 4.99,
    reviewCount: 462,
    pdfPageCount: 8,
    pdfUrl: '/patterns/delightful_days_sunburst_dress.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-lovable-loops-fairy-dress',
    slug: 'lovable-loops-rainbow-fairy-dress',
    title: 'Lovable Loops Rainbow Twirl Fairy Dress',
    category: 'baby-crochet',
    subcategory: 'Baby Clothes',
    description: 'A magical fairy-tale sundress for baby & toddler featuring a fitted turquoise bodice, fluttery yellow ruffle sleeves, and a full-twirl rainbow striped skirt with scalloped hem.',
    fullDescription: 'Bring storybook magic to life with the Lovable Loops Rainbow Twirl Fairy Dress (designed by Melissa Hassler). Worked seamlessly from the top down, this vibrant dress features an easy double-crochet scoop-neck bodice in bright ocean turquoise, trimmed with sunshine yellow flutter ruffles at the armholes and neckline. The high-spin circle skirt expands into playful undulating waves with joyful carnival stripes in sunshine yellow, bubblegum pink, sweet lavender, and turquoise, finished with delicate lavender scallop shells along the hemline. Perfect for birthday parties, fairy dress-up, summer garden outings, and milestone portraits. Sized across 5 infant and toddler sizes: 0–3 months, 3–6 months, 6–12 months, 12–18 months, and 18–24 months / 2T.',
    isPremium: false,
    difficulty: 'Intermediate',
    estimatedTime: '6 - 9 hours',
    hookSize: '5.5 mm (US I-9) or size needed to obtain gauge',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'Worsted weight #4 acrylic or cotton-blend yarn (e.g. Red Heart Super Saver, Caron Simply Soft, or Lion Brand Basic Stitch): 1 skein Ocean Teal (Color A), 1 skein Sunshine Yellow (Color B), 1 skein Hot Pink (Color C), and 1 skein Lavender / Lilac (Color D)',
    gauge: '15 dc and 11 rows = 4" x 4" [10 x 10 cm] using 5.5 mm (US I-9) hook',
    finishedSize: 'Chest: 0–3 mos (16" [40.5 cm]), 3–6 mos (17" [43 cm]), 6–12 mos (18" [45.5 cm]), 12–18 mos (19.5" [49.5 cm]), 18–24 mos (21" [53 cm]). Total Length: 12" to 17.5" [30.5 to 44.5 cm]',
    materials: [
      'Worsted weight #4 yarn in 4 joyful shades:',
      '  - Ocean Teal (Color A): approx. 140–220 yards (Bodice & skirt stripes)',
      '  - Sunshine Yellow (Color B): approx. 70–100 yards (Neckline, sleeve ruffles & skirt stripes)',
      '  - Bubblegum / Hot Pink (Color C): approx. 50–80 yards (Skirt stripes)',
      '  - Lavender Lilac (Color D): approx. 60–90 yards (Skirt stripes & scalloped shell hem)',
      'Crochet Hook: 5.5 mm [US I-9] or size needed to obtain gauge',
      'Yarn tapestry needle for weaving ends',
      'Tape measure and locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yo, draw through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'V-st', name: 'V-Stitch', meaning: 'Work (dc, ch 1, dc) into the same designated stitch or space' },
      { abbr: 'shell', name: 'Scallop Shell', meaning: '5 dc worked into the same stitch to create a rounded scallop shell' },
      { abbr: 'st / sts', name: 'Stitch / Stitches', meaning: 'Standard stitch count units' },
      { abbr: 'Rnd / Rnds', name: 'Round / Rounds', meaning: 'Joined rounds worked in circles' },
      { abbr: 'sk', name: 'Skip', meaning: 'Skip indicated stitch or chain' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of fabric' }
    ],
    instructions: [
      {
        sectionTitle: 'Top-Down Bodice & Armhole Division (Color A - Teal)',
        notes: 'The bodice is worked in joined rounds from the neckline downwards. Ch 2 at start of round counts as first double crochet.',
        steps: [
          {
            stepNumber: 1,
            label: 'Rounds 1–4: Neckline Foundation & Yoke',
            instruction: 'With Ocean Teal (Color A), ch 48 (52, 56, 60, 64), join with sl st to first ch to form a loop. Rnd 1: Ch 2, dc in each ch around; join with sl st to top of beg ch-2 (48 [52, 56, 60, 64] dc). Rnds 2–4: Ch 2, dc in each st around, working 4 evenly spaced increases per round to expand the shoulder yoke smoothly; join (60 [64, 72, 76, 80] dc).',
            stitchCount: '60 (64, 72, 76, 80) dc'
          },
          {
            stepNumber: 2,
            label: 'Round 5: Armhole Division',
            instruction: 'Ch 2, dc across 18 (19, 21, 22, 23) front chest sts, skip 12 (13, 15, 16, 17) armhole sts, ch 2 for underarm bridge, dc across 18 (19, 21, 22, 23) back sts, skip 12 (13, 15, 16, 17) armhole sts, ch 2 for underarm bridge; join with sl st to first dc.',
            stitchCount: 'Sleeves separated, chest cylinder created'
          },
          {
            stepNumber: 3,
            label: 'Rounds 6–10: Bodice Waist Extension',
            instruction: 'Rnds 6–10 (12, 14, 16, 18): Ch 2, dc in each dc and in each underarm chain around (40 [42, 46, 48, 50] dc). Work straight and even until the solid teal bodice reaches the natural waistline. Fasten off Color A.',
            stitchCount: '40 (42, 46, 48, 50) dc'
          }
        ]
      },
      {
        sectionTitle: 'Twirly Flared Rainbow Circle Skirt',
        notes: 'The skirt expands rapidly into a high-spin flared circle skirt with colorful 2-round stripes.',
        steps: [
          {
            stepNumber: 4,
            label: 'Skirt Flare Setup (Color B - Sunshine Yellow)',
            instruction: 'Join Sunshine Yellow (Color B) in any waist stitch. Rnd 1 (Double Increase Flare): Ch 2, work 2 dc in each stitch around; join with sl st to first dc (80 [84, 92, 96, 100] dc). The doubled count forms instant ruffled pleats.',
            stitchCount: '80 (84, 92, 96, 100) dc'
          },
          {
            stepNumber: 5,
            label: 'V-Stitch Expansion (Color B)',
            instruction: 'Rnd 2: Ch 3, dc in same st (counts as first V-st), *skip 1 st, V-st (dc, ch 1, dc) in next st; rep from * around; join with sl st to 2nd ch of beg ch-3. Fasten off Color B.',
            stitchCount: 'Flared V-stitch foundation'
          },
          {
            stepNumber: 6,
            label: 'Rainbow Striping Sequence (Colors C, D, A, B)',
            instruction: 'Work in alternating 2-round stripes: Rnds 3–4: Hot Pink (Color C) - V-st in each ch-1 space around. Rnds 5–6: Lavender (Color D) - V-st in each space around. Rnds 7–8: Ocean Teal (Color A) - V-st in each space around. Rnds 9–10: Sunshine Yellow (Color B). Continue alternating sequence for 12 (14, 16, 18, 20) rounds total until skirt hangs comfortably just above baby’s knees.',
            stitchCount: 'Joyful horizontal rainbow stripes'
          },
          {
            stepNumber: 7,
            label: 'Scalloped Shell Hemline (Color D - Lavender)',
            instruction: 'Join Lavender (Color D) in any space along the bottom hemline. Round 1: Ch 1, *sc in first st, skip 1 st, 5 dc in next st (shell), skip 1 st, sl st in next st; rep from * around the wide circle perimeter. Join with sl st to first sc. Fasten off and weave in all stripe ends on WS.',
            stitchCount: 'Delicate wavy scallop hem'
          }
        ]
      },
      {
        sectionTitle: 'Ruffled Flutter Sleeves & Neckline Trim (Color B)',
        notes: 'Fairy-wing armhole ruffles and a delicate scoop collar complete the look.',
        steps: [
          {
            stepNumber: 8,
            label: 'Flutter Sleeve Ruffles (Both Armholes)',
            instruction: 'Join Sunshine Yellow (Color B) at the bottom underarm of either sleeve. Round 1: Ch 1, work sc evenly around armhole edge; join. Round 2 (Ruffle Shells): *Sc in next st, skip 1 st, 4 dc in next st, skip 1 st; rep from * around entire armhole to create whimsical fairy ruffles. Join with sl st, fasten off. Repeat for the other armhole.',
            stitchCount: '2 flutter wing sleeve ruffles'
          },
          {
            stepNumber: 9,
            label: 'Scoop Neckline Scallop Edging',
            instruction: 'Join Sunshine Yellow (Color B) at the back neckline seam. Work 1 round of *sc, ch 2, sc in same st, skip 1 st; rep from * around for a delicate picot scoop collar. Fasten off and weave in all yarn ends neatly with a tapestry needle.',
            stitchCount: 'Finished fairy sundress'
          }
        ]
      }
    ],
    image: '/images/lovable_loops_fairy_dress.jpg',
    galleryImages: [
      '/images/lovable_loops_fairy_dress.jpg',
      '/images/lovable_loops_fairy_dress_bodice_detail.jpg',
      '/images/lovable_loops_fairy_dress_skirt_detail.jpg'
    ],
    featured: true,
    trending: true,
    seasonal: 'summer',
    rating: 4.99,
    reviewCount: 526,
    pdfPageCount: 7,
    pdfUrl: '/patterns/lovable_loops_fairy_dress.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-bernat-saturn-baby-pullover',
    slug: 'bernat-crochet-saturn-baby-pullover',
    title: 'Saturn Space Baby Raglan Pullover',
    category: 'baby-crochet',
    subcategory: 'Baby Clothes',
    description: 'An out-of-this-world seamless top-down raglan sweater in teal with retro striped cuffs and a 3D yellow Saturn appliqué with embroidered rings and stars.',
    fullDescription: 'Launch baby’s style into the cosmos with the Crochet Saturn Baby Pullover (Bernat® Bundle Up™ BRC0229-030513M). Worked top-down in one seamless piece from the neckband down, this raglan pullover features an easy-to-slip-on striped neckline, raglan yoke V-stitch increases, and a relaxed cozy fit in velvety-soft Brook teal. Color-blocked retro athletic stripes accent the cuffs and hem, while a bright yellow Saturn planet appliqué with embroidered multi-tone orbital rings and twinkle stars brings whimsical wonder to the chest. Sized for 6, 12, 18, and 24 months.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '8 - 12 hours',
    hookSize: '5.0 mm (US H/8) & 6.0 mm (US J/10)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'Bernat® Bundle Up™ (4.9 oz/140 g; 267 yds/244 m): 2 (2, 3, 3) balls Main Color (MC) Brook (74012), 1 ball each of Contrast A Cloud White (74028), Contrast B Dove (74022), Contrast C Duckling (74019), and Contrast D Posy (74023)',
    gauge: '16 sc and 17 rows = 4" [10 cm] using 5.0 mm (US H/8) hook',
    finishedSize: 'Chest: 6 mos (19½" [49.5 cm]), 12 mos (21½" [54.5 cm]), 18 mos (23½" [59.5 cm]), 24 mos (25½" [65 cm])',
    materials: [
      'Bernat® Bundle Up™ Worsted Medium #4 yarn:',
      '  - Main Color (MC) Brook (74012): 2 (2, 3, 3) balls',
      '  - Contrast A Cloud White (74028): 1 ball (Stripes & planet rings)',
      '  - Contrast B Dove Grey (74022): 1 ball (Stripes & planet rings)',
      '  - Contrast C Duckling Yellow (74019): 1 ball (Saturn planet, stripes & stars)',
      '  - Contrast D Posy Coral/Pink (74023): 1 ball (Stripes & outer ring)',
      'Size U.S. H/8 [5.0 mm] crochet hook (main body, sleeves & ribbing)',
      'Size U.S. J/10 [6.0 mm] crochet hook (foundation neck chain only)',
      'Yarn tapestry needle for embroidery and weaving ends',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'V-st', name: 'V-Stitch', meaning: '(1 dc, ch 1, 1 dc) in indicated stitch or space' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'BLO', name: 'Back Loop Only', meaning: 'Work into the back loop only of indicated stitch' },
      { abbr: 'sp(s)', name: 'Space(s)', meaning: 'Space formed by chains in previous round' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Striped Neckband & Top-Down Raglan Yoke',
        notes: 'Sweater is worked top-down in one seamless piece. Foundation chain uses larger 6.0 mm hook so neckline easily slips over baby’s head without stretching.',
        steps: [
          {
            stepNumber: 1,
            label: 'Striped Neck Opening (Rounds 1–4)',
            instruction: 'With larger hook (6.0 mm / J-10) and Color A (Cloud White), ch 56 (60-64-68) loosely; join with sl st to first ch, taking care not to twist. Switch to smaller hook (5.0 mm / H-8). Rnd 1: Ch 1, 1 sc in each ch around; join B with sl st. Rnd 2: With B, working in back loops only (BLO), 1 sc in each sc around; join C. Rnd 3: With C, in BLO, 1 sc in each sc around; join D. Rnd 4: With D, in BLO, 1 sc in each sc around; join MC (Brook) and break contrast yarns.',
            stitchCount: '56 (60-64-68) sc in striped collar'
          },
          {
            stepNumber: 2,
            label: 'Raglan Yoke Increases (MC Brook)',
            instruction: 'Rnd 1: With MC, ch 3 (counts as dc), 1 dc in each of next 7 (8-9-10) sts, V-st (1 dc, ch 1, 1 dc) in next st, 1 dc in each of next 10 sts (sleeve), V-st in next st, 1 dc in each of next 16 (18-20-22) sts (front), V-st in next st, 1 dc in each of next 10 sts (sleeve), V-st in next st, 1 dc in each of last 8 (9-10-11) sts (back); join with sl st to top of ch 3. Rnd 2: Ch 3, *1 dc in each dc to ch-1 sp of next V-st, V-st in ch-1 sp; rep from * 3 times more, dc in each st to end; join. Repeat Rnd 2 for 7 (8-9-10) times more.',
            stitchCount: '124 (136-148-160) dc and 4 ch-1 sps'
          }
        ]
      },
      {
        sectionTitle: 'Dividing Sleeves & Working Sweater Body',
        notes: 'Underarm chains are added to create a comfortable, roomy fit through the chest and torso.',
        steps: [
          {
            stepNumber: 3,
            label: 'Sleeve Division Round',
            instruction: 'Ch 2, 1 hdc in each of first 17 (19-21-23) dc, 1 hdc in ch-1 sp of V-st, ch 3 for underarm, skip next 28 (30-32-34) dc for sleeve, 1 hdc in ch-1 sp of next V-st, 1 hdc in each of next 34 (38-42-46) dc, 1 hdc in ch-1 sp of next V-st, ch 3 for underarm, skip next 28 (30-32-34) dc for sleeve, 1 hdc in ch-1 sp of next V-st, 1 hdc in each of last 17 (19-21-23) hdc; join with sl st in first hdc.',
            stitchCount: '78 (86-94-102) hdc'
          },
          {
            stepNumber: 4,
            label: 'Body Rounds & Striped Hem Ribbing',
            instruction: 'Ch 2, 1 hdc in each hdc or ch around; join. Continue working even in hdc rounds until work from underarm measures 6½ (7½-8-8½)" [16.5 (19-20.5-21.5) cm]. Join Color A. Break MC. Ribbing: Rnd 1: With A, ch 1, in BLO, 1 sc in each hdc around; join B. Rnd 2: With B, in BLO, 1 sc in each sc around; join C. Rnd 3: With C, in BLO, 1 sc in each sc around; join D. Rnd 4: With D, in BLO, 1 sc in each sc around. Fasten off.',
            stitchCount: 'Sweater body & striped hem complete'
          }
        ]
      },
      {
        sectionTitle: 'Seamless Striped Sleeves (Make 2)',
        notes: 'Sleeves are picked up seamlessly from underarm and worked down in the round with retro athletic color-blocked stripes.',
        steps: [
          {
            stepNumber: 5,
            label: 'Sleeve Rounds (MC Brook)',
            instruction: 'From RS, join MC with sl st to center of underarm ch. Ch 2, 1 hdc in each ch and dc around; join with sl st to first hdc (31 [33-35-37] hdc). Work even in hdc rounds until sleeve measures 2½ (3-3-4)" [6.5 (7.5-7.5-10) cm] from dividing round.',
            stitchCount: '31 (33-35-37) hdc'
          },
          {
            stepNumber: 6,
            label: 'Retro Stripe Sequence & Cuffs',
            instruction: 'Work in back loops only: Rnds 1 & 2 in Color A (Cloud White); Rnds 3 & 4 in Color B (Dove Grey); Rnds 5 & 6 in Color C (Duckling Yellow); Rnds 7 & 8 in Color D (Posy Coral). Join MC. Work 2 rounds even in MC (1 hdc in each sc in BLO). Continue even until sleeve measures 6½ (7½-8-8½)" from underarm. Cuffs: With MC, work 3 rounds of sc in BLO around wrist. Fasten off. Repeat for second sleeve.',
            stitchCount: 'Both sleeves completed'
          }
        ]
      },
      {
        sectionTitle: 'Saturn Planet Applique & Celestial Embroidery',
        notes: 'A bright yellow circular planet adorned with 4-color chain stitch rings and embroidered stars.',
        steps: [
          {
            stepNumber: 7,
            label: 'Saturn Planet Applique',
            instruction: 'With C (Duckling Yellow) and smaller hook, ch 2. Rnd 1: 8 sc in 2nd ch from hook; join. Rnd 2: Ch 1, 2 sc in each sc around; join (16 sc). Rnd 3: Ch 1, (1 sc in next st, 2 sc in next st) 8 times; join (24 sc). Rnd 4: Ch 1, (sc in next 2 sts, 2 sc in next st) 8 times; join (32 sc). Rnd 5: Ch 1, (sc in next 3 sts, 2 sc in next st) 8 times; join (40 sc). Rnd 6: Ch 1, (sc in next 2, 2 sc in next, sc in next 2) 8 times; join (48 sc). Rnd 7: Ch 1, (sc in next 5 sts, 2 sc in next st) 8 times; join (56 sc). Fasten off leaving long tail. Sew centered onto chest.',
            stitchCount: '56 sc (sculpted planet circle)'
          },
          {
            stepNumber: 8,
            label: 'Embroidering Planetary Rings & Twinkle Stars',
            instruction: 'Using 2 strands of yarn and chain stitch, embroider Saturn’s rings across the planet in sequence: Cloud White (A), Dove Grey (B), Brook Teal (MC), and Posy Coral (D). With single strand of Duckling Yellow (C), embroider 4-point twinkle stars randomly across the chest using straight stitches. Weave in all ends.',
            stitchCount: 'Hand-embroidered cosmic detailing'
          }
        ]
      }
    ],
    image: '/images/bernat_crochet_saturn_baby_pullover.jpg',
    galleryImages: [
      '/images/bernat_crochet_saturn_baby_pullover.jpg',
      '/images/bernat_crochet_saturn_baby_pullover_planet_detail.jpg',
      '/images/bernat_crochet_saturn_baby_pullover_cuff_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 382,
    pdfPageCount: 3,
    pdfUrl: '/patterns/bernat_crochet_saturn_baby_pullover.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-bernat-everyday-bib-booties',
    slug: 'bernat-everyday-baby-bib-and-booties-set',
    title: 'Everyday Pastel Baby Bib & Booties Set',
    category: 'baby-crochet',
    subcategory: 'Baby Clothes',
    description: 'A charming 7-day rainbow set of absorbent pure-cotton bibs with picot trims and embroidered days of the week, plus matching folded-cuff ribbed baby booties.',
    fullDescription: 'Treat baby to handcrafted daily luxury with the Everyday Bib & Booties Set (Bernat® Handicrafter Cotton BRC0238-006013M). Crocheted from ultra-soft, 100% natural breathable cotton, this classic set features curved contoured bibs trimmed in delicate picot scallops with button closures, paired with matching two-tone baby booties with stretchy folded-down ribbed cuffs. Create a complete 7-day rainbow wardrobe—from Sunday lavender to Saturday mint—with embroidered chain-stitch lettering for the ultimate heartfelt baby shower gift.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '4 - 6 hours per set',
    hookSize: '4.0 mm (US G/6)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'Bernat® Handicrafter Cotton (50 g / 1.75 oz; 73 m / 80 yds): 2 balls Main Color (MC - Lavender, Pastel Pink, Mint, Sky Blue, Buttercup, Peach, etc.) and 1 ball Contrast A (White) per set',
    gauge: '14 sc and 16 rows = 4 inches [10 cm] using 4.0 mm (US G/6) hook',
    finishedSize: 'Bib: Approx. 8" x 10" [20.5 x 25.5 cm]; Booties: Fits 0–6 months (6¼" [16 cm] cuff circumference)',
    materials: [
      'Bernat® Handicrafter Cotton 100% Natural Cotton yarn:',
      '  - Main Color (MC - Pastel hue of choice): 2 balls (50g / 80 yds each)',
      '  - Contrast A (White): 1 ball (for trims, foot sole, and embroidery)',
      'Size 4.0 mm (U.S. G/6) crochet hook or size needed to obtain gauge',
      '1 small button (approx. ½" / 12mm) for back neck closure',
      'Yarn tapestry needle for embroidery and seaming',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'sc2tog', name: 'Single Crochet 2 Together', meaning: '[Insert hook in next st, yo, pull up loop] twice, yo, draw through 3 loops (1 st decreased)' },
      { abbr: 'picot', name: 'Picot Stitch', meaning: 'Ch 3, sl st in first ch of chain-3' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'BLO', name: 'Back Loop Only', meaning: 'Work into the back loop only of indicated stitch' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Contoured Everyday Bib',
        notes: 'Bib is worked in pure absorbent cotton from the bottom up, then divided for neck opening and finished with a delicate picot scallop border.',
        steps: [
          {
            stepNumber: 1,
            label: 'Bib Body Foundation & Increases (Rows 1–9)',
            instruction: 'With MC, ch 20. Row 1 (RS): 1 sc in 2nd ch from hook, 1 sc in each ch across, turn (19 sts). Row 2: Ch 1, 2 sc in first st, 1 sc in each st to last st, 2 sc in last st, turn (21 sts). Row 3: Sc in each st across, turn. Rows 4–9: Rep last 2 rows 3 times more (27 sts). Continue working even in sc until work measures 6½ inches [16.5 cm] from beg, ending with RS facing.',
            stitchCount: '27 sc'
          },
          {
            stepNumber: 2,
            label: 'Neck Shaping (First Shoulder & Neckband)',
            instruction: 'Row 1 (RS): Ch 1, 1 sc in each of first 6 sts, sc2tog over next 2 sts, turn; leave remaining sts unworked. Row 2: Ch 1, sc2tog over first 2 sts, 1 sc in each st to end, turn. Row 3: Ch 1, 1 sc in each st to last 2 sts, sc2tog, turn (5 sts). Work 10 rows even in sc. Next row (WS): Ch 1, 2 sc in first st, sc to last 2 sts, sc2tog, turn. Next row: Ch 1, sc2tog, 1 sc in each st to last st, 2 sc in last st, turn. Rep last 2 rows twice more. Fasten off.',
            stitchCount: 'First neckband strap finished'
          },
          {
            stepNumber: 3,
            label: 'Neck Shaping (Second Shoulder & Neckband)',
            instruction: 'With RS facing, skip next 11 center neck sts. Join MC with sl st to next st. Ch 1, sc2tog over this st and next st, 1 sc in each st to end, turn. Work to correspond to first side, reversing all shaping. Fasten off.',
            stitchCount: 'Both neckband straps completed'
          },
          {
            stepNumber: 4,
            label: 'Picot Scallop Edging & Button Loop',
            instruction: 'Join Contrast A (White) with sl st to top left corner of neck edge. Ch 1, work 1 row of sc evenly around all outer and inner edges; join with sl st to first sc. Next round (outer edge only): Ch 1, *1 sc in each of next 3 sts, ch 3, sl st in first ch (picot made); rep from * to opposite neck corner. Fasten off. With Contrast A, chain a button loop at back neck edge. Sew button on opposite tab.',
            stitchCount: 'Picot scalloped perimeter'
          },
          {
            stepNumber: 5,
            label: 'Days of the Week Embroidery',
            instruction: 'Split Contrast A yarn into 2 plies. Using a tapestry needle, embroider the day of the week ("Sunday", "Monday", "Tuesday", etc.) and optional heart onto the lower bib in delicate chain stitch.',
            stitchCount: 'Custom hand-embroidered bib'
          }
        ]
      },
      {
        sectionTitle: 'Two-Tone Folded-Cuff Baby Booties (Make 2)',
        notes: 'Booties feature a flexible ribbed cuff in back loops, a sculpted instep, and a seamless gathered sole that stays comfortably on tiny feet.',
        steps: [
          {
            stepNumber: 6,
            label: 'Ribbed Fold-Down Cuff',
            instruction: 'With MC, ch 16. Row 1 (RS): 1 sc in 2nd ch from hook, 1 sc in each ch to end, turn (15 sts). Row 2: Working into back loops only (BLO) for ribbing, ch 1, 1 sc in each st across, turn. Rep Row 2 until cuff measures 6¼ inches [16 cm] slightly stretched. Do not fasten off.',
            stitchCount: 'Ribbed cuff completed'
          },
          {
            stepNumber: 7,
            label: 'Cuff Edging & Instep Flap',
            instruction: 'Row 1 (RS): Ch 1, work 23 sc evenly across long edge of cuff. Join Contrast A, turn. Row 2: With A, ch 1, 1 sc in each st to end. Fasten off A. Instep: With RS facing, miss first 7 sts. Join A with sl st to next st. Ch 1, 1 sc in same sp, 1 sc in each of next 8 sts, turn (9 sts). Rows 2–4: Ch 1, 1 sc in each st to end, turn. Row 5: Ch 1, sc2tog, 1 sc in each of next 5 sts, sc2tog, turn (7 sts). Row 6: Ch 1, sc2tog, 1 sc in each of next 3 sts, sc2tog, turn (5 sts). Fasten off.',
            stitchCount: 'Instep flap shaped'
          },
          {
            stepNumber: 8,
            label: 'Foot Perimeter Pickup & Rounds',
            instruction: 'Sew center back seam of cuff. With RS facing, join A with sl st at center back. Ch 1, 1 sc in each of next 7 sts, work 5 sc down side of instep, 3 sc in corner, 3 sc across end of instep, 3 sc in next corner, 5 sc along other side of instep, 1 sc in each of next 7 sts; join with sl st (33 sts). Work 2 rounds even in sc. Join MC at end of 2nd round.',
            stitchCount: '33 sts'
          },
          {
            stepNumber: 9,
            label: 'Sole Decreases & Assembly',
            instruction: 'Next rnd: With MC, working in back loops only, 1 sc in each st around; join. Next rnd: Ch 1, sc2tog, sc in next 12 sts, sc2tog, sc in next st, sc2tog, sc in next 12 sts, sc2tog; join (29 sts). Next rnd: Ch 1, sc2tog, sc in next 10 sts, sc2tog, sc in next st, sc2tog, sc in next 10 sts, sc2tog; join (25 sts). Next rnd: Ch 1, sc2tog, sc in next 8 sts, sc2tog, sc in next st, sc2tog, sc in next 8 sts, sc2tog; join (21 sts). Fasten off leaving tail. Turn bootie inside out, whipstitch center foot seam, and fold down cuff.',
            stitchCount: 'Pair of booties completed'
          }
        ]
      }
    ],
    image: '/images/bernat_everyday_bib_booties_set.jpg',
    galleryImages: [
      '/images/bernat_everyday_bib_booties_set.jpg',
      '/images/bernat_everyday_bib_booties_bib_detail.jpg',
      '/images/bernat_everyday_bib_booties_booties_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 358,
    pdfPageCount: 1,
    pdfUrl: '/patterns/bernat_everyday_bib_and_booties_set.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-maisie-ruth-teddy-bear-rattle-teether',
    slug: 'teddy-bear-baby-rattle-wooden-teether',
    title: 'Teddy Bear Baby Rattle & Wooden Teether',
    category: 'baby-crochet',
    subcategory: 'Baby Toys',
    description: 'An heirloom amigurumi teddy bear rattle with sweet embroidered facial features, a ruffled cornflower blue collar, and a smooth natural beechwood teething ring.',
    fullDescription: 'The Teddy Bear Baby Rattle & Teether (designed by Amanda at Maisie and Ruth) is a beloved, timeless heirloom nursery toy crafted for tiny hands and soothing sore gums. Crocheted in durable, hypoallergenic 100% cotton yarn (Sport / 4-ply weight), this design features an amigurumi teddy bear head with an enclosed jingle rattle insert, a round white muzzle, curved teddy ears, 100% baby-safe hand-embroidered sleepy eyes and nose, and a whimsical ruffled collar. The bear head mounts securely onto a crocheted sleeve that wraps around an untreated, organic natural beechwood teething ring (approx. 70 mm / 2.75" outer diameter). Quick to make in under 3 hours, it makes a cherished baby shower gift, newborn photo prop, or keepsake nursery accessory.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '2 - 3 hours',
    hookSize: '2.5 mm (US B/1) or 3.0 mm (US C/2) for firm amigurumi tension',
    yarnWeight: 'Sport (#2) or DK (#3) 100% Cotton',
    yarnDetails: 'Hobbii Rainbow Cotton 8/4 or Paintbox Yarns Cotton 4-Ply / DK (100% Cotton; 50g / 186 yds / 170m): 1 ball Sand Beige (Color A - Head, ears, ring cover), 1 small ball Bright White (Color B - Muzzle), 1 small ball Cornflower Blue (Color C - Ruffled collar), and small length of Black (Color D - Embroidered eyes & nose)',
    gauge: '24 sc x 26 rounds = 4" x 4" [10 x 10 cm] using 2.5 mm or 3.0 mm hook (tension should be tight so polyfill stuffing does not show through stitches)',
    finishedSize: 'Approx. 5.5" to 6" [14 to 15 cm] total height including wooden ring; Head measures approx. 2.75" [7 cm] diameter; Wooden ring measures 70 mm [2.75"] outer diameter',
    materials: [
      '100% Cotton Sport / 4-ply weight yarn (approx. 50g per ball):',
      '  - Sand Beige (Color A): approx. 25g (Bear head, curved ears, ring sleeve)',
      '  - Soft White (Color B): approx. 5g (Snout / muzzle)',
      '  - Cornflower Blue (Color C): approx. 8g (Ruffled collar)',
      '  - Pure Black (Color D): approx. 1 yard (Baby-safe embroidered eyes & nose)',
      'Crochet Hook: 2.5 mm or 3.0 mm (or size needed for firm, tight amigurumi tension)',
      'Natural untreated smooth beechwood teething ring: 70 mm (2.75") outer diameter',
      'Plastic safety rattle insert / rattle bell (approx. 24–28 mm diameter)',
      'Hypoallergenic polyester polyfill stuffing',
      'Yarn tapestry needle, dressmaker pins, and locking stitch marker'
    ],
    abbreviations: [
      { abbr: 'mr / adj-ring', name: 'Magic Ring', meaning: 'Adjustable loop worked seamlessly in continuous spirals' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'inc', name: 'Single Crochet Increase', meaning: 'Work 2 single crochet stitches into the same stitch' },
      { abbr: 'inv-dec', name: 'Invisible Decrease', meaning: 'Insert hook through front loops of next 2 stitches, yo, pull through, yo, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yo, draw through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'st / sts', name: 'Stitch / Stitches', meaning: 'Standard stitch count units' },
      { abbr: 'Rnd / Rnds', name: 'Round / Rounds', meaning: 'Spiral rounds worked without joining' }
    ],
    instructions: [
      {
        sectionTitle: 'Amigurumi Bear Head (Color A)',
        notes: 'Worked in continuous spiral rounds without joining. Use a stitch marker to indicate the first stitch of each round.',
        steps: [
          {
            stepNumber: 1,
            label: 'Rounds 1–6: Crown & Radial Increases',
            instruction: 'With Sand Beige (Color A), make a magic ring. Rnd 1: 6 sc in ring (6). Rnd 2: 2 sc in each st around (12). Rnd 3: *sc in next st, inc in next st; rep from * around (18). Rnd 4: *sc in next 2 sts, inc in next st; rep around (24). Rnd 5: *sc in next 3 sts, inc in next st; rep around (30). Rnd 6: *sc in next 4 sts, inc in next st; rep around (36).',
            stitchCount: '36 sc'
          },
          {
            stepNumber: 2,
            label: 'Rounds 7–15: Head Body & Rattle Insertion',
            instruction: 'Rnds 7–14: Sc in each st around (36 sc per round). Insert plastic rattle disc/ball into the center of the head, and pack firmly all around with hypoallergenic polyfill stuffing. Rnd 15: *sc in next 4 sts, inv-dec in next 2 sts; rep from * around (30).',
            stitchCount: '30 sc (rattle enclosed)'
          },
          {
            stepNumber: 3,
            label: 'Rounds 16–18: Head Closure & Taper',
            instruction: 'Rnd 16: *sc in next 3 sts, inv-dec; rep around (24). Top up stuffing firmly around sides. Rnd 17: *sc in next 2 sts, inv-dec; rep around (18). Rnd 18: *sc in next st, inv-dec; rep around (12). Fasten off leaving a 12" tail. Weave tail through front loops of remaining 12 sts, cinch closed tightly, knot, and weave end.',
            stitchCount: '12 sc (firm stuffed dome)'
          }
        ]
      },
      {
        sectionTitle: 'Muzzle, Ears & Baby-Safe Facial Embroidery',
        notes: 'All facial elements are securely hand-embroidered with cotton yarn to ensure complete infant safety (no plastic safety eyes).',
        steps: [
          {
            stepNumber: 4,
            label: 'White Snout / Muzzle (Color B)',
            instruction: 'With Soft White (Color B), magic ring. Rnd 1: 6 sc in ring (6). Rnd 2: 2 sc in each st around (12). Rnd 3: *sc in next st, inc in next st; rep around (18). Rnd 4: Sc in each st around (18). Sl st to next st, fasten off leaving a 10" tail for sewing. Lightly stuff muzzle.',
            stitchCount: '18 sc'
          },
          {
            stepNumber: 5,
            label: 'Curved Bear Ears (Make 2 - Color A)',
            instruction: 'With Sand Beige (Color A), magic ring. Rnd 1: 6 sc in ring (6). Rnd 2: 2 sc in each st around (12). Rnd 3: *sc in next 2 sts, inc in next st; rep around (16). Rnds 4–5: Sc in each st around (16). Flatten ear without stuffing. Sl st across opening to close. Fasten off leaving tail for sewing.',
            stitchCount: '2 cupped bear ears'
          },
          {
            stepNumber: 6,
            label: 'Facial Assembly & Embroidery',
            instruction: 'Pin muzzle to lower center front of head between Rnds 9 and 14; whipstitch securely all around with tapestry needle. Using Black yarn (Color D), embroider a smooth triangular satin-stitch nose on upper half of muzzle, with a short straight vertical stitch down to mouth. Embroider two sweet round sleepy/dot eyes 2 stitches above muzzle, spaced 6 stitches apart. Pin ears symmetrically on top sides between Rnds 4 and 8; whipstitch firmly.',
            stitchCount: 'Completed expressive bear face'
          }
        ]
      },
      {
        sectionTitle: 'Teething Ring Wooden Sleeve',
        notes: 'A tight crocheted sleeve wraps around the 70mm smooth beechwood teething ring.',
        steps: [
          {
            stepNumber: 7,
            label: 'Crocheted Ring Strip (Color A)',
            instruction: 'With Sand Beige (Color A), ch 25 (approx. 3.5" [9 cm]). Row 1: Sc in 2nd ch from hook and in each ch across, turn (24 sc). Rows 2–9: Ch 1, sc in each st across, turn (24 sc). (Strip should wrap snugly around the wooden ring’s thickness). Fasten off leaving an 18" tail for seaming.',
            stitchCount: '24 sc x 9 rows'
          },
          {
            stepNumber: 8,
            label: 'Attaching Sleeve to Wooden Ring',
            instruction: 'Wrap the crocheted rectangle snugly around the 70 mm natural beechwood teething ring. Using tapestry needle and the long tail, whipstitch the top and bottom long edges together with neat mattress stitches around the wood, pulling firmly so the sleeve fits taut without slipping. Knot securely and hide tail inside sleeve.',
            stitchCount: 'Tightly anchored wooden ring sleeve'
          }
        ]
      },
      {
        sectionTitle: 'Ruffled Elizabethan Collar & Final Assembly',
        notes: 'The ruffled collar frames the neck delightfully and hides the strong anchor joins.',
        steps: [
          {
            stepNumber: 9,
            label: 'Ruffled Collar (Color C - Cornflower Blue)',
            instruction: 'Ch 26. Row 1: 2 hdc in 2nd ch from hook and 2 hdc in each ch across, turn (50 hdc). Row 2 (Dramatic Ruffle): Ch 3 (counts as dc), 2 dc in same first st, work 3 dc in every stitch across to end (150 dc). Fasten off leaving a 10" tail.',
            stitchCount: '150 dc wavy ruffle'
          },
          {
            stepNumber: 10,
            label: 'Final Secure Mounting',
            instruction: 'Wrap the ruffled collar around the base of the teddy bear’s neck and sew the short ends together. Place the stuffed bear head firmly centered on top of the crocheted wooden ring sleeve. Using long doubled yarn, sew through both the base of the bear head and the wooden ring sleeve multiple times with strong, tight stitches all around the neck base. Ensure the connection is rock-solid and baby-safe. Weave all tails securely inside.',
            stitchCount: 'Completed heirloom baby rattle teether'
          }
        ]
      }
    ],
    image: '/images/teddy_bear_baby_rattle_teether.jpg',
    galleryImages: [
      '/images/teddy_bear_baby_rattle_teether.jpg',
      '/images/teddy_bear_baby_rattle_face_detail.jpg',
      '/images/teddy_bear_baby_rattle_collar_ring_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 489,
    pdfPageCount: 5,
    pdfUrl: '/patterns/teddy_bear_baby_rattle_teether.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-school-of-fish-blanket',
    slug: 'red-heart-school-of-fish-ripple-blanket',
    title: 'School of Fish Interactive Ripple Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A playful interactive nursery blanket featuring ocean ripple waves in Aruba Sea turquoise, framed with a rainbow border and 15 colorful swimming fish.',
    fullDescription: 'Make tummy time an ocean adventure with the School of Fish Blanket (Red Heart LW4142, designed by Jessie Rayot). Worked in 54 rows of rhythmic chevron ripple waves in cooling Aruba Sea turquoise, the blanket mimics the movement of gentle ocean currents. A multi-color rainbow border in turquoise, pink, spring green, orange, and sunshine yellow frames the perimeter, which is then adorned with 15 dimensional crocheted fish appliqués with embroidered smiling faces. Sized at 36 x 36 inches [91.5 x 91.5 cm], it is a delightful sensory blanket for counting, color learning, and cozy crib cuddles.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '12 - 16 hours',
    hookSize: '5.5 mm (US I-9)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'RED HEART® Super Saver® (7 oz/198g, 364 yds/333m): 3 skeins 505 Aruba Sea (Color A); 1 skein each 512 Turqua (Color B), 706 Perfect Pink (Color C), 672 Spring Green (Color D), 254 Pumpkin (Color E), 324 Bright Yellow (Color F), and small amount of 312 Black (Color G for embroidery)',
    gauge: '1 ripple repeat (measured from peak to peak) = 5" [12.5 cm]; 5 rows = 3" [10 cm] using 5.5 mm hook',
    finishedSize: 'Approx. 36" x 36" [91.5 x 91.5 cm]',
    materials: [
      'RED HEART® Super Saver® Worsted Medium #4 yarn:',
      '  - 505 Aruba Sea (Color A): 3 skeins (Ripple ocean background)',
      '  - 512 Turqua (Color B): 1 skein (Border round 1 & 3 fish)',
      '  - 706 Perfect Pink (Color C): 1 skein (Border round 2 & 3 fish)',
      '  - 672 Spring Green (Color D): 1 skein (Border round 3 & 3 fish)',
      '  - 254 Pumpkin (Color E): 1 skein (Border round 4 & 3 fish)',
      '  - 324 Bright Yellow (Color F): 1 skein (Border round 5 picots & 3 fish)',
      '  - 312 Black (Color G): Small amount for embroidered eyes and smiles',
      'Susan Bates® Crochet Hook: 5.5 mm [US I-9] or size needed to obtain gauge',
      'Yarn tapestry needle for embroidery and assembly',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'dc2tog', name: 'Double Crochet 2 Together', meaning: '[Yarn over, insert hook in next st, yo, pull up loop, yo, draw through 2] twice, yo, draw through 3 loops' },
      { abbr: 'picot', name: 'Picot Stitch', meaning: '(sc, ch 2, sc) in indicated stitch' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'tr', name: 'Treble (Triple) Crochet', meaning: 'Yarn over twice, insert hook, [yo, pull 2] 3 times' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'adj-ring', name: 'Adjustable Ring', meaning: 'Magic adjustable loop for working in the round' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Ocean Ripple Waves (Rows 1–54)',
        notes: 'The ocean waves are formed by alternating 2-dc peaks and 2-dc2tog valleys across 112 stitches. 54 rows total in Aruba Sea (Color A).',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Chain & Row 1 (RS)',
            instruction: 'With A, ch 115 loosely. Working in back bump, dc in 4th ch from hook (counts as first 2 dc), dc in next ch, *dc in next 5 ch, [dc2tog] twice, dc in next 5 ch, 2 dc in next 2 ch; rep from * 5 times, dc in next 5 ch, [dc2tog] twice, dc in next 5 ch, 2 dc in last ch, turn.',
            stitchCount: '112 sts (7 peaks and 7 valleys)'
          },
          {
            stepNumber: 2,
            label: 'Ripple Chevron Sequence (Rows 2–54)',
            instruction: 'Ch 3 (counts as first dc), dc in first st, *dc in next 5 sts, [dc2tog] twice, dc in next 5 sts, 2 dc in next 2 sts; rep from * 5 times, dc in next 5 sts, [dc2tog] twice, dc in next 5 sts, 2 dc in top of beginning ch, turn. Repeat Row 2 for 54 rows total. Change to Color B (Turqua) in the last stitch of Row 54.',
            stitchCount: '54 ripple rows completed'
          }
        ]
      },
      {
        sectionTitle: '5-Round Rainbow Wave Perimeter Border',
        notes: 'Each round frames the perimeter in a different vibrant shade with neat corner increases and picot waves.',
        steps: [
          {
            stepNumber: 3,
            label: 'Border Round 1 (Color B Turqua Foundation)',
            instruction: 'Ch 1, (sc, ch 2, sc) in first st, sc in next 7 sts, [sk next st, sc in next 7 sts, 2 sc in next st, sc in next 7 sts] 6 times, sk next st, sc in next 6 sts, (sc, ch 2, sc) in last st; work 2 sc in end of each row down side; across opposite side of foundation ch, work in matching symmetry, 2 sc in end of each row up other side; join with sl st to first sc and change to C.',
            stitchCount: '442 sc and 4 corner ch-2 spaces'
          },
          {
            stepNumber: 4,
            label: 'Border Rounds 2–4 (Pink, Green, and Orange Accent Bands)',
            instruction: 'Round 2 (Color C Perfect Pink): Work sc across sides and ripple curves, (sc, ch 2, sc) in each corner ch-2 space; join and change to D (448 sts). Round 3 (Color D Spring Green): Repeat perimeter sc sequence; join and change to E (454 sts). Round 4 (Color E Pumpkin): Repeat perimeter sc sequence; join and fasten off E (460 sts).',
            stitchCount: '460 sts and 4 corner ch-2 spaces'
          },
          {
            stepNumber: 5,
            label: 'Border Round 5 (Color F Bright Yellow Picots)',
            instruction: 'With top edge and RS facing, join F with sl st in first ch-2 corner sp, ch 1, (sc, [ch 2, sc] twice) in corner sp, *[sk next st, picot in next st]; rep from * to next corner sp, (sc, [ch 2, sc] twice) in corner sp; rep around all 4 sides; join with sl st to first sc. Fasten off F.',
            stitchCount: 'Bright yellow scalloped picot border'
          }
        ]
      },
      {
        sectionTitle: '15 Colorful Fish Appliques (3 Each in 5 Colors)',
        notes: 'Crochet 15 fish: 3 each in Turqua (B), Perfect Pink (C), Spring Green (D), Pumpkin (E), and Bright Yellow (F).',
        steps: [
          {
            stepNumber: 6,
            label: 'Fish Body (Rounds 1–3)',
            instruction: 'Make an adjustable ring. Round 1 (RS): Ch 3 (counts as dc), work 13 dc into ring; join with sl st in top of beg ch (14 dc). Pull tail to close ring. Round 2: Ch 4 (counts as tr), 3 tr in same st, *2 dc in next st, 2 hdc in next st, 2 sc in next 2 sts, 2 hdc in next st, 2 dc in next st,* 4 tr in next st; rep from * to * once; join with sl st (32 sts). Round 3: Ch 1, sc in same st, 2 sc in next st, sc in next 15 sts, 2 sc in next st, sc in next 14 sts; join (34 sts).',
            stitchCount: '34 sts (oval fish body)'
          },
          {
            stepNumber: 7,
            label: 'Sculpted Flared Tail & Facial Embroidery',
            instruction: 'Tail Row: Ch 4, (4 tr, dc, hdc) in first st, sl st in next 2 sts, (hdc, dc, 4 tr, ch 4, sl st) in next st. Fasten off leaving a long tail for sewing. With Black yarn (G) and tapestry needle, stitch an "x" for an eye and a curved smile on the right side of each fish.',
            stitchCount: '15 finished embroidered fish'
          }
        ]
      },
      {
        sectionTitle: 'Layout & Assembly',
        notes: 'Scatter the 15 fish swimming across the turquoise current ripples in schools or playful pairs.',
        steps: [
          {
            stepNumber: 8,
            label: 'Sewing Fish Appliques',
            instruction: 'Position the 15 colorful fish in organic swimming directions along the ripples as shown in the lifestyle photo. Using yarn tails and tapestry needle, sew each fish firmly onto the blanket surface.',
            stitchCount: '15 fish securely attached'
          },
          {
            stepNumber: 9,
            label: 'Final Finishing & Blocking',
            instruction: 'Weave in all remaining yarn tails on the wrong side. Gently steam block or lay flat to dry to relax the chevron ripples and display the swimming fish.',
            stitchCount: 'Finished heirloom blanket: 36" x 36"'
          }
        ]
      }
    ],
    image: '/images/red_heart_school_of_fish_blanket.jpg',
    galleryImages: [
      '/images/red_heart_school_of_fish_blanket.jpg',
      '/images/red_heart_school_of_fish_blanket_detail.jpg',
      '/images/red_heart_school_of_fish_blanket_baby.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.98,
    reviewCount: 276,
    pdfPageCount: 2,
    pdfUrl: '/patterns/red_heart_school_of_fish_blanket.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-caron-lite-n-bright-blanket',
    slug: 'caron-lite-n-bright-kaleidoscope-baby-blanket',
    title: 'Lite \'n Bright Kaleidoscope Baby Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'An electrifying retro mandala baby blanket featuring 48 kaleidoscopic circle-to-square motifs in watermelon, limelight green, mint blue, and grape.',
    fullDescription: 'Infuse joyful retro energy into the nursery with the Lite \'n Bright Baby Blanket (Caron Simply Soft, designed by Randy Cavaliere). Crocheted in four brilliant satin-sheen shades—Watermelon, Limelight, Blue Mint, and Grape—this blanket is built from 48 intricate mandala squares. Each square starts with a graphic spoke wheel center formed by drop front post treble crochets (dFPtr), surrounded by delicate lace arches and crisp square corners. Sized at 32 x 42 inches [81.5 x 106.5 cm], it is joined with raised inner-loop ridges and framed by a delicate picot scallop border.',
    isPremium: false,
    difficulty: 'Intermediate',
    estimatedTime: '16 - 22 hours',
    hookSize: '6.0 mm (US J-10) & 5.0 mm (US H-8)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'Caron® Simply Soft® (170g / 6 oz, 315 yds / 288m): 1 skein each of Contrast A Watermelon (9604), Contrast B Limelight (9607), Contrast C Blue Mint (9608), and Contrast D Grape (9610)',
    gauge: 'One square = 5¾" x 5¾" [14.5 x 14.5 cm] with 6.0 mm hook (approx. 5¼" [13.5 cm] assembled with 5.0 mm hook)',
    finishedSize: 'Approx. 32" x 42" [81.5 x 106.5 cm]',
    materials: [
      'Caron® Simply Soft® Worsted Medium #4 yarn (170g / 315 yds per skein):',
      '  - Contrast A Watermelon (9604): 1 skein',
      '  - Contrast B Limelight (9607): 1 skein (also used for assembly)',
      '  - Contrast C Blue Mint (9608): 1 skein (also used for border)',
      '  - Contrast D Grape (9610): 1 skein',
      'Size U.S. J-10 [6.0 mm] crochet hook (or size needed to obtain square gauge)',
      'Size U.S. H-8 [5.0 mm] crochet hook (for assembly and picot border)',
      'Yarn tapestry needle for weaving ends',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'dFPtr', name: 'Drop Front Post Treble Crochet', meaning: '[Yarn over] twice, insert hook from front to back in indicated ch-1 sp then from back to front into center ring, yo and draw loop up through ch-1 sp (yarn runs between dc sts in ring), [yo, draw through 2] 3 times' },
      { abbr: 'Picot', name: 'Picot Stitch', meaning: '(Sc, ch 2, sc in 2nd ch from hook) in indicated stitch' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sp(s)', name: 'Space(s)', meaning: 'Space formed by chains in previous round' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates the facing side of work' }
    ],
    instructions: [
      {
        sectionTitle: 'Square Motif 1 (Make 24 Total)',
        notes: 'Colorway Sequence: Round 1 (Watermelon A) → Round 2 (Limelight B) → Rounds 3 & 4 (Blue Mint C) → Rounds 5 & 6 (Grape D) → Round 7 (Watermelon A). Make 24 squares with 6.0 mm hook.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Ring & Round 1 (WS in Color A Watermelon)',
            instruction: 'With A, ch 4; join with sl st in first ch to form a center ring. Round 1 (WS): Ch 4 (counts as dc, ch 1 here and throughout), [dc in ring, ch 1] 7 times; join with sl st in 3rd ch of beg ch and change to B, turn.',
            stitchCount: '8 dc and 8 ch-sps'
          },
          {
            stepNumber: 2,
            label: 'Round 2 (Drop Front Post Trebles in Color B Limelight)',
            instruction: 'With B, ch 4, dFPtr in next ch-1 sp, ch 1, [dc in next dc, ch 1, dFPtr in next ch-1 sp, ch 1] 7 times; join with sl st in 3rd ch of beg ch and change to C, turn.',
            stitchCount: '8 dFPtr, 8 dc, 16 ch-sps (radial spoke hub)'
          },
          {
            stepNumber: 3,
            label: 'Rounds 3 & 4 (Lace Arches in Color C Blue Mint)',
            instruction: 'Round 3: With C, ch 4, sk first ch-1 sp, [sl st in next st, ch 4, sk next ch-1 sp] 15 times; join with sl st in st at base of beg ch, DO NOT TURN (16 ch-sps). Round 4: Sl st into first ch-4 sp, [ch 3, sl st in next ch-4 sp] 16 times; join with sl st in first sl st, turn. Fasten off C.',
            stitchCount: '16 ch-3 arches'
          },
          {
            stepNumber: 4,
            label: 'Rounds 5 & 6 (Dimensional Bands in Color D Grape)',
            instruction: 'Round 5: From RS, join D with sc in any ch-3 sp, ch 1, dc in next ch-4 sp of Rnd 3, ch 1, [sc in next ch-3 sp, ch 1, dc in next ch-4 sp of Rnd 3, ch 1] 15 times; join with sl st in first sc, turn (16 dc, 16 sc, 32 ch-sps). Round 6: [Ch 3, sc in 2nd ch from hook, ch 1, sk next dc, sl st in next sc] 16 times, turn (16 sc). Fasten off D.',
            stitchCount: '16 sc with picot scallop points'
          },
          {
            stepNumber: 5,
            label: 'Round 7 (Squaring the Corners in Color A Watermelon)',
            instruction: 'From RS, working in sc sts and skipping all sl sts, join A with sc in any sc, sc in same sc, ch 2, [2 sc in next sc, ch 2] twice, (dc, [ch 1, dc] 3 times) in next sc, ch 2, *[2 sc in next sc, ch 2] 3 times, (dc, [ch 1, dc] 3 times) in next sc, ch 2; rep from * around; join with sl st in first sc. Fasten off A.',
            stitchCount: 'Square 1 completed (5¾" x 5¾")'
          }
        ]
      },
      {
        sectionTitle: 'Square Motif 2 (Make 24 Total)',
        notes: 'Inverted Colorway Sequence: Round 1 (Grape D) → Round 2 (Watermelon A) → Rounds 3 & 4 (Limelight B) → Rounds 5 & 6 (Blue Mint C) → Round 7 (Grape D). Make 24 squares with 6.0 mm hook.',
        steps: [
          {
            stepNumber: 6,
            label: 'Inverted Colorway Square 2 (Rounds 1–7)',
            instruction: 'Work exactly as Square 1, substituting the designated colors: Rnd 1 with Color D (Grape); Rnd 2 with Color A (Watermelon); Rnds 3 & 4 with Color B (Limelight); Rnds 5 & 6 with Color C (Blue Mint); and Rnd 7 with Color D (Grape). Fasten off.',
            stitchCount: 'Square 2 completed (24 squares made)'
          }
        ]
      },
      {
        sectionTitle: 'Checkerboard Assembly (6 Rows x 8 Squares)',
        notes: 'Arrange 48 squares in a 6-row by 8-column grid, alternating Square 1 and Square 2 in every row and column. Use the smaller 5.0 mm (US H-8) hook and Limelight B for crisp join seams.',
        steps: [
          {
            stepNumber: 7,
            label: 'Alternating Grid Arrangement',
            instruction: 'Lay out the 48 squares into 6 rows of 8 squares each. Row 1: Sq 1, Sq 2, Sq 1, Sq 2, Sq 1, Sq 2, Sq 1, Sq 2. Row 2: Sq 2, Sq 1, Sq 2, Sq 1, Sq 2, Sq 1, Sq 2, Sq 1. Continue alternating for all 6 rows.',
            stitchCount: '48 squares positioned'
          },
          {
            stepNumber: 8,
            label: 'Raised SC Seam Assembly (with 5.0 mm hook & Color B)',
            instruction: 'Hold neighboring squares with wrong sides (WS) facing together. Using smaller hook (5.0 mm / H-8) and Limelight B, working through inner loops only, work single crochet across side edges to join squares into horizontal strips. Join vertical seams of strips together in the same manner for neat raised framing ridges.',
            stitchCount: 'Blanket body joined'
          }
        ]
      },
      {
        sectionTitle: 'Perimeter Picot Shell Border',
        notes: 'Work around outer edge with the smaller 5.0 mm (US H-8) hook and Contrast C (Blue Mint).',
        steps: [
          {
            stepNumber: 9,
            label: 'Perimeter Picot Rounds (Color C Blue Mint)',
            instruction: 'From RS with smaller hook, join C with sc in any center ch of any corner, ch 2, sc in 2nd ch from hook (picot made), *[sk 1 dc, sk next ch, picot in next dc, sk 2 ch, sc in next sc, (picot in next sc, sk 2 ch, sc in next sc) twice, picot in next sc, sk 2 ch, picot in next dc, sk 1 ch, sk next dc, picot in next ch at corner of current square**, sk join between squares, picot in center ch of corner of next square; rep from * across edge, ending at ** at the end of each edge] 4 times; join with sl st in first sc. Fasten off C.',
            stitchCount: 'Delicate picot scalloped edge completed'
          },
          {
            stepNumber: 10,
            label: 'Finishing & Light Blocking',
            instruction: 'Weave in all remaining yarn tails on the wrong side with your yarn tapestry needle. Lightly steam block or spray mist to 32 x 42 inches [81.5 x 106.5 cm] to relax the stitches and set the picot points.',
            stitchCount: 'Finished heirloom blanket: 32" x 42"'
          }
        ]
      }
    ],
    image: '/images/caron_lite_n_bright_baby_blanket.jpg',
    galleryImages: [
      '/images/caron_lite_n_bright_baby_blanket.jpg',
      '/images/caron_lite_n_bright_baby_blanket_detail.jpg',
      '/images/caron_lite_n_bright_baby_blanket_chair.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.98,
    reviewCount: 315,
    pdfPageCount: 2,
    pdfUrl: '/patterns/caron_lite_n_bright_baby_blanket.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-flower-garden-throw',
    slug: 'red-heart-flower-garden-hexagon-throw',
    title: 'Flower Garden 3D Hexagon Heirloom Throw',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A breathtaking heirloom floral afghan featuring 37 dimensional 3D flower hexagons in daffodils, roses, and violets, encircled by rippling rainbow shell borders.',
    fullDescription: 'Bring an enchanting blooming meadow into any nursery or child’s room with the Flower Garden Throw (Red Heart RHC0502-018474M, designed by Nanette M. Seale). This masterwork is constructed from 37 dimensional hexagon motifs, each blooming with layered 3D flowers—cheerful sunny daffodils, layered purple violets, sky-blue blossoms, and ruffled bubblegum and hot pink tea roses. Once whipstitched into a honeycomb layout, the entire garden is framed in 10 rounds of rippling rainbow shell stitches in lettuce green, daffodil, lilac, violet, and pinks. Measuring 55 inches [139.5 cm] across, it is an unforgettable heirloom keepsake.',
    isPremium: false,
    difficulty: 'Intermediate',
    estimatedTime: '25 - 35 hours',
    hookSize: '5.5 mm (US I-9)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'RED HEART® With Love® (Art. E400, 7 oz/198g, 370 yd/338m): 3 skeins 1601 Lettuce (B); 1 skein each 1201 Daffodil (A), 1001 White (C), 1530 Violet (D), 1538 Lilac (E), 1805 Bluebell (F), 1704 Bubble Gum (G), and 1701 Hot Pink (H)',
    gauge: '5 pattern repeats = 4” [10 cm] (one repeat = 2 dc); 1 hexagon motif = 5½” [14 cm] across; 4 rows = 4” [10 cm] in border pattern',
    finishedSize: 'Approx. 55" [139.5 cm] across widest section including border',
    materials: [
      'RED HEART® With Love® Worsted Medium #4 yarn:',
      '  - 1601 Lettuce (Color B): 3 skeins (Main foliage base & outer border)',
      '  - 1201 Daffodil (Color A): 1 skein (Center hubs & sunny petals)',
      '  - 1001 White (Color C): 1 skein (Daffodil petals & flower accents)',
      '  - 1530 Violet (Color D): 1 skein (Deep purple blossoms)',
      '  - 1538 Lilac (Color E): 1 skein (Soft purple blossoms)',
      '  - 1805 Bluebell (Color F): 1 skein (Sky blue blossoms)',
      '  - 1704 Bubble Gum (Color G): 1 skein (Pink ruffled roses)',
      '  - 1701 Hot Pink (Color H): 1 skein (Deep pink ruffled roses)',
      'Crochet Hook: 5.5 mm [US I-9] (Susan Bates) or size needed to obtain gauge',
      'Yarn needle & locking stitch marker'
    ],
    abbreviations: [
      { abbr: 'beg lg shell', name: 'Beginning Large Shell', meaning: '(Ch 3, 2 dc, ch 3, 3 dc) in indicated stitch' },
      { abbr: 'lg shell', name: 'Large Shell', meaning: '(3 dc, ch 3, 3 dc) in indicated stitch' },
      { abbr: 'beg sm shell', name: 'Beginning Small Shell', meaning: '(Ch 3, dc, ch 2, 2 dc) in indicated stitch' },
      { abbr: 'sm shell', name: 'Small Shell', meaning: '(2 dc, ch 2, 2 dc) in indicated stitch' },
      { abbr: 'dc2tog', name: 'Double Crochet 2 Together', meaning: '[Yarn over, insert hook in next st, yo, pull up loop, yo, draw through 2] twice, yo, draw through 3 loops' },
      { abbr: 'sc2tog', name: 'Single Crochet 2 Together', meaning: '[Insert hook in next st, yo, pull up loop] twice, yo, draw through 3 loops' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'BLO / FLO', name: 'Back / Front Loop Only', meaning: 'Work into the back or front loop only of indicated stitch' }
    ],
    instructions: [
      {
        sectionTitle: 'Hexagon Base Motifs (Make 37 Total)',
        notes: 'Each hexagon is worked with Daffodil (A) for the center hub and Lettuce (B) for the outer foliage shells. Front loops of Rounds 1 & 3 are left free for the 3D flower petals.',
        steps: [
          {
            stepNumber: 1,
            label: 'Center Hub (Rounds 1–3 in Color A)',
            instruction: 'With A, form an adjustable ring. Round 1 (RS): Ch 1, 6 sc in ring (6 sc). Do not turn. Move marker each rnd. Round 2: Working in back loops only, 2 sc in each st around (12 sc). Round 3: Working in back loops only, *sc in next st, 2 sc in next st; rep from * around; join in back loop of first sc (18 sc). Fasten off A.',
            stitchCount: '18 sc in BLO (front loops free)'
          },
          {
            stepNumber: 2,
            label: 'Foliage Hexagon Rounds (Rounds 4–6 in Color B)',
            instruction: 'Round 4 (RS): Working in back loops only, join B with sl st in any st, beg lg shell in same st, *sk next 2 sts, lg shell (3 dc, ch 3, 3 dc) in next st; rep from * around; join with sl st in top of beg ch, turn (6 lg shells). Round 5: Sl st in sp between shells, ch 3, 2 dc in same sp, *lg shell in ch-3 sp of next shell, 3 dc in next sp between shells; rep from * around; join, turn (6 lg shells, 18 dc). Round 6: Ch 1, sc in each st around, working 3 sc in each ch-3 corner; join with sl st (72 sc: 54 sc and six 3-sc corners). Fasten off B.',
            stitchCount: 'Hexagon base completed (5½" across)'
          }
        ]
      },
      {
        sectionTitle: '3D Sculpted Floral Blooms (37 Flowers)',
        notes: 'Work dimensional flower petals directly into the unworked front loops of Rounds 1 & 3 of the base hexagons. Refer to diagram for color placement.',
        steps: [
          {
            stepNumber: 3,
            label: 'Daffodils #1 & #2 (Make 5 of each = 10 total)',
            instruction: 'Cup: In FLO of Round 1, join A with sc, sc in same st, 2 sc in each st around (12 sc). Rnd 2: Sc in each st. Rnd 3: Sc in next st, (ch 1, sc) in each st around, ch 1; join (12 sc, 12 ch-1 sps). Fasten off. Petals #1–#6: In skipped sts of Rnd 4, work Row 1: join A (for Daffodil #1) or C White (for Daffodil #2), ch 3, 2 dc in same st, 3 dc in next st (6 dc), turn. Row 2: Ch 2, dc in next st, [dc2tog] twice (3 dc), turn. Row 3: Ch 2, sk first st, dc2tog, ch 2, sl st down ends of rows to base.',
            stitchCount: '10 finished 3D Daffodils'
          },
          {
            stepNumber: 4,
            label: 'Purple Layered Flowers #1 & #2 (Make 5 of #1, 4 of #2 = 9 total)',
            instruction: 'Purple #1: Outer Petals: In FLO of Rnd 3, join D Violet, *(ch 1, hdc, 2 dc) in same st, (2 dc, hdc, sl st) in next st, sl st in next st; rep from * around (6 petals). Inner Petals: In FLO of Rnd 1, join E Lilac, (ch 1, hdc, 2 dc, hdc, sl st) in each st around (6 inner petals). Purple #2: Work outer petals with E Lilac and inner petals with D Violet.',
            stitchCount: '9 finished 3D Violets'
          },
          {
            stepNumber: 5,
            label: 'Blue Layered Flowers #1 & #2 (Make 5 of #1, 5 of #2 = 10 total)',
            instruction: 'Outer Petals: In FLO of Rnd 3, join F Bluebell, work 6 sculpted petals (Row 1: 6 dc; Row 2: [sc2tog] 3 times; Row 3: sc across, sl st down row ends). Inner Petals: In FLO of Rnd 1, join C White (for Blue #1) or E Lilac (for Blue #2), *(ch 3, 2 dc, ch 3, sl st) in st; rep around (6 inner petals).',
            stitchCount: '10 finished 3D Bluebell Flowers'
          },
          {
            stepNumber: 6,
            label: 'Pink Layered Ruffled Roses #1 & #2 (Make 4 of each = 8 total)',
            instruction: 'Pink #1: Outer Petal Round: In FLO of Rnd 3, join G Bubble Gum, ch 3, 4 dc in same st, 5 dc in each st around; join (90 dc ruffled petal ring). Inner Petal Round: In FLO of Rnd 1, join H Hot Pink, ch 3, 4 dc in same st, 5 dc in each st around; join (30 dc ruffled center). Pink #2: Work outer petals with H Hot Pink and inner petals with G Bubble Gum.',
            stitchCount: '8 finished 3D Ruffled Roses'
          }
        ]
      },
      {
        sectionTitle: 'Honeycomb Assembly & Joining',
        notes: 'Arrange 37 hexagons according to the Honeycomb Garden Path Assembly Diagram (Purple #2 at top, Daffodil #1 at bottom).',
        steps: [
          {
            stepNumber: 7,
            label: 'Whipstitching Hexagons',
            instruction: 'Holding right sides together and working through inner loops only (top loop of lower piece and bottom loop of upper piece), whipstitch hexagons together with Lettuce B. Follow the honeycomb grid so all 37 floral motifs interlock cleanly.',
            stitchCount: '37 hexagons assembled'
          }
        ]
      },
      {
        sectionTitle: '10-Round Rippling Rainbow Shell Border',
        notes: 'A spectacular rippling frame of rainbow hues creates a gentle wave of small shells and 2-dc groups around the entire outer perimeter.',
        steps: [
          {
            stepNumber: 8,
            label: 'Border Round 1 (Lettuce B Perimeter Base)',
            instruction: 'With RS facing and working in back loops only, join B with sc in center st of 3-sc group at first outer corner, 2 sc in same st, sc in each st around working 3 sc in center st of each outer corner; join with sl st (570 sc). Fasten off B.',
            stitchCount: '570 sc'
          },
          {
            stepNumber: 9,
            label: 'Border Rounds 2–8 (Rippling Rainbow Bands)',
            instruction: 'Work small shells (2 dc, ch 2, 2 dc) and 2-dc groups in sequential rainbow stripes: Round 2 in Lettuce B (24 sm shells, 186 two-dc groups). Round 3 in Daffodil A (24 sm shells, 192 two-dc groups). Round 4 in Bubble Gum G (24 sm shells, 198 two-dc groups). Round 5 in Hot Pink H (24 sm shells, 204 two-dc groups). Round 6 in Bluebell F (24 sm shells, 210 two-dc groups). Round 7 in Lilac E (24 sm shells, 216 two-dc groups). Round 8 in Violet D (24 sm shells, 222 two-dc groups).',
            stitchCount: '7 rainbow rippling rounds'
          },
          {
            stepNumber: 10,
            label: 'Border Rounds 9 & 10 (Foliage Waves & Scallop Shell Finale)',
            instruction: 'Round 9: Join B in ch-2 sp, work sm shell, 2 dc between groups around (24 sm shells, 228 two-dc groups). Round 10: Sl st in next dc, sl st in ch-2 sp, (ch 3, 4 dc, sc) in same sp, 3 dc between sm shell and 2-dc group, *sc between 2-dc groups, 3 dc between next two 2-dc groups*; rep around working (5 dc, sc) in each sm shell; join (24 5-dc/sc groups and 126 3-dc groups). Fasten off.',
            stitchCount: 'Rippling scalloped perimeter complete'
          },
          {
            stepNumber: 11,
            label: 'Finishing & Gentle Blocking',
            instruction: 'Weave in all remaining ends on the wrong side using a yarn needle. Lightly steam block the back of the throw or gently finger-shape the 3D petals and scalloped border to full 55" (139.5 cm) width.',
            stitchCount: 'Finished heirloom throw: 55" across'
          }
        ]
      }
    ],
    image: '/images/flower_garden_throw_lifestyle.jpg',
    galleryImages: [
      '/images/flower_garden_throw_lifestyle.jpg',
      '/images/flower_garden_throw_flatlay.jpg',
      '/images/flower_garden_throw_detail.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 418,
    pdfPageCount: 5,
    pdfUrl: '/patterns/red_heart_flower_garden_throw.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-lion-brand-granny-afghan',
    slug: 'lion-brand-granny-square-baby-afghan',
    title: 'Granny Square Pastel Baby Afghan',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A kaleidoscopic pastel baby afghan featuring 30 circular lace & shell motifs worked in self-striping Chamomile yarn with a scalloped border.',
    fullDescription: 'Bring whimsical heirloom charm into the nursery with the Granny Square Baby Afghan (Lion Brand M22118 BL, designed in collaboration with Missy Marshall). Crocheted in self-striping Lion Brand Bundle of Love in #209 Chamomile, this design transforms 30 circle-in-a-square motifs into an enchanting patchwork using a seamless join-as-you-go technique. Measuring approx. 32 x 38 inches [81.5 x 96.5 cm], it combines playful lace, spike stitches, and lush 5-dc shells framed by a double scalloped border.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '14 - 18 hours',
    hookSize: '6.0 mm (US J-10)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'LION BRAND® BUNDLE OF LOVE (Art. #149, 100% Acrylic, 11 oz/312g, 688 yd/629m): 2 balls #209 Chamomile',
    gauge: 'Rnds 1-3 = about 2 1/2 in. (6.5 cm). 1 Granny Square = about 6 1/4 in. (16 cm) square with 6.0 mm hook',
    finishedSize: 'About 32 x 38 in. (81.5 x 96.5 cm)',
    materials: [
      'LION BRAND® BUNDLE OF LOVE (Art. #149): 2 balls #209 Chamomile',
      'LION BRAND® crochet hook size J-10 (6.0 mm) or size needed to obtain gauge',
      'LION BRAND® large-eyed blunt tapestry needle',
      'Locking stitch markers',
      'Scissors'
    ],
    abbreviations: [
      { abbr: 'Corner-fan', name: 'Corner Fan', meaning: 'Work (2 dc, tr, ch 2, tr, 2 dc) in indicated stitch' },
      { abbr: 'Shell', name: 'Shell Stitch', meaning: 'Work 5 dc in indicated stitch or space' },
      { abbr: 'Spike-dc', name: 'Spike Double Crochet', meaning: 'Yarn over, insert hook in next st in indicated round below and draw up a loop to height of current row, [yo, draw through 2] twice. Skip ch-1 space covered by spike st' },
      { abbr: 'sc2tog-over-sps', name: 'SC 2 Together Over 2 Ch Spaces', meaning: 'Insert hook in first ch-sp, draw up loop, insert hook in next ch-sp, draw up loop, yo and draw through all 3 loops on hook (1 st decreased)' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yo, pull through all 3 loops' },
      { abbr: 'tr', name: 'Treble (Triple) Crochet', meaning: 'Yarn over twice, insert hook, [yo, pull 2] 3 times' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates the facing side of work' },
      { abbr: 'ch-sp', name: 'Chain Space', meaning: 'Space formed by chains in previous round' }
    ],
    instructions: [
      {
        sectionTitle: 'Center Circle & Lace Shell Motifs (Make 30)',
        notes: 'Each motif begins with a circular floral center, expands with spike stitches and 5-dc shells, and is squared off with corner fans. Make 30 squares total.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Ring & Round 1 (RS)',
            instruction: 'Ch 4; join with sl st in first ch to form a center ring. Rnd 1 (RS): Ch 1, 8 sc in ring; join with sl st in first sc.',
            stitchCount: '8 sc'
          },
          {
            stepNumber: 2,
            label: 'Round 2 (Spoke Expansion)',
            instruction: 'Ch 1, sc in first st, *ch 1, sc in next st; rep from * around, ch 1; join with sl st in first sc.',
            stitchCount: '8 sc and 8 ch-1 sps'
          },
          {
            stepNumber: 3,
            label: 'Round 3 (Center Florets)',
            instruction: 'Ch 1, (sc, ch 2, sc) in first st, *ch 1, (sc, ch 2, sc) in next st; rep from * around, ch 1; join with sl st in first sc. Fasten off.',
            stitchCount: '16 sc, 8 ch-1 sps, and 8 ch-2 sps'
          },
          {
            stepNumber: 4,
            label: 'Round 4 (WS - Spike DC Stitches)',
            instruction: 'From WS, draw up a loop in any ch-2 sp, ch 1, sc in same ch-2 sp, ch 2, sk next sc, Spike-dc in next ch-1 sp 2 rnds below, *ch 2, sk next sc, sc in next ch-2 sp, ch 2, sk next sc, Spike-dc in next ch-1 sp 2 rnds below; rep from * to last sc, ch 2, sk last sc; join with sl st in first sc.',
            stitchCount: '8 Spike-dc, 8 sc, and 16 ch-2 sps'
          },
          {
            stepNumber: 5,
            label: 'Round 5 (RS - 5-DC Shells)',
            instruction: 'Ch 1, TURN, *sc in next ch-2 sp, sk next st, Shell (5 dc) in next ch-2 sp, sk next st; rep from * around; join with sl st in first sc.',
            stitchCount: '8 Shells and 8 sc'
          },
          {
            stepNumber: 6,
            label: 'Round 6 (Alternating Shell Florets)',
            instruction: 'Sl st in next 2 dc, (sl st, ch 1, sc) in center dc of first Shell, sk next 2 dc, Shell in next sc, *sk next 2 dc, sc in center dc of next Shell, sk next 2 dc, Shell in next sc; rep from * around; join with sl st in first sc.',
            stitchCount: '8 Shells and 8 sc'
          }
        ]
      },
      {
        sectionTitle: 'Squaring the Circle (Rounds 7 & 8)',
        notes: 'Stitches of graduated heights (sc, hdc, Corner-fans) shape the circular lace into a crisp 6¼" square.',
        steps: [
          {
            stepNumber: 7,
            label: 'Round 7 (Corner Fans & Shaping)',
            instruction: 'Sl st in next 2 dc, (sl st, ch 1, sc) in next st, ch 2, sk next 2 dc, hdc in next sc, ch 2, sk next 2 dc, sc in center dc of next Shell, ch 2, sk next 2 dc, Corner-fan (2 dc, tr, ch 2, tr, 2 dc) in next sc, *ch 2, sk next 2 dc, sc in center dc of next Shell, ch 2, sk next 2 dc, hdc in next sc, ch 2, sk next 2 dc, sc in center dc of next Shell, ch 2, sk next 2 dc, Corner-fan in next sc; rep from * to last 2 dc, ch 2, sk last 2 dc; join with sl st in first sc.',
            stitchCount: '4 Corner-fans, 4 hdc, 8 sc, 16 ch-2 sps'
          },
          {
            stepNumber: 8,
            label: 'Round 8 (WS - Framing Border)',
            instruction: 'Ch 1, TURN, 2 sc in first ch-2 sp, ch 1, sk next dc, sc in next dc, ch 1, sk next tr, (sc, ch 2, sc) in corner ch-2 sp, *ch 1, sk next tr, sc in next dc, (ch 1, sk next st, 2 sc in next ch-2 sp) 4 times, ch 1, sk next dc, sc in next dc, ch 1, sk next tr, (sc, ch 2, sc) in corner ch-2 sp; rep from * 2 more times, ch 1, sk next tr, sc in next dc, (ch 1, sk next st, 2 sc in next ch-2 sp) to last sc, ch 1, sk last sc; join with sl st in first sc. Fasten off.',
            stitchCount: '48 sc, 28 ch-1 sps, 4 corner ch-2 sps (6¼" square)'
          }
        ]
      },
      {
        sectionTitle: 'Join-As-You-Go Assembly (6 Rows x 5 Squares)',
        notes: 'Squares are joined seamlessly during Round 9 using a join-as-you-go technique across ch-2 and corner ch-4 spaces.',
        steps: [
          {
            stepNumber: 9,
            label: 'Layout & First Square (Round 9)',
            instruction: 'Arrange all 30 Squares into 6 rows of 5 Squares each. Work Round 9 on the top-left square without joining: From RS, draw up loop in any corner ch-2 sp, ch 1, *(sc, ch 4, sc) in corner ch-2 sp, (sc, ch 2, sc) in next ch-1 sp, [ch 1, (sc, ch 2, sc) in next ch-1 sp] 6 times; rep from * 3 more times; join with sl st in first sc. Fasten off.',
            stitchCount: 'First square completed'
          },
          {
            stepNumber: 10,
            label: 'Joining Remaining Squares (Join-As-You-Go)',
            instruction: 'Work Rnd 9 around each remaining Square from left to right, row by row. To join ch-2 sps: ch 1, drop loop from hook, insert hook front-to-back through neighboring ch-2 sp, draw loop through, ch 1. To join corner ch-4 sps: ch 2, drop loop, insert hook through neighboring ch-4 sp, draw loop through, ch 2. At 4-corner intersections, join diagonally as indicated in pattern notes.',
            stitchCount: 'All 30 squares joined'
          }
        ]
      },
      {
        sectionTitle: 'Double Scallop Outer Border',
        notes: 'A two-round shell border frames the perimeter of the assembled afghan for a romantic nursery finish.',
        steps: [
          {
            stepNumber: 11,
            label: 'Border Round 1 (RS - Shell Fans)',
            instruction: 'From RS, draw up a loop in any corner ch-4 sp. Ch 1, *(sc, Shell, sc) in corner ch-4 sp, Shell in next ch-2 sp, [sk next ch-1 sp, sc in next ch-2 sp, sk next ch-1 sp, Shell in next ch-2 sp] 3 times, **sc2tog-over-sps, Shell in next ch-2 sp, [sk next ch-1 sp, sc in next ch-2 sp, sk next ch-1 sp, Shell in next ch-2 sp] 3 times; rep from ** to next corner ch-4 sp; rep from * 3 more times; join with sl st in first sc.',
            stitchCount: 'Scalloped shell perimeter'
          },
          {
            stepNumber: 12,
            label: 'Border Round 2 (Lace Shell Framing)',
            instruction: 'Ch 1, sc in same sc as joining sl st, ch 2, sk next 2 dc, (sc, ch 2, sc) in next dc (center dc of Shell), *ch 2, sk next 2 dc, sc in next sc, ch 2, sk next 2 dc, (sc, ch 2, sc) in next dc; rep from * to last 2 dc, ch 2, sk last 2 dc; join with sl st in first sc. Fasten off.',
            stitchCount: 'Finished delicate border'
          },
          {
            stepNumber: 13,
            label: 'Finishing & Blocking',
            instruction: 'Weave in all remaining yarn ends securely on the wrong side using your tapestry needle. Wet block or steam lightly to 32 x 38 in. (81.5 x 96.5 cm) to open the lace and define every shell scallop.',
            stitchCount: 'Finished afghan: 32" x 38"'
          }
        ]
      }
    ],
    image: '/images/lion_brand_granny_square_baby_afghan.jpg',
    galleryImages: [
      '/images/lion_brand_granny_square_baby_afghan.jpg',
      '/images/lion_brand_granny_square_baby_afghan_detail.jpg',
      '/images/lion_brand_granny_square_baby_afghan_nursery.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.96,
    reviewCount: 194,
    pdfPageCount: 5,
    pdfUrl: '/patterns/lion_brand_granny_square_baby_afghan.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-baby-checks-blanket',
    slug: 'red-heart-baby-checks-crochet-blanket',
    title: 'Baby Checks Pastel Block Heirloom Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A cheerful heirloom baby blanket featuring 72 modular check blocks in seafoam, pale rose, and sky blue with crisp white borders and picot trim.',
    fullDescription: 'Wrap little ones in handmade warmth with the Baby Checks Blanket (Red Heart LW1831). Composed of 72 dimensional modular blocks arranged 8 wide by 9 long, each square highlights a vibrant pastel cross motif enclosed within clean white frames and accented with playful long single crochet stitches. Finished with a multi-tonal border and delicate shell picot edging, this 38 x 42 inch [96.5 x 106.5 cm] blanket is durable, machine-washable, and ideal for cribs, nurseries, and cherished baby showers.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '16 - 20 hours',
    hookSize: '5.5 mm (US I-9)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'RED HEART® Classic™ (3.5 oz / 190 yds): 3 skeins 1 White (A), 1 skein each 683 Lt Seafoam (B), 755 Pale Rose (C), 818 Blue Jewel (D). Or RED HEART® Super Saver®: 2 skeins 311 White (A), 1 skein each 668 Honeydew (B), 724 Baby Pink (C), 381 Lt Blue (D)',
    gauge: 'Each Block = 4" [10 cm] square using 5.5 mm (US I-9) hook',
    finishedSize: 'Approx. 38" x 42" [96.5 cm x 106.5 cm]',
    materials: [
      'RED HEART® Classic™ or Super Saver® Medium #4 yarn:',
      '  - Color A (White): 3 skeins Classic (or 2 skeins Super Saver)',
      '  - Color B (Lt Seafoam / Honeydew): 1 skein',
      '  - Color C (Pale Rose / Baby Pink): 1 skein',
      '  - Color D (Blue Jewel / Lt Blue): 1 skein',
      'Crochet Hook: 5.5 mm (US I-9) or size needed to obtain gauge',
      'Yarn needle for whipstitching blocks and weaving ends'
    ],
    abbreviations: [
      { abbr: 'A', name: 'Color A', meaning: 'White yarn used for block framing and border' },
      { abbr: 'B', name: 'Color B', meaning: 'Lt Seafoam / Honeydew contrasting color' },
      { abbr: 'C', name: 'Color C', meaning: 'Pale Rose / Baby Pink contrasting color' },
      { abbr: 'D', name: 'Color D', meaning: 'Blue Jewel / Lt Blue contrasting color' },
      { abbr: 'CC', name: 'Contrasting Color', meaning: 'Color B, C, or D used for block center and outer frame' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'tr', name: 'Treble (Triple) Crochet', meaning: 'Yarn over twice, insert hook, [yo, pull 2] 3 times' },
      { abbr: 'long sc', name: 'Long Single Crochet', meaning: 'Insert hook in indicated lower space or ring, yarn over, pull loop to height of current round, yo and draw through both loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'picot', name: 'Picot Stitch', meaning: 'Ch 3, slip st in first ch of chain-3' },
      { abbr: 'ch-sp', name: 'Chain Space', meaning: 'Space formed by chains in previous round' }
    ],
    instructions: [
      {
        sectionTitle: 'Baby Block Motif (Make 72 Blocks Total)',
        notes: 'Make 24 blocks with Color B (Lt Seafoam), 24 blocks with Color C (Pale Rose), and 24 blocks with Color D (Blue Jewel). Each block measures 4" x 4" square.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Ring',
            instruction: 'With CC (B, C, or D), ch 4; slip st to first ch to form a ring.',
            stitchCount: 'Ring made'
          },
          {
            stepNumber: 2,
            label: 'Round 1 (Treble Cross Center)',
            instruction: 'Ch 4 (counts as tr), 2 tr in ring, ch 3, [3 tr in ring, ch 3] 3 times, slip st to top of beginning ch. Fasten off CC.',
            stitchCount: '4 treble clusters (12 tr total) and 4 corner ch-3 spaces'
          },
          {
            stepNumber: 3,
            label: 'Round 2 (White Frame & Spike SC)',
            instruction: 'Join A (White) in any ch-3 space, ch 2 (counts as sc), *sc in same ch-3 space, insert hook in center ring, yo and pull up a loop, yo and pull loop through both loops on hook – long sc made, 2 sc in same ch-3 space, ch 3, sc in next ch-3 space; repeat from * around, slip st to top of beginning ch.',
            stitchCount: '4 sc and 1 long sc each side (4 corner ch-3 spaces)'
          },
          {
            stepNumber: 4,
            label: 'Round 3 (Double Crochet Expansion)',
            instruction: 'Ch 3 (counts as dc), *dc in each sc and long sc, dc in ch-3 space, ch 3, dc in same ch-3 space; repeat from * around, slip st to top of beginning ch.',
            stitchCount: '7 dc each side, 4 corner ch-3 spaces'
          },
          {
            stepNumber: 5,
            label: 'Round 4 (Crisp Single Crochet Edge)',
            instruction: 'Ch 1 (counts as sc), *sc in each dc to ch-3 space, 5 sc in ch-3 space; repeat from * around, sc in 2 dc, slip st to top of beginning ch. Fasten off A.',
            stitchCount: '7 sc each side and 5 sc in each corner'
          },
          {
            stepNumber: 6,
            label: 'Round 5 (Contrasting Color Border & Spike)',
            instruction: 'Join CC in any sc, ch 1 (counts as sc), *sc in each sc to 3rd sc of the 5-sc corner, skip 3rd sc, work long sc into ch-3 space of Round 3; repeat from * around, sc to first ch-1, slip st to top of beginning ch. Fasten off CC leaving a tail for joining.',
            stitchCount: '11 sc between each corner long sc (4" square completed)'
          }
        ]
      },
      {
        sectionTitle: 'Blanket Assembly (8 Blocks Wide x 9 Blocks Long)',
        notes: 'Arrange the 72 blocks into an 8-column by 9-row grid following the classic checkerboard color layout so no adjacent blocks have the same color.',
        steps: [
          {
            stepNumber: 7,
            label: 'Grid Arrangement',
            instruction: 'Follow the color repeat across all 9 rows: Row 1: B, D, C, B, D, C, B, D | Row 2: C, B, D, C, B, D, C, B | Row 3: D, C, B, D, C, B, D, C | Row 4: B, D, C, B, D, C, B, D | Row 5: C, B, D, C, B, D, C, B | Row 6: D, C, B, D, C, B, D, C | Row 7: B, D, C, B, D, C, B, D | Row 8: C, B, D, C, B, D, C, B | Row 9: D, C, B, D, C, B, D, C.',
            stitchCount: '72 blocks positioned'
          },
          {
            stepNumber: 8,
            label: 'Whipstitching Blocks',
            instruction: 'With right sides facing and using yarn needle with matching yarn, whipstitch blocks together. Join all horizontal rows into strips first, then whipstitch vertical seams together for flat, seamless joins.',
            stitchCount: 'Blanket body fully joined'
          }
        ]
      },
      {
        sectionTitle: 'Multi-Tone Perimeter Edging & Picot Trim',
        notes: 'Four distinct framing rounds accentuate the checkerboard patchwork with White, Blue Jewel, Seafoam, and a delicate Pale Rose picot scallop.',
        steps: [
          {
            stepNumber: 9,
            label: 'Edging Round 1 (Color A - White)',
            instruction: 'Join A in any st along the outer perimeter and ch 1. Sc in each st around the entire blanket, working 3 sc in each corner. Slip st in beginning ch. Fasten off A.',
            stitchCount: 'Perimeter foundation round'
          },
          {
            stepNumber: 10,
            label: 'Edging Round 2 (Color D - Blue Jewel)',
            instruction: 'Join D in any st and ch 1. Repeat Round 1 (sc in each st around, 3 sc in each corner). Slip st in beginning ch. Fasten off D.',
            stitchCount: 'Accent color round 2'
          },
          {
            stepNumber: 11,
            label: 'Edging Round 3 (Color B - Lt Seafoam)',
            instruction: 'Join B in any st and ch 1. Repeat Round 1 (sc in each st around, 3 sc in each corner). Slip st in beginning ch. Fasten off B.',
            stitchCount: 'Accent color round 3'
          },
          {
            stepNumber: 12,
            label: 'Picot Round 4 (Color C - Pale Rose Scallop Finish)',
            instruction: 'Join C in any st and ch 1. *Sc in next 2 sc, ch 3, slip st in first ch (picot made), sc in next st; repeat from * around the entire blanket. Slip st in beginning ch. Fasten off C.',
            stitchCount: 'Finished picot scalloped edge'
          },
          {
            stepNumber: 13,
            label: 'Finishing & Weaving Ends',
            instruction: 'Using a yarn needle, securely weave in all loose ends on the wrong side of the blanket. Gently steam block or hand wash and lay flat to dry to open up the picots and keep all 72 squares neat and flat.',
            stitchCount: 'Finished heirloom blanket: 38" x 42"'
          }
        ]
      }
    ],
    image: '/images/red_heart_baby_checks_blanket.jpg',
    galleryImages: [
      '/images/red_heart_baby_checks_blanket.jpg',
      '/images/red_heart_baby_checks_blanket_detail.jpg',
      '/images/red_heart_baby_checks_blanket_bunny.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.97,
    reviewCount: 289,
    pdfPageCount: 2,
    pdfUrl: '/patterns/red_heart_baby_checks_blanket.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-bernat-gingham-blanket',
    slug: 'bernat-gingham-crochet-baby-blanket',
    title: 'Bernat Gingham Check Heirloom Baby Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A classic gingham check baby blanket created with 49 solid and openwork granny square motifs in Dark Blue, Light Blue, and White.',
    fullDescription: 'Craft a timeless nursery classic with the Bernat Gingham Baby Blanket. Designed with an ingenious 3-value optical color layout—Dark Blue, Light Blue, and White—that forms an authentic gingham buffalo check plaid. Made from 49 five-inch solid and eyelet square motifs and bordered with an eyelet rib and 5-dc scallop trim, it measures 38 x 38 inches [96.5 x 96.5 cm].',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '14 - 18 hours',
    hookSize: '4.0 mm (US G/6)',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: 'Bernat® Baby Coordinates™ (140g / 5 oz; 388 yds / 355m): 2 balls Contrast A (Dark Blue), 3 balls Contrast B (Light Blue), 1 ball Contrast C (White)',
    gauge: 'One motif = 5" [12.5 cm] square with 4.0 mm hook',
    finishedSize: 'Approx. 38" [96.5 cm] square',
    materials: [
      'Bernat Baby Coordinates (140g / 5 oz balls): Contrast A Dark Blue (2 balls)',
      'Contrast B Light Blue (3 balls)',
      'Contrast C White (1 ball)',
      'Size U.S. G/6 [4.0 mm] crochet hook or size needed to obtain gauge',
      'Yarn tapestry needle for sewing motifs and weaving ends',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yo, pull 2] twice' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sp(s)', name: 'Space(s)', meaning: 'Space formed by chains in previous round' },
      { abbr: 'rep', name: 'Repeat', meaning: 'Repeat instructions between asterisks' }
    ],
    instructions: [
      {
        sectionTitle: 'Motif Quantities & Foundation Ring',
        notes: 'Make 16 motifs with Contrast A (Dark Blue), 24 motifs with Contrast B (Light Blue), and 9 motifs with Contrast C (White). Total: 49 motifs.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Ring',
            instruction: 'With designated color (A, B, or C), ch 4. Join with sl st in first ch to form a ring.',
            stitchCount: 'Ring made'
          },
          {
            stepNumber: 2,
            label: 'Round 1 (Center Cluster Core)',
            instruction: 'Ch 3 (counts as dc). 3 dc in ring. [Ch 3, 4 dc in ring] 3 times. Ch 3. Join with sl st to top of starting ch 3.',
            stitchCount: '16 dc, 4 corner ch-3 spaces'
          }
        ]
      },
      {
        sectionTitle: 'Expanding the Eyelet Square Motifs (Rounds 2 to 5)',
        notes: 'Rounds 2, 3, and 4 build the dimensional eyelet corners and side expansions.',
        steps: [
          {
            stepNumber: 3,
            label: 'Round 2',
            instruction: 'Ch 5 (counts as dc and ch 2). *Skip next 2 dc, 1 dc in next dc. (2 dc, ch 3, 2 dc) in next ch-3 sp.** 1 dc in next dc, ch 2. Repeat from * twice more, then from * to ** once. Join with sl st in 3rd ch of ch 5.',
            stitchCount: 'Round 2 complete'
          },
          {
            stepNumber: 4,
            label: 'Round 3',
            instruction: 'Ch 5. *Skip next ch-2 sp, 1 dc in each of next 3 dc. (2 dc, ch 3, 2 dc) in next ch-3 sp.** 1 dc in each of next 3 dc, ch 2. Repeat from * twice more, then from * to ** once. 1 dc in each of last 2 dc. Join with sl st in 3rd ch of ch 5.',
            stitchCount: 'Round 3 complete'
          },
          {
            stepNumber: 5,
            label: 'Round 4',
            instruction: 'Ch 5. *Skip next ch-2 sp, 1 dc in each of next 5 dc. (2 dc, ch 3, 2 dc) in next ch-3 sp.** 1 dc in each of next 5 dc, ch 2. Repeat from * twice more, then from * to ** once. 1 dc in each of last 4 dc. Join with sl st in 3rd ch of ch 5.',
            stitchCount: 'Round 4 complete'
          },
          {
            stepNumber: 6,
            label: 'Round 5 (Solid Framing Perimeter)',
            instruction: 'Ch 1. 1 sc in same sp as last sl st. *2 sc in next ch-2 sp, 1 sc in each of next 7 dc, 5 sc in next ch-3 corner sp.** 1 sc in each of next 7 dc. Repeat from * twice more, then from * to ** once. 1 sc in each of last 6 dc. Join with sl st to first sc. Fasten off.',
            stitchCount: 'Motif complete (5" [12.5 cm] square)'
          }
        ]
      },
      {
        sectionTitle: 'Gingham Matrix Layout & Assembly',
        notes: 'Arrange 49 motifs into a 7 x 7 grid following the optical gingham diagram.',
        steps: [
          {
            stepNumber: 7,
            label: 'Gingham Color Placement (7x7 Grid)',
            instruction: 'Lay out 49 motifs into 7 rows of 7: Row 1: A, B, A, B, A, B, A; Row 2: B, C, B, C, B, C, B; Row 3: A, B, A, B, A, B, A; Row 4: B, C, B, C, B, C, B; Row 5: A, B, A, B, A, B, A; Row 6: B, C, B, C, B, C, B; Row 7: A, B, A, B, A, B, A.',
            stitchCount: '49 motifs staged'
          },
          {
            stepNumber: 8,
            label: 'Joining Motifs with Light Blue',
            instruction: 'Using Contrast B (Light Blue) and your crochet hook or tapestry needle, crochet or sew motifs together along right sides facing. Join all vertical columns first, then join horizontal rows.',
            stitchCount: 'Blanket body assembled'
          }
        ]
      },
      {
        sectionTitle: '4-Round Scallop & Eyelet Edging',
        notes: 'Border frames the gingham body with White eyelets and delicate 5-dc scallop fans.',
        steps: [
          {
            stepNumber: 9,
            label: 'Edging Round 1 (Contrast C - White Base Frame)',
            instruction: 'With RS facing, join Contrast C (White) with sl st in any corner sc. Ch 1, 3 sc in same sp. *(Work 21 sc along side of each motif) 7 times. 3 sc in next corner sc. Repeat from * twice more. (Work 21 sc along side of each motif) 7 times. Join with sl st to first sc.',
            stitchCount: '600 sc around perimeter'
          },
          {
            stepNumber: 10,
            label: 'Edging Round 2 (Eyelet Lattice)',
            instruction: 'Ch 3 (counts as dc). 1 dc in next sc. *Ch 1, skip next sc, 1 dc in each of next 2 sc. Repeat from * to last sc. Ch 1, skip last sc. Join with sl st to top of ch 3.',
            stitchCount: 'Eyelet round complete'
          },
          {
            stepNumber: 11,
            label: 'Edging Round 3 (Arch Chain Spaces)',
            instruction: 'Sl st in next dc, sl st in next ch-1 sp. Ch 1, 1 sc in same sp. *Ch 4, 1 sc in next ch-1 sp. Repeat from * around perimeter, ending with ch 4. Join with sl st to first sc.',
            stitchCount: 'Chain arches established'
          },
          {
            stepNumber: 12,
            label: 'Edging Round 4 (5-dc Scallop Fans)',
            instruction: 'Sl st in each of next 2 ch. Ch 1, 1 sc in same sp. *5 dc in next ch-4 sp, 1 sc in next ch-4 sp. Repeat from * around, ending with 5 dc in last ch-4 sp. Join with sl st to first sc. Fasten off and weave in all yarn ends.',
            stitchCount: 'Finished heirloom blanket (38" x 38")'
          }
        ]
      }
    ],
    image: '/images/bernat_gingham_baby_blanket.jpg',
    galleryImages: [
      '/images/bernat_gingham_baby_blanket.jpg',
      '/images/bernat_gingham_baby_blanket_detail.jpg',
      '/images/bernat_gingham_baby_blanket_bear.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.98,
    reviewCount: 342,
    pdfPageCount: 6,
    pdfUrl: '/patterns/bernat_gingham_baby_blanket.pdf',
    dateAdded: '2026-11-11'
  },
  {
    id: 'pat-pastel-carousel-blanket',
    slug: 'patons-pastel-circles-squares-baby-blanket',
    title: 'Pastel Circles & Squares Carousel Baby Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A whimsical retro-modern baby blanket featuring 99 modular circle-in-a-square motifs in candy pastels, framed with crisp white borders.',
    fullDescription: 'Craft a cherished nursery centerpiece with the Pastel Circles & Squares Carousel Blanket. Featuring 99 modular motifs worked in an uplifting palette of Aqua, Sky Blue, Baby Pink, Lavender, and Buttercup Yellow set within crisp white frames. The genius circle-to-square construction combines the graphic charm of polka dots with the easy assembly of traditional granny squares. Sized at 34 x 41½ inches [86.5 x 105.5 cm], it is warm, lightweight, and perfect for cribs, strollers, and playtime tummy time.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '15 - 20 hours',
    hookSize: '5.0 mm (US H/8)',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: 'Patons Astra (50g / 1.75 oz; 161 yds/147m) or equivalent DK cotton/acrylic: 7 balls White (MC), 2 balls Blue Aqua (A), 2 balls Sky Blue (B), 1 ball Baby Pink (C), 1 ball Pale Lavender (D), 1 ball Baby Yellow (E)',
    gauge: 'One motif = 3¾" [9.5 cm] square with 5.0 mm hook',
    finishedSize: 'Approx. 34 x 41½” [86.5 x 105.5 cm]',
    materials: [
      'Patons Astra DK (50g balls): 7 balls White (MC)',
      '2 balls Contrast A Blue Aqua (02755)',
      '2 balls Contrast B Sky Blue (02753)',
      '1 ball Contrast C Baby Pink (02752)',
      '1 ball Contrast D Pale Lavender (02936)',
      '1 ball Contrast E Baby Yellow (02759)',
      'Size U.S. H/8 [5.0 mm] crochet hook or size needed to obtain gauge',
      'Yarn tapestry needle for sewing motifs and weaving ends',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'MC', name: 'Main Color', meaning: 'White yarn used for squaring frames and joining' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yarn over, pull through all 3 loops' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'scbl', name: 'Single Crochet Back Loop', meaning: 'Work single crochet into the back loop only of indicated stitch' },
      { abbr: 'ch-sp', name: 'Chain Space', meaning: 'Space formed by chains in previous round' },
      { abbr: 'rep', name: 'Repeat', meaning: 'Repeat instructions between asterisks' }
    ],
    instructions: [
      {
        sectionTitle: 'Motif Breakdown & Quantity',
        notes: 'Total: 99 motifs. Make 20 with Contrast A (Blue Aqua), 19 with Contrast B (Sky Blue), 20 with Contrast C (Baby Pink), 20 with Contrast D (Pale Lavender), and 20 with Contrast E (Baby Yellow). All motifs are finished with White (MC) to square them.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Ring',
            instruction: 'With color (A, B, C, D, or E), ch 4. Join with sl st to first ch to form a center ring.',
            stitchCount: 'Ring made'
          },
          {
            stepNumber: 2,
            label: 'Round 1 (Center Hub)',
            instruction: 'Ch 1. Work 10 sc in center ring. Join with sl st to first sc.',
            stitchCount: '10 sc'
          },
          {
            stepNumber: 3,
            label: 'Round 2 (Circle Expansion)',
            instruction: 'Ch 1. 2 sc in same sc as last sl st. Work 2 sc in each sc around. Join with sl st to first sc.',
            stitchCount: '20 sc'
          },
          {
            stepNumber: 4,
            label: 'Round 3 (Circle Growth)',
            instruction: 'Ch 1. 2 sc in same sc as last sl st, 1 sc in next sc. *2 sc in next sc, 1 sc in next sc. Repeat from * around. Join with sl st to first sc.',
            stitchCount: '30 sc'
          },
          {
            stepNumber: 5,
            label: 'Round 4 (Finished Pastel Circle)',
            instruction: 'Ch 1. 2 sc in same sc as last sl st, 1 sc in each of next 2 sc. *2 sc in next sc, 1 sc in each of next 2 sc. Repeat from * around. Join with sl st to first sc. Fasten off pastel color.',
            stitchCount: '40 sc'
          }
        ]
      },
      {
        sectionTitle: 'Squaring the Circle with White Frame',
        notes: 'Round 5 creates a neat back-loop ridge framing the circle, and Round 6 uses graduated stitch heights to turn the round medallion into a crisp square.',
        steps: [
          {
            stepNumber: 6,
            label: 'Round 5 (Back Loop Transition)',
            instruction: 'Join MC (White) with sl st in back loop of any sc. Ch 1, 1 sc in same space as last sl st. Working in back loop only (scbl) of each sc, work 1 sc in each sc around. Join with sl st to first sc.',
            stitchCount: '40 sc (back loop)'
          },
          {
            stepNumber: 7,
            label: 'Round 6 (Squaring Corners & Edges)',
            instruction: 'Ch 4 (counts as hdc and ch 2 corner). 1 hdc in same space as last sl st (corner made). *1 hdc in each of next 3 sc, 1 sc in each of next 3 sc, 1 hdc in each of next 3 sc.** (1 hdc, ch 2, 1 hdc) in next sc (corner). Repeat from * twice more, then from * to ** once. Join with sl st in 2nd ch of starting ch 4. Fasten off MC leaving a 15 cm tail for joining.',
            stitchCount: 'Square completed (approx. 3¾" [9.5 cm])'
          }
        ]
      },
      {
        sectionTitle: 'Blanket Assembly & Layout Grid',
        notes: 'Arrange 99 motifs into 9 columns by 11 rows following the diagonal pastel sequence for an effortless rainbow gradient effect.',
        steps: [
          {
            stepNumber: 8,
            label: 'Layout Grid (9 columns x 11 rows)',
            instruction: 'Lay out all 99 motifs following the diagonal repeat: Row 1: A, E, D, C, B, A, E, D, C; Row 2: B, A, E, D, C, B, A, E, D; Row 3: C, B, A, E, D, C, B, A, E; Row 4: D, C, B, A, E, D, C, B, A; Row 5: E, D, C, B, A, E, D, C, B; Row 6: A, E, D, C, B, A, E, D, C; Row 7: B, A, E, D, C, B, A, E, D; Row 8: C, B, A, E, D, C, B, A, E; Row 9: D, C, B, A, E, D, C, B, A; Row 10: E, D, C, B, A, E, D, C, B; Row 11: A, E, D, C, B, A, E, D, C.',
            stitchCount: '99 motifs staged'
          },
          {
            stepNumber: 9,
            label: 'Sewing Motifs Together',
            instruction: 'Using White yarn and your tapestry needle, join motifs together with right sides facing using a whipstitch or invisible mattress stitch through back loops only. Sew all vertical strips first, then join horizontal seams for flat, neat intersections.',
            stitchCount: 'Blanket body joined'
          }
        ]
      },
      {
        sectionTitle: 'Two-Round Pastel Framing Edging',
        notes: 'A double-tone border in Blue Aqua and Sky Blue neatly frames the white borders.',
        steps: [
          {
            stepNumber: 10,
            label: 'Edging Round 1 (Contrast A - Blue Aqua)',
            instruction: 'With RS of blanket facing, join Contrast A (Blue Aqua) with sl st in top right corner ch-2 sp. Ch 1, 1 sc in same space. *(Work in sc evenly across edge to next corner ch-2 sp, 3 sc in next corner ch-2 sp); repeat from * 3 times. Work in sc evenly across final edge, 2 sc in starting corner ch-2 sp. Join with sl st to first sc. Fasten off A.',
            stitchCount: 'First perimeter round'
          },
          {
            stepNumber: 11,
            label: 'Edging Round 2 (Contrast B - Sky Blue Back Loop)',
            instruction: 'Join Contrast B (Sky Blue) with sl st to back loop of same sc as last sl st. Working in back loop only (scbl) of each sc, work 1 sc in each sc around perimeter, working 3 sc in each corner sc. Join with sl st to first sc. Fasten off B.',
            stitchCount: 'Finished framing edge'
          },
          {
            stepNumber: 12,
            label: 'Blocking & Final Keepsake Finish',
            instruction: 'Weave in all remaining yarn tails on the wrong side. Pin the blanket out flat on blocking mats to 34 x 41½ inches [86.5 x 105.5 cm]. Steam block lightly or mist with water and allow to dry completely to set all motif squares perfectly straight.',
            stitchCount: 'Heirloom ready'
          }
        ]
      }
    ],
    image: '/images/patons_polka_dot_blanket.jpg',
    galleryImages: [
      '/images/patons_polka_dot_blanket.jpg',
      '/images/patons_polka_dot_blanket_detail.jpg',
      '/images/patons_polka_dot_blanket_bears.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.97,
    reviewCount: 268,
    pdfPageCount: 6,
    pdfUrl: '/patterns/patons_carousel_baby_blanket.pdf',
    dateAdded: '2026-11-11'
  },
  {
    id: 'pat-be-my-baby-blanket',
    slug: 'be-my-baby-crochet-blanket',
    title: 'Be My Baby Striped Heirloom Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A romantic pastel striped baby blanket featuring rhythmic texture rows of 4-dc clusters, delicate V-stitches, soft shells, and a tailored scalloped border.',
    fullDescription: 'Designed with timeless nursery elegance and soothing stitch rhythm, the Be My Baby Blanket features an enchanting harmony of four soft hues: Dark Linen, Orchid Pink, Crisp White, and Pale Pink. Worked in an 8-row sequence of cluster stitches, openwork V-stitches, and fan shells, this pattern stays captivating to crochet from the first chain to the final picot scallop. Sized at 36½ x 38½ inches [92.5 x 98 cm], it is ideal for cribs, nursery rocking chairs, and milestone baby photography.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '12 - 16 hours',
    hookSize: '5.0 mm (US H/8)',
    yarnWeight: 'Medium / Worsted Cotton (#4)',
    yarnDetails: 'Red Heart® Crème de la Creme™ (100% Cotton; 2.5 oz/71g; 126 yds/115m): 3 balls Dark Linen (A), 3 balls Orchid Pink (B), 2 balls White (C), 3 balls Pale Pink (D)',
    gauge: '14 dc and 8 rows = 4" [10 cm] with 5.0 mm hook',
    finishedSize: 'Approx. 36½ x 38½” [92.5 x 98 cm]',
    materials: [
      'Red Heart Crème de la Creme (or equivalent worsted cotton): Contrast A Dark Linen (3 balls)',
      'Contrast B Orchid Pink (3 balls)',
      'Contrast C White (2 balls)',
      'Contrast D Pale Pink (3 balls)',
      'Size U.S. H/8 [5.0 mm] crochet hook or size needed to obtain gauge',
      'Yarn needle for weaving in tails',
      'Locking stitch markers'
    ],
    abbreviations: [
      { abbr: 'Approx', name: 'Approximately', meaning: 'Approximate measurement' },
      { abbr: 'Beg dc2tog', name: 'Beginning Double Crochet 2 Together', meaning: 'Ch 2, 1 dc in next stitch (counts as first dc2tog)' },
      { abbr: 'Beg V-st', name: 'Beginning V-Stitch', meaning: 'Ch 4 (counts as first dc and ch 1), 1 dc in first stitch' },
      { abbr: '4-dc Cl', name: '4 Double Crochet Cluster', meaning: '(Yoh and draw up loop, yoh and draw through 2 loops on hook) 4 times in indicated st. Yoh and draw through all 5 loops on hook' },
      { abbr: 'Dc2tog', name: 'Double Crochet 2 Together', meaning: '(Yoh and draw up loop in next st, yoh and draw through 2 loops on hook) twice. Yoh and draw through all 3 loops on hook' },
      { abbr: 'Hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, draw up loop, yarn over and pull through all 3 loops' },
      { abbr: 'Hdcbl', name: 'Half Double Crochet Back Loop', meaning: 'Work hdc into the back loop only of indicated stitch' },
      { abbr: 'Shell', name: 'Lace Shell', meaning: '(2 dc, ch 2, 2 dc) in indicated stitch or chain space' },
      { abbr: 'V-st', name: 'V-Stitch', meaning: '(1 dc, ch 1, 1 dc) in indicated stitch or space' },
      { abbr: 'Yoh', name: 'Yarn Over Hook', meaning: 'Wrap yarn over hook from back to front' }
    ],
    instructions: [
      {
        sectionTitle: 'Stripe Sequence & Setup Note',
        notes: 'Stripe Pattern: 2 rows with A (Dark Linen), 2 rows with B (Orchid Pink), 2 rows with C (White), 2 rows with D (Pale Pink). These 8 rows form Stripe Pat. To change color, work to last 2 loops on hook and draw new color through last 2 loops. Do not cut yarn; carry unused colors loosely along side edge of blanket.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Chain',
            instruction: 'With Contrast A (Dark Linen), chain 120 with relaxed tension.',
            stitchCount: '120 chains'
          },
          {
            stepNumber: 2,
            label: 'Row 1 (RS - Baseline Dc)',
            instruction: '1 dc in 4th ch from hook (counts as 2 dc). Work 1 dc in each chain to the end of chain. Turn.',
            stitchCount: '118 dc'
          },
          {
            stepNumber: 3,
            label: 'Row 2 (Back Loop Ridge)',
            instruction: 'Ch 1. Work 1 hdcbl (half double crochet in back loops only) in each stitch to end of row. Join Contrast B on the final yarn over. Turn.',
            stitchCount: '118 hdc'
          }
        ]
      },
      {
        sectionTitle: 'Texture Rows: Eyelets, Clusters & V-Stitches',
        notes: 'Rows 3 to 6 build the dimensional lace windows and puff texture.',
        steps: [
          {
            stepNumber: 4,
            label: 'Row 3 (Contrast B - Eyelet Base)',
            instruction: 'Ch 1. 1 sc in each of first 2 hdc. *Ch 2, skip next 2 hdc, 1 sc in each of next 2 hdc. Repeat from * to end of row. Turn.',
            stitchCount: '60 sc and 29 ch-2 spaces'
          },
          {
            stepNumber: 5,
            label: 'Row 4 (Contrast B - 4-dc Clusters)',
            instruction: 'Beg dc2tog. *Ch 1, 4-dc Cl in next ch-2 space, ch 1, dc2tog over next 2 sc. Repeat from * to end of row. Join Contrast C on final yarn over. Turn.',
            stitchCount: '30 dc2tog and 29 4-dc Cls'
          },
          {
            stepNumber: 6,
            label: 'Row 5 (Contrast C - Chain Lattice)',
            instruction: 'Ch 1. 1 sc in first dc2tog. *Ch 1, 1 sc in next 4-dc Cl, ch 1, 1 sc in next dc2tog. Repeat from * to end of row. Turn.',
            stitchCount: '59 sc and 58 ch-1 spaces'
          },
          {
            stepNumber: 7,
            label: 'Row 6 (Contrast C - V-Stitch Horizon)',
            instruction: 'Beg V-st in first sc. Work V-st (1 dc, ch 1, 1 dc) in each sc to end of row. Join Contrast D on final yarn over. Turn.',
            stitchCount: '59 V-sts'
          }
        ]
      },
      {
        sectionTitle: 'Fan Lace & Scalloped Shell Rows',
        notes: 'Rows 7 to 10 form the airy scalloped fan bands.',
        steps: [
          {
            stepNumber: 8,
            label: 'Row 7 (Contrast D - 2-dc Pairs)',
            instruction: 'Sl st in ch-1 sp of first V-st. Ch 3 (counts as dc). 1 dc in same space as sl st. *Ch 2, 1 sc in ch-1 sp of next V-st, ch 2, 2 dc in ch-1 sp of next V-st. Repeat from * to end of row. Turn.',
            stitchCount: '30 groups of 2-dc and 29 sc'
          },
          {
            stepNumber: 9,
            label: 'Row 8 (Contrast D - Chain Arches)',
            instruction: 'Ch 1. 1 sc in first dc. *Ch 4, 1 sc in first dc of next 2-dc group. Repeat from * to last 2-dc group. Ch 4, 1 sc in top of beg ch-3. Join Contrast A on final yarn over. Turn.',
            stitchCount: '30 sc and 29 ch-4 spaces'
          },
          {
            stepNumber: 10,
            label: 'Row 9 (Contrast A - Shell Row)',
            instruction: 'Ch 3. Work Shell (2 dc, ch 2, 2 dc) in each ch-4 space across to last sc. 1 dc in last sc. Turn.',
            stitchCount: '29 shells'
          },
          {
            stepNumber: 11,
            label: 'Row 10 (Contrast A - Shell Flattening)',
            instruction: 'Ch 1. 1 sc in first dc, ch 2, 1 sc in ch-2 sp of first shell. *Ch 2, 1 sc in first dc of next shell, ch 2, 1 sc in ch-2 sp of same shell. Repeat from * across to end. 1 sc in top of ch-3. Join Contrast B on final yarn over. Turn.',
            stitchCount: '59 sc'
          }
        ]
      },
      {
        sectionTitle: 'Blanket Body Repeats (Rows 11 to 72)',
        notes: 'Return rows restore the solid stitch count of 118 before repeating the sequence.',
        steps: [
          {
            stepNumber: 12,
            label: 'Row 11 (Contrast B - V-Stitches)',
            instruction: 'Beg V-st in first sc. V-st in each sc to end of row. Turn.',
            stitchCount: '59 V-sts'
          },
          {
            stepNumber: 13,
            label: 'Row 12 (Contrast B - Solid Dc Return)',
            instruction: 'Ch 3. 1 dc in ch-1 sp of first V-st. 2 dc in ch-1 sp of each V-st to last V-st. 1 dc in ch-1 sp of last V-st. 1 dc in 3rd ch of ch-4 of beg V-st. Join Contrast C on final yarn over. Turn.',
            stitchCount: '118 sts'
          },
          {
            stepNumber: 14,
            label: 'Row 13 (Contrast C - Back Loop Dc)',
            instruction: 'Ch 3. Working in back loops only (dcbl), 1 dc in each st to end of row. Turn.',
            stitchCount: '118 dc'
          },
          {
            stepNumber: 15,
            label: 'Row 14 (Contrast C - Back Loop Hdc)',
            instruction: 'As Row 2: Ch 1, 1 hdcbl in each st to end of row. Join Contrast D on final yarn over. Turn.',
            stitchCount: '118 hdc'
          },
          {
            stepNumber: 16,
            label: 'Rows 15 to 72 (Body Stripe Rhythm)',
            instruction: 'Keeping continuity of the 8-row Stripe Pattern (2 rows each of A, B, C, D), repeat Rows 3 to 14 four times more, then Rows 3 to 12 once. Fasten off Contrast C.',
            stitchCount: '72 rows total'
          }
        ]
      },
      {
        sectionTitle: 'Heirloom Scalloped Framing Border',
        notes: 'The border encases all carried yarn tails along the edges and finishes with delicate shell scallops.',
        steps: [
          {
            stepNumber: 17,
            label: 'Round 1 (Contrast A - Base Border)',
            instruction: 'With RS facing, join Contrast A with sl st in last st. Ch 1, 3 hdc in same space (corner made). Work 153 hdc spaced evenly down the left side edge of blanket (encasing carried yarn strands). Work 3 hdc in corner. Work 1 hdc in each foundation chain across the bottom to next corner. Work 3 hdc in corner. Work 153 hdc spaced evenly up the right side edge. Work 3 hdc in corner. Work 1 hdc in each hdc across the top to end. Join with sl st in first hdc. Fasten off.',
            stitchCount: 'Complete perimeter base'
          },
          {
            stepNumber: 18,
            label: 'Round 2 (Contrast D - Scalloped Finish)',
            instruction: 'Join Contrast D with sl st in center hdc of any corner. Ch 3, 1 dc in same space as sl st. *Ch 2, skip next hdc, 1 sc in next hdc, ch 2, sl st in next hdc, 2 dc in next hdc. Repeat from * evenly around the perimeter of the blanket. Skip last hdc, ch 2, join with sl st to top of starting ch-3. Fasten off.',
            stitchCount: 'Framed blanket complete'
          },
          {
            stepNumber: 19,
            label: 'Finishing & Wet Blocking',
            instruction: 'Weave in all yarn tails on the wrong side using your tapestry needle. Immerse the blanket in lukewarm water with gentle wool/cotton wash for 15 minutes. Gently press out excess water in a rolled towel, pin to 36½ x 38½" [92.5 x 98 cm] dimensions on blocking mats, and allow to air dry completely for crisp stitch definition.',
            stitchCount: 'Heirloom ready'
          }
        ]
      }
    ],
    image: '/images/be_my_baby_blanket.jpg',
    galleryImages: [
      '/images/be_my_baby_blanket.jpg',
      '/images/be_my_baby_blanket_swatch.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.99,
    reviewCount: 384,
    pdfPageCount: 8,
    dateAdded: '2026-11-10'
  },
  {
    id: 'pat-1',
    slug: 'vintage-rosebud-baby-booties',
    title: 'Vintage Rosebud Baby Booties',
    category: 'baby-crochet',
    subcategory: 'Baby Booties',
    description: 'Charming Victorian-inspired crochet booties with delicate scalloped cuffs and soft satin ribbon ties.',
    fullDescription: 'Craft an unforgettable baby shower keepsake with the Vintage Rosebud Booties. Designed with a structured cushioned sole, a snug ankle cuff decorated with shell scallops, and woven silk ribbons that ensure a secure and comfortable fit on tiny feet. Tested across sizes 0-3 months, 3-6 months, and 6-12 months.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '2 - 3 hours',
    hookSize: '3.0 mm (US C/2 or D/3)',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: '50g Rico Baby Cotton Soft (50% cotton, 50% acrylic) in Soft Ecru & Rosebud Pink',
    gauge: '11 hdc x 9 rows = 5 x 5 cm (2 x 2 inches)',
    finishedSize: 'Sole length: 9.5 cm (0-3m), 10.5 cm (3-6m), 11.5 cm (6-12m)',
    materials: [
      '50g DK Cotton-Blend Yarn in Soft Ecru',
      '20g DK Cotton-Blend Yarn in Rosebud Pink for cuffs',
      '3.0 mm crochet hook (or size needed to obtain gauge)',
      'Tapestry yarn needle for weaving in ends',
      'Two 40 cm lengths of 10 mm wide double-faced satin ribbon in blush pink',
      '2 locking stitch markers',
      'Sharp embroidery scissors'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Yarn over and pull loop through' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'hdc', name: 'Half Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, yarn over, pull through all 3 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull loop, [yarn over, pull through 2] twice' },
      { abbr: 'sc2tog', name: 'Single Crochet Decrease', meaning: 'Insert into next 2 stitches, pull loops, pull through all 3' },
      { abbr: 'hdc2tog', name: 'Half Double Crochet Decrease', meaning: 'Yarn over, insert into next 2 stitches, pull loops, pull through all 5' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook into stitch, pull loop through both work and hook loop' },
      { abbr: 'BLO', name: 'Back Loop Only', meaning: 'Work stitch exclusively through the back loop of the previous round' }
    ],
    instructions: [
      {
        sectionTitle: 'Sole Construction (Worked in continuous oval rounds)',
        notes: 'Do not turn at the end of rounds unless instructed. Use a stitch marker to mark the first stitch.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Chain',
            instruction: 'Using Ecru yarn and 3.0mm hook, ch 11 (13, 15 for larger sizes).',
            stitchCount: '11 chains'
          },
          {
            stepNumber: 2,
            label: 'Round 1 (Sole Base)',
            instruction: '2 hdc in 3rd ch from hook. Hdc in next 7 ch. 6 hdc in the last ch (forming the toe curve). Working down the opposite side of the foundation chain: Hdc in next 7 ch, 2 hdc in starting chain. Sl st to first hdc to join.',
            stitchCount: '24 stitches'
          },
          {
            stepNumber: 3,
            label: 'Round 2 (Sole Expansion)',
            instruction: 'Ch 2 (does not count as st). 2 hdc in next 2 sts. Hdc in next 7 sts. 2 hdc in next 6 sts around toe. Hdc in next 7 sts, 2 hdc in last 2 sts. Sl st to join.',
            stitchCount: '34 stitches'
          },
          {
            stepNumber: 4,
            label: 'Round 3 (Sole Edge Finishing)',
            instruction: 'Ch 1, sc in each st around, slip stitch to first sc. Fasten off Ecru or keep working for upper body.',
            stitchCount: '34 stitches'
          }
        ]
      },
      {
        sectionTitle: 'Upper Bootie & Toe Shaping',
        notes: 'Round 4 is worked into Back Loop Only to create the clean baseline ridge of the bootie.',
        steps: [
          {
            stepNumber: 5,
            label: 'Round 4 (Base Ridge)',
            instruction: 'Attach Ecru yarn in center heel. Ch 1, working in BLO only, sc in each st around. Join with sl st.',
            stitchCount: '34 stitches'
          },
          {
            stepNumber: 6,
            label: 'Round 5 (Side Wall)',
            instruction: 'Ch 1, sc through both loops in each st around. Join with sl st.',
            stitchCount: '34 stitches'
          },
          {
            stepNumber: 7,
            label: 'Round 6 (Toe Decreases)',
            instruction: 'Ch 1, sc in next 10 sts. [Sc2tog] 7 times across the toe curve. Sc in remaining 10 sts. Sl st to join.',
            stitchCount: '27 stitches'
          },
          {
            stepNumber: 8,
            label: 'Round 7 (Final Toe Shaping)',
            instruction: 'Ch 1, sc in next 9 sts. [Hdc2tog] 5 times across front toe. Sc in next 8 sts. Sl st to join.',
            stitchCount: '22 stitches'
          }
        ]
      },
      {
        sectionTitle: 'Ankle Ribbing & Scallop Lace Collar',
        notes: 'Create the eyelet holes for the satin ribbon and finish with soft scalloped shell arches.',
        steps: [
          {
            stepNumber: 9,
            label: 'Round 8 (Ribbon Eyelets)',
            instruction: 'Ch 3 (counts as dc). [Ch 1, skip 1 st, dc in next st] around to end. Ch 1, sl st into 2nd ch of starting ch 3.',
            stitchCount: '11 eyelets'
          },
          {
            stepNumber: 10,
            label: 'Round 9 (Ankle Neck)',
            instruction: 'Ch 1, 2 sc into each ch-1 space around. Sl st to join.',
            stitchCount: '22 stitches'
          },
          {
            stepNumber: 11,
            label: 'Round 10 (Rosebud Scallop Edge)',
            instruction: 'Switch to Rosebud Pink yarn. *Skip 1 st, 5 dc in next st (shell formed), skip 1 st, sl st in next st; repeat from * around. Join and fasten off with invisible join.',
            stitchCount: '5 decorative shells'
          },
          {
            stepNumber: 12,
            label: 'Assembly & Ribbon Weave',
            instruction: 'Weave in all yarn tails on wrong side. Thread satin ribbon through eyelet openings of Round 8 starting from center front, tie into a gentle tailored bow.',
            stitchCount: 'Pair complete'
          }
        ]
      }
    ],
    image: '/images/cat_baby_crochet.jpg',
    galleryImages: [
      '/images/cat_baby_crochet.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.95,
    reviewCount: 142,
    pdfPageCount: 8,
    dateAdded: '2026-09-12'
  },
  {
    id: 'pat-2',
    slug: 'flora-the-meadow-bunny',
    title: 'Flora the Meadow Amigurumi Bunny',
    category: 'amigurumi',
    subcategory: 'Crochet Animals',
    description: 'An adorable heirloom amigurumi bunny with posable floppy ears, floral blossom crown, and pastel bow.',
    fullDescription: 'Meet Flora, our signature meadow companion. Crocheted in seamless spirals with organic combed cotton, Flora features sweet rosy embroidered cheeks, an interchangeable miniature blossom tiara, and a classic linen bow. Includes detailed photo tutorials for invisible decreases, seamless ear attachment, and facial embroidery.',
    isPremium: true,
    price: 5.80,
    difficulty: 'Intermediate',
    estimatedTime: '6 - 8 hours',
    hookSize: '2.5 mm (US B/1 or C/2)',
    yarnWeight: 'Sport / 4-ply Cotton (#2)',
    yarnDetails: '100g Schachenmayr Catania Cotton (Cream, Dusty Rose, Mint Green, Buttercup Yellow)',
    gauge: '26 sc x 28 rounds = 10 x 10 cm in spiral sc',
    finishedSize: 'Approx. 24 cm (9.5 inches) from toes to ear tips',
    materials: [
      '100g Combed Sport Cotton in Cream (Main Body)',
      '30g Sport Cotton in Vintage Dusty Rose (Bloomers & Bow)',
      'Small scraps of Pink, Butter Yellow, and Mint for flower crown',
      'Safety eyes 8mm (or black cotton thread for embroidery)',
      'Hypoallergenic polyester fiberfill stuffing',
      '2.5 mm ergonomic crochet hook',
      'Long doll sculpting needle',
      'Stitch marker and sewing pins'
    ],
    abbreviations: [
      { abbr: 'mr', name: 'Magic Ring', meaning: 'Adjustable loop to begin circular amigurumi work' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, pull through 2' },
      { abbr: 'inc', name: 'Increase', meaning: 'Work 2 single crochets into the same stitch' },
      { abbr: 'dec', name: 'Invisible Decrease', meaning: 'Pick up front loops of next 2 stitches, yarn over, pull through, pull through 2' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, draw through loop on hook' }
    ],
    instructions: [
      {
        sectionTitle: 'Head & Facial Sculpting',
        notes: 'Work in continuous spiral rounds without joining. Stuff firmly as you go, particularly around lower cheeks.',
        steps: [
          {
            stepNumber: 1,
            label: 'Rounds 1 - 3 (Head Crown)',
            instruction: 'Make MR, 6 sc in ring (6). R2: [Inc] 6 times (12). R3: [1 sc, inc] 6 times (18).',
            stitchCount: '18 stitches'
          },
          {
            stepNumber: 2,
            label: 'Rounds 4 - 8 (Crown Expansion)',
            instruction: 'R4: [2 sc, inc] 6 times (24). R5: [3 sc, inc] 6 times (30). R6: [4 sc, inc] 6 times (36). R7: [5 sc, inc] 6 times (42). R8: [6 sc, inc] 6 times (48).',
            stitchCount: '48 stitches'
          },
          {
            stepNumber: 3,
            label: 'Rounds 9 - 15 (Eye Placement & Cheeks)',
            instruction: 'Sc in each of the 48 sts for 7 rounds. Insert safety eyes between Rounds 13 and 14, spacing 9 stitches apart.',
            stitchCount: '48 stitches'
          },
          {
            stepNumber: 4,
            label: 'Rounds 16 - 22 (Cheek Shaping & Base Closure)',
            instruction: 'R16: 12 sc, [inc, 1 sc] 6 times across cheek, 12 sc, [inc, 1 sc] 6 times across cheek (60). R17-18: Sc around (60). R19: [8 sc, dec] 6 times (54). R20: [7 sc, dec] 6 times (48). R21: [4 sc, dec] 8 times (40). R22: [3 sc, dec] 8 times (32). Stuff head firmly.',
            stitchCount: '32 stitches'
          }
        ]
      },
      {
        sectionTitle: 'Floppy Bunny Ears (Make 2)',
        notes: 'Do not stuff the ears to maintain an authentic draped, soft silhouette.',
        steps: [
          {
            stepNumber: 5,
            label: 'Ears Structure',
            instruction: 'R1: MR, 6 sc (6). R2: [1 sc, inc] 3 times (9). R3: [2 sc, inc] 3 times (12). R4: [3 sc, inc] 3 times (15). R5: [4 sc, inc] 3 times (18). R6-15: Sc around (18). R16: [4 sc, dec] 3 times (15). R17-20: Sc around (15). Flatten top opening and sc 7 sts across closed top.',
            stitchCount: '7 flat stitches'
          }
        ]
      },
      {
        sectionTitle: 'Seamless One-Piece Legs & Body',
        notes: 'Legs are crocheted first, then joined with 3 chains to form the body in one seamless transition.',
        steps: [
          {
            stepNumber: 6,
            label: 'Leg Joining',
            instruction: 'After finishing Leg 2, do not cut yarn. Ch 3, join to Leg 1 with sc. Sc around Leg 1 (18 sts), sc in 3 loops of bridge ch, sc around Leg 2 (18 sts), sc in opposite loops of bridge (42 sts total).',
            stitchCount: '42 stitches'
          },
          {
            stepNumber: 7,
            label: 'Body Rounds & Colorwork',
            instruction: 'Switch to Vintage Dusty Rose yarn for bloomers. Work 8 rounds even in sc (42). Gradually decrease by 6 sts every 3 rounds up to the neck opening (20 sts).',
            stitchCount: '20 neck stitches'
          }
        ]
      }
    ],
    image: '/images/cat_amigurumi_animals.jpg',
    galleryImages: [
      '/images/cat_amigurumi_animals.jpg'
    ],
    featured: true,
    trending: true,
    rating: 4.98,
    reviewCount: 318,
    pdfPageCount: 16,
    dateAdded: '2026-08-20'
  },
  {
    id: 'pat-3',
    slug: 'heirloom-scallop-baby-blanket',
    title: 'Heirloom Scallop Shell Baby Blanket',
    category: 'baby-crochet',
    subcategory: 'Baby Blankets',
    description: 'A luxurious heirloom blanket featuring delicate vintage shell lace stitches and a romantic scalloped border.',
    fullDescription: 'The crown jewel of any handmade nursery. This baby blanket combines soothing textured rhythmic stitching with an airy, breathable drape that keeps baby cozy in all seasons. The border features a 4-tier scalloped fan trim inspired by French vintage lace.',
    isPremium: true,
    price: 6.50,
    difficulty: 'Intermediate',
    estimatedTime: '15 - 20 hours',
    hookSize: '4.0 mm (US G/6)',
    yarnWeight: 'DK / Light Worsted (#3)',
    yarnDetails: '400g Cashmere & Merino Blend (80% extrafine merino, 20% cashmere) in Warm Rose Ivory',
    gauge: '4 pattern repeats x 8 rows = 10 x 10 cm in shell pattern',
    finishedSize: '85 x 105 cm (33.5 x 41.5 inches)',
    materials: [
      '8 skeins (50g / 135m each) Luxury Merino/Cashmere yarn in Rose Ivory',
      '4.0 mm crochet hook',
      'Blocking mats and rust-proof T-pins',
      'Tapestry needle and measuring tape'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Foundation stitches' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, pull loop, [yo, pull 2] twice' },
      { abbr: 'shell', name: 'Shell Stitch', meaning: '5 dc in specified stitch' },
      { abbr: 'v-st', name: 'V-Stitch', meaning: '(dc, ch 1, dc) in same stitch' }
    ],
    instructions: [
      {
        sectionTitle: 'Main Blanket Body',
        notes: 'Multiple of 6 + 2 for foundation chain.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation Chain',
            instruction: 'Ch 134 loosely using 4.0 mm hook.',
            stitchCount: '134 chains'
          },
          {
            stepNumber: 2,
            label: 'Row 1 (Pattern Setup)',
            instruction: 'Sc in 2nd ch from hook. *Skip 2 ch, 5 dc in next ch (shell), skip 2 ch, sc in next ch; repeat from * across to end. Turn.',
            stitchCount: '22 shells'
          },
          {
            stepNumber: 3,
            label: 'Row 2 (Alternating Fans)',
            instruction: 'Ch 3 (counts as dc), 2 dc in first sc. *Sc in center dc of next shell, 5 dc in next sc; repeat from * across, ending with 3 dc in final sc. Turn.',
            stitchCount: '21 full shells, 2 half shells'
          },
          {
            stepNumber: 4,
            label: 'Rows 3 - 88 (Pattern Continuation)',
            instruction: 'Repeat Rows 1 and 2 until blanket reaches 98 cm from foundation edge, ending with a Row 1 repeat.',
            stitchCount: '88 total rows'
          }
        ]
      },
      {
        sectionTitle: 'Victorian Scallop Border',
        notes: 'Work around all four edges continuously with corner expansions.',
        steps: [
          {
            stepNumber: 5,
            label: 'Border Round 1 (Even Foundation Frame)',
            instruction: 'Ch 1, sc evenly around all four sides of blanket, working (sc, ch 2, sc) in each corner. Sl st to join.',
            stitchCount: 'Even frame'
          },
          {
            stepNumber: 6,
            label: 'Border Round 2 (Picot Shell Trim)',
            instruction: '*Skip 2 sts, [7 dc with picot in 4th dc] in next st, skip 2 sts, sc in next st; repeat around perimeter. Wet block for breathtaking lace definition.',
            stitchCount: 'Border complete'
          }
        ]
      }
    ],
    image: '/images/hero_crochet_lifestyle.jpg',
    galleryImages: [
      '/images/hero_crochet_lifestyle.jpg'
    ],
    featured: true,
    trending: true,
    rating: 5.0,
    reviewCount: 284,
    pdfPageCount: 12,
    dateAdded: '2026-09-01'
  },
  {
    id: 'pat-lovable-loops-baby-santa-hat',
    slug: 'lovable-loops-classic-baby-santa-hat',
    title: 'Lovable Loops Classic Baby Santa Hat',
    category: 'baby-crochet',
    subcategory: 'Baby Hats & Bonnets',
    description: 'An iconic holiday stocking hat for baby featuring a tapered Christmas-red cone, stretchy white ribbed brim, and a fluffy snow-white pom-pom.',
    fullDescription: 'Celebrate baby’s first holiday season with the Lovable Loops Baby Santa Hat (designed by Melissa Hassler). Worked from the pointed apex down in joined rounds of double crochet, this festive hat gently flares into a relaxed, gently slouched stocking cap. The brim is finished in contrasting crisp white using textured front-post and back-post double crochet ribbing for a snug, gentle fit on tiny heads, and topped off with a giant fluffy faux-fur pom-pom. Perfect for Christmas card photos, family holiday gatherings, and newborn milestone portraits. Sized across 3 infant stages: 0–3 months, 3–6 months, and 6–12 months.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '2 - 3 hours',
    hookSize: '5.0 mm (US H/8)',
    yarnWeight: 'Worsted / Medium (#4)',
    yarnDetails: 'Worsted weight #4 acrylic or wool-blend yarn (e.g., Red Heart Super Saver or Caron Simply Soft): approx. 80–120 yds Cherry Red (Color A) and 30–45 yds Bright White (Color B)',
    gauge: '16 dc and 10 rows = 4" x 4" [10 x 10 cm] using 5.0 mm (US H/8) hook',
    finishedSize: 'Circumference: 0–3 mos (13"–14" [33–35.5 cm]), 3–6 mos (14"–15" [35.5–38 cm]), 6–12 mos (15"–17" [38–43 cm]). Hat height (excluding pom-pom): approx. 8" to 10" [20 to 25.5 cm]',
    materials: [
      'Worsted weight #4 yarn in Christmas Red (Color A): approx. 80–120 yards',
      'Worsted weight #4 yarn in Crisp White (Color B): approx. 30–45 yards',
      'Crochet Hook: 5.0 mm [US H/8] or size needed to obtain gauge',
      'Fluffy white faux-fur pom-pom (approx. 8–10 cm) or 3" yarn pom-pom',
      'Yarn tapestry needle for weaving in tails and securing pom-pom',
      'Tape measure and locking stitch marker'
    ],
    abbreviations: [
      { abbr: 'mr / adj-ring', name: 'Magic Ring', meaning: 'Adjustable foundation loop worked in the round' },
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'FPdc', name: 'Front Post Double Crochet', meaning: 'Insert hook from front to back to front around post of stitch below, yo, pull up loop, work dc as normal' },
      { abbr: 'BPdc', name: 'Back Post Double Crochet', meaning: 'Insert hook from back to front to back around post of stitch below, yo, pull up loop, work dc as normal' },
      { abbr: 'st / sts', name: 'Stitch / Stitches', meaning: 'Standard stitch count units' },
      { abbr: 'Rnd / Rnds', name: 'Round / Rounds', meaning: 'Joined rounds worked in circles' },
      { abbr: 'RS / WS', name: 'Right Side / Wrong Side', meaning: 'Designates facing side of hat' }
    ],
    instructions: [
      {
        sectionTitle: 'Pointed Apex & Tapered Cone (Color A - Red)',
        notes: 'Hat is worked in joined rounds from the cone tip downwards. Ch 2 at start of round does not count as a stitch.',
        steps: [
          {
            stepNumber: 1,
            label: 'Rounds 1–3: Starting the Cone Tip',
            instruction: 'With Christmas Red (Color A), make a magic ring, ch 2. Rnd 1: Work 6 dc into ring; join with sl st to first dc (6 dc). Pull tail to close tip. Rnd 2: Ch 2, 2 dc in each st around; join with sl st to first dc (12 dc). Rnd 3: Ch 2, dc in each st around; join with sl st (12 dc).',
            stitchCount: '12 dc (tapered point)'
          },
          {
            stepNumber: 2,
            label: 'Rounds 4–7: Gradual Conical Increases',
            instruction: 'Rnd 4: Ch 2, *2 dc in first st, dc in next st; rep from * around; join (18 dc). Rnd 5: Ch 2, dc in each st around; join (18 dc). Rnd 6: Ch 2, *2 dc in first st, dc in next 2 sts; rep from * around; join (24 dc). Rnd 7: Ch 2, dc in each st around; join (24 dc).',
            stitchCount: '24 dc'
          },
          {
            stepNumber: 3,
            label: 'Rounds 8–11: Mid-Cone Expansion',
            instruction: 'Rnd 8: Ch 2, *2 dc in first st, dc in next 3 sts; rep from * around; join (30 dc). Rnd 9: Ch 2, dc in each st around; join (30 dc). Rnd 10: Ch 2, *2 dc in first st, dc in next 4 sts; rep from * around; join (36 dc). Rnd 11: Ch 2, dc in each st around; join (36 dc).',
            stitchCount: '36 dc'
          }
        ]
      },
      {
        sectionTitle: 'Hat Circumference Sizing Rounds (Color A)',
        notes: 'Follow instructions for your desired infant size: 0–3 months, 3–6 months, or 6–12 months.',
        steps: [
          {
            stepNumber: 4,
            label: 'Size 0–3 Months (Final Red Rounds)',
            instruction: 'Rnd 12: Ch 2, *2 dc in first st, dc in next 5 sts; rep from * around; join (42 dc). Rnds 13–15: Ch 2, dc in each st around; join (42 dc). Fasten off Color A (Red).',
            stitchCount: '42 dc (circumference approx. 13"–14")'
          },
          {
            stepNumber: 5,
            label: 'Size 3–6 Months (Final Red Rounds)',
            instruction: 'Rnd 12: Ch 2, *2 dc in first st, dc in next 5 sts; rep from * around; join (42 dc). Rnd 13: Ch 2, dc in each st around; join (42 dc). Rnd 14: Ch 2, *2 dc in first st, dc in next 6 sts; rep from * around; join (48 dc). Rnds 15–17: Ch 2, dc in each st around; join (48 dc). Fasten off Color A (Red).',
            stitchCount: '48 dc (circumference approx. 14"–15")'
          },
          {
            stepNumber: 6,
            label: 'Size 6–12 Months (Final Red Rounds)',
            instruction: 'Rnd 12: Ch 2, *2 dc in first st, dc in next 5 sts; rep from * around; join (42 dc). Rnd 13: Ch 2, dc in each st around; join (42 dc). Rnd 14: Ch 2, *2 dc in first st, dc in next 6 sts; rep from * around; join (48 dc). Rnd 15: Ch 2, *2 dc in first st, dc in next 7 sts; rep from * around; join (54 dc). Rnds 16–18: Ch 2, dc in each st around; join (54 dc). Fasten off Color A (Red).',
            stitchCount: '54 dc (circumference approx. 15"–17")'
          }
        ]
      },
      {
        sectionTitle: 'White Ribbed Brim (Color B) & Pom-Pom Topper',
        notes: 'Post-stitch ribbing ensures elasticity so the Santa hat stays securely on baby’s head.',
        steps: [
          {
            stepNumber: 7,
            label: 'Brim Round 1: Foundation Round',
            instruction: 'Join Crisp White (Color B) with sl st in any st along the bottom edge of hat. Ch 2, dc in each st around; join with sl st to first dc (42 [48, 54] dc).',
            stitchCount: '42 (48, 54) dc'
          },
          {
            stepNumber: 8,
            label: 'Brim Rounds 2–4: Stretchy Post Stitch Ribbing',
            instruction: 'Ch 2, *FPdc around first st, BPdc around next st; rep from * alternating front and back post stitches around. Join with sl st to first FPdc. Repeat for 2 to 3 rounds until white cuff measures approx. 1.25" to 1.5" [3 to 4 cm] wide. Fasten off and weave in all yarn ends neatly on WS.',
            stitchCount: 'Plush ribbed elastic brim'
          },
          {
            stepNumber: 9,
            label: 'Attaching White Pom-Pom',
            instruction: 'Sew the fluffy white faux-fur pom-pom (or 3" yarn pom-pom) securely to the tip of the pointed red cone. Tie inside knots firmly to withstand handling. Fluff the pom-pom gently, fold the tip slightly to the side, and get camera ready for holiday smiles!',
            stitchCount: 'Finished festive baby Santa hat'
          }
        ]
      }
    ],
    image: '/images/lovable_loops_baby_santa_hat.jpg',
    galleryImages: [
      '/images/lovable_loops_baby_santa_hat.jpg',
      '/images/lovable_loops_baby_santa_hat_hat_detail.jpg',
      '/images/lovable_loops_baby_santa_hat_brim_detail.jpg'
    ],
    featured: true,
    trending: true,
    seasonal: 'winter',
    rating: 4.99,
    reviewCount: 478,
    pdfPageCount: 3,
    pdfUrl: '/patterns/lovable_loops_baby_santa_hat.pdf',
    dateAdded: '2026-11-12'
  },
  {
    id: 'pat-bag-french-market-tote',
    slug: 'french-linen-mesh-market-tote',
    title: 'French Linen Mesh Market Tote',
    category: 'crochet-bags',
    subcategory: 'Market Bags',
    description: 'An effortless Parisian-style cotton mesh market tote with a sturdy oval single-crochet base and wide stretch-resistant shoulder straps.',
    fullDescription: 'Craft your new everyday farmers-market companion with the French Linen Mesh Market Tote. Worked from the bottom up in unbleached 100% cotton yarn, this spacious carryall pairs a solid, structured oval base with breezy double-crochet filet mesh sides that expand comfortably for fresh blooms, groceries, or beach reads. Finished with reinforced thermal single-crochet straps designed to resist stretching even when fully loaded.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '4 - 5 hours',
    hookSize: '4.5 mm (US G+/7)',
    yarnWeight: 'Worsted / Aran Cotton (#4)',
    yarnDetails: '220g 100% Combed Cotton Worsted Yarn (e.g., Lily Sugar’n Cream or Drops Paris) in Natural Linen Cream',
    gauge: '16 sc x 18 rows = 10 x 10 cm (4 x 4 inches) on solid base',
    finishedSize: '36 cm wide x 34 cm tall (14" x 13.5") excluding straps; strap drop 26 cm (10")',
    materials: [
      '220g (approx. 360 yds) 100% Cotton Worsted (#4) yarn in Natural Linen Cream',
      '4.5 mm (US G+/7) crochet hook',
      '4 locking stitch markers for strap placement',
      'Tapestry needle and optional leather "Handmade" label'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Insert hook, yarn over, pull up loop, yarn over, pull through 2 loops' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Yarn over, insert hook, pull up loop, [yo, pull through 2 loops] twice' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Insert hook, yarn over, pull through stitch and loop on hook' },
      { abbr: 'ch-sp', name: 'Chain Space', meaning: 'Open mesh space formed by chaining between stitches' }
    ],
    instructions: [
      {
        sectionTitle: 'Structured Oval Base',
        notes: 'Worked in continuous oval rounds around both sides of the foundation chain so the bag sits flat.',
        steps: [
          {
            stepNumber: 1,
            label: 'Foundation & Oval Expansion (Rounds 1–8)',
            instruction: 'Ch 32. Work 3 sc in 2nd ch from hook, sc in next 29 chs, 3 sc in last ch; continue along opposite side with sc in next 29 chs (64 sc). Increase at both rounded ends by 6 sts each round for 7 more rounds until base measures approx. 12 cm x 32 cm (106 sc total).',
            stitchCount: '106 sc'
          }
        ]
      },
      {
        sectionTitle: 'Airy Filet Mesh Body & Reinforced Rim',
        notes: 'Transition seamlessly into open lattice windows for lightweight stretch.',
        steps: [
          {
            stepNumber: 2,
            label: 'Mesh Body (Rounds 9–28)',
            instruction: 'Ch 4 (counts as dc + ch 1), *skip 1 st, dc in next st, ch 1; rep from * around; join with sl st to 3rd ch of beg ch-4 (53 mesh windows). Repeat for 20 rounds until body reaches 28 cm tall.',
            stitchCount: '53 mesh windows per round'
          },
          {
            stepNumber: 3,
            label: 'Top Band & Stretch-Resistant Straps',
            instruction: 'Work 4 rounds of tight sc around the upper rim (106 sc). Place markers symmetrically for two straps spaced 18 sts apart on front and back. For each strap, ch 62, skip 18 rim sts, anchor with sc, then work 3 rounds of sc + 1 final round of slip stitches along both strap edges for firm, comfortable shoulder handles.',
            stitchCount: 'Finished market tote'
          }
        ]
      }
    ],
    image: crochetMarketToteImg,
    galleryImages: [
      crochetMarketToteImg
    ],
    featured: true,
    trending: true,
    seasonal: 'summer',
    rating: 4.98,
    reviewCount: 312,
    pdfPageCount: 6,
    dateAdded: '2026-11-28'
  },
  {
    id: 'pat-bag-meadow-daisy-tote',
    slug: 'meadow-daisy-granny-square-tote',
    title: 'Meadow Daisy Granny Square Tote',
    category: 'crochet-bags',
    subcategory: 'Granny Square Bags',
    description: 'A cheerful floral daisy granny square shoulder tote crafted in soft sage green, warm ivory, honey yellow, and dusty rose cotton yarn.',
    fullDescription: 'Celebrate timeless handmade charm with the Meadow Daisy Granny Square Tote. Built from 19 plush floral daisy squares joined with neat flat braid seams in dusty rose, this square-silhouette shoulder bag carries books, yarn projects, or daily essentials with effortless vintage flair. Finished with a clean sage-green rim and dense ribbed double handles.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '6 - 8 hours',
    hookSize: '5.0 mm (US H/8)',
    yarnWeight: 'Worsted / Medium Cotton (#4)',
    yarnDetails: '100% Cotton Worsted Yarn: 100g Sage Green, 100g Warm Ivory, 80g Dusty Rose, and 40g Honey Gold',
    gauge: 'Each 4-round Daisy Square = 11.5 x 11.5 cm (4.5" x 4.5") blocked',
    finishedSize: '34 cm wide x 34 cm tall (13.5" x 13.5") with 28 cm (11") handle drop',
    materials: [
      '100g Sage Green, 100g Warm Ivory, 80g Dusty Rose, and 40g Honey Gold cotton worsted yarn',
      '5.0 mm (US H/8) crochet hook',
      'Yarn tapestry needle and blocking mat with pins',
      'Optional cotton fabric lining'
    ],
    abbreviations: [
      { abbr: 'mr', name: 'Magic Ring', meaning: 'Adjustable center loop' },
      { abbr: 'cl', name: '3-dc Cluster', meaning: '3 double crochets joined together at top to form plump daisy petals' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Standard double crochet' },
      { abbr: 'tr', name: 'Treble Crochet', meaning: 'Yarn over twice, insert hook, pull up loop, [yo, pull 2] 3 times' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Standard single crochet' }
    ],
    instructions: [
      {
        sectionTitle: 'Daisy Granny Squares (Make 19)',
        notes: '9 squares for the front panel, 9 squares for the back panel, plus optional side gusset or folded 13-square classic layout.',
        steps: [
          {
            stepNumber: 1,
            label: 'Rounds 1–2: Daisy Center & Petals',
            instruction: 'With Honey Gold, work 12 dc into MR; join and fasten off. Join Warm Ivory in any st; work 12 plump 3-dc petal clusters separated by ch 1 around; join and fasten off.',
            stitchCount: '12 daisy petals'
          },
          {
            stepNumber: 2,
            label: 'Rounds 3–4: Sage & Dusty Rose Squaring',
            instruction: 'Join Sage Green in any ch-1 sp; square the circle with (3 tr, ch 2, 3 tr) in 4 corners and two 3-dc groups along each side. Join Dusty Rose for Round 4 working classic granny clusters around all sides and corners.',
            stitchCount: '11.5 cm floral square'
          }
        ]
      },
      {
        sectionTitle: 'Joining & Sage Shoulder Straps',
        notes: 'Whipstitch or flat slip-stitch join squares with RS facing for a crisp tailored grid.',
        steps: [
          {
            stepNumber: 3,
            label: 'Grid Assembly & Double Straps',
            instruction: 'Join two 3x3 square panels along the left, right, and bottom edges. Work 2 rounds of sc in Sage Green along the top opening. Crochet two sturdy 6-stitch-wide sc straps (approx. 58 cm long) and stitch securely inside the top corners.',
            stitchCount: 'Completed daisy tote'
          }
        ]
      }
    ],
    image: daisyGrannyBagImg,
    galleryImages: [
      daisyGrannyBagImg
    ],
    featured: true,
    trending: true,
    seasonal: 'spring',
    rating: 4.99,
    reviewCount: 248,
    pdfPageCount: 8,
    dateAdded: '2026-11-28'
  },
  {
    id: 'pat-bag-riviera-crossbody',
    slug: 'riviera-woven-crossbody-bag',
    title: 'Riviera Woven Crossbody Bag',
    category: 'crochet-bags',
    subcategory: 'Crossbody Bags',
    description: 'A minimalist structured crossbody bag in warm oatmeal cotton cord with dense woven texture, wooden toggle clasp, and braided strap.',
    fullDescription: 'Elevate your everyday wardrobe with the Riviera Woven Crossbody Bag. Crocheted in sturdy 3mm braided cotton cord using the ultra-dense waistcoat/thermal single crochet stitch, this structured satchel holds its crisp rectangular silhouette without requiring plastic canvas. Complete with an integrated fold-over flap, hand-carved wooden toggle button loop, antique brass D-rings, and a thick braided cord crossbody strap.',
    isPremium: true,
    price: 5.50,
    difficulty: 'Intermediate',
    estimatedTime: '5 - 7 hours',
    hookSize: '5.5 mm (US I/9)',
    yarnWeight: 'Bulky Cotton Cord (#5 / 3mm Macramé Cord)',
    yarnDetails: '250g (approx. 110m) 3mm Braided Cotton Cord in Warm Oatmeal Beige',
    gauge: '12 sc x 14 rows = 10 x 10 cm (4 x 4 inches) in firm tension',
    finishedSize: '23 cm wide x 19 cm tall x 7 cm deep (9" x 7.5" x 2.75")',
    materials: [
      '250g 3mm Braided Cotton Cord in Warm Oatmeal Beige',
      '5.5 mm (US I/9) ergonomic crochet hook',
      '1 wooden toggle button (40mm)',
      '2 antique brass D-rings (20mm) and 2 swivel lobster clasps',
      'Tapestry needle and scissors'
    ],
    abbreviations: [
      { abbr: 'ch', name: 'Chain', meaning: 'Standard chain stitch' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Standard single crochet worked firmly' },
      { abbr: 'blo', name: 'Back Loop Only', meaning: 'Work into back loop to create clean architectural crease lines' },
      { abbr: 'sl st', name: 'Slip Stitch', meaning: 'Used for invisible round joins and reinforced flap edging' }
    ],
    instructions: [
      {
        sectionTitle: 'Structured Box Base & Body Walls',
        notes: 'Work seamlessly from the rectangular base up so side walls stand upright on their own.',
        steps: [
          {
            stepNumber: 1,
            label: 'Base & Body Rounds',
            instruction: 'Ch 24, work 4 oval rounds of sc (62 sts total). Work Round 5 strictly in BLO to define the crisp base edge. Work 19 rounds of firm sc in continuous spirals until bag body measures 18 cm tall.',
            stitchCount: '62 sts per round'
          }
        ]
      },
      {
        sectionTitle: 'Fold-Over Flap, Toggle Loop & Braided Strap',
        notes: 'Flap extends directly from the back wall for seamless strength.',
        steps: [
          {
            stepNumber: 2,
            label: 'Flap & Toggle Closure',
            instruction: 'Continue working back-and-forth in rows across the 26 back-panel stitches for 13 rows. Work a centered ch-8 toggle loop on the final row, then slip-stitch around the entire flap border. Sew the wooden toggle button centered on the front body.',
            stitchCount: 'Structured flap complete'
          },
          {
            stepNumber: 3,
            label: 'D-Ring Tabs & Braided Crossbody Strap',
            instruction: 'Crochet D-rings directly into both upper side gussets. Cut 6 strands of cotton cord (150 cm each), attach to swivel clasps, and work a tight 3-strand double-cord braid for a comfortable 115 cm crossbody strap.',
            stitchCount: 'Completed crossbody satchel'
          }
        ]
      }
    ],
    image: wovenCrossbodyBagImg,
    galleryImages: [
      wovenCrossbodyBagImg
    ],
    featured: false,
    trending: true,
    seasonal: 'fall',
    rating: 4.97,
    reviewCount: 164,
    pdfPageCount: 10,
    dateAdded: '2026-11-28'
  },
  {
    id: 'pat-6',
    slug: 'classic-heritage-teddy-bear',
    title: 'Classic Heritage Amigurumi Teddy Bear',
    category: 'amigurumi',
    subcategory: 'Teddy Bears',
    description: 'A timeless vintage-inspired teddy bear with moveable jointed arms, hand-embroidered nose, and gingham necktie.',
    fullDescription: 'Evoking the magic of antique nursery companions, this heritage teddy bear is crafted with ultra-soft organic wool yarn. Featuring perfectly proportioned ears, gentle snout embroidery, and articulated button-jointed limbs.',
    isPremium: false,
    difficulty: 'Easy',
    estimatedTime: '5 - 7 hours',
    hookSize: '3.0 mm (US D/3)',
    yarnWeight: 'Sport / DK Cotton Blend (#3)',
    yarnDetails: '100g Soft Oatmeal Wool & 10g Chocolate Brown for embroidery',
    gauge: '22 sc x 24 rounds = 10 x 10 cm',
    finishedSize: '20 cm (8 inches) sitting',
    materials: [
      '100g Natural Oatmeal DK Yarn',
      '10g Dark Chocolate thread for snout & claws',
      'Safety eyes or embroidered eyes',
      'Gingham bow ribbon (15mm wide)',
      'Fiberfill stuffing'
    ],
    abbreviations: [
      { abbr: 'mr', name: 'Magic Ring', meaning: 'Magic loop' },
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Single crochet' },
      { abbr: 'dec', name: 'Decrease', meaning: 'Single crochet decrease' }
    ],
    instructions: [
      {
        sectionTitle: 'Bear Head & Snout',
        notes: 'Stuff muzzle firmly before completing head decrease rounds.',
        steps: [
          {
            stepNumber: 1,
            label: 'Snout',
            instruction: 'MR, 6 sc (6). Inc in each st (12). [1 sc, inc] around (18). 2 rounds even (18). Fasten off leaving long tail for sewing.',
            stitchCount: '18 stitches'
          },
          {
            stepNumber: 2,
            label: 'Head',
            instruction: 'MR, 6 sc. Expand up to 48 stitches, work 8 rounds even, then decrease down to 18 stitches. Sew snout in center and embroider nose.',
            stitchCount: '48 to 18 stitches'
          }
        ]
      }
    ],
    image: '/images/cat_amigurumi_animals.jpg',
    galleryImages: [
      '/images/cat_amigurumi_animals.jpg'
    ],
    featured: true,
    trending: false,
    rating: 4.97,
    reviewCount: 189,
    pdfPageCount: 10,
    dateAdded: '2026-07-15'
  },
  {
    id: 'pat-7',
    slug: 'sweet-pea-cardigan-and-bonnet',
    title: 'Sweet Pea Bonnet & Cardigan Set',
    category: 'baby-crochet',
    subcategory: 'Baby Clothes',
    description: 'An ethereal newborn cardigan and bonnet set with delicate floral eyelet yoke and mother-of-pearl buttons.',
    fullDescription: 'A sublime heirloom layette piece. The Sweet Pea Cardigan is worked top-down seamlessly with raglan sleeves and delicate floral leaf eyelet clusters along the chest and hem. Accompanied by a matching vintage pixie bonnet with soft ties.',
    isPremium: true,
    price: 6.95,
    difficulty: 'Intermediate',
    estimatedTime: '10 - 14 hours',
    hookSize: '3.5 mm (US E/4)',
    yarnWeight: 'Sport / Baby Merino (#2)',
    yarnDetails: '150g Debbie Bliss Baby Cashmerino in Pale Blush & Vanilla',
    gauge: '22 sts x 12 rows = 10 x 10 cm in dc pattern',
    finishedSize: 'Sizes: Newborn, 0-3m, 3-6m, 6-12m',
    materials: [
      '3 skeins (50g / 125m each) Baby Cashmerino in Blush Pink',
      '3.5 mm hook',
      '4 genuine mother-of-pearl buttons (12mm)',
      'Stitch markers and tapestry needle'
    ],
    abbreviations: [
      { abbr: 'raglan', name: 'Raglan Corner', meaning: '(dc, ch 2, dc) in space' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Standard double crochet' }
    ],
    instructions: [
      {
        sectionTitle: 'Seamless Raglan Yoke',
        notes: 'Top-down yoke working both back, shoulders, and front panels simultaneously.',
        steps: [
          {
            stepNumber: 1,
            label: 'Neck Foundation',
            instruction: 'Ch 53. Row 1: Dc in 3rd ch from hook, [7 front sts, raglan, 8 sleeve sts, raglan, 17 back sts, raglan, 8 sleeve sts, raglan, 7 front sts].',
            stitchCount: '55 stitches'
          },
          {
            stepNumber: 2,
            label: 'Yoke Growth & Sleeve Separation',
            instruction: 'Repeat raglan growth for 10 rows. Separate sleeve stitches onto waste yarn. Join body panels and continue down in floral lace stitch.',
            stitchCount: 'Body established'
          }
        ]
      }
    ],
    image: '/images/hero_crochet_lifestyle.jpg',
    galleryImages: [
      '/images/hero_crochet_lifestyle.jpg'
    ],
    featured: false,
    trending: true,
    rating: 4.99,
    reviewCount: 167,
    pdfPageCount: 14,
    dateAdded: '2026-08-30'
  },
  {
    id: 'pat-bag-coastal-raffia-tote',
    slug: 'sunlit-coastal-raffia-beach-tote',
    title: 'Sunlit Coastal Raffia Beach Tote',
    category: 'crochet-bags',
    subcategory: 'Beach Bags',
    description: 'A spacious natural raffia straw beach tote featuring a reinforced oval base, textured shell-stitch body, and delicate scalloped rim.',
    fullDescription: 'Designed for sun-drenched coastal escapes and effortless resort style, the Sunlit Coastal Raffia Beach Tote is crocheted from lightweight, water-resistant paper raffia yarn. A dense single-crochet lower basket transitions into alternating bands of airy crossed double crochets and scalloped shell borders, paired with double-thick woven handles strong enough for towels, sun hats, and vacation reads.',
    isPremium: true,
    price: 5.90,
    difficulty: 'Intermediate',
    estimatedTime: '6 - 8 hours',
    hookSize: '4.0 mm (US G/6)',
    yarnWeight: 'Paper Raffia Ribbon (#3/#4)',
    yarnDetails: '250g (approx. 500m) Natural Paper Raffia Yarn (e.g., Wool and the Gang Ra-Ra Raffia) in Desert Sand',
    gauge: '15 sc x 17 rows = 10 x 10 cm (4 x 4 inches)',
    finishedSize: '42 cm wide x 32 cm tall x 14 cm base depth (16.5" x 12.5" x 5.5")',
    materials: [
      '250g Natural Paper Raffia yarn in Desert Sand',
      '4.0 mm (US G/6) crochet hook',
      'Locking stitch markers',
      'Steam iron (low setting with pressing cloth) for shaping'
    ],
    abbreviations: [
      { abbr: 'sc', name: 'Single Crochet', meaning: 'Single crochet' },
      { abbr: 'dc', name: 'Double Crochet', meaning: 'Standard double crochet' },
      { abbr: 'x-dc', name: 'Crossed Double Crochet', meaning: 'Skip 1 st, dc in next st, dc back into skipped st' },
      { abbr: 'shell', name: '5-dc Scallop Shell', meaning: '5 dc worked into same stitch along top border' }
    ],
    instructions: [
      {
        sectionTitle: 'Reinforced Raffia Base & Lower Basket',
        notes: 'Work smoothly without pulling raffia tightly to maintain even ribbon drape.',
        steps: [
          {
            stepNumber: 1,
            label: 'Oval Base & Basket Walls',
            instruction: 'Ch 36 and work 10 oval rounds of sc (116 sts). Work 8 straight rounds of sc without increases to create the solid lower basket section.',
            stitchCount: '116 sts'
          },
          {
            stepNumber: 2,
            label: 'Crossed Stitch Body & Scalloped Rim',
            instruction: 'Alternate 2 rounds of crossed double crochet (x-dc) with 2 rounds of sc for 18 rounds. Finish the top edge with a continuous scalloped 5-dc shell border and attach two reinforced tubular raffia handles.',
            stitchCount: 'Finished beach tote'
          }
        ]
      }
    ],
    image: raffiaBeachToteImg,
    galleryImages: [
      raffiaBeachToteImg
    ],
    featured: true,
    trending: false,
    seasonal: 'summer',
    rating: 4.96,
    reviewCount: 142,
    pdfPageCount: 11,
    dateAdded: '2026-11-28'
  }
];
