import styles from '@/styles/DurationSlider.module.css'

interface DurationSliderProps {
  min: number
  max: number
  default: number
  onChange: (nights: number) => void
}

export default function DurationSlider({min, max, default: defaultValue, onChange}: DurationSliderProps) {
  return (
    <div className={styles.container}>
      <label className={styles.label}>Trip Duration</label>
      <div className={styles.sliderWrapper}>
        <input
          type="range"
          min={min}
          max={max}
          defaultValue={defaultValue}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className={styles.slider}
        />
        <div className={styles.display}>
          <span className={styles.value}>{defaultValue}</span>
          <span className={styles.unit}>nights</span>
        </div>
      </div>
      <div className={styles.labels}>
        <span>{min} nights</span>
        <span>{max} nights</span>
      </div>
    </div>
  )
}
