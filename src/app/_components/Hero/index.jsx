import styles from './index.module.scss'

export const Hero = ({ topRef }) => {
  return (
    <section className={styles['job-hero']} ref={topRef}>
      <picture className={styles['job-image']}>
        <source
          className={styles['job-image-src']}
          srcSet='/img/pc-main.jpg'
          media='(min-width: 768px)'
          width={1000}
          height={685}
        />
        <img
          className={styles['job-image-src']}
          src='/img/sp-main.png'
          alt=''
          width={400}
          height={270}
        />
      </picture>

      <picture className={styles['job-logo']}>
        <source
          className={styles['job-logo-src']}
          srcSet='/img/pc-no1.png'
          media='(min-width: 768px)'
          width={350}
          height={176}
        />
        <img
          className={styles['job-logo-src']}
          src='/img/sp-no1.png'
          alt='※株式会社●●社実績調査No.1'
          width={158}
          height={81}
        />
      </picture>

      <h1 className={styles['job-title']}>医療事務求人を探すならギズジョブ</h1>
      <p className={styles['job-description']}>
        現在の求人掲載数：<span className={styles['job-span']}>2,320</span>件
      </p>
    </section>
  )
}
