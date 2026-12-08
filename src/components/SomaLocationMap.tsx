import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink } from 'lucide-react';
import { MAPS_LINK } from '../data/farmMedia';

const API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
const PLACE_QUERY = 'Soma Farms, Durvesi, Kurnool, Andhra Pradesh';
// Regional Kurnool area center used only while live Places API (New) resolves the exact pin
const INITIAL_REGIONAL_CENTER = { lat: 15.72, lng: 78.15 };

interface ResolvedLocation {
  position: { lat: number; lng: number };
  label: string;
  address?: string;
}

function SomaFarmMapCanvas() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const lastFetchedQueryRef = useRef<string>('');
  const inFlightRef = useRef<boolean>(false);
  const externalLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!placesLib || !map) return;
    if (lastFetchedQueryRef.current === PLACE_QUERY || inFlightRef.current) return;

    let cancelled = false;
    inFlightRef.current = true;

    interface PlacesSearchResult {
      places?: Array<{
        location?: { lat: () => number; lng: () => number };
        displayName?: string | null;
        formattedAddress?: string | null;
      }>;
    }

    (
      placesLib.Place.searchByText({
        textQuery: PLACE_QUERY,
        fields: ['location', 'displayName', 'formattedAddress'],
        maxResultCount: 1,
      }) as Promise<PlacesSearchResult>
    )
      .then((response: PlacesSearchResult) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = PLACE_QUERY;
        const place = response.places?.[0];
        if (place?.location) {
          const lat = place.location.lat();
          const lng = place.location.lng();
          const position = { lat, lng };
          setResolved({
            position,
            label: place.displayName || 'Soma Farms',
            address: place.formattedAddress || undefined,
          });
          map.setCenter(position);
          map.setZoom(15);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedQueryRef.current = PLACE_QUERY;
        const msg = String(err);
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      })
      .finally(() => {
        inFlightRef.current = false;
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  const openGoogleMaps = () => {
    externalLinkRef.current?.click();
  };

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] border border-[#303C39]/25 bg-[#F3E8DA] overflow-hidden shadow-sm">
      <a
        ref={externalLinkRef}
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
      >
        Open Soma Farms in Google Maps
      </a>

      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={INITIAL_REGIONAL_CENTER}
        defaultZoom={11}
        gestureHandling="greedy"
        streetViewControl={false}
        mapTypeControl={true}
        fullscreenControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        onClick={openGoogleMaps}
        style={{ width: '100%', height: '100%' }}
      >
        {resolved && (
          <AdvancedMarker
            position={resolved.position}
            title={resolved.label}
            onClick={openGoogleMaps}
          >
            <Pin
              background="#303C39"
              borderColor="#1C2422"
              glyphColor="#C9A961"
              scale={1.25}
            />
          </AdvancedMarker>
        )}
      </GoogleMap>

      {/* Clear click affordance overlay that never blocks dragging/panning the map */}
      <a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 px-3.5 py-2 bg-[#1C2422]/92 text-[#F8F4EF] text-[12px] tracking-[0.04em] border border-[#C9A961]/50 hover:bg-[#303C39] transition-colors"
      >
        <span>Open in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5 text-[#C9A961]" />
      </a>
    </div>
  );
}

export function SomaLocationMap() {
  if (!API_KEY) {
    return (
      <div className="relative w-full h-[340px] sm:h-[400px] border border-[#303C39]/25 bg-[#F3E8DA] overflow-hidden shadow-sm">
        <iframe
          title="Soma Farms Location on Google Maps"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(PLACE_QUERY)}&z=14&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
        <a
          href={MAPS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 px-3.5 py-2 bg-[#1C2422]/92 text-[#F8F4EF] text-[12px] tracking-[0.04em] border border-[#C9A961]/50 hover:bg-[#303C39] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#C9A961]" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY} language="en" region="IN">
      <SomaFarmMapCanvas />
    </APIProvider>
  );
}
