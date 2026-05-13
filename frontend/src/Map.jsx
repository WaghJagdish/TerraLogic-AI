import React from 'react';
import DeckGL from '@deck.gl/react';
import { PolygonLayer } from '@deck.gl/layers';

const INITIAL_VIEW_STATE = {
  longitude: -59.95,
  latitude: -10.05,
  zoom: 15,
  pitch: 45,
  bearing: 0
};

export default function TerraMap({ maskData }) {
  const layers = [
    new PolygonLayer({
      id: 'biomass-pillars',
      data: maskData ? maskData.features : [],
      extruded: true,
      wireframe: true,
      getPolygon: d => d.geometry.coordinates,
      getElevation: d => d.properties.biomass_height * 10,
      getFillColor: d => [16, 185, 129, 200], // Forest green with opacity
      getLineColor: [255, 255, 255],
      pickable: true
    })
  ];

  return (
    <div className="absolute inset-0 z-0 bg-surface-container-highest">
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        controller={true}
        layers={layers}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/95 pointer-events-none"></div>
    </div>
  );
}
