"use client";
import Offering from '@/components/about/Offering';
import CallToAction2 from '@/components/calltoaction/call-to-action-2';
import Reviews from '@/components/clients/Reviews';
import Banner from '@/components/solutions/Banner';

import React from 'react'



export default function page() {
    const showAnimaion = false;

  return (
    <>
    
        <Banner/>
        <Offering showAnimaion={showAnimaion}/>
        <Reviews />
        <CallToAction2/>
    </>
  )
}
