import { useState, useEffect, useRef } from 'react'

import clsx from 'clsx'
import styles from './index.module.scss'

export const Header = ({ topRef, latestJobsRef }) => {
  const [isOpen, setIsOpen] = useState(false)
  const handleToggle = () => {
    setIsOpen((prev) => !prev)
  }

  const handleScroll = (e, ref) => {
    e.preventDefault()
    ref.current.scrollIntoView({
      behavior: 'smooth',
    })
    setIsOpen(false)
  }

  const backgroundRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const element = backgroundRef.current
    const handleClick = (e) => {
      if (e.target === element) {
        setIsOpen(false)
      }
    }
    element.addEventListener('click', handleClick)

    return () => {
      element.removeEventListener('click', handleClick)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const stopOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = stopOverflow
    }
  }, [isOpen])

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <ul className={styles.list}>
            <li>
              <a href='/' className={clsx(styles['list-link'], styles.medical)}>
                ギズジョブ医療事務とは
              </a>
            </li>
            <li>
              <a href='/' className={clsx(styles['list-link'], styles.search)}>
                こだわり検索
              </a>
            </li>
            <li>
              <a href='/' className={clsx(styles['list-link'], styles.book)}>
                ギズジョブ医療事務コラム
              </a>
            </li>
          </ul>
          <ul className={styles['button-list']}>
            <li>
              <a href='/' className={clsx(styles['button-link'], styles.heart)}>
                気になるリスト
              </a>
            </li>
            <li>
              <a href='/' className={clsx(styles['button-link'], styles.clock)}>
                閲覧履歴
              </a>
            </li>
            <li>
              <a
                href='/'
                className={clsx(styles['button-link'], styles.history)}
              >
                検索履歴
              </a>
            </li>
          </ul>
          <button className={styles.button} onClick={handleToggle}>
            <span className={styles.line} />
            <span className={styles.line} />
            <span className={styles.line} />
          </button>
        </nav>
      </header>
      {isOpen ? (
        <section className={styles['hamburger']}>
          <div className={styles['hamburger-menu']} ref={backgroundRef}>
            <a
              href='/'
              className={styles['hamburger-menu-li']}
              onClick={(e) => handleScroll(e, topRef)}
            >
              トップ
            </a>
            <a
              href='/'
              className={styles['hamburger-menu-li']}
              onClick={(e) => handleScroll(e, latestJobsRef)}
            >
              新着求人
            </a>
            <a
              href='/'
              className={styles['hamburger-menu-li']}
              onClick={handleScroll}
            >
              4つの特徴
            </a>
            <a
              href='/'
              className={styles['hamburger-menu-li']}
              onClick={handleScroll}
            >
              転職までの流れ
            </a>
            <a
              href='/'
              className={styles['hamburger-menu-li']}
              onClick={handleScroll}
            >
              転職お役立ちコンテンツ
            </a>
          </div>
        </section>
      ) : null}
    </>
  )
}
