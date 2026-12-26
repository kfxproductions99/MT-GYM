/**
 * Real MT GYM photography and gallery assets stored locally under /public/gym.
 */

export interface PhotoMatte {
  zone: number;
  src: string;
  aspect: number;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  category: string;
  title: string;
  caption: string;
  alt: string;
}

export const PHOTO_MATTES: readonly PhotoMatte[] = [
  {
    zone: 0,
    src: "/gym/mt-hero.jpg",
    aspect: 16 / 9,
    alt: "MT GYM main training floor with dark steel racks and electric-blue lighting",
  },
  {
    zone: 1,
    src: "/gym/gallery-floor.jpg",
    aspect: 4 / 3,
    alt: "MT GYM Olympic barbells, squat racks, and bench press stations",
  },
];

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: "interior",
    src: "/gym/mt-hero.jpg",
    category: "Gym Interior",
    title: "Main Athletic Arena",
    caption: "Deep charcoal walls, midnight-navy steel racks, and electric-blue ceiling lines.",
    alt: "MT GYM interior training arena with electric-blue lighting",
  },
  {
    id: "weights",
    src: "/gym/gallery-floor.jpg",
    category: "Weight Training",
    title: "Barbell & Rack Floor",
    caption: "Dedicated squat racks, bench press stations, and calibrated Olympic plates.",
    alt: "Weight training racks and barbell stations at MT GYM",
  },
  {
    id: "dumbbells",
    src: "/gym/gallery-dumbbells.jpg",
    category: "Dumbbells",
    title: "Heavy Iron Dumbbell Wall",
    caption: "Full progression dumbbell racks built for hypertrophy and progressive overload.",
    alt: "Commercial dumbbell rack illuminated with electric-blue glow",
  },
  {
    id: "machines",
    src: "/gym/gallery-machines.jpg",
    category: "Fitness Machines",
    title: "Cable & Plate-Loaded Zone",
    caption: "Cable crossovers, chest press, lat pulldown, and heavy leg training machines.",
    alt: "Cable and strength machines at MT GYM",
  },
  {
    id: "cardio",
    src: "/gym/gallery-cardio.jpg",
    category: "Workout Environment",
    title: "Cardio & Conditioning Deck",
    caption: "Commercial incline treadmills and endurance equipment in a cool, clean zone.",
    alt: "Commercial treadmills in the MT GYM cardio zone",
  },
  {
    id: "session",
    src: "/gym/gallery-session.jpg",
    category: "Training Sessions",
    title: "Focused Heavy Lifts",
    caption: "Supportive Pakistani lifting culture where partners spot, push, and progress together.",
    alt: "Pakistani lifter performing heavy barbell squats with a spotter at MT GYM",
  },
];

export const USE_PHOTO_MATTES = true;
