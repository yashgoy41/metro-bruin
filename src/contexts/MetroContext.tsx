
import React, { createContext, useContext, useMemo, useState } from 'react';
import { BusLine, POI, Category, Stop } from '@/types/metro';
import { busRoutes } from '@/data/busRoutes';
import { pois } from '@/data/pois';

export const DEFAULT_MAP_CENTER: [number, number] = [-118.4452, 34.0689];

interface MetroContextType {
  busLines: BusLine[];
  pois: POI[];
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  selectedPOI: POI | null;
  setSelectedPOI: (poi: POI | null) => void;
  selectedRoute: BusLine | null;
  setSelectedRoute: (route: BusLine | null) => void;
  selectedBusStop: Stop | null;
  setSelectedBusStop: (stop: Stop | null) => void;
  mapCenter: [number, number];
  setMapCenter: (center: [number, number]) => void;
  visibleRoutes: string[];
  setVisibleRoutes: (routes: string[]) => void;
  routeSheetScrollPosition: number;
  setRouteSheetScrollPosition: (position: number) => void;
}

const MetroContext = createContext<MetroContextType | undefined>(undefined);

export const MetroProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('cafes');
  const [selectedPOI, setSelectedPOI] = useState<POI | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<BusLine | null>(null);
  const [selectedBusStop, setSelectedBusStop] = useState<Stop | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>(DEFAULT_MAP_CENTER);
  const [visibleRoutes, setVisibleRoutes] = useState<string[]>([]);
  const [routeSheetScrollPosition, setRouteSheetScrollPosition] = useState<number>(0);

  const value = useMemo(
    () => ({
      busLines: busRoutes,
      pois,
      selectedCategory,
      setSelectedCategory,
      selectedPOI,
      setSelectedPOI,
      selectedRoute,
      setSelectedRoute,
      selectedBusStop,
      setSelectedBusStop,
      mapCenter,
      setMapCenter,
      visibleRoutes,
      setVisibleRoutes,
      routeSheetScrollPosition,
      setRouteSheetScrollPosition,
    }),
    [
      mapCenter,
      routeSheetScrollPosition,
      selectedBusStop,
      selectedCategory,
      selectedPOI,
      selectedRoute,
      visibleRoutes,
    ],
  );

  return <MetroContext.Provider value={value}>{children}</MetroContext.Provider>;
};

export const useMetro = () => {
  const context = useContext(MetroContext);
  if (context === undefined) {
    throw new Error('useMetro must be used within a MetroProvider');
  }
  return context;
};
