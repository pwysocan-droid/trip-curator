import styles from '@/styles/DurationSlider.module.css'

interface DurationSliderProps {
  min: number
  max: number
  value: number
  onChange: (nights: number) => void
}

export default function DurationSlider({min, max, value, onChange}: DurationSliderProps) {
  return (
    <div className={styles.container}>
      <label className={styles.label}>Trip duration</label>
      <div className={styles.sliderRow}>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className={styles.slider}
        />
        <span className={styles.value}>{value}</span>
      </div>
      <span className={styles.unit}>days</span>
    </div>
  )
}
