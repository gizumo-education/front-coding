import styles from './index.module.scss'

const JobSearch = () => {
  return (
    <section className={styles['search-container']}>
      <div className={styles['search-wrapper']}>
        <h2 className={styles['search-title']}>お仕事検索</h2>
        <p className={styles['search-description']}>
          働きたい職種・地域・希望給与を入れて検索！
        </p>
      </div>
      <form aria-label='search-form' className={styles['search-form']}>
        <div className={styles['search-form-container']}>
          <select
            className={styles['search-form-item']}
            name='jobType'
            aria-label='jobType'
            defaultValue='医療事務'
          >
            <option value='医療事務'>医療事務</option>
            <option value='医療事務'>医療事務</option>
            <option value='診療情報管理士'>診療情報管理士</option>
            <option value='歯科助手'>歯科助手</option>
            <option value='歯科事務'>歯科事務</option>
            <option value='看護補助・看護助手'>看護補助・看護助手</option>
            <option value='病院内SE'>病院内SE</option>
          </select>
          <select
            className={styles['search-form-item']}
            name='location'
            aria-label='location'
            defaultValue='東京都'
          >
            <option value='茨城県'>茨城県</option>
            <option value='神奈川県'>神奈川県</option>
            <option value='群馬県'>群馬県</option>
            <option value='埼玉県'>埼玉県</option>
            <option value='千葉県'>千葉県</option>
            <option value='東京都'>東京都</option>
            <option value='栃木県'>栃木県</option>
          </select>
          <select
            className={styles['search-form-item']}
            name='salary'
            aria-label='salary'
            defaultValue='月給20万〜'
          >
            <option value='月給17万〜'>月給17万〜</option>
            <option value='月給18万〜'>月給18万〜</option>
            <option value='月給19万〜'>月給19万〜</option>
            <option value='月給20万〜'>月給20万〜</option>
            <option value='月給21万〜'>月給21万〜</option>
            <option value='月給22万〜'>月給22万〜</option>
            <option value='月給23万〜'>月給23万〜</option>
          </select>
        </div>
        <input
          className={styles['search-form-input']}
          name='keyword'
          aria-label='keyword'
          type='search'
          placeholder='キーワード・企業名・スキルなど'
        />
        <button className={styles['search-form-submit']} type='submit'>
          <img
            className={styles['search-form-submit-icon']}
            src='/icon/search.svg'
            alt=''
            width={18}
            height={18}
          />
          検索する
        </button>
      </form>
    </section>
  )
}

export default JobSearch
