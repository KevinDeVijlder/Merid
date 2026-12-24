/**
 * Solar Terminator & Day/Night Astronomy Utility
 * ==============================================
 * Computes the real-time subsolar point (NOAA / Meeus approximation),
 * twilight region GeoJSON circles, and open terminator LineStrings for
 * D3 equirectangular projection rendering.
 */

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

/**
 * Normalizes any longitude angle in degrees into [-180, 180].
 */
export function normalizeLongitude(lon) {
  let normalized = ((lon + 180) % 360 + 360) % 360 - 180;
  if (normalized === -180 && lon > 0) normalized = 180;
  return normalized;
}

/**
 * Calculates the exact subsolar point { lon, lat } and antisolar point
 * { nightLon, nightLat } for a given UTC Date (accuracy < 0.05°).
 */
export function getSubsolarPoint(date = new Date()) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;

  // Mean longitude & anomaly of the Sun (degrees)
  const L0 = ((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360 + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const MRad = M * DEG2RAD;
  const L0Rad = L0 * DEG2RAD;

  // Earth orbital eccentricity & Sun equation of center
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(MRad) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * MRad) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * MRad) * 0.000289;

  // Apparent ecliptic longitude (accounting for nutation & aberration)
  const sunTrueLon = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambdaRad = (sunTrueLon - 0.00569 - 0.00478 * Math.sin(omega * DEG2RAD)) * DEG2RAD;

  // Mean & corrected obliquity of the ecliptic
  const eps0 =
    23 +
    (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const epsRad = (eps0 + 0.00256 * Math.cos(omega * DEG2RAD)) * DEG2RAD;

  // Solar declination = subsolar latitude
  const declRad = Math.asin(Math.sin(epsRad) * Math.sin(lambdaRad));
  const lat = declRad * RAD2DEG;

  // Equation of time (minutes)
  const y = Math.tan(epsRad / 2) ** 2;
  const eqTimeMinutes =
    4 *
    RAD2DEG *
    (y * Math.sin(2 * L0Rad) -
      2 * e * Math.sin(MRad) +
      4 * e * y * Math.sin(MRad) * Math.cos(2 * L0Rad) -
      0.5 * y * y * Math.sin(4 * L0Rad) -
      1.25 * e * e * Math.sin(2 * MRad));

  const utcMinutes =
    date.getUTCHours() * 60 +
    date.getUTCMinutes() +
    date.getUTCSeconds() / 60 +
    date.getUTCMilliseconds() / 60000;

  const trueSolarTimeMinutes = utcMinutes + eqTimeMinutes;
  const lon = normalizeLongitude((720 - trueSolarTimeMinutes) / 4);

  return {
    lon,
    lat,
    nightLon: normalizeLongitude(lon + 180),
    nightLat: -lat,
  };
}

/**
 * Builds a GeoJSON Polygon for the portion of Earth where solar altitude
 * is at or below `altitudeDeg` (0 = geometric sunset, -6 = civil twilight,
 * -12 = nautical twilight, -18 = astronomical night).
 */
export function buildTwilightPolygon(nightCenter, altitudeDeg = 0, precision = 1.5) {
  return d3
    .geoCircle()
    .center([nightCenter.nightLon, nightCenter.nightLat])
    .radius(90 + altitudeDeg)
    .precision(precision)();
}

/**
 * Builds a GeoJSON Polygon for the sunlit hemisphere (solar altitude >= 0°).
 */
export function buildDayPolygon(subsolar, precision = 1.5) {
  return d3
    .geoCircle()
    .center([subsolar.lon, subsolar.lat])
    .radius(90)
    .precision(precision)();
}

/**
 * Builds an open GeoJSON LineString along the solar altitude contour
 * (default 0° = day/night terminator). Using a LineString prevents D3 from
 * drawing closing segments along ±180° antimeridian edges or poles.
 */
export function buildTerminatorLine(nightCenter, altitudeDeg = 0, precision = 0.75) {
  const circle = d3
    .geoCircle()
    .center([nightCenter.nightLon, nightCenter.nightLat])
    .radius(90 + altitudeDeg)
    .precision(precision)();
  return {
    type: "LineString",
    coordinates: circle.coordinates[0],
  };
}

/**
 * Generates and caches all geometry needed to draw the day/night terminator
 * layer for a given timestamp.
 *
 * Twilight bands step smoothly across the solar altitude range from +5°
 * (golden pre-sunset transition) down to -18° (deep astronomical night).
 */
const OCEAN_BAND_ALTITUDES = [5, 2.5, 0, -2.5, -5.5, -9, -13, -18];
const LAND_BAND_ALTITUDES = [4, 1.5, -1, -4, -8, -13, -18];

export function buildSolarSnapshot(date = new Date()) {
  const subsolar = getSubsolarPoint(date);
  return {
    timestamp: date.getTime(),
    subsolar,
    dayGeo: buildDayPolygon(subsolar, 2),
    oceanBands: OCEAN_BAND_ALTITUDES.map((alt) =>
      buildTwilightPolygon(subsolar, alt, 1.5)
    ),
    landBands: LAND_BAND_ALTITUDES.map((alt) =>
      buildTwilightPolygon(subsolar, alt, 1.5)
    ),
    terminatorLine: buildTerminatorLine(subsolar, 0, 0.75),
    civilTwilightLine: buildTerminatorLine(subsolar, -6, 1.0),
  };
}

/**
 * Computes solar elevation, daylight phase (DAY / DAWN / DUSK / NIGHT), and
 * approximate local mean solar time (HH:MM) for any longitude/latitude pair.
 */
export function getLocalSolarInfo(lon, lat, date = new Date(), subsolarOverride = null) {
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return null;
  const subsolar = subsolarOverride || getSubsolarPoint(date);

  const latRad = lat * DEG2RAD;
  const sunLatRad = subsolar.lat * DEG2RAD;
  const haRad = normalizeLongitude(lon - subsolar.lon) * DEG2RAD;

  const sinAlt =
    Math.sin(latRad) * Math.sin(sunLatRad) +
    Math.cos(latRad) * Math.cos(sunLatRad) * Math.cos(haRad);
  const altitudeDeg = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD2DEG;

  let phase = "NIGHT";
  let cssClass = "is-night";
  let iconClass = "fa-moon";
  if (altitudeDeg > 0) {
    phase = "DAY";
    cssClass = "is-day";
    iconClass = "fa-sun";
  } else if (altitudeDeg > -6) {
    phase = Math.sin(haRad) >= 0 ? "DUSK" : "DAWN";
    cssClass = "is-twilight";
    iconClass = "fa-cloud-sun";
  }

  // Local mean solar time derived from longitude (15° = 1h → 1° = 4m)
  const utcMinutes =
    date.getUTCHours() * 60 +
    date.getUTCMinutes() +
    date.getUTCSeconds() / 60;
  const localMinutes = ((Math.floor(utcMinutes + lon * 4) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(localMinutes / 60)).padStart(2, "0");
  const mm = String(localMinutes % 60).padStart(2, "0");

  return {
    phase,
    cssClass,
    iconClass,
    timeStr: `${hh}:${mm}`,
    altitudeDeg: Math.round(altitudeDeg),
  };
}
