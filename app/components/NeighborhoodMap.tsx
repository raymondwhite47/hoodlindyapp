'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

/**
 * NeighborhoodMap Component
 * 
 * Interactive map showing neighborhoods with:
 * - Current neighborhood highlighted with glow effect
 * - Clickable neighborhood markers
 * - Neighborhood-specific color coding
 * - Smooth transitions and animations
 * 
 * Uses Leaflet.js for map rendering
 * Displays OpenStreetMap tiles
 */

interface Neighborhood {
  id: string
  name: string
  color: string
  centerLat: number
  centerLng: number
}

interface NeighborhoodMapProps {
  neighborhoods: Neighborhood[]
  currentNeighborhood: Neighborhood | null
  onNeighborhoodSelect: (neighborhood: Neighborhood) => void
}

export default function NeighborhoodMap({
  neighborhoods,
  currentNeighborhood,
  onNeighborhoodSelect
}: NeighborhoodMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const markersRef = useRef<{ [key: string]: L.CircleMarker }>({})

  /**
   * Initialize map on component mount
   * Sets up Leaflet map with OpenStreetMap tiles
   * Centers on first neighborhood or default location
   */
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    // Create map centered on first neighborhood or default (San Francisco)
    const center = currentNeighborhood 
      ? [currentNeighborhood.centerLat, currentNeighborhood.centerLng]
      : [37.7749, -122.4194]

    map.current = L.map(mapContainer.current).setView(center as [number, number], 13)

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
      className: 'grayscale'
    }).addTo(map.current)

    // Add custom CSS for dark map theme
    const style = document.createElement('style')
    style.textContent = `
      .leaflet-tile-pane {
        filter: invert(0.9) hue-rotate(200deg) saturate(0.5);
      }
      .leaflet-control-attribution {
        background-color: rgba(10, 10, 10, 0.8) !important;
        color: #00C8FF !important;
      }
      .leaflet-control-attribution a {
        color: #00C8FF !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  /**
   * Update markers when neighborhoods change
   * Creates circle markers for each neighborhood
   * Highlights current neighborhood with glow effect
   */
  useEffect(() => {
    if (!map.current) return

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => {
      map.current?.removeLayer(marker)
    })
    markersRef.current = {}

    // Add markers for each neighborhood
    neighborhoods.forEach(neighborhood => {
      const isCurrentNeighborhood = currentNeighborhood?.id === neighborhood.id
      
      // Create circle marker with neighborhood color
      const marker = L.circleMarker(
        [neighborhood.centerLat, neighborhood.centerLng],
        {
          radius: isCurrentNeighborhood ? 20 : 12,
          fillColor: neighborhood.color,
          color: neighborhood.color,
          weight: isCurrentNeighborhood ? 3 : 2,
          opacity: isCurrentNeighborhood ? 1 : 0.7,
          fillOpacity: isCurrentNeighborhood ? 0.8 : 0.6,
          className: isCurrentNeighborhood ? 'current-neighborhood' : ''
        }
      )

      // Add glow effect for current neighborhood
      if (isCurrentNeighborhood) {
        marker.setStyle({
          fillOpacity: 0.8,
          weight: 3
        })
        
        // Add pulsing animation via CSS
        const element = marker.getElement()
        if (element) {
          element.style.filter = `drop-shadow(0 0 10px ${neighborhood.color})`
          element.style.animation = 'pulse 2s infinite'
        }
      }

      // Add popup with neighborhood name
      marker.bindPopup(`
        <div style="background: #0A0A0A; color: white; padding: 8px; border-radius: 4px; border: 1px solid ${neighborhood.color};">
          <strong>${neighborhood.name}</strong>
        </div>
      `)

      // Handle click to select neighborhood
      marker.on('click', () => {
        onNeighborhoodSelect(neighborhood)
        // Pan to neighborhood
        if (map.current) {
          map.current.panTo([neighborhood.centerLat, neighborhood.centerLng])
        }
      })

      marker.addTo(map.current!)
      markersRef.current[neighborhood.id] = marker
    })

    // Pan to current neighborhood
    if (currentNeighborhood && map.current) {
      map.current.panTo([currentNeighborhood.centerLat, currentNeighborhood.centerLng])
    }
  }, [neighborhoods, currentNeighborhood, onNeighborhoodSelect])

  return (
    <div 
      ref={mapContainer} 
      className="w-full h-64 bg-[#1a1a1a] rounded-lg"
      style={{
        position: 'relative'
      }}
    >
      <style>{`
        @keyframes pulse {
          0%, 100% {
            filter: drop-shadow(0 0 10px currentColor);
          }
          50% {
            filter: drop-shadow(0 0 20px currentColor);
          }
        }
        
        .current-neighborhood {
          animation: pulse 2s infinite;
        }
        
        .leaflet-container {
          background-color: #0A0A0A;
          border-radius: 8px;
        }
        
        .leaflet-popup-content-wrapper {
          background-color: #1a1a1a;
          border: 1px solid #00C8FF;
          border-radius: 4px;
        }
        
        .leaflet-popup-tip {
          background-color: #1a1a1a;
          border: 1px solid #00C8FF;
        }
      `}</style>
    </div>
  )
}
