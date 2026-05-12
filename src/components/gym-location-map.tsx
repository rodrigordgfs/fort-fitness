import { useEffect, useRef } from "react";
import type { Map as LeafletMap } from "leaflet";
import { cn } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

/** Coordenadas de Nero Veiga Pires, 379 — Camaquã, RS (OpenStreetMap Nominatim) */
const GYM_LAT = -30.8674023;
const GYM_LNG = -51.8252522;

const GOOGLE_MAPS_URL = "https://maps.google.com/?q=Nero+Veiga+Pires+379+Camaquã+RS";

type GymLocationMapProps = {
  className?: string;
};

export function GymLocationMap({ className }: GymLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let cancelled = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    void (async () => {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        scrollWheelZoom: false,
      }).setView([GYM_LAT, GYM_LNG], 16);

      if (cancelled) {
        map.remove();
        return;
      }

      mapRef.current = map;

      /* Escuro (Carto dark_all), levemente clareado via CSS — meio-termo entre “muito escuro” e mapa claro */
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(map);

      const icon = L.divIcon({
        className: "fort-gym-marker",
        html: '<div class="fort-gym-marker-dot" aria-hidden="true"></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 28],
        popupAnchor: [0, -24],
      });

      const popupHtml = `
        <div class="fort-gym-popup">
          <strong class="fort-gym-popup-title">Fort Fitness</strong>
          <span class="fort-gym-popup-addr">Nero Veiga Pires, 379 · Camaquã, RS</span>
          <a class="fort-gym-popup-link" href="${GOOGLE_MAPS_URL}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a>
        </div>
      `.trim();

      L.marker([GYM_LAT, GYM_LNG], { icon }).addTo(map).bindPopup(popupHtml, {
        className: "fort-gym-popup-wrap",
        maxWidth: 280,
      });

      if (cancelled) {
        map.remove();
        mapRef.current = null;
        return;
      }

      requestAnimationFrame(() => {
        if (mapRef.current === map) map.invalidateSize();
      });
      resizeTimer = window.setTimeout(() => {
        if (mapRef.current === map) map.invalidateSize();
      }, 250);
    })();

    return () => {
      cancelled = true;
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Mapa mostrando a localização da Fort Fitness em Camaquã, Rio Grande do Sul"
      className={cn("fort-gym-leaflet z-0 min-h-[280px] w-full bg-zinc-900", className)}
    />
  );
}
