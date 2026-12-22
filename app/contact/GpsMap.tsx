"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICE_AREAS, ServiceArea } from "../data/serviceAreas";

export default function GpsMap() {
  const [selectedArea, setSelectedArea] = useState<ServiceArea>(SERVICE_AREAS[0]);
  const [viewMode, setViewMode] = useState<"area" | "all">("area");

  const mapQuery =
    viewMode === "all"
      ? "Nagarbhavi, Vijayanagar, Rajajinagar, Malleshwaram, Bengaluru, Karnataka, India"
      : selectedArea.fullAddress;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&t=&z=${viewMode === "all" ? "12" : "15"}&ie=UTF8&iwloc=&output=embed`;

  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQuery
  )}`;

  return (
    <div className="space-y-6">
      {/* GPS Map Display Card */}
      <div className="map-card relative bg-charcoal rounded-sm overflow-hidden border border-charcoal-light shadow-2xl flex flex-col">
        {/* Map Header / Live GPS Bar */}
        <div className="bg-[#141413] px-5 py-4 border-b border-charcoal-light flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-cream font-mono tracking-wider uppercase text-[0.7rem]">
              GPS Live Coverage · Door-to-Door
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-stone text-[0.7rem]">
            <span>LAT: {selectedArea.lat.toFixed(4)}°N</span>
            <span>·</span>
            <span>LNG: {selectedArea.lng.toFixed(4)}°E</span>
          </div>
        </div>

        {/* Embedded Map Frame */}
        <div className="relative w-full aspect-[16/10] min-h-[320px] bg-[#1f1f1d]">
          <iframe
            title={`GPS Map for ${selectedArea.name}`}
            src={mapEmbedUrl}
            className="w-full h-full border-0 filter contrast-[1.05] opacity-90"
            loading="lazy"
            allowFullScreen
          />

          {/* Floating Pin Overlay badge */}
          <div className="absolute top-3 left-3 bg-charcoal/90 backdrop-blur-md px-3 py-2 rounded-sm border border-stone-light/20 text-cream text-xs pointer-events-none flex items-center gap-2 shadow-lg">
            <span className="text-amber">📍</span>
            <div>
              <p className="font-semibold text-cream text-[0.75rem]">
                {viewMode === "all" ? "Bengaluru Service Network" : selectedArea.name}
              </p>
              <p className="text-stone text-[0.65rem] truncate max-w-[200px]">
                {viewMode === "all" ? `${SERVICE_AREAS.length} Verified Service Hubs` : selectedArea.fullAddress}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Area Details Footer */}
        <div className="p-5 md:p-6 bg-charcoal flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="pill pill--amber text-[0.65rem]">Verified Service Area</span>
                {selectedArea.pincode && (
                  <span className="pill text-[0.65rem] text-stone">PIN: {selectedArea.pincode}</span>
                )}
              </div>
              <h3 className="font-serif italic text-2xl text-cream">
                {selectedArea.name}
              </h3>
              <p className="text-stone text-[0.85rem] mt-1 font-light">
                {selectedArea.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light text-[0.7rem] py-2 px-3.5"
              >
                Open in Google Maps ↗
              </a>
              <Link
                href={`/book?address=${encodeURIComponent(selectedArea.name)}`}
                className="btn btn-primary text-[0.7rem] py-2 px-3.5"
              >
                Book in this area →
              </Link>
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 pt-2 border-t border-charcoal-light">
            <button
              type="button"
              onClick={() => setViewMode("area")}
              className={`text-[0.7rem] px-3 py-1 rounded transition-colors ${
                viewMode === "area"
                  ? "bg-amber text-charcoal font-semibold"
                  : "text-stone hover:text-cream"
              }`}
            >
              Single Area View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`text-[0.7rem] px-3 py-1 rounded transition-colors ${
                viewMode === "all"
                  ? "bg-amber text-charcoal font-semibold"
                  : "text-stone hover:text-cream"
              }`}
            >
              Full Bengaluru Network View
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Service Areas Selector */}
      <div className="bg-cream-dark p-6 rounded-sm border border-stone-light/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal">
            Choose GPS Location ({SERVICE_AREAS.length} Areas)
          </h3>
          <span className="text-[0.7rem] text-stone">Click any area to locate</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
          {SERVICE_AREAS.map((area) => {
            const isSelected = selectedArea.id === area.id && viewMode === "area";
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  setSelectedArea(area);
                  setViewMode("area");
                }}
                className={`text-left px-3 py-2.5 rounded-sm transition-all text-xs flex items-start gap-2 border ${
                  isSelected
                    ? "bg-charcoal text-cream border-amber shadow-sm"
                    : "bg-cream/60 hover:bg-cream text-charcoal border-transparent hover:border-stone-light/40"
                }`}
              >
                <span className={`mt-0.5 text-xs ${isSelected ? "text-amber" : "text-stone"}`}>
                  📍
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{area.name}</p>
                  <p
                    className={`text-[0.68rem] truncate ${
                      isSelected ? "text-stone-light" : "text-stone"
                    }`}
                  >
                    {area.fullAddress}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
