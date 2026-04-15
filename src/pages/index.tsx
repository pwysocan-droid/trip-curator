import {useRouter} from 'next/router'
import {useState} from 'react'
import styles from '@/styles/Home.module.css'

export default function Home() {
  const router = useRouter()
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    try {
      // For MVP: skip vision analysis, go directly to results with Provence
      // In production: send to Claude API for vision analysis
      router.push('/results')
    } catch (err) {
      setError('Failed to process image')
      setUploading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1>Trip Curator</h1>
        <p className={styles.subtitle}>Upload an image to discover your next trip</p>

        <div className={styles.uploadZone}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            aria-label="Upload image"
          />
          <p>{uploading ? 'Analyzing image...' : 'Drop image here or click to upload'}</p>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.info}>
          <p className={styles.label}>How it works</p>
          <ol>
            <li>Upload a travel photo or mood image</li>
            <li>Claude analyzes the aesthetic and vibe</li>
            <li>Discover curated stays, experiences, and services</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
