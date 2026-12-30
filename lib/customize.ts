export type GarmentType = "blazer" | "trouser" | "shirt" | "waistcoat";
export type LapelStyle = "notch" | "peak" | "shawl";
export type CanvasType = "half" | "full" | "unstructured";
export type ButtonMaterial = "horn" | "corozo" | "mother-of-pearl" | "brass";
export type LiningFinish = "full-cupro" | "half-lined" | "unlined";
export type LiningTone = "oxblood" | "obsidian" | "ivory" | "slate";
export type TrouserPleat = "double" | "single" | "flat";
export type TrouserWaist = "extended-tab" | "side-adjusters" | "belt-loops";
export type TrouserBreak = "half" | "no-break" | "full";
export type ShirtCollar = "spread" | "semi-spread" | "hidden-bd";
export type ShirtCuff = "single" | "french";
export type FitProfileName = "house" | "slim" | "relaxed";
export type MonogramStyle = "serif" | "script";
export type MonogramThread = "tonal" | "ivory" | "oxblood";

export interface TailoringConfig {
  garmentType: GarmentType;
  fit: FitProfileName;
  lapel?: LapelStyle;
  canvas?: CanvasType;
  buttons?: ButtonMaterial;
  lining?: LiningFinish;
  liningTone?: LiningTone;
  pleat?: TrouserPleat;
  waist?: TrouserWaist;
  trouserBreak?: TrouserBreak;
  turnUpCuff?: boolean;
  inseamCm?: number | "unhemmed";
  collar?: ShirtCollar;
  cuff?: ShirtCuff;
  monogramInitials?: string;
  monogramPlacement?: string;
  monogramStyle?: MonogramStyle;
  monogramThread?: MonogramThread;
}

export type MonogramFinish = "blind" | "gold" | "ivory";
export type MonogramFont = "serif" | "sans";

export interface MonogramSpec {
  initials: string;
  finish: MonogramFinish;
  font: MonogramFont;
  placement: string;
}

export interface GiftSpec {
  giftBox: boolean;
  noteText: string;
  noteFont: "serif" | "script";
}

export interface FitProfile {
  fit: FitProfileName;
  trouserBreak: TrouserBreak;
  chestCm?: number;
  waistCm?: number;
  inseamCm?: number;
}

export const DEFAULT_TAILORING_CONFIG = (
  garmentType: GarmentType,
): TailoringConfig => {
  switch (garmentType) {
    case "blazer":
      return {
        garmentType,
        fit: "house",
        lapel: "notch",
        canvas: "half",
        buttons: "horn",
        lining: "full-cupro",
        liningTone: "oxblood",
        monogramInitials: "",
        monogramPlacement: "Interior Jacket Pocket",
        monogramStyle: "serif",
        monogramThread: "tonal",
      };
    case "trouser":
      return {
        garmentType,
        fit: "house",
        pleat: "double",
        waist: "extended-tab",
        trouserBreak: "half",
        turnUpCuff: false,
        inseamCm: 79,
        monogramInitials: "",
        monogramPlacement: "Waistband Tab",
        monogramStyle: "serif",
        monogramThread: "tonal",
      };
    case "shirt":
      return {
        garmentType,
        fit: "house",
        collar: "spread",
        cuff: "single",
        buttons: "mother-of-pearl",
        monogramInitials: "",
        monogramPlacement: "Left Cuff",
        monogramStyle: "serif",
        monogramThread: "tonal",
      };
    case "waistcoat":
      return {
        garmentType,
        fit: "house",
        buttons: "horn",
        monogramInitials: "",
        monogramPlacement: "Interior Pocket",
        monogramStyle: "serif",
        monogramThread: "tonal",
      };
  }
};

export function sanitizeMonogramInitials(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z.]/g, "")
    .slice(0, 3);
}

