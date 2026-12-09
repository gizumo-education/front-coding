'use client'

import { useRef } from 'react'

import { Header } from '@/components/layout'
import { Hero } from '@/app/_components/Hero/index'
import { LatestJobs } from '@/app/_components/LatestJobs/index'
import { JobSearch } from '@/app/_components/JobSearch/index'
import { Banner } from '@/app/_components/Banner/index'

const Top = () => {
  const topRef = useRef(null)
  const latestJobsRef = useRef(null)

  const scrollRefs = { topRef, latestJobsRef }

  return (
    <>
      <Header {...scrollRefs} />
      <Hero topRef={topRef} />
      <JobSearch />
      <LatestJobs latestJobsRef={latestJobsRef} />
      <Banner />
    </>
  )
}

export default Top
