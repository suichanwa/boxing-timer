import { Color } from "./GlobalStyles";

export const lightTheme = {
  // Background & surfaces (Figma Frame 3, 4, 5, 10, 22)
  background: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceVariant: "#F4F3FF",
  cardBg: "#FFFFFF",
  modalBg: "#FFFFFF",
  modalOverlay: "rgba(0, 0, 0, 0.35)",

  // Text
  textPrimary: "#000000",
  textSecondary: "rgba(0, 0, 0, 0.5)",
  textInverted: "#FFFFFF",
  timerText: "#202020",

  // Brand & interactive accents
  primary: "#4E3CDB",
  primaryCta: "#4A3AFF",
  active: "#4E3CDB",
  playButtonBg: "#F4F3FF",
  playButtonRing: "#F4F3FF",
  playButtonIcon: "#4E3CDB",
  toggleOffBg: "#F4F3FF",
  toggleOnBg: "#4E3CDB",

  // Training phases (Figma Frames 4, 5, 6, 8)
  round: "#4E3CDB",
  roundBg: "#F4F3FF",
  roundColor: "#4E3CDB",
  rest: "#46BC10",
  restBg: "rgba(70, 188, 16, 0.1)",
  restColor: "#46BC10",
  warning: "#E99A07",
  warningBg: "rgba(233, 154, 7, 0.1)",
  success: "#4E3CDB",
  error: "#DB3C3C",

  // Utility
  divider: "rgba(0, 0, 0, 0.12)",
  border: "rgba(0, 0, 0, 0.12)",
  shadow: "rgba(0, 0, 0, 0.08)",
  bannerBg: Color.primary,
};

export const darkTheme = {
  // Background & surfaces (Figma Frame 13, 14, 15, 16, 17, 18, 19)
  background: "#171717",
  surface: "#171717",
  surfaceVariant: "rgba(95, 77, 242, 0.2)",
  cardBg: "#222222",
  modalBg: "#242424",
  modalOverlay: "rgba(0, 0, 0, 0.55)",

  // Text
  textPrimary: "#FFFFFF",
  textSecondary: "rgba(178, 177, 185, 0.7)",
  textInverted: "#FFFFFF",
  timerText: "#F0F0F0",

  // Brand & interactive accents
  primary: "#5644EA",
  primaryCta: "#5644EA",
  active: "#7A6BF5",
  playButtonBg: "#221E3E",
  playButtonRing: "#221E3E",
  playButtonIcon: "#7A6BF5",
  toggleOffBg: "rgba(95, 77, 242, 0.2)",
  toggleOnBg: "#5644EA",

  // Training phases (Figma Frames 13, 14, 15, 18, 19)
  round: "#8B7DFF",
  roundBg: "rgba(95, 77, 242, 0.2)",
  roundColor: "#8B7DFF",
  rest: "#52D119",
  restBg: "rgba(70, 188, 16, 0.18)",
  restColor: "#52D119",
  warning: "#F5A623",
  warningBg: "rgba(233, 154, 7, 0.18)",
  success: "#5644EA",
  error: "#DB3C3C",

  // Utility
  divider: "rgba(255, 255, 255, 0.12)",
  border: "rgba(255, 255, 255, 0.12)",
  shadow: "rgba(0, 0, 0, 0.35)",
  bannerBg: Color.primaryDark,
};
