// Shared globe drawing for the About page. Used at build time (static globe, works without
// JavaScript) and in the browser (slow sway, dragging, highlighting a city).
import { geoOrthographic, geoPath, geoGraticule10, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import land110 from 'world-atlas/land-110m.json';

export const SIZE = 520;            // SVG viewBox size
export const RADIUS = 228;         // radius of the round window the globe is seen through
export const ZOOM = 3;             // magnified so the four cities, all in western Europe, sit apart
export const HOME: [number, number] = [-5, -48.5]; // rotation that centres the four cities

export interface Place { key: string; lon: number; lat: number; dx: number; dy: number }

// Label offsets keep the four names apart: Amsterdam and Leeuwarden are only ~110 km from each other.
export const PLACES: Place[] = [
  { key: 'madrid', lon: -3.7038, lat: 40.4168, dx: -70, dy: 34 },
  { key: 'leeuwarden', lon: 5.7999, lat: 53.2012, dx: -26, dy: -56 },
  { key: 'amsterdam', lon: 4.9041, lat: 52.3676, dx: -74, dy: 14 },
  { key: 'copenhagen', lon: 12.5683, lat: 55.6761, dx: 58, dy: 12 },
];

const land = feature(land110 as any, (land110 as any).objects.land);
const graticule = geoGraticule10();

export function makeProjection(rotate: [number, number]) {
  return geoOrthographic().scale(RADIUS * ZOOM).translate([SIZE / 2, SIZE / 2]).rotate(rotate).clipAngle(90).precision(0.4);
}

export function draw(rotate: [number, number]) {
  const projection = makeProjection(rotate);
  const path = geoPath(projection);
  const centre: [number, number] = [-rotate[0], -rotate[1]];
  const markers = PLACES.map((p) => {
    const [x, y] = projection([p.lon, p.lat]) ?? [0, 0];
    const inside = Math.hypot(x - SIZE / 2, y - SIZE / 2) < RADIUS - 8;
    const visible = inside && geoDistance([p.lon, p.lat], centre) < Math.PI / 2 - 0.05;
    return { ...p, x, y, visible };
  });
  return {
    graticule: path(graticule) ?? '',
    land: path(land as any) ?? '',
    markers,
  };
}
