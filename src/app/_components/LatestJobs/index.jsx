import styles from './index.module.scss'

export const LatestJobs = () => {
  const images = [
    {
      src: '/img/swiper-1.jpg',
      alt: '求人1',
      description: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
      salary: '月給 148,000円〜',
      location: '三重県伊勢市',
      access: '伊勢市駅 徒歩15分',
    },
    {
      src: '/img/swiper-2.jpg',
      alt: '求人2',
      description: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
      salary: '月給 148,000円〜',
      location: '三重県伊勢市',
      access: '伊勢市駅 徒歩15分',
    },
    {
      src: '/img/swiper-3.jpg',
      alt: '求人3',
      description: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
      salary: '月給 148,000円〜',
      location: '三重県伊勢市',
      access: '伊勢市駅 徒歩15分',
    },
    {
      src: '/img/swiper-4.jpg',
      alt: '求人4',
      description: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
      salary: '月給 148,000円〜',
      location: '三重県伊勢市',
      access: '伊勢市駅 徒歩15分',
    },
  ]
  return (
    <section className={styles['jobs']}>
      <h2 className={styles['jobs-title']}>新着求人</h2>
      <div className={styles['jobs-wrapper']}>
        <img
          className={styles['jobs-wrapper-swiper-l']}
          src='/img/left.png'
          alt='前へ'
          width={7}
          height={14}
        />
        <img
          className={styles['jobs-wrapper-swiper-r']}
          src='/img/right.png'
          alt='次へ'
          width={7}
          height={14}
        />
        {images.map(({ src, alt, description, salary, location, access }) => (
          <div className={styles['jobs-wrapper-li']} key={src}>
            <div className={styles['jobs-wrapper-li-container']}>
              <img
                className={styles['jobs-wrapper-li-container-img']}
                src={src}
                alt={alt}
                width={370}
                height={208}
              />
            </div>
            <div className={styles['jobs-wrapper-li-text']}>
              <p className={styles['jobs-wrapper-li-text-description']}>
                {description}
              </p>
              <dl className={styles['jobs-wrapper-li-text-table']}>
                <div className={styles['jobs-wrapper-li-text-table-flex']}>
                  <dt className={styles['jobs-wrapper-li-text-table-flex-t']}>
                    給与
                  </dt>
                  <dd className={styles['jobs-wrapper-li-text-table-flex-d']}>
                    {salary}
                  </dd>
                </div>
                <div className={styles['jobs-wrapper-li-text-table-flex']}>
                  <dt className={styles['jobs-wrapper-li-text-table-flex-t']}>
                    所在地
                  </dt>
                  <dd className={styles['jobs-wrapper-li-text-table-flex-d']}>
                    {location}
                  </dd>
                </div>
                <div className={styles['jobs-wrapper-li-text-table-flex']}>
                  <dt className={styles['jobs-wrapper-li-text-table-flex-t']}>
                    最寄駅
                  </dt>
                  <dd className={styles['jobs-wrapper-li-text-table-flex-d']}>
                    {access}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        ))}
      </div>
      <button className={styles['jobs-submit-button']}>
        新着求人一覧をもっと見る
      </button>
    </section>
  )
}
