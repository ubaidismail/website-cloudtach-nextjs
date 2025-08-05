import React from 'react'
import { Globe } from '@/components/map/Map'
import QueryForm from '@/components/contact/queryForm'
import ContactContent from '@/components/contact/contactContent'


export default function page() {
  return (
    <section className="contact-pg pt-[200px] pb-[100px] bg-black">
      <div className="container mx-auto">
        <div className='contact-inner z-0'>
          <div className="grid grid-cols-2">
            <div className='contact-txt pb-[40px] lg:xl:pt-[150px] z-[0]'>
             <div className="contact-txt z-[0]">
                <ContactContent />
             </div>
              {/* <Globe/> */}
            </div>
            <div className='contact-form h-auto'>
              <QueryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
