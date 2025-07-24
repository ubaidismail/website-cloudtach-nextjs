import Reviews from '@/components/clients/Reviews'
import Banner from '@/components/portfolio/Banner'
import OurWork from '@/components/portfolio/OurWork'
import  PortfolioTabs  from '@/components/portfolio/portfolio-area'
import PortfolioProjects from '@/components/portfolio/portfolio-projects'
import React from 'react'



export default function page() {
  return (
    <>
        <Banner/>
        <PortfolioTabs />
        <PortfolioProjects/>
        {/* <OurWork /> */}
        <Reviews />
    </>
  )
}
