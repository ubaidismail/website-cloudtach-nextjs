// components/PortfolioTabs.jsx
'use client'
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming you have this utility from shadcn/ui

import Link from "next/link";

const tabs = [
  {
    id: "web",
    label: "Web Portals",
    content: [
      {
        title: "DSDT",
        slug: "dsdt",
        category: "Web Portal",
        image: '/images/portfolio/dsdt-2.png',
        link: "https://dsdt.edu/"
      },
      {
        title: "Job3 Net",
        slug: "job3-net",
        category: "Web Portal",
        image: '/images/portfolio/job3-2.png',
        link: "https://job3net.com/"
      },
      {
        title: "Royal Pickups",
        slug: "royal-pickups",
        category: "Web Portal",
        image: '/images/portfolio/RPT-2.png',
        link: "https://royalpickups.com/"
      },
      {
        title: "Pet Health Harbour",
        slug: "pet-health-harbour",
        category: "Web Portal",
        image: '/images/portfolio/PHH.png',
        link: "https://pethealthharbour.com/"
      },
      {
        title: "Buylyst",
        slug: "buylyst",
        category: "Web Portal",
        image: '/images/portfolio/buylyst.png',
        link: "https://buylyst.com/"
      },
      {
        title: "Influence.eco",
        slug: "influence-eco",
        category: "Web Portal",
        image: '/images/portfolio/INF.png',
        link: "https://influence.eco/"
      }
    ]
  },
  {
    id: "website",
    label: "Websites",
    content: [
      {
        title: "Farmer Direct Organc",
        slug: "farmer-direct-organc-website",
        category: "Website",
        image: "/images/portfolio/web/fdo.png",
        link: "https://www.farmerdirect.org/"
      },
      {
        title: "Signature Club",
        slug: "signature-club-website",
        category: "Website",
        image: "/images/portfolio/web/SC.png",
        link: "https://www.farmerdirect.org/"
      },
      {
        title: "Silverene",
        slug: "silverene",
        category: "Website",
        image: '/images/portfolio/silverina.png',
        link: "https://www.silverenedubai.com/"
      },
      {
        title: "Wholly Union",
        slug: "wholly-union",
        category: "Website",
        image: "/images/portfolio/wu.png",
        link: "https://www.whollyunion.com/"
      },
      {
        title: "Takeoff Travels",
        slug: "takeoff-travels",
        category: "Website",
        image: '/images/portfolio/TakeOff.png',
        link: "https://takeoff.qa/"
      },
      {
        title: "Medical Practitioners",
        slug: "medical-practitioners",
        category: "Website",
        image: '/images/portfolio/medi.png',
        link: "https://meddipop.com/"
      },
      {
        title: "Cripto Valute Gruppo Italiano",
        slug: "cripto-valute-gruppo-italiano",
        category: "Website",
        image: '/images/portfolio/CRIPTO-VALUTE.png',
        link: "https://criptovalutegruppoitaliano.it/"
      },
      
      {
        title: "Job3 Net",
        slug: "job3-net",
        category: "Website",
        image: '/images/portfolio/job3-2.png',
        link: "https://job3net.com/"
      },
      {
        title: "Pet Health Harbour",
        slug: "pet-health-harbour",
        category: "Website",
        image: '/images/portfolio/PHH.png',
        link: "https://pethealthharbour.com/"
      },

    ]
  },
  {
    id: "uiux-design",
    label: "UI/UX Designs",
    content: [
      {
        title: "Kulture Media",
        slug: "kulture-media",
        category: "UI/UX Design",
        image: "/images/portfolio/KM.png",
        link: "#"
      },
      {
        title: "elo",
        slug: "elo",
        category: "UI/UX Design",
        image: "/images/portfolio/Elo-UI.png",
        link: "#"
      },
      
      {
        title: "Hookah App",
        slug: "hookah-app",
        category: "UI/UX Design",
        image: "/images/portfolio/Hookah.png",
        link: "#"
      },
      {
        title: "Hookah App",
        slug: "hookah-app",
        category: "UI/UX Design",
        image: "/images/portfolio/Basket.png",
        link: "#"
      },
      {
        title: "His House Care Center",
        slug: "his-house-care-center",
        category: "UI/UX Design",
        image: "/images/portfolio/HHC.png",
        link: "#"
      },
    ]
  },
  {
    id: "logo-design",
    label: "Logo Designs",
    content: [
      {
        title: "Farmer Direct Organc",
        slug: "farmer-direct-organc",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/FDO.png",
        link: ""
      },
      {
        title: "elo",
        slug: "elo",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/elo.png",
        link: ""
      },
      {
        title: "Kulture Media",
        slug: "kulture-media",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/kulture-media.png",
        link: ""
      },
      {
        title: "lost",
        slug: "lost",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/lost.jpg",
        link: ""
      },
      {
        title: "ABLOC Media",
        slug: "ABLOC-Media",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/ABLOC.png",
        link: ""
      },
      {
        title: "Pipeline Drive",
        slug: "Pipeline-Drive",
        category: "Logo Design",
        image: "/images/portfolio/logo-design/Pipeline-Drive.png",
        link: ""
      },
      
    ]
  }
];

export default function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className="container px-4 py-12 mx-auto">

        <h3 className="text-[26px] text-center md:text-left md:text-[62px] mt-[10px] font-bold text-dark lexend-giga">Some of Our Best Work</h3>

      {/* Tab Navigation */}



      <div className="flex justify-center mb-12 mt-6 portfolio-tabs">
        <div className="flex space-x-1 rounded-xl bg-gray-100 p-1">
          {tabs.map((tab) => (
            // tab id == design return
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === tab.id
                  ? "text-white"
                  : "hover:text-gray-900 text-gray-600"
              )}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-tab-bg"
                  className="absolute inset-0 bg-black rounded-lg"
                  transition={{ type: "spring", duration: 0.6 }}
                />
              )}
              <span className="relative z-10 lexend-giga">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full grid portfolio-tabs">
        {activeTab === "uiux-design" ? (
          tabs.map((tab) => (
            <div
              key={tab.id}
              className={cn(
                "columns-2 md:columns-2 lg:columns-3 gap-4 space-y-4",
                activeTab === tab.id ? "" : "hidden"
              )}
            >
              {tab.content.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 px-2 py-2 border-2 border-[#fff]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-50 object-cover"
                  />
                  <div className="p-2 mt-2">
                    <a href="" className="flex">
                      <h3 className="text-xl font-bold lexend-giga mb-2">{item.title}</h3>
                      
                    </a>
                    <p className="text-gray-400 text-left roboto-regular">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ))
        ) : (
          tabs.map((tab) => (
            <div
              key={tab.id}
              className={cn(
                "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4 justify-center items-center",
                activeTab === tab.id ? "" : "hidden"
              )}
            >
              {tab.content.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`bg-white ${item.slug ? item.slug : ''} rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 px-2 py-2 border-2 border-[#fff]`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full object-cove  ${item.category === 'Logo Design' ? 'custom_size' : ''}`}
                  />
                  <div className="p-2 mt-2">
                    {item.link !== "" && (
                    <a href={item.link} target="_blank" className="flex">
                      <h3 className="text-xl font-bold mb-2 lexend-giga">{item.title}</h3>
                      <div className="link_view">
                        <svg className="w-6 h-6 -rotate-45 text-[#5fd2fe]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                        </svg>
                      </div>
                    </a>
                    )}
                    <p className="text-gray-400 text-left roboto-regular">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}