import { Header } from '@/components/layout'
import { Hero } from '@/app/_components/Hero/index'
import { LatestJobs } from '@/app/_components/LatestJobs/index'
import { JobSearch } from '@/app/_components/JobSearch/index'
import { Banner } from '@/app/_components/Banner/index'

const Top = () => {
  return (
    <>
      <Header />
      <Hero />
      <JobSearch />
      <LatestJobs />
      <Banner />
    </>
  )
}

export default Top
