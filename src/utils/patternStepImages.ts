import { Pattern } from '../types';
import stepMagicRingHandsImg from '../assets/images/step_magic_ring_hands_1795882124913.jpg';
import stepMagicRingStitchesImg from '../assets/images/step_magic_ring_stitches_1795882127055.jpg';
import stepInvisibleDecreaseImg from '../assets/images/step_invisible_decrease_1795882127852.jpg';
import stepPatternReadingDeskImg from '../assets/images/step_pattern_reading_desk_1795882129642.jpg';
import stepWetBlockingPinsImg from '../assets/images/step_wet_blocking_pins_1795882129843.jpg';
import stepCrochetSeamAssemblyImg from '../assets/images/step_crochet_seam_assembly_1795882131279.jpg';
import wipOvalSoleImg from '../assets/images/wip_oval_sole_foundation_1795884493730.jpg';
import wipGrannySquareImg from '../assets/images/wip_granny_square_motif_1795884495873.jpg';
import wipHatCrownImg from '../assets/images/wip_hat_crown_rounds_1795884495164.jpg';
import wipMeshStitchImg from '../assets/images/wip_mesh_stitch_texture_1795884498157.jpg';
import wipRibbedCuffImg from '../assets/images/wip_ribbed_cuff_border_1795884498767.jpg';
import wipAmigurumiAssemblyImg from '../assets/images/wip_amigurumi_shaping_assembly_1795884500125.jpg';

export interface StepVisual {
  src: string;
  caption: string;
  alt: string;
  badge: string;
}

export interface PatternVisualPlan {
  mode: 'per-step' | 'per-section';
  sectionVisuals: Record<number, StepVisual>;
  stepVisuals: Record<string, StepVisual>;
}

interface WipCandidate {
  src: string;
  keywords: RegExp;
  label: string;
  defaultCaption: string;
  priority: number;
}

const WIP_LIBRARY: WipCandidate[] = [
  {
    src: wipOvalSoleImg,
    keywords: /\b(sole|oval|box base|structured base|reinforced.*base|foundation.*oval|bootie.*base)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Crocheting continuous oval foundation rounds around both sides of the starting chain with a stitch marker.',
    priority: 10,
  },
  {
    src: wipGrannySquareImg,
    keywords: /\b(granny|sunburst|daisy|hexagon|motif|square motif|squaring|block motif|polka|petal|floral|bloom)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Building floral cluster petals and corner chain-2 spaces to square each modular motif evenly.',
    priority: 10,
  },
  {
    src: wipAmigurumiAssemblyImg,
    keywords: /\b(amigurumi|bear|bunny|teddy|muzzle|snout|stuff|polyfill|ears|eyes|nose|facial|applique|rattle|fish)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Stuffing firmly with polyfill and arranging crocheted ears, muzzle, and tapestry needle for clean assembly.',
    priority: 10,
  },
  {
    src: wipHatCrownImg,
    keywords: /\b(crown|top-down|raglan|yoke|circumference|sizing rounds|apex|cone|beanie|hat body|bodice)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Expanding top-down circular increase rounds evenly while tracking round starts with a stitch marker.',
    priority: 9,
  },
  {
    src: wipMeshStitchImg,
    keywords: /\b(mesh|filet|lace|ripple|wave|v-stitch|shell|cluster|skirt|flared|sweater body|sleeves|blanket body|basket|lower basket|texture rows|foot textured)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Working airy stitch repeats row by row with relaxed, even loop tension across open spaces.',
    priority: 9,
  },
  {
    src: stepInvisibleDecreaseImg,
    keywords: /\b(decrease|instep|vamp|toe shaping|shaping|taper|dec|inv dec|sc2tog|dc2tog|contoured)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Shaping smooth, gap-free curves using tidy decreases so stitches sit flush with zero bumps.',
    priority: 9,
  },
  {
    src: stepCrochetSeamAssemblyImg,
    keywords: /\b(join|joining|seam|seaming|assembly|matrix|checkerboard|honeycomb|grid|heel seam|band assembly|layout|straps|handles|d-ring)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Aligning finished edges right-side up and seaming flat through the back loops with a blunt tapestry needle.',
    priority: 9,
  },
  {
    src: wipRibbedCuffImg,
    keywords: /\b(cuff|rib|ribbing|brim|border|edging|trim|scallop|picot|collar|flap|toggle|rim|top band|ruffle|flutter|neckband|ties|ribbon)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Working crisp post ribbing and decorative scalloped border stitches cleanly along the finished edge.',
    priority: 9,
  },
  {
    src: stepMagicRingStitchesImg,
    keywords: /\b(magic ring|mr\b|center circle|foundation ring|round 1|rounds 1|setup|toe cap|head)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Working first-round stitches tightly into an adjustable center ring and clipping a locking stitch marker.',
    priority: 8,
  },
  {
    src: stepMagicRingHandsImg,
    keywords: /\b(cast on|start|ring|loop|foundation|chain)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Forming the starting yarn wrap cleanly on your hook to anchor the first round without center gaps.',
    priority: 7,
  },
  {
    src: stepWetBlockingPinsImg,
    keywords: /\b(block|blocking|finishing|styling|repeat|frame|heirloom|perimeter|pair)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Wet-blocking and pinning corners squarely along mat grid lines to open lace stitches and set measurements.',
    priority: 7,
  },
  {
    src: stepPatternReadingDeskImg,
    keywords: /\b(gauge|swatch|stripe|sequence|quantity|quantities|breakdown|materials|notes|setup)\b/i,
    label: 'Work-in-Progress Photo',
    defaultCaption: 'Checking stitch gauge with a rigid ruler and staging yarn colors, hooks, and stitch markers before starting.',
    priority: 8,
  },
];

