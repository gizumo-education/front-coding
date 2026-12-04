import styles from './index.module.scss'

const Hero = () => {
  return (
    <section className={styles['job-hero']}>
      <img
        className={styles['job-image']}
        src='/img/sp-main.png'
        alt='背景画像'
        width={400}
        height={270}
      />
      <img
        className={styles['job-logo']}
        src='/img/no1.png'
        alt='no1'
        width={158}
        height={82}
      />
      <h1>
        <img
          className={styles['job-title']}
          src='/img/title.png'
          alt='医療事務求人を探すならギズジョブ'
          width={275}
          height={27}
        />
      </h1>
      <p className={styles['job-description']}>
        現在の求人掲載数：<span className={styles['job-span']}>2,320</span>件
      </p>
    </section>
  )
}
export default Hero
