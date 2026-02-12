"use client";

import { useMemo } from "react";
import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";

const MAP_CENTER = { lat: 25.2582, lng: 55.2897 }; // Al Raffa, Bur Dubai
const MAP_ZOOM = 15;

const GRAY_NAVY_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#1a1a2e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8a8a8a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1a1a2e" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#0f0f1e" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#1a1a2e" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#0f1e2e" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#2a2a3e" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#1a2e5a" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0f1e2e" }] },
];

const mapContainerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "1rem",
};

function MapWithLoader() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!;
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  const mapOptions = useMemo(
    () => ({
      styles: GRAY_NAVY_STYLES,
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      backgroundColor: "#1A2E5A",
    }),
    []
  );

  if (loadError) {
    return (
      <div
        className="w-full h-[400px] rounded-2xl bg-[#1A2E5A] flex items-center justify-center"
        style={mapContainerStyle}
      >
        <p className="text-white/80">Unable to load map</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div
        className="w-full h-[400px] rounded-2xl bg-[#1A2E5A] flex items-center justify-center animate-pulse"
        style={mapContainerStyle}
      >
        <p className="text-white/60">Loading map...</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-[#1A2E5A]/10 shadow-lg">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        options={mapOptions}
      >
        <Marker
          position={MAP_CENTER}
          icon={{
            path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
            fillColor: "#FF8C00",
            fillOpacity: 1,
            scale: 2,
            strokeColor: "#ffffff",
            strokeWeight: 2,
          }}
        />
      </GoogleMap>
    </div>
  );
}

export function ContactMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return (
      <div
        className="w-full h-[400px] rounded-2xl bg-[#1A2E5A] flex items-center justify-center"
        style={mapContainerStyle}
      >
        <div className="text-center p-8 text-white/80">
          <p className="font-medium mb-2">Map placeholder</p>
          <p className="text-sm text-white/60">
            Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local
          </p>
          <p className="text-xs text-white/50 mt-4">
            Al Raffa, Bur Dubai, Dubai, UAE
          </p>
        </div>
      </div>
    );
  }
  return <MapWithLoader />;
}
