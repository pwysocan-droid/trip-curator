import dynamic from 'next/dynamic'
import {TripOption} from '@/lib/types'
import ListingCard from './ListingCard'
import styles from '@/styles/TripCard.module.css'

const MapWidget = dynamic(() => import('./MapWidget'), {ssr: false})

interface TripCardProps {
  trip: TripOption
  nights: number
  index: number
}

export default function TripCard({trip, nights, index}: TripCardProps) {
  const totalPrice = trip.totalPrice(nights)

  return (
    <div className={styles.card}>
      <h2 className={styles.headline}>{trip.headline}</h2>
      <p className={styles.blurb}>{trip.blurb}</p>

      <div className={styles.listings}>
        <ListingCard
          listing={trip.stay}
          type="stay"
          priceLabel={`$${trip.stay.price}/night`}
        />
        <ListingCard
          listing={trip.experience}
          type="experience"
          priceLabel={`$${trip.experience.price}/person`}
        />
        <ListingCard
          listing={trip.service}
          type="service"
          priceLabel={trip.service.priceRange}
        />
      </div>

      <div className={styles.mapContainer}>
        <MapWidget
          markers={[
            {
              lat: trip.stay.lat,
              lng: trip.stay.lng,
              name: trip.stay.name,
              type: 'stay',
            },
            {
              lat: trip.experience.lat,
              lng: trip.experience.lng,
              name: trip.experience.name,
              type: 'experience',
            },
            {
              lat: trip.service.lat,
              lng: trip.service.lng,
              name: trip.service.name,
              type: 'service',
            },
          ]}
          center={[trip.stay.lat, trip.stay.lng]}
          radiusKm={150}
        />
      </div>

      <div className={styles.footer}>
        <div className={styles.persona}>
          <span className={styles.label}>For:</span>
          <span>{trip.persona}</span>
        </div>
        <div className={styles.pricing}>
          <p className={styles.total}>${totalPrice.toLocaleString()} total</p>
          <p className={styles.breakdown}>
            ({nights} nights × ${trip.stay.price} + ${trip.experience.price} experience + ${typeof trip.service.price === 'number' ? trip.service.price : 85} service)
          </p>
        </div>
      </div>

      <button className={styles.bookButton}>Book it</button>
    </div>
  )
}
