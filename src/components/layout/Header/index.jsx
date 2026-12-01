'use client'

import clsx from 'clsx'
import styles from './index.module.scss'
import Link from 'next/link'
import { useRef, useState, useEffect, useCallback } from 'react'

export const Header = () => {
  const btnRef = useRef(null)
  const menuRef = useRef(null)
  const [openMenu, setOpenMenu] = useState(false)

  const updateMenuState = useCallback((nextState) => {
    setOpenMenu(nextState)
    document.body.classList.toggle('is-fixed', nextState)
  }, [])

  const handleMenuBtnClick = (e) => {
    e.stopPropagation()
    const nextState = !openMenu
    updateMenuState(nextState)
  }

  const handleCloseMenu = useCallback(() => {
    updateMenuState(false)
  }, [updateMenuState])

  useEffect(() => {
    const handleClickMenu = (e) => {
      if (!openMenu) return
      if (
        !menuRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        handleCloseMenu()
      }
    }
    document.addEventListener('click', handleClickMenu)
    return () => {
      document.removeEventListener('click', handleClickMenu)
    }
  }, [openMenu, handleCloseMenu])

  return (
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
            <a href='/' className={clsx(styles['button-link'], styles.history)}>
              検索履歴
            </a>
          </li>
        </ul>

        <button
          onClick={handleMenuBtnClick}
          className={styles.button}
          ref={btnRef}
          aria-label={openMenu ? 'メニューを閉じる' : 'メニューを開く'}
          type='button'
        >
          <span className={styles.line} />
          <span className={styles.line} />
          <span className={styles.line} />
        </button>

        <button
          type='button'
          className={clsx(styles.overlay, openMenu && styles['overlay-open'])}
          onClick={handleCloseMenu}
          aria-label='メニューを閉じる'
        />

        <ul
          ref={menuRef}
          className={clsx(styles.menu, openMenu && styles['menu-open'])}
        >
          <li>
            <Link
              href='#keyvisual'
              onClick={handleCloseMenu}
              className={styles['menu-link']}
            >
              トップ
            </Link>
          </li>
          <li>
            <Link
              href='#job'
              onClick={handleCloseMenu}
              className={styles['menu-link']}
            >
              新着求人
            </Link>
          </li>
          <li>
            <Link
              href='#'
              onClick={handleCloseMenu}
              className={styles['menu-link']}
            >
              4つの特徴
            </Link>
          </li>
          <li>
            <Link
              href='#'
              onClick={handleCloseMenu}
              className={styles['menu-link']}
            >
              転職までの流れ
            </Link>
          </li>
          <li>
            <Link
              href='#'
              onClick={handleCloseMenu}
              className={styles['menu-link']}
            >
              転職お役立ちコンテンツ
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
