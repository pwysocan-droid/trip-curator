import {useEffect, useState} from 'react'
import {MockData, TripOption} from '@/lib/types'
import {curateTripOptions} from '@/lib/utils'
import TripCard from '@/components/TripCard'
import DurationSlider from '@/components/DurationSlider'
import styles from '@/styles/Results.module.css'

const MOCK_ANALYSIS = {
  vibe: 'Sun-baked Provençal village',
  detail:
    'Limestone architecture. Narrow streets. Mediterranean light. Small artistic communities. Access to water. Resistance to tourism monoculture.',
  tags: ['provence', 'artistic', 'slow-time'],
}

export default function Results() {
  const [trips, setTrips] = useState<TripOption[]>([])
  const [nights, setNights] = useState(4)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/data/airbnb-mock-data.json')
      .then((res) => res.json())
      .then((mockData: MockData) => {
        const curated = curateTripOptions(
          mockData.stays,
          mockData.experiences,
          mockData.services,
          'provence'
        )
        setTrips(curated)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <main className={styles.main}>
      <div className={styles.pageContainer}>

        {/* Hero image */}
        <div className={styles.hero}>
          <span className={styles.heroPlaceholder}>Image upload area</span>
        </div>

        {/* Analysis + Duration */}
        <div className={styles.profileRow}>
          <div>
            <span className={styles.analysisLabel}>Analysis</span>
            <p className={styles.vibe}>{MOCK_ANALYSIS.vibe}</p>
            <p className={styles.vibeDetail}>{MOCK_ANALYSIS.detail}</p>
            <div className={styles.tags}>
              {MOCK_ANALYSIS.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={styles.durationCol}>
            <DurationSlider
              min={3}
              max={14}
              value={nights}
              onChange={setNights}
            />
          </div>
        </div>

        {/* Trip options */}
        <div className={styles.optionsContainer}>
          {loading && <p className={styles.loading}>Loading options...</p>}
          {!loading && trips.length === 0 && (
            <p className={styles.noResults}>No trips found.</p>
          )}
          {trips.map((trip, idx) => (
            <TripCard
              key={`${trip.stay.id}-${trip.experience.id}-${trip.service.id}`}
              trip={trip}
              nights={nights}
              isLast={idx === trips.length - 1}
            />
          ))}
        </div>

      </div>
    </main>
  )
}
