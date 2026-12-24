/**
 * Global Frontend Configuration
 * =============================
 * Centralizes canvas layout margins, map colors, severity palette,
 * trajectory speeds, and backend API / WebSocket URLs.
 */

export const CONFIG = {
  horizontalMargin: 360,
  topReservedHeight: 75,
  bottomMargin: 45,

  landFill: "#122645",
  coastlineStroke: "#ffffff",
  coastlineWidth: 1.5,
  coastlineGlow: "rgba(0, 111, 255, 0.4)",

  countryBorderStroke: "rgba(255, 255, 255, 0.78)",
  countryBorderWidth: 0.75,
  smallCountryZoomThreshold: 1.45,

  // Day / Night Solar Terminator Palette
  dayLandSheen: "rgba(96, 165, 250, 0.2)",
  daySolarAura: "rgba(255, 196, 64, 0.11)",
  nightOceanBandFill: "rgba(1, 4, 14, 0.068)",
  nightLandBandFill: "rgba(2, 6, 18, 0.105)",
  terminatorGlowStroke: "rgba(255, 184, 0, 0.2)",
  terminatorGlowWidth: 9.5,
  terminatorCoreStroke: "rgba(255, 226, 154, 0.88)",
  terminatorCoreWidth: 1.45,
  twilightLineStroke: "rgba(96, 165, 250, 0.34)",
  twilightLineWidth: 0.9,
  subsolarColor: "#FFD000",

  // Country Choropleth Heatmap & City Impact Embers
  heatMinStrokeRatio: 0.42,
  heatMaxFillAlpha: 0.42,
  heatMaxEmbers: 160,
  heatEmberDecayMs: 32000,

  hoverFill: "#006FFF",
  hoverStroke: "#4D9AFF",
  hoverStrokeWidth: 1.8,
  hoverGlowBlur: 18,

  selectedCountryFill: "rgba(255, 196, 0, 0.36)",
  selectedCountryStroke: "#FFD000",
  selectedCountryStrokeWidth: 2.2,
  selectedCountryGlowBlur: 20,

  minorGridStroke: "rgba(0, 111, 255, 0.045)",
  majorGridStroke: "rgba(0, 111, 255, 0.11)",
  crosshairStroke: "rgba(0, 111, 255, 0.24)",
  radarRingStroke: "rgba(0, 111, 255, 0.08)",

  // Cohesive 3-Color Telemetry Palette
  colorHigh: "#FF5E36",   // Cyber Flame Coral
  colorMed: "#FFB800",    // Solar Amber Gold
  colorLow: "#006FFF",    // Primary Electric Blue

  arcSpeedMin: 0.0015,
  arcSpeedMax: 0.00275,

  wsUrl: `ws://${window.location.hostname || "localhost"}:8000/ws`,
  apiBase: `http://${window.location.hostname || "localhost"}:8000`,
};
