import { BusLine, Stop } from '@/types/metro';

export interface RouteResult {
  distance: number;
  duration: number;
  instructions: string[];
  busLines: BusLine[];
}

export interface NearestStopResult {
  stop: Stop;
  line: BusLine;
  distanceKm: number;
}

interface StopWithLine extends Stop {
  lineId: string;
  lineName: string;
}

const EARTH_RADIUS_KM = 6371;
const WALK_RADIUS_KM = 1;
const BUS_SECONDS_PER_KILOMETER = 100;

export function calculateDistanceInKilometers(
  coord1: [number, number],
  coord2: [number, number],
): number {
  const dLat = ((coord2[1] - coord1[1]) * Math.PI) / 180;
  const dLon = ((coord2[0] - coord1[0]) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((coord1[1] * Math.PI) / 180) *
      Math.cos((coord2[1] * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
}

export function findNearestStop(
  busLines: BusLine[],
  targetCoords: [number, number],
): NearestStopResult | null {
  let nearestStop: Stop | null = null;
  let nearestLine: BusLine | null = null;
  let shortestDistance = Infinity;

  busLines.forEach((line) => {
    line.stops.forEach((stop) => {
      const distanceKm = calculateDistanceInKilometers(stop.coordinates, targetCoords);

      if (distanceKm < shortestDistance) {
        shortestDistance = distanceKm;
        nearestStop = stop;
        nearestLine = line;
      }
    });
  });

  if (!nearestStop || !nearestLine) {
    return null;
  }

  return {
    stop: nearestStop,
    line: nearestLine,
    distanceKm: shortestDistance,
  };
}

function findNearbyStops(
  busLines: BusLine[],
  coords: [number, number],
  radiusKm: number,
): StopWithLine[] {
  const stops: StopWithLine[] = [];

  busLines.forEach((line) => {
    line.stops.forEach((stop) => {
      const distanceKm = calculateDistanceInKilometers(coords, stop.coordinates);

      if (distanceKm <= radiusKm) {
        stops.push({
          ...stop,
          lineId: line.id,
          lineName: line.name,
        });
      }
    });
  });

  return stops;
}

function findDirectRoute(
  busLines: BusLine[],
  startStop: StopWithLine,
  endStop: StopWithLine,
): RouteResult | null {
  if (startStop.lineId !== endStop.lineId) {
    return null;
  }

  const line = busLines.find((busLine) => busLine.id === startStop.lineId);

  if (!line) {
    return null;
  }

  const distanceKm = calculateDistanceInKilometers(
    startStop.coordinates,
    endStop.coordinates,
  );

  return {
    distance: Math.round(distanceKm * 1000),
    duration: Math.round(distanceKm * BUS_SECONDS_PER_KILOMETER),
    instructions: [
      `Walk to ${startStop.name}`,
      `Take Route ${line.name} to ${endStop.name}`,
      'Walk to destination',
    ],
    busLines: [line],
  };
}

export function findTransitRoute(
  busLines: BusLine[],
  fromCoords: [number, number],
  toCoords: [number, number],
): RouteResult | null {
  const nearbyStartStops = findNearbyStops(busLines, fromCoords, WALK_RADIUS_KM);
  const nearbyEndStops = findNearbyStops(busLines, toCoords, WALK_RADIUS_KM);

  for (const startStop of nearbyStartStops) {
    for (const endStop of nearbyEndStops) {
      const route = findDirectRoute(busLines, startStop, endStop);

      if (route) {
        return route;
      }
    }
  }

  return null;
}
