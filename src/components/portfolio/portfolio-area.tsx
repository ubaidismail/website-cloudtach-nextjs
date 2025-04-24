// components/PortfolioTabs.jsx
'use client'
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils"; // Assuming you have this utility from shadcn/ui

import Link from "next/link";

const tabs = [
  {
    id: "web",
    label: "Web Portal",
    content: [
      {
        title: "DSDT",
        category: "Web Portal",
        image: '/images/portfolio/dsdt-2.png',
        link: "#"
      },
      {
        title: "Job3 Net",
        category: "Web Portal",
        image: '/images/portfolio/job3-2.png',
        link: "#"
      },
      {
        title: "Royal Pickups",
        category: "Web Portal",
        image: '/images/portfolio/RPT-2.png',
        link: "#"
      },
      {
        title: "Pet Health Harbour",
        category: "Web Portal",
        image: '/images/portfolio/PHH.png',
        link: "#"
      },
      {
        title: "Buylyst",
        category: "Web Portal",
        image: '/images/portfolio/buylyst.png',
        link: "https://buylyst.com/"
      },
      {
        title: "Influence.eco",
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
        title: "Wholly Union",
        category: "Website",
        image: "/images/portfolio/wu.png",
        link: "#"
      },
      {
        title: "Takeoff Travels",
        category: "Website",
        image: '/images/portfolio/TakeOff.png',
        link: "#"
      },
      {
        title: "Medical Practitioners",
        category: "Website",
        image: '/images/portfolio/medi.png',
        link: "#"
      },
      {
        title: "Cripto Valute Gruppo Italiano",
        category: "Website",
        image: '/images/portfolio/cripto.png',
        link: "https://criptovalutegruppoitaliano.it/"
      },
      {
        title: "Silverene",
        category: "Website",
        image: '/images/portfolio/silverina.png',
        link: "#"
      },
      {
        title: "Job3 Net",
        category: "Website",
        image: '/images/portfolio/job3-2.png',
        link: "#"
      },
      {
        title: "Pet Health Harbour",
        category: "Website",
        image: '/images/portfolio/PHH.png',
        link: "#"
      },

    ]
  },
  {
    id: "design",
    label: "Design",
    content: [
      {
        title: "Banking App Redesign",
        category: "Web Portals",
        image: "/api/placeholder/600/400",
        link: "#"
      },
      {
        title: "Travel Platform",
        category: "Web Portals",
        image: "/api/placeholder/600/400",
        link: "#"
      },
      {
        title: "Dashboard UI Kit",
        category: "Web Portals",
        image: "/api/placeholder/600/400",
        link: "#"
      }
    ]
  }
];

export default function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className="container px-4 py-12 mx-auto">

        <h2 className="text-[62px] mt-[10px] font-bold text-dark lexend-giga">Some of Our Best Work</h2>

      {/* Tab Navigation */}



      <div className="flex justify-center mb-12 mt-6">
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
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full grid">
        {activeTab === "design" ? (
          <div className="text-center"> 
          <Link href="/contact" className="flex hero-cta p-[3px] relative ml-[10px]  mt-[10px] text-center mx-auto justify-center">
            <div className="absolute inset-0 bg-[#fff] rounded-lg " />
            <div className="btn-wrap px-8 flex items-center py-2 bg-[#000] rounded-[6px] relative group transition duration-200 text-white hover:text-white hover:bg-[#3991ff]">
              Request A Portfolio <svg className="w-6 h-6 -rotate-45 text-[#fff]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
              </svg>
            </div>
          </Link>
          </div>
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
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 px-2 py-2 border-2 border-[#fff]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full object-cover"
                  />
                  <div className="p-2 mt-2">
                    <a href={item.link} className="flex">
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <div className="link_view">
                        <svg className="w-6 h-6 -rotate-45 text-[#5fd2fe]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                        </svg>
                      </div>
                    </a>
                    <p className="text-gray-400 text-left">{item.category}</p>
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