export function calculateTailoringDelta(config: TailoringConfig): number {
  let delta = 0;

  if (config.garmentType === "blazer") {
    if (config.lapel === "peak") delta += 1500;
    if (config.lapel === "shawl") delta += 2500;
    if (config.canvas === "full") delta += 4500;
    if (config.lining === "unlined") delta += 1500;
    if (config.buttons === "mother-of-pearl") delta += 1200;
    if (config.buttons === "brass") delta += 1800;
  }

  if (config.garmentType === "trouser") {
    if (config.waist === "side-adjusters") delta += 800;
    if (config.turnUpCuff) delta += 600;
  }

  if (config.garmentType === "shirt") {
    if (config.cuff === "french") delta += 900;
  }

  if (config.garmentType === "waistcoat") {
    if (config.buttons === "mother-of-pearl") delta += 1200;
  }

  return delta;
}

export function getTailoringGuardrails(config: TailoringConfig): string[] {
  const notes: string[] = [];
  if (config.garmentType === "blazer" && config.canvas === "full" && config.lining === "unlined") {
    notes.push("Full canvas requires at least half lining; switched recommendation to Half-Lined.");
  }
  if (config.garmentType === "trouser" && config.fit === "slim" && config.trouserBreak === "full") {
    notes.push("Narrow hems drape cleanest with No Break or Half Break.");
  }
  if (config.garmentType === "trouser" && config.turnUpCuff && config.trouserBreak === "full") {
    notes.push("Weighted 4.5 cm turn-up cuffs sit straightest at Half Break.");
  }
  return notes;
}

export function summarizeTailoringConfig(config: TailoringConfig): string {
  const parts: string[] = [];
  const fitLabels: Record<FitProfileName, string> = {
    house: "House Fit",
    slim: "Slim Fit",
    relaxed: "Relaxed Fit",
  };
  parts.push(fitLabels[config.fit]);

  if (config.garmentType === "blazer") {
    if (config.lapel) parts.push(`${config.lapel[0].toUpperCase()}${config.lapel.slice(1)} Lapel`);
    if (config.canvas) parts.push(`${config.canvas[0].toUpperCase()}${config.canvas.slice(1)} Canvas`);
    if (config.buttons) parts.push(config.buttons.replace(/-/g, " "));
    if (config.lining) parts.push(config.lining.replace(/-/g, " "));
  } else if (config.garmentType === "trouser") {
    if (config.pleat) parts.push(`${config.pleat} pleat`);
    if (config.waist) parts.push(config.waist.replace(/-/g, " "));
    if (config.trouserBreak) parts.push(`${config.trouserBreak.replace(/-/g, " ")} break`);
    if (config.turnUpCuff) parts.push("4.5cm cuff");
    if (config.inseamCm) parts.push(config.inseamCm === "unhemmed" ? "Unhemmed" : `${config.inseamCm}cm inseam`);
  } else if (config.garmentType === "shirt") {
    if (config.collar) parts.push(`${config.collar.replace(/-/g, " ")} collar`);
    if (config.cuff) parts.push(`${config.cuff} cuff`);
  } else if (config.garmentType === "waistcoat") {
    if (config.buttons) parts.push(`${config.buttons.replace(/-/g, " ")} buttons`);
  }

  const initials = sanitizeMonogramInitials(config.monogramInitials ?? "");
  if (initials) {
    parts.push(`Monogram: ${initials}`);
  }
  return parts.join(" · ");
}

export function recommendBeltSize(input: {
  mode: "waist-in" | "belt-cm";
  value: number;
}): { size: "S" | "M" | "L"; note: string } {
  const cm = input.mode === "waist-in" ? input.value * 2.54 + 5 : input.value;
  if (cm <= 85) {
    return {
      size: "S",
      note: "Center hole at 80 cm (fits 29–31″ waist). Size up if layering over wool tailoring.",
    };
  }
  if (cm <= 95) {
    return {
      size: "M",
      note: "Center hole at 90 cm (fits 33–35″ waist). Ideal balance with mid-rise trousers.",
    };
  }
  return {
    size: "L",
    note: "Center hole at 100 cm (fits 37–39″ waist). Comfortable room across all 5 holes.",
  };
}
