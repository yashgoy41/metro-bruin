import React from 'react';
import { motion } from 'framer-motion';
import { useMetro } from '@/contexts/MetroContext';
import { BusLine } from '@/types/metro';

const RouteChips = () => {
  const {
    busLines,
    visibleRoutes,
    selectedRoute,
    setSelectedBusStop,
    setSelectedRoute,
  } = useMetro();

  const visibleBusLines = busLines.filter(line => visibleRoutes.includes(line.id));

  const handleRouteClick = (line: BusLine) => {
    setSelectedBusStop(null);

    if (selectedRoute?.id === line.id) {
      setSelectedRoute(null);
    } else {
      setSelectedRoute(line);
    }
  };

  return (
    <div className="absolute top-[25px] left-2 z-[1000] flex flex-col gap-2 pointer-events-auto max-h-[calc(100vh-180px)] overflow-y-auto scrollbar-hide max-w-[200px]">
      {visibleBusLines.map((line) => {
        const isSelected = selectedRoute?.id === line.id;
        return (
          <motion.button
            key={line.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRouteClick(line)}
            className={`px-3 py-2 rounded-full text-white font-bold shadow-lg min-w-[50px] min-h-[40px] text-sm pointer-events-auto transition-all flex items-center justify-center ${
              isSelected ? 'ring-4 ring-opacity-50' : ''
            }`}
            style={{
              backgroundColor: line.color,
              boxShadow: isSelected ? `0 0 0 4px ${line.color}55` : undefined,
            }}
          >
            {line.name}
          </motion.button>
        );
      })}
    </div>
  );
};

export default RouteChips;
