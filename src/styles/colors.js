/**
 * Global color palette for Nimantran.
 * Import `COLORS` from this file in any component or utility that needs
 * programmatic access to theme, card, SVG, confetti, or petal colors.
 */
export const COLORS = {
  light: {
    bg: "#FFF9EC",
    surface: "#FFFFFF",
    ink: "#241B3A",
    muted: "#645B7A",
    line: "#E8DEC6",
    brand: "#B3124F",
    onBrand: "#FFFFFF",
    gold: "#F2A900",
    band: "#241B3A",
    bandInk: "#FBEFC8",
  },
  dark: {
    bg: "#15112B",
    surface: "#201A3F",
    ink: "#F6EEDC",
    muted: "#B3A9CC",
    line: "#3A3262",
    brand: "#FF5C93",
    onBrand: "#1A0B14",
    band: "#0D0A1E",
  },
  ui: {
    white: "#FFFFFF",
    whatsapp: "#1FA855",
    bandMuted: "#CFC4E6",
    bandTabBorder: "#5B4F8C",
    bandDivider: "#3A3262",
    toranBorder: "#C98A00",
  },
  toran: {
    stem: "#3E8E41",
    marigoldLight: "#FFB627",
    marigoldDeep: "#FF8A1F",
    marigoldRing: "#FFD86B",
    marigoldCore: "#C2410C",
    tassel: "#B3124F",
  },
  categoryGradients: {
    wedding: "linear-gradient(150deg, #B3124F, #6B0E33)",
    anniversary: "linear-gradient(150deg, #C98A00, #7A4F00)",
    birthday: "linear-gradient(150deg, #E4572E, #9C2B14)",
    engagement: "linear-gradient(150deg, #2B2466, #15112B)",
    houseWarming: "linear-gradient(150deg, #0E7C66, #064B3D)",
    reception: "linear-gradient(150deg, #7A3EB8, #43216B)",
  },
  categoryIcons: {
    gold: "#FFD66B",
    white: "#FFFFFF",
    flameOuter: "#FF8A3D",
    flameInner: "#FFF3B0",
    doorGlow: "#FFE08A",
    doorLeaf: "#0E7C66",
  },
  envelopeOccasions: {
    Wedding: {
      bg: "linear-gradient(160deg, #FFF9E6, #F6E3B4)",
      ink: "#5A1A2B",
      accent: "#B3124F",
    },
    Birthday: {
      bg: "linear-gradient(160deg, #FF8FB8, #E4408A)",
      ink: "#FFFFFF",
      accent: "#FFE08A",
    },
    "Griha Pravesh": {
      bg: "linear-gradient(160deg, #FFB35C, #E0651F)",
      ink: "#FFF6E0",
      accent: "#FFE08A",
    },
    Anniversary: {
      bg: "linear-gradient(145deg, #F4F6F9, #B9C2CE)",
      ink: "#243241",
      accent: "#5B6B7D",
    },
  },
  popularCards: {
    royalZari: {
      bg: "radial-gradient(circle at 1px 1px, rgba(242,193,78,.4) 1.5px, transparent 2px) 0 0 / 16px 16px, #5A0F2E",
      ink: "#FBE7B0",
      accent: "#F2C14E",
    },
    lotusDawn: {
      bg: "radial-gradient(circle at 50% 110%, rgba(255,255,255,.55) 0 30%, transparent 31%), linear-gradient(170deg, #FFD9C7, #F7A8C4)",
      ink: "#6B0E33",
      accent: "#B3124F",
    },
    emeraldPalace: {
      bg: "repeating-linear-gradient(45deg, rgba(255,224,138,.12) 0 2px, transparent 2px 14px), linear-gradient(160deg, #0E7C66, #053D31)",
      ink: "#FFF3CF",
      accent: "#FFD66B",
    },
    roseGoldSagai: {
      bg: "radial-gradient(circle at 80% 15%, rgba(255,255,255,.5), transparent 40%), linear-gradient(160deg, #F6C9B8, #D98E8E)",
      ink: "#5C1F2E",
      accent: "#7A2E3F",
    },
    starlitRing: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.7) 1px, transparent 1.5px) 0 0 / 22px 22px, linear-gradient(170deg, #1D2B64, #0B1033)",
      ink: "#EAF0FF",
      accent: "#FFD66B",
    },
    silverJubilee: {
      bg: "linear-gradient(145deg, #F4F6F9, #B9C2CE)",
      ink: "#243241",
      accent: "#5B6B7D",
    },
    confettiPop: {
      bg: "radial-gradient(circle at 20% 30%, #FFD66B 0 4px, transparent 5px), radial-gradient(circle at 75% 20%, #6BE0C0 0 4px, transparent 5px), radial-gradient(circle at 60% 75%, #fff 0 4px, transparent 5px), radial-gradient(circle at 15% 80%, #8E7CFF 0 4px, transparent 5px), linear-gradient(160deg, #FF6FA5, #E4408A)",
      ink: "#FFFFFF",
      accent: "#FFE08A",
    },
    spaceExplorer: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.8) 1px, transparent 1.5px) 0 0 / 18px 18px, linear-gradient(170deg, #2A1E6E, #0B0824)",
      ink: "#F3F0FF",
      accent: "#FFD23F",
    },
    firstSteps: {
      bg: "radial-gradient(circle, rgba(255,255,255,.7) 4px, transparent 5px) 0 0 / 26px 26px, linear-gradient(160deg, #CFF3E6, #FFF1C9)",
      ink: "#2F4A45",
      accent: "#E09A00",
    },
    kalashBlessing: {
      bg: "radial-gradient(circle at 50% 120%, rgba(255,255,255,.35) 0 35%, transparent 36%), linear-gradient(165deg, #FF9A3D, #D9531E)",
      ink: "#FFF6E0",
      accent: "#FFE08A",
    },
  },
  weddingCards: {
    udaipurPalace: {
      bg: "radial-gradient(circle at 50% 0%, rgba(255,214,107,.24), transparent 55%), linear-gradient(160deg, #7A1238, #3D081D)",
      ink: "#FFF3D6",
      accent: "#FFD66B",
    },
    haldiMarigold: {
      bg: "radial-gradient(circle at 20% 20%, rgba(255,255,255,.35), transparent 45%), linear-gradient(160deg, #FFC947, #E07A00)",
      ink: "#4A1A00",
      accent: "#7A2E00",
    },
    anandKaraj: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,214,107,.28) 1px, transparent 1.5px) 0 0 / 18px 18px, linear-gradient(165deg, #1E3A5F, #0E1F38)",
      ink: "#FFF5DB",
      accent: "#F4C44E",
    },
    kanchipuramSilk: {
      bg: "repeating-linear-gradient(0deg, rgba(255,214,107,.1) 0 2px, transparent 2px 12px), linear-gradient(160deg, #8A1C4A, #4B0C27)",
      ink: "#FFF4D9",
      accent: "#FFD166",
    },
    nikahCrescent: {
      bg: "radial-gradient(circle at 80% 18%, rgba(255,224,138,.24), transparent 36%), linear-gradient(165deg, #0D5C4E, #062F28)",
      ink: "#F6EFE0",
      accent: "#F3C669",
    },
    paithaniPeacock: {
      bg: "radial-gradient(circle at 50% 110%, rgba(255,214,107,.28) 0 32%, transparent 33%), linear-gradient(160deg, #5B2C82, #2B1045)",
      ink: "#FFF3D6",
      accent: "#FFD166",
    },
    sindoorMinimal: {
      bg: "linear-gradient(165deg, #FFF5EB, #F5DFD0)",
      ink: "#5C162E",
      accent: "#B3124F",
    },
    sangeetDisco: {
      bg: "radial-gradient(circle at 25% 25%, rgba(255,92,147,.32), transparent 45%), radial-gradient(circle at 80% 75%, rgba(242,169,0,.28), transparent 45%), linear-gradient(160deg, #241B3A, #0D0A1E)",
      ink: "#FBEFC8",
      accent: "#FF5C93",
    },
    ivoryFoil: {
      bg: "radial-gradient(circle at 1px 1px, rgba(179,18,79,.15) 1px, transparent 1.5px) 0 0 / 20px 20px, linear-gradient(165deg, #FFFDF7, #F3E5C8)",
      ink: "#3C1A28",
      accent: "#B3124F",
    },
    banarasiBrocade: {
      bg: "repeating-linear-gradient(135deg, rgba(255,224,138,.12) 0 2px, transparent 2px 12px), linear-gradient(165deg, #9B1B30, #590B1A)",
      ink: "#FFF2D1",
      accent: "#FFD66B",
    },
  },
  engagementCards: {
    blushSagai: {
      bg: "radial-gradient(circle at 80% 18%, rgba(255,255,255,.45), transparent 42%), linear-gradient(160deg, #F8D4C8, #DF949A)",
      ink: "#591A2B",
      accent: "#8A2840",
    },
    midnightRing: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.65) 1px, transparent 1.5px) 0 0 / 22px 22px, linear-gradient(170deg, #24235E, #0D0B28)",
      ink: "#EEF2FF",
      accent: "#FFD66B",
    },
    rokaGold: {
      bg: "radial-gradient(circle at 50% 0%, rgba(255,232,163,.35), transparent 55%), linear-gradient(160deg, #7C1B44, #420B22)",
      ink: "#FFF4D9",
      accent: "#FFD166",
    },
    floralPromise: {
      bg: "linear-gradient(160deg, #FFF7F0, #F2D7D5)",
      ink: "#4E1D2F",
      accent: "#B3124F",
    },
  },
  anniversaryCards: {
    silverJubilee: {
      bg: "linear-gradient(145deg, #F6F8FB, #BEC7D4)",
      ink: "#22303F",
      accent: "#516173",
    },
    golden50: {
      bg: "radial-gradient(circle at 50% 18%, rgba(255,244,200,.42), transparent 50%), linear-gradient(160deg, #B87B00, #664000)",
      ink: "#FFF7DE",
      accent: "#FFE08A",
    },
    rubyYears: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,214,107,.25) 1px, transparent 1.5px) 0 0 / 18px 18px, linear-gradient(160deg, #8B153E, #460920)",
      ink: "#FFF2D6",
      accent: "#FFD166",
    },
    pearlToast: {
      bg: "linear-gradient(160deg, #FFFBF2, #EADBC1)",
      ink: "#35264A",
      accent: "#B87B00",
    },
  },
  birthdayCards: {
    confettiPink: {
      bg: "radial-gradient(circle at 20% 30%, #FFD66B 0 4px, transparent 5px), radial-gradient(circle at 75% 20%, #6BE0C0 0 4px, transparent 5px), radial-gradient(circle at 60% 75%, #fff 0 4px, transparent 5px), linear-gradient(160deg, #FF6FA5, #E4408A)",
      ink: "#FFFFFF",
      accent: "#FFE08A",
    },
    spaceGalaxy: {
      bg: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.8) 1px, transparent 1.5px) 0 0 / 18px 18px, linear-gradient(170deg, #2A1E6E, #0B0824)",
      ink: "#F3F0FF",
      accent: "#FFD23F",
    },
    pastelCloud: {
      bg: "radial-gradient(circle, rgba(255,255,255,.7) 4px, transparent 5px) 0 0 / 26px 26px, linear-gradient(160deg, #CFF3E6, #FFF1C9)",
      ink: "#2F4A45",
      accent: "#E09A00",
    },
    safariJungle: {
      bg: "linear-gradient(160deg, #2B8A6E, #114D3B)",
      ink: "#FFF9E6",
      accent: "#FFD66B",
    },
    neonArcade: {
      bg: "radial-gradient(circle at 25% 25%, rgba(107,224,192,.32), transparent 45%), radial-gradient(circle at 78% 78%, rgba(255,92,147,.32), transparent 45%), linear-gradient(165deg, #1E1848, #0D0A22)",
      ink: "#F8F3FF",
      accent: "#6BE0C0",
    },
    milestoneNoir: {
      bg: "radial-gradient(circle at 50% 0%, rgba(242,169,0,.24), transparent 55%), linear-gradient(160deg, #2D234E, #140F29)",
      ink: "#FBEFC8",
      accent: "#F2A900",
    },
  },
  houseWarmingCards: {
    kalashWarm: {
      bg: "radial-gradient(circle at 50% 120%, rgba(255,255,255,.35) 0 35%, transparent 36%), linear-gradient(165deg, #FF9A3D, #D9531E)",
      ink: "#FFF6E0",
      accent: "#FFE08A",
    },
    toranEmerald: {
      bg: "repeating-linear-gradient(45deg, rgba(255,224,138,.1) 0 2px, transparent 2px 14px), linear-gradient(160deg, #0E7C66, #064236)",
      ink: "#FFF8E6",
      accent: "#FFD66B",
    },
    vastuIvory: {
      bg: "linear-gradient(165deg, #FFF9EB, #F2E2BE)",
      ink: "#4A2511",
      accent: "#C96400",
    },
    courtyardTerracotta: {
      bg: "linear-gradient(160deg, #B8472A, #6D2210)",
      ink: "#FFF3DC",
      accent: "#FFD66B",
    },
  },
  confetti: ["#FFD66B", "#FF6FA5", "#6BE0C0", "#8E7CFF", "#FF9A3D", "#FFFFFF"],
  petals: ["#FF8FB8", "#F7A8C4", "#E4408A", "#FFB627", "#FF8A1F", "#FFD86B"],
  google: {
    blue: "#4285F4",
    green: "#34A853",
    yellow: "#FBBC05",
    red: "#EA4335",
  },
};

export default COLORS;
