'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import styles from './index.module.scss'
import { useEffect, useRef, useState } from 'react'
import 'swiper/css/navigation'

const jobs = [
  {
    id: 1,
    image: '/img/jobcard-1.jpg',
    title: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
    salary: '月給 148,000円～',
    location: '三重県伊勢市',
    station: '伊勢市駅 徒歩15分',
  },
  {
    id: 2,
    image: '/img/jobcard-2.jpg',
    title: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
    salary: '月給 148,000円～',
    location: '三重県伊勢市',
    station: '伊勢市駅 徒歩15分',
  },
  {
    id: 3,
    image: '/img/jobcard-3.jpg',
    title: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
    salary: '月給 148,000円～',
    location: '三重県伊勢市',
    station: '伊勢市駅 徒歩15分',
  },
  {
    id: 4,
    image: '/img/jobcard-4.jpg',
    title: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
    salary: '月給 148,000円～',
    location: '三重県伊勢市',
    station: '伊勢市駅 徒歩15分',
  },
  {
    id: 5,
    image: '/img/jobcard-4.jpg',
    title: '平日・夕方までの勤務!伊勢市の伊勢赤十字病院で医療事務求人',
    salary: '月給 148,000円～',
    location: '三重県伊勢市',
    station: '伊勢市駅 徒歩15分',
  },
]

export const NewJob = () => {
  const leftBtnRef = useRef(null)
  const rightBtnRef = useRef(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    setIsInitialized(true)
  }, [])

  return (
    <section className={styles['job']} id='jod'>
      <div className={styles['job-inner']}>
        <h2 className={styles['job-title']}>新着求人</h2>
        <div className={styles['job-slider']}>
          {isInitialized && (
            <Swiper
              className={styles.swiper}
              modules={[Navigation]}
              navigation={{
                prevEl: leftBtnRef.current,
                nextEl: rightBtnRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = leftBtnRef.current
                swiper.params.navigation.nextEl = rightBtnRef.current
              }}
              slidesPerGroup={1}
              slidesPerView={1}
              spaceBetween={20}
              loop={true}
              breakpoints={{
                768: {
                  slidesPerView: 4,
                  slidesPerGroup: 1,
                  spaceBetween: 20,
                },
              }}
            >
              {jobs.map((job) => (
                <SwiperSlide
                  key={`${job.id}`}
                  className={styles['job-container']}
                >
                  <div className={styles['job-box']}>
                    <img
                      src={job.image}
                      width={1000}
                      height={685}
                      alt=''
                      className={styles['job-box-img']}
                    />
                  </div>
                  <h3 className={styles['job-jobtitle']}>{job.title}</h3>
                  <dl className={styles['job-info']}>
                    <dt className={styles['job-info-list']}>給与</dt>
                    <dd className={styles['job-info-detail']}>{job.salary}</dd>
                    <dt className={styles['job-info-list']}>所在地</dt>
                    <dd className={styles['job-info-detail']}>
                      {job.location}
                    </dd>
                    <dt className={styles['job-info-list']}>最寄駅</dt>
                    <dd className={styles['job-info-detail']}>{job.station}</dd>
                  </dl>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
          <button
            ref={leftBtnRef}
            type='button'
            aria-label='前の求人'
            className={styles['job-btn-left']}
          >
            <img
              src='/icon/arrow-icon.svg'
              width={7}
              height={14}
              alt='左矢印'
              className={styles['job-btn-left-arrow']}
            />
          </button>
          <button
            ref={rightBtnRef}
            type='button'
            aria-label='次の求人'
            className={styles['job-btn-right']}
          >
            <img
              src='/icon/arrow-icon.svg'
              width={7}
              height={14}
              alt='右矢印'
              className={styles['job-btn-right-arrow']}
            />
          </button>
        </div>
        <a href='/' className={styles['job-submit']}>
          新着求人一覧をもっと見る
        </a>
      </div>
    </section>
  )
}
