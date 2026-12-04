import styles from './index.module.scss'

const Banner = () => {
  return (
    <section className={styles['banner']}>
      <img
        className={styles['banner-img']}
        src='/img/banner.png'
        alt='banner'
        width={400}
        height={75}
      />
      <div className={styles['banner-container']}>
        <p className={styles['banner-container-description']}>
          ギズジョブなら理想の職場がきっと見つかる
        </p>
        <p className={styles['banner-container-description']}>
          ギズジョブは完全無料の求職者向け求人サービスです。
        </p>
      </div>
    </section>
  )
}

export default Banner
