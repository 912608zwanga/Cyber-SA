import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";

export default function VanillaLeafletMap() {
  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if map already exists
    if (mapRef.current || !mapContainerRef.current) return;

    try {
      // Create map instance
      const map = L.map(mapContainerRef.current, {
        center: [-30.5595, 22.9375],
        zoom: 6,
      });
      mapRef.current = map;

      // Add tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Sample risk data points
      const riskData = [
        [-26.2041, 28.0473, 1], // Johannesburg - high risk
        [-33.9249, 18.4241, 1], // Cape Town - high risk
        [-29.8587, 31.0218, 0.7], // Durban - medium risk
        [-25.7479, 28.2293, 0.7], // Pretoria - medium risk
        [-33.8545, 25.6212, 0.4], // Port Elizabeth - low risk
        [-26.1715, 27.9147, 1], // Roodepoort - high risk
        [-29.1, 26.2167, 0.4], // Bloemfontein - low risk
        [-32.2968, 27.4466, 0.7], // Polokwane - medium risk
        [-22.5592, 17.0832, 0.4], // Windhoek - low risk
      ];

      // Add heat layer
      if (typeof (L as any).heatLayer === 'function') {
        (L as any).heatLayer(riskData, {
          radius: 25,
          blur: 15,
          maxZoom: 17,
          gradient: {
            0.0: '#4CAF50',   // Green for low risk
            0.5: '#FFA500',   // Orange for medium risk
            1.0: '#FF4D4D'    // Red for high risk
          }
        }).addTo(map);
      }

      // Add markers for key locations
      const markers = [
        { lat: -26.2041, lng: 28.0473, risk: 'high', description: 'Johannesburg Cyber Attack' },
        { lat: -33.9249, lng: 18.4241, risk: 'high', description: 'Cape Town Phishing Campaign' },
        { lat: -29.8587, lng: 31.0218, risk: 'medium', description: 'Durban Data Breach' },
        { lat: -25.7479, lng: 28.2293, risk: 'medium', description: 'Pretoria Malware Outbreak' },
      ];

      markers.forEach(marker => {
        const colors = {
          high: '#FF4D4D',
          medium: '#FFA500',
          low: '#4CAF50'
        };

        const markerIcon = L.divIcon({
          className: 'risk-marker',
          html: `
            <div style="
              width: 24px;
              height: 24px;
              border-radius: 50%;
              background-color: ${colors[marker.risk as keyof typeof colors]};
              border: 2px solid white;
              box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-weight: bold;
              font-size: 12px;
            ">
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const leafletMarker = L.marker([marker.lat, marker.lng], { icon: markerIcon }).addTo(map);
        leafletMarker.bindPopup(`
          <div>
            <h3 style="font-weight: bold; margin: 0 0 8px 0;">${marker.description}</h3>
            <p style="margin: 0;">Risk Level: 
              <span style="
                margin-left: 8px;
                padding: 4px 8px;
                border-radius: 4px;
                color: white;
                font-size: 12px;
                background-color: ${colors[marker.risk as keyof typeof colors]}
              ">
                ${marker.risk.charAt(0).toUpperCase() + marker.risk.slice(1)}
              </span>
            </p>
          </div>
        `);
      });

      // Try to get user's location
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const latlng = L.latLng(position.coords.latitude, position.coords.longitude);
            map.setView(latlng, 13);
            
            // Add user location marker
            const userIcon = L.divIcon({
              className: 'user-marker',
              html: `
                <div style="
                  width: 20px;
                  height: 20px;
                  border-radius: 50%;
                  background-color: #3b82f6;
                  border: 2px solid white;
                  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.5);
                  animation: pulse 1.5s infinite;
                "></div>
              `,
              iconSize: [20, 20],
              iconAnchor: [10, 10],
            });
            
            L.marker([position.coords.latitude, position.coords.longitude], { icon: userIcon })
              .addTo(map)
              .bindPopup('You are here');
          },
          (error) => {
            console.warn('Geolocation error:', error);
          },
          {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 300000
          }
        );
      }

      // Fix size if container was hidden initially
      setTimeout(() => {
        map.invalidateSize();
      }, 100);

      // Add another invalidateSize call after a longer delay
      setTimeout(() => {
        map.invalidateSize();
      }, 500);

    } catch (error) {
      console.error('Error initializing map:', error);
    }

    // Cleanup function
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapContainerRef}
      style={{
        height: "500px",
        width: "100%",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        position: "relative"
      }}
    >
      <style>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(59, 130, 246, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
          }
        }
        
        .risk-marker {
          background: transparent;
          border: none;
        }
        
        .leaflet-container {
          font-family: inherit;
          border-radius: 24px;
        }
        
        .leaflet-popup-content-wrapper {
          border-radius: 12px;
        }
        
        .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  );
}