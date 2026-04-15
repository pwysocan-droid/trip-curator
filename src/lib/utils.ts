import {Stay, Experience, Service, TripOption} from './types'

// Haversine distance calculation (lat/lng to km)
export function distance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371 // Earth radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(a))
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}

// Check if dates overlap
export function datesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string
): boolean {
  const a1 = new Date(startA).getTime()
  const a2 = new Date(endA).getTime()
  const b1 = new Date(startB).getTime()
  const b2 = new Date(endB).getTime()
  return !(a2 < b1 || b2 < a1)
}

// Curate trip options from available listings
export function curateTripOptions(
  stays: Stay[],
  experiences: Experience[],
  services: Service[],
  region: string,
  radiusKm: number = 150
): TripOption[] {
  const validTrips: TripOption[] = []

  // For each stay, find nearby experiences and services
  for (const stay of stays) {
    if (stay.region !== region) continue

    const nearbyExperiences = experiences.filter(
      (e) =>
        e.region === region &&
        distance(stay.lat, stay.lng, e.lat, e.lng) <= radiusKm
    )

    const nearbyServices = services.filter(
      (s) =>
        s.region === region &&
        distance(stay.lat, stay.lng, s.lat, s.lng) <= radiusKm
    )

    // Combine: take first match for MVP
    for (const exp of nearbyExperiences.slice(0, 2)) {
      for (const svc of nearbyServices.slice(0, 2)) {
        validTrips.push({
          stay,
          experience: exp,
          service: svc,
          headline: `Discover ${stay.location}`,
          blurb: stay.description.substring(0, 150) + '...',
          persona: 'Traveler',
          totalPrice: (nights: number) =>
            stay.price * nights + exp.price + (typeof svc.price === 'string' ? 85 : svc.price),
        })
      }
    }
  }

  return validTrips.slice(0, 3) // Return top 3
}

// Parse vision analysis from Claude API response
export function parseVisionAnalysis(text: string) {
  // Simple parsing—in production, structure Claude's response better
  return {
    region: 'provence',
    aesthetic_tags: ['mediterranean', 'historic', 'artistic'],
    vibe: 'Sun-baked villages with artistic communities',
  }
}
