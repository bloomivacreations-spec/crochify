import { Pattern } from '../types';

export interface SectionVisual {
  src: string;
  caption: string;
  alt: string;
}

const KEYWORD_MATCHERS: { sectionPattern: RegExp; filePattern: RegExp }[] = [
  { sectionPattern: /\b(sole|base|oval|foundation)\b/i, filePattern: /(sole|flatlay|detail)/i },
  { sectionPattern: /\b(cuff|ankle|ribbon|sleeve)\b/i, filePattern: /(cuff|collar|sleeve)/i },
  { sectionPattern: /\b(brim|pom-?pom|topper|edging)\b/i, filePattern: /(brim|pompom|detail)/i },
  { sectionPattern: /\b(toe|foot)\b/i, filePattern: /(toe|sole|detail)/i },
  { sectionPattern: /\b(bodice|yoke|strap|neckline)\b/i, filePattern: /(bodice|detail)/i },
  { sectionPattern: /\b(skirt|flared|twirl|circle skirt)\b/i, filePattern: /(skirt|detail)/i },
  { sectionPattern: /\b(face|muzzle|eye|nose|head|embroidery)\b/i, filePattern: /(face|hat_detail|detail)/i },
  { sectionPattern: /\b(ear|earflap)\b/i, filePattern: /(ear|face|detail)/i },
  { sectionPattern: /\b(collar|ring|teether|wooden)\b/i, filePattern: /(collar|ring|detail)/i },
  { sectionPattern: /\b(planet|saturn|applique|celestial)\b/i, filePattern: /(planet|detail)/i },
  { sectionPattern: /\b(bib)\b/i, filePattern: /(bib|set)/i },
  { sectionPattern: /\b(bootie|booties)\b/i, filePattern: /(booties_detail|on_baby|booties)/i },
  { sectionPattern: /\b(square|motif|swatch|stitch|texture|piqué|cluster|ripple|wave|hexagon|bloom|flower|body|stripe)\b/i, filePattern: /(square_detail|stitch_detail|swatch|detail|flatlay)/i },
  { sectionPattern: /\b(assembly|border|finishing|styling|joining|ties|matrix|layout|check)\b/i, filePattern: /(on_baby|lifestyle|nursery|chair|bear|bunny|baby|set)/i },
];

/**
 * Deterministically pairs each instruction section of a pattern with the best-matching
 * photo strictly from that pattern's own galleryImages (never mixing across patterns).
 */
export function resolveSectionVisual(
  pattern: Pattern,
  sectionIndex: number
): SectionVisual {
  const section = pattern.instructions[sectionIndex];
  const uniqueGallery = Array.from(
    new Set((pattern.galleryImages?.length ? pattern.galleryImages : [pattern.image]).filter(Boolean))
  );

  if (section.image) {
    return {
      src: section.image,
      caption: section.imageCaption || `Visual guide — ${section.sectionTitle}`,
      alt: `${pattern.title}: ${section.sectionTitle}`,
    };
  }

  // If the pattern has multiple gallery photos, try keyword matching on the filename first
  if (uniqueGallery.length > 1) {
    const title = section.sectionTitle;
    const isFinalSection = sectionIndex === pattern.instructions.length - 1;

    for (const rule of KEYWORD_MATCHERS) {
      if (rule.sectionPattern.test(title)) {
        const matched = uniqueGallery.find((imgUrl) => rule.filePattern.test(imgUrl));
        if (matched) {
          return {
            src: matched,
            caption: `Step-by-step reference — ${section.sectionTitle}`,
            alt: `${pattern.title} visual reference for ${section.sectionTitle}`,
          };
        }
      }
    }

    // For final assembly/finishing sections, show the primary hero finished photo
    if (isFinalSection) {
      return {
        src: uniqueGallery[0],
        caption: `Finished look reference — ${section.sectionTitle}`,
        alt: `${pattern.title} finished reference for ${section.sectionTitle}`,
      };
    }

    // Otherwise distribute detail photos cleanly across earlier sections
    const detailPhotos = uniqueGallery.slice(1);
    const chosen =
      detailPhotos.length > 0
        ? detailPhotos[sectionIndex % detailPhotos.length]
        : uniqueGallery[sectionIndex % uniqueGallery.length];

    return {
      src: chosen,
      caption: `Visual reference — ${section.sectionTitle}`,
      alt: `${pattern.title} step reference for ${section.sectionTitle}`,
    };
  }

  return {
    src: uniqueGallery[0] || pattern.image,
    caption: `Visual reference — ${section.sectionTitle}`,
    alt: `${pattern.title} visual reference for ${section.sectionTitle}`,
  };
}
