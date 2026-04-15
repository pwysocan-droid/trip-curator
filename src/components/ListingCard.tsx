import {Listing} from '@/lib/types'
import styles from '@/styles/ListingCard.module.css'

interface ListingCardProps {
  listing: Listing
  type: 'stay' | 'experience' | 'service'
  priceLabel: string
}

export default function ListingCard({listing, type, priceLabel}: ListingCardProps) {
  const mainImage = listing.images?.[0]?.url || '/placeholder.jpg'

  return (
    <div className={`${styles.card} ${styles[type]}`}>
      <div className={styles.image}>
        <img src={mainImage} alt={listing.name} loading="lazy" />
        {listing.rating && (
          <div className={styles.rating}>
            <span className={styles.stars}>★</span>
            <span>{listing.rating.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{listing.name}</h3>
        <p className={styles.location}>{listing.location}</p>

        <div className={styles.meta}>
          <p className={styles.price}>{priceLabel}</p>
          {listing.reviews > 0 && (
            <p className={styles.reviews}>·  {listing.reviews} reviews</p>
          )}
        </div>
      </div>
    </div>
  )
}
