import dynamic from 'next/dynamic'
import {TripOption} from '@/lib/types'
import {distance} from '@/lib/utils'
import ListingCard from './ListingCard'
import styles from '@/styles/TripCard.module.css'

const MapWidget = dynamic(() => import('./MapWidget'), {ssr: false})

interface TripCardProps {
  trip: TripOption
  nights: number
  isLast: boolean
}

function kmLabel(km: number): string {
  if (km < 1) return '<1km'
  return `${Math.round(km)}km`
}

export default function TripCard({trip, nights, isLast}: TripCardProps) {
  const total = trip.totalPrice(nights)

  const expDist = distance(trip.stay.lat, trip.stay.lng, trip.experience.lat, trip.experience.lng)
  const svcDist = distance(trip.stay.lat, trip.stay.lng, trip.service.lat, trip.service.lng)

  // Short location label for the stay (first part before the comma)
  const stayLocation = trip.stay.location.split(',')[0].trim()

  return (
    <div className={`${styles.card} ${isLast ? styles.last : ''}`}>

      <p className={styles.headline}>{trip.headline}</p>
      <p className={styles.blurb}>{trip.blurb}</p>

      {/* Three listing cards */}
      <div className={styles.listings}>
        <ListingCard
          type="stay"
          name={trip.stay.name}
          description={trip.stay.description.substring(0, 100) + '…'}
          price={`$${trip.stay.price}/night`}
          distanceLabel={stayLocation}
        />
        <ListingCard
          type="experience"
          name={trip.experience.name}
          description={trip.experience.description.substring(0, 100) + '…'}
          price={`$${trip.experience.price}/person`}
          distanceLabel={kmLabel(expDist)}
        />
        <ListingCard
          type="service"
          name={trip.service.name}
          description={trip.service.description.substring(0, 100) + '…'}
          price={trip.service.priceRange}
          distanceLabel={kmLabel(svcDist)}
        />
      </div>

      {/* Map */}
      <div className={styles.mapContainer}>
        <MapWidget
          center={[trip.stay.lat, trip.stay.lng]}
          markers={[
            {lat: trip.stay.lat, lng: trip.stay.lng, name: trip.stay.name, type: 'stay'},
            {lat: trip.experience.lat, lng: trip.experience.lng, name: trip.experience.name, type: 'experience'},
            {lat: trip.service.lat, lng: trip.service.lng, name: trip.service.name, type: 'service'},
          ]}
          radiusKm={150}
        />
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.footerLeft}>
          <div className={styles.footerItem}>
            <span className={styles.footerLabel}>Total</span>
            <span className={styles.footerValue}>${total.toLocaleString()}</span>
          </div>
          <div className={styles.footerItem}>
            <span className={styles.footerLabel}>For</span>
            <span className={styles.footerValue}>{trip.persona}</span>
          </div>
        </div>
        <button className={styles.bookButton}>Book it</button>
      </div>

    </div>
  )
}
