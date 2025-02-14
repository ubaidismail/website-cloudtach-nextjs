import Banner from '@/components/portfolio/Banner'
import { HeroScrollDemo } from '@/components/portfolio/portfolio-area'
import PortfolioProjects from '@/components/portfolio/portfolio-projects'
import React from 'react'


export default function page() {
  return (
    <>
        <Banner/>
        <HeroScrollDemo />
        <PortfolioProjects/>
    </>
  )
}
