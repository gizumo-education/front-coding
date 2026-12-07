import styles from './index.module.scss'

export const Hero = () => {
  return (
    <section className={styles['job-hero']}>
      <img
        className={styles['job-image']}
        src='/img/sp-main.png'
        alt=''
        width={400}
        height={270}
      />
      <img
        className={styles['job-logo']}
        src='/img/no1.png'
        alt='※株式会社●●社実績調査No.1'
        width={158}
        height={82}
      />
      <h1 className={styles['job-title']}>医療事務求人を探すならギズジョブ</h1>
      <p className={styles['job-description']}>
        現在の求人掲載数：<span className={styles['job-span']}>2,320</span>件
      </p>
    </section>
  )
}
