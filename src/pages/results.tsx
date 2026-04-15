import {useEffect, useState} from 'react'
import {MockData, TripOption} from '@/lib/types'
import {curateTripOptions} from '@/lib/utils'
import TripCard from '@/components/TripCard'
import DurationSlider from '@/components/DurationSlider'
import styles from '@/styles/Results.module.css'

export default function Results() {
  const [data, setData] = useState<MockData | null>(null)
  const [trips, setTrips] = useState<TripOption[]>([])
  const [nights, setNights] = useState(5)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load mock data
    fetch('/data/airbnb-mock-data.json')
      .then((res) => res.json())
      .then((mockData: MockData) => {
        setData(mockData)

        // Generate trip options for Provence (MVP)
        const curated = curateTripOptions(
          mockData.stays,
          mockData.experiences,
          mockData.services,
          'provence'
        )
        setTrips(curated)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to load data:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <main className={styles.main}>
        <p>Loading trip options...</p>
      </main>
    )
  }

  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <h1>Provence</h1>
        <p className={styles.vibe}>Sun-baked villages with artistic communities</p>
      </div>

      <div className={styles.controls}>
        <DurationSlider
          min={3}
          max={14}
          default={5}
          onChange={setNights}
        />
      </div>

      <div className={styles.tripsContainer}>
        {trips.map((trip, idx) => (
          <TripCard
            key={`${trip.stay.id}-${trip.experience.id}-${trip.service.id}`}
            trip={trip}
            nights={nights}
            index={idx + 1}
          />
        ))}
      </div>

      {trips.length === 0 && (
        <p className={styles.noResults}>No trips found for this region.</p>
      )}
    </main>
  )
}