const DETAIL_FILE_RULES: { sectionPattern: RegExp; filePattern: RegExp }[] = [
  { sectionPattern: /\b(sole|ridge|oval)\b/i, filePattern: /sole_detail/i },
  { sectionPattern: /\b(cuff|ankle|ribbon|sleeve)\b/i, filePattern: /(cuff_detail|collar_ring_detail)/i },
  { sectionPattern: /\b(brim|pom-?pom|topper)\b/i, filePattern: /(brim_detail|pompom_detail)/i },
  { sectionPattern: /\b(toe|foot)\b/i, filePattern: /toe_detail/i },
  { sectionPattern: /\b(bodice|neckline|strap)\b/i, filePattern: /bodice_detail/i },
  { sectionPattern: /\b(skirt|flared|twirl)\b/i, filePattern: /skirt_detail/i },
  { sectionPattern: /\b(face|muzzle|embroidery|collar)\b/i, filePattern: /(face_detail|collar_ring_detail)/i },
  { sectionPattern: /\b(ear|earflap)\b/i, filePattern: /ear_detail/i },
  { sectionPattern: /\b(planet|saturn|applique)\b/i, filePattern: /planet_detail/i },
  { sectionPattern: /\b(bib)\b/i, filePattern: /bib_detail/i },
  { sectionPattern: /\b(bootie|booties)\b/i, filePattern: /booties_detail/i },
  { sectionPattern: /\b(swatch|piqué|stitch|cluster|texture)\b/i, filePattern: /(stitch_detail|swatch)/i },
];

function pickUniqueVisual(
  textContext: string,
  sectionTitle: string,
  pattern: Pattern,
  usedUrls: Set<string>,
  preferDetailPhoto: boolean,
  stageIndex: number
): StepVisual {
  const detailPhotos = (pattern.galleryImages || [])
    .slice(1)
    .filter((img) => img && img !== pattern.image && !usedUrls.has(img));

  // If this is a stitch-detail or later section and a specific close-up detail photo matches it cleanly, use that close-up!
  if (preferDetailPhoto && detailPhotos.length > 0) {
    for (const rule of DETAIL_FILE_RULES) {
      if (rule.sectionPattern.test(sectionTitle) || rule.sectionPattern.test(textContext)) {
        const matchedDetail = detailPhotos.find((url) => rule.filePattern.test(url));
        if (matchedDetail) {
          usedUrls.add(matchedDetail);
          return {
            src: matchedDetail,
            caption: `Close-up stitch detail — ${sectionTitle}`,
            alt: `${pattern.title} stitch detail for ${sectionTitle}`,
            badge: 'Pattern Stitch Detail',
          };
        }
      }
    }
  }

  // Otherwise match the best unused hands-on Work-in-Progress crochet photograph
  let bestCandidate: WipCandidate | null = null;
  let bestScore = -1;

  for (const candidate of WIP_LIBRARY) {
    if (usedUrls.has(candidate.src)) continue;
    let score = 0;
    if (candidate.keywords.test(sectionTitle)) score += candidate.priority * 3;
    if (candidate.keywords.test(textContext)) score += candidate.priority;
    if (score > bestScore) {
      bestScore = score;
      bestCandidate = candidate;
    }
  }

  if (bestCandidate && bestScore > 0) {
    usedUrls.add(bestCandidate.src);
    return {
      src: bestCandidate.src,
      caption: bestCandidate.defaultCaption,
      alt: `${pattern.title} — ${sectionTitle} step-by-step guide`,
      badge: bestCandidate.label,
    };
  }

  // If no strong WIP keyword match, try an unused detail photo of this pattern first
  if (detailPhotos.length > 0) {
    const nextDetail = detailPhotos[0];
    usedUrls.add(nextDetail);
    return {
      src: nextDetail,
      caption: `Close-up stitch reference — ${sectionTitle}`,
      alt: `${pattern.title} close-up reference for ${sectionTitle}`,
      badge: 'Pattern Stitch Detail',
    };
  }

  // Final deterministic fallback: pick the next unused stage-appropriate WIP photo (never repeating!)
  const orderedFallback = [
    stepPatternReadingDeskImg,
    stepMagicRingStitchesImg,
    wipOvalSoleImg,
    wipMeshStitchImg,
    stepInvisibleDecreaseImg,
    stepCrochetSeamAssemblyImg,
    wipRibbedCuffImg,
    stepWetBlockingPinsImg,
    wipGrannySquareImg,
    wipHatCrownImg,
    wipAmigurumiAssemblyImg,
    stepMagicRingHandsImg,
  ];
  const fallbackSrc =
    orderedFallback.find((url) => !usedUrls.has(url)) ||
    orderedFallback[stageIndex % orderedFallback.length];

  usedUrls.add(fallbackSrc);
  const candidateMeta = WIP_LIBRARY.find((c) => c.src === fallbackSrc);

  return {
    src: fallbackSrc,
    caption: candidateMeta?.defaultCaption || `Step-by-step crochet technique for ${sectionTitle}.`,
    alt: `${pattern.title} — ${sectionTitle} step-by-step guide`,
    badge: 'Work-in-Progress Photo',
  };
}

