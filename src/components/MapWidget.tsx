'use client'

import {useEffect, useRef} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from '@/styles/MapWidget.module.css'

interface Marker {
  lat: number
  lng: number
  name: string
  type: 'stay' | 'experience' | 'service'
}

interface MapWidgetProps {
  center: [number, number]
  markers: Marker[]
  radiusKm: number
}

export default function MapWidget({center, markers, radiusKm}: MapWidgetProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapContainer.current) return

    // Initialize map
    map.current = L.map(mapContainer.current).setView(center, 10)

    // Add OpenStreetMap tiles with grayscale filter
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map.current)

    // Add grayscale filter via CSS
    const mapElement = mapContainer.current.querySelector('.leaflet-container') as HTMLElement
    if (mapElement) {
      mapElement.style.filter = 'grayscale(100%) brightness(1.1)'
    }

    // Add markers
    const typeColors: Record<string, string> = {
      stay: '#E8280A',
      experience: '#767676',
      service: '#0A0A08',
    }

    markers.forEach((marker) => {
      const icon = L.divIcon({
        html: `<div style="background-color: ${typeColors[marker.type]}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      })

      L.marker([marker.lat, marker.lng], {icon})
        .bindPopup(`<strong>${marker.name}</strong><br/>${marker.type}`)
        .addTo(map.current!)
    })

    // Add radius circle
    L.circle(center, {
      radius: radiusKm * 1000, // Convert km to meters
      color: '#E8280A',
      weight: 2,
      opacity: 0.3,
      fill: false,
      dashArray: '5, 5',
    }).addTo(map.current!)

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [center, markers, radiusKm])

  return (
    <div className={styles.container}>
      <div ref={mapContainer} className={styles.map} />
    </div>
  )
}
