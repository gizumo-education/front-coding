import styles from './index.module.scss'

const LatestJobs = () => {
  return (
    <section className={styles['jobs']}>
      <h2 className={styles['jobs-title']}>新着求人</h2>
      <div className={styles['jobs-wrapper']}>
        <img
          className={styles['jobs-wrapper-bgimg']}
          src='/img/swiper-1.png'
          alt='求人1'
          width={370}
          height={208}
        />
        <img
          className={styles['jobs-wrapper-swiper-l']}
          src='/img/left.png'
          alt='left-swiper'
          width={7}
          height={14}
        />
        <img
          className={styles['jobs-wrapper-swiper-r']}
          src='/img/right.png'
          alt='right-swipe'
          width={7}
          height={14}
        />
        <p className={styles['jobs-wrapper-description']}>
          平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人
        </p>
        <dl className={styles['jobs-wrapper-table']}>
          <div className={styles['jobs-wrapper-table-flex']}>
            <dt className={styles['jobs-wrapper-table-flex-t']}>給与</dt>
            <dd className={styles['jobs-wrapper-table-flex-d']}>
              月給 148,000円〜
            </dd>
          </div>
          <div className={styles['jobs-wrapper-table-flex']}>
            <dt className={styles['jobs-wrapper-table-flex-t']}>所在地</dt>
            <dd className={styles['jobs-wrapper-table-flex-d']}>
              三重県伊勢市
            </dd>
          </div>
          <div className={styles['jobs-wrapper-table-flex']}>
            <dt className={styles['jobs-wrapper-table-flex-t']}>最寄駅</dt>
            <dd className={styles['jobs-wrapper-table-flex-d']}>
              伊勢市駅 徒歩15分
            </dd>
          </div>
        </dl>
      </div>
      <button className={styles['jobs-submit-button']}>
        新着求人一覧をもっと見る
      </button>
    </section>
  )
}

export default LatestJobs
