import styles from '@/styles/ListingCard.module.css'

interface ListingCardProps {
  type: 'stay' | 'experience' | 'service'
  name: string
  description: string
  price: string
  distanceLabel: string
}

export default function ListingCard({type, name, description, price, distanceLabel}: ListingCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.typeLabel}>{type}</span>
      <p className={styles.name}>{name}</p>
      <p className={styles.description}>{description}</p>
      <div className={styles.footer}>
        <span className={styles.price}>{price}</span>
        <span className={styles.distance}>{distanceLabel}</span>
      </div>
    </div>
  )
}
