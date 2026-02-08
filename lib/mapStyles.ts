/**
 * Google Maps Styling Configuration
 * Neon aesthetic with dark background and electric blue accents
 * Color Scheme:
 * - Background: #0A0A0A (dark)
 * - Primary Text: #00C8FF (neon blue)
 * - Secondary Text: #FFD85B (neon gold)
 * - Borders: #202020 (dark gray)
 * - Parks: #082B27 (dark teal)
 * - Roads: #111111 to #303030 (dark grays)
 * - Highways: #00C8FF accent (neon blue)
 */

export const mapStyles = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#0A0A0A' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#00C8FF' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#000000' }],
  },
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [
      { color: '#202020' },
      { weight: 1 },
    ],
  },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#FFD85B' }],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#1A1A1A' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry.fill',
    stylers: [{ color: '#082B27' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#111111' }],
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry',
    stylers: [{ color: '#151515' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#303030' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [
      { color: '#00C8FF' },
      { weight: 1.5 },
    ],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#202020' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry.fill',
    stylers: [{ color: '#0D3B3B' }],
  },
]

/**
 * Neighborhood color mapping for map markers and UI elements
 * Each neighborhood has a unique neon color for visual distinction
 */
export const neighborhoodColors: Record<string, string> = {
  'Downtown': '#00C8FF',        // Neon Blue
  'Pearl District': '#FFD85B',  // Neon Gold
  'Nob Hill': '#FF5CA8',        // Hot Pink
  'Lloyd District': '#4FFF9F',  // Success Green
  'Sellwood': '#FF4F4F',        // Alert Red
}

/**
 * Get color for a specific neighborhood
 * @param neighborhood - Neighborhood name
 * @returns Hex color code for the neighborhood
 */
export function getNeighborhoodColor(neighborhood: string): string {
  return neighborhoodColors[neighborhood] || '#00C8FF'
}
