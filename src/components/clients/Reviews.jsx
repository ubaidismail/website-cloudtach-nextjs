"use-client"
import React from 'react'
import { CardHoverEffectDemo } from './moving-cards'

export default function Reviews() {
  return (
    <section className='reviews mb-10'>
        <div className="container mx-auto">
            <h3 className='text-[62px] mt-[0] font-bold lexend-giga'>What Our Clients Are Saying</h3>
            <p>Don’t just take our word for it – here’s what some of our satisfied customers have to say</p>
            <CardHoverEffectDemo/>
        </div>
    </section>
  )
}