/**
 * Builds a complete, strictly deduplicated step-by-step visual plan for a pattern article.
 * - Never repeats the top hero product photo inside instruction steps.
 * - Never reuses the same photo across two parts or steps in the same article.
 * - Uses per-step visuals for concise patterns (<= 6 steps, e.g. Crochet Bags) and
 *   per-section work-in-progress visuals for multi-part patterns.
 */
export function buildPatternVisualPlan(pattern: Pattern): PatternVisualPlan {
  const totalSteps = pattern.instructions.reduce((sum, sec) => sum + sec.steps.length, 0);
  const mode: 'per-step' | 'per-section' = totalSteps <= 6 ? 'per-step' : 'per-section';

  // Reserve the hero image so step visuals ALWAYS show actual WIP construction or close-up details
  const usedUrls = new Set<string>([pattern.image]);
  const sectionVisuals: Record<number, StepVisual> = {};
  const stepVisuals: Record<string, StepVisual> = {};

  if (mode === 'per-step') {
    let globalIdx = 0;
    pattern.instructions.forEach((section, sIdx) => {
      section.steps.forEach((step, stepIdx) => {
        const key = `${sIdx}-${stepIdx}`;
        if (step.image) {
          usedUrls.add(step.image);
          stepVisuals[key] = {
            src: step.image,
            caption: step.imageCaption || step.label,
            alt: `${pattern.title} — ${step.label}`,
            badge: 'Step Photo',
          };
        } else {
          const context = `${section.sectionTitle} ${section.notes || ''} ${step.label} ${step.instruction}`;
          stepVisuals[key] = pickUniqueVisual(
            context,
            step.label,
            pattern,
            usedUrls,
            globalIdx > 0,
            globalIdx
          );
        }
        globalIdx += 1;
      });
    });
    return { mode, sectionVisuals, stepVisuals };
  }

  // Multi-part patterns: every section gets a unique stage-matched WIP or close-up detail photo
  pattern.instructions.forEach((section, sIdx) => {
    if (section.image) {
      usedUrls.add(section.image);
      sectionVisuals[sIdx] = {
        src: section.image,
        caption: section.imageCaption || `Visual guide — ${section.sectionTitle}`,
        alt: `${pattern.title} — ${section.sectionTitle}`,
        badge: 'Step-by-Step Guide',
      };
    } else {
      const stepsSummary = section.steps.map((st) => `${st.label} ${st.instruction}`).join(' ');
      const context = `${section.sectionTitle} ${section.notes || ''} ${stepsSummary}`;
      // Section 0 prefers real WIP construction; sections 1+ can pair real close-up details where matched
      sectionVisuals[sIdx] = pickUniqueVisual(
        context,
        section.sectionTitle,
        pattern,
        usedUrls,
        sIdx > 0,
        sIdx
      );
    }

    // Preserve any explicitly set step-level images too
    section.steps.forEach((step, stepIdx) => {
      if (step.image) {
        const key = `${sIdx}-${stepIdx}`;
        stepVisuals[key] = {
          src: step.image,
          caption: step.imageCaption || step.label,
          alt: `${pattern.title} — ${step.label}`,
          badge: 'Step Photo',
        };
      }
    });
  });

  return { mode, sectionVisuals, stepVisuals };
}
