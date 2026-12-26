import { useState } from 'react'
import styles from './Avatar.module.css'

interface AvatarProps {
  src: string
  alt: string
  initials: string
}

/** Round profile picture; falls back to initials if the image can't load. */
export function Avatar({ src, alt, initials }: AvatarProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`${styles.avatar} ${styles.fallback}`} aria-hidden="true">
        {initials}
      </div>
    )
  }

  return <img className={styles.avatar} src={src} alt={alt} width={128} height={128} onError={() => setFailed(true)} />
}
