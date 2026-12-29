/**
 * Centralized media manifest for Snuggle & Play.
 * Temporary curated images live in `src/assets/images/` until the client media pack arrives.
 * To replace any photo later, swap the image file in `src/assets/images/` or update its import path here.
 */
import heroImg from '../assets/images/gallery-indoor-arena.jpg';
import aboutImg from '../assets/images/about-playzone.jpg';
import ballPitImg from '../assets/images/activity-ball-pit.jpg';
import slidesImg from '../assets/images/activity-slides.jpg';
import trampolineImg from '../assets/images/activity-trampoline.jpg';
import climbingImg from '../assets/images/activity-climbing.jpg';
import ninjaRopesImg from '../assets/images/activity-ninja-ropes.jpg';
import artCraftImg from '../assets/images/activity-art-craft.jpg';
import birthdayImg from '../assets/images/birthday-party.jpg';
import toddlerZoneImg from '../assets/images/gallery-toddler-zone.jpg';
import toddlerPitImg from '../assets/images/gallery-toddler-pit.jpg';
import blocksPlayImg from '../assets/images/gallery-blocks-play.jpg';
import kidsPaintingImg from '../assets/images/gallery-kids-painting.jpg';

export const MEDIA = {
  hero: {
    src: heroImg,
    alt: 'Vibrant indoor kids play arena featuring climbing structures, slides, wooden bridges, and a spacious ball pit',
  },
  about: {
    src: aboutImg,
    alt: 'Parents smiling from cozy seating while toddlers explore cushioned pastel soft-play arches and sensory wall boards',
  },
  ballPit: {
    src: ballPitImg,
    alt: 'Happy children laughing and tossing soft pastel balls inside the indoor ball pit',
  },
  slides: {
    src: slidesImg,
    alt: 'Bright spiral indoor slide descending through a multi-level netted soft-play structure',
  },
  trampoline: {
    src: trampolineImg,
    alt: 'Child jumping mid-air inside a safety-netted trampoline zone',
  },
  climbing: {
    src: climbingImg,
    alt: 'Smiling child climbing a colorful pastel indoor climbing wall above cushioned safety mats',
  },
  ninjaRopes: {
    src: ninjaRopesImg,
    alt: 'Kids crossing an indoor wooden and rope obstacle bridge with suspended balance rings',
  },
  artCraft: {
    src: artCraftImg,
    alt: 'Bright pastel kids art and craft desk with colorful papers, pencils, brushes, and bunting flags',
  },
  birthday: {
    src: birthdayImg,
    alt: 'Festive indoor kids birthday celebration table with pastel balloon garland and soft-play zone',
  },
  toddlerZone: {
    src: toddlerZoneImg,
    alt: 'Calm sunlit toddler soft-play corner with pastel foam ramps, slide, and cushioned play mats',
  },
  toddlerPit: {
    src: toddlerPitImg,
    alt: 'Toddlers playing together beside colorful foam blocks and a bright ball pit',
  },
  blocksPlay: {
    src: blocksPlayImg,
    alt: 'Child engaged in imaginative building blocks play on a soft indoor floor',
  },
  kidsPainting: {
    src: kidsPaintingImg,
    alt: 'Smiling young child creating bright colorful paintings in the art corner',
  },
};
