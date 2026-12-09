// Shared globe drawing for the About page. Used at build time (static globe, works without
// JavaScript) and in the browser (slow sway, dragging, highlighting a city).
import { geoOrthographic, geoPath, geoGraticule10, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import land110 from 'world-atlas/land-110m.json';

export const SIZE = 520;            // SVG viewBox size
export const RADIUS = 228;
export const HOME: [number, number] = [-6, -46]; // rotation that centres western Europe, slightly tilted

export interface Place { key: string; lon: number; lat: number; dx: number; dy: number }

// Label offsets keep the four names apart: Amsterdam and Leeuwarden are only ~110 km from each other.
export const PLACES: Place[] = [
  { key: 'madrid', lon: -3.7038, lat: 40.4168, dx: -72, dy: 30 },
  { key: 'leeuwarden', lon: 5.7999, lat: 53.2012, dx: -34, dy: -74 },
  { key: 'amsterdam', lon: 4.9041, lat: 52.3676, dx: -96, dy: -6 },
  { key: 'copenhagen', lon: 12.5683, lat: 55.6761, dx: 62, dy: -40 },
];

const land = feature(land110 as any, (land110 as any).objects.land);
const graticule = geoGraticule10();

export function makeProjection(rotate: [number, number]) {
  return geoOrthographic().scale(RADIUS).translate([SIZE / 2, SIZE / 2]).rotate(rotate).clipAngle(90).precision(0.6);
}

export function draw(rotate: [number, number]) {
  const projection = makeProjection(rotate);
  const path = geoPath(projection);
  const centre: [number, number] = [-rotate[0], -rotate[1]];
  const markers = PLACES.map((p) => {
    const visible = geoDistance([p.lon, p.lat], centre) < Math.PI / 2 - 0.05;
    const [x, y] = projection([p.lon, p.lat]) ?? [0, 0];
    return { ...p, x, y, visible };
  });
  return {
    sphere: path({ type: 'Sphere' }) ?? '',
    graticule: path(graticule) ?? '',
    land: path(land as any) ?? '',
    markers,
  };
}
