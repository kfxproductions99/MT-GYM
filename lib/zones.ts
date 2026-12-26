export type ZoneId =
  | "welcome"
  | "floor"
  | "programs"
  | "why"
  | "membership"
  | "gallery"
  | "culture"
  | "contact";

export interface ZoneMeta {
  id: ZoneId;
  index: number;
  /** Stage index (0-4) mapped smoothly onto the 5-stop 3D walkthrough camera path. */
  stageIndex: number;
  number: string;
  label: string;
  /** DOM id of the section that anchors this zone. */
  anchor: string;
}

export const ZONES: readonly ZoneMeta[] = [
  { id: "welcome", index: 0, stageIndex: 0, number: "01", label: "Home", anchor: "zone-welcome" },
  { id: "floor", index: 1, stageIndex: 1, number: "02", label: "Training Floor", anchor: "zone-floor" },
  { id: "programs", index: 2, stageIndex: 2, number: "03", label: "Programs", anchor: "zone-programs" },
  { id: "why", index: 3, stageIndex: 2, number: "04", label: "Why MT GYM", anchor: "zone-why" },
  { id: "membership", index: 4, stageIndex: 3, number: "05", label: "Membership", anchor: "zone-membership" },
  { id: "gallery", index: 5, stageIndex: 3, number: "06", label: "Gallery", anchor: "zone-gallery" },
  { id: "culture", index: 6, stageIndex: 4, number: "07", label: "Club Culture", anchor: "zone-culture" },
  { id: "contact", index: 7, stageIndex: 4, number: "08", label: "Contact", anchor: "zone-contact" },
] as const;

export const ZONE_COUNT = ZONES.length;
