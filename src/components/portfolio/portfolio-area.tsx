// components/PortfolioTabs.jsx
'use client'
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { IconArrowUpRight } from "@tabler/icons-react";

type Project = {
  title: string;
  slug: string;
  category: string;
  image: string;
  /** Leave empty when the client's site is offline: the visit button is then hidden. */
  link: string;
  description?: string;
  /** Shows the whole image at the top instead of cropping it to fill the frame. */
  showWholeImage?: boolean;
};

const tabs: { id: string; label: string; content: Project[] }[] = [
  {
    id: "web",
    label: "Web Portals",
    content: [
      {
        title: "DSDT",
        slug: "dsdt",
        category: "Web Portal",
        image: '/images/portfolio/dsdt-showcase.webp',
        showWholeImage: true,
        link: "https://dsdt.edu/",
        description: "A career portal that manages curriculum and connects students with employers."
      },
      {
        title: "Royal Pickups",
        slug: "royal-pickups",
        category: "Web Portal",
        image: '/images/portfolio/RPT-2.png',
        link: ""
      },
      {
        title: "Pet Health Harbour",
        slug: "pet-health-harbour",
        category: "Web Portal",
        image: '/images/portfolio/PHH.png',
        link: "https://pethealthharbour.com/",
        description: "A pet health portal with vet-written articles, subscriptions and free trials."
      },
      {
        title: "Buylyst",
        slug: "buylyst",
        category: "Web Portal",
        image: '/images/portfolio/buylyst.png',
        link: "https://buylyst.com/"
      }
    ]
  },
  {
    id: "website",
    label: "Websites",
    content: [
      {
        title: "Farmer Direct Organic",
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
        link: ""
      },
      {
        title: "Silverene",
        slug: "silverene",
        category: "Website",
        image: '/images/portfolio/silverene-showcase.webp',
        showWholeImage: true,
        link: "https://www.silverenedubai.com/",
        description: "A website redesign for a Dubai Marina residential development, with HubSpot and social media marketing."
      },
      {
        title: "Wholly Union",
        slug: "wholly-union",
        category: "Website",
        image: "/images/portfolio/wu.png",
        link: ""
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
        link: ""
      },
      {
        title: "Cripto Valute Gruppo Italiano",
        slug: "cripto-valute-gruppo-italiano",
        category: "Website",
        image: '/images/portfolio/CRIPTO-VALUTE.png',
        link: "https://criptovalutegruppoitaliano.it/",
        description: "A cryptocurrency education, market news and community site."
      },
      
      {
        title: "Pet Health Harbour",
        slug: "pet-health-harbour",
        category: "Website",
        image: '/images/portfolio/PHH.png',
        link: "https://pethealthharbour.com/",
        description: "A pet health portal with vet-written articles, subscriptions and free trials."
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
        title: "Farmer Direct Organic",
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
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const selectedTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];
  const activeProject = selectedTab.content[activeProjectIndex] ?? selectedTab.content[0];

  return (
    <section className="selected-work" aria-labelledby="selected-work-title">
      <div className="selected-work-inner">
        <div className="selected-work-heading">
          <div>
            <span className="selected-work-kicker main-head-before"> <span/> FROM FIRST IDEA TO LIVE PRODUCT · 01—04</span>
            <h2 id="selected-work-title">Ideas made useful.<br /><em>Work made real.</em></h2>
          </div>
          <div className="selected-work-intro">
            <p>Different teams came to us with different ambitions. We brought strategy, design, and engineering together to turn each one into something people could use.</p>
            <span>PRODUCT THINKING. THOUGHTFUL DELIVERY.</span>
          </div>
        </div>

        <div className="selected-work-controls">
          <div className="selected-work-tabs" role="tablist" aria-label="Choose a project collection">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                id={`work-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls="selected-work-grid"
                className={activeTab === tab.id ? "is-active" : ""}
                onClick={() => { setActiveTab(tab.id); setActiveProjectIndex(0); }}
              >
                <span>0{index + 1}</span><b>{tab.label}</b>
              </button>
            ))}
          </div>
          <span className="selected-work-count">{String(selectedTab.content.length).padStart(2, "0")} IN THIS COLLECTION</span>
        </div>

        <motion.div
          key={selectedTab.id}
          id="selected-work-grid"
          role="tabpanel"
          aria-labelledby={`work-tab-${selectedTab.id}`}
          className="selected-work-stage"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .35, ease: "easeOut" }}
        >
          <div className={`selected-work-feature ${activeProject.category === "Logo Design" ? "is-logo-feature" : ""} ${activeProject.showWholeImage ? "is-whole-image" : ""}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.image}
                className="selected-work-feature-image"
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: .32, ease: "easeOut" }}
              >
                <Image src={activeProject.image} alt={`${activeProject.title} project`} fill sizes="(max-width: 680px) 100vw, 840px" />
              </motion.div>
            </AnimatePresence>
            <div className="selected-work-feature-wash" />
            <div className="selected-work-feature-top"><span>PROJECT FILE</span><span>{String(activeProjectIndex + 1).padStart(2, "0")} <i>/</i> {String(selectedTab.content.length).padStart(2, "0")}</span></div>
            <div className="selected-work-feature-copy">
              <span>{activeProject.category}</span>
              <h3>{activeProject.title}</h3>
              {activeProject.description && <p>{activeProject.description}</p>}
            </div>
            {activeProject.link && activeProject.link !== "#" && (
              <a className="selected-work-feature-link" href={activeProject.link} target="_blank" rel="noreferrer" aria-label={`Visit ${activeProject.title}`}>
                <IconArrowUpRight size={21} stroke={1.7} />
              </a>
            )}
            <span className="selected-work-feature-mark" aria-hidden="true">C<span>.</span></span>
          </div>

          <aside className="selected-work-index-panel" aria-label="Projects in this collection">
            <div className="selected-work-index-heading"><span>IN THIS COLLECTION</span><span>{String(selectedTab.content.length).padStart(2, "0")}</span></div>
            <div className="selected-work-index-list">
              {selectedTab.content.map((item, index) => (
                <button
                  key={item.slug + item.image}
                  type="button"
                  className={`selected-work-index-item ${index === activeProjectIndex ? "is-active" : ""}`}
                  aria-pressed={index === activeProjectIndex}
                  onClick={() => setActiveProjectIndex(index)}
                >
                  <span className="selected-work-index-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="selected-work-index-name"><b>{item.title}</b><small>{item.category}</small></span>
                  <IconArrowUpRight className="selected-work-index-arrow" size={17} stroke={1.6} />
                </button>
              ))}
            </div>
            <p className="selected-work-index-note"><span /> Select a project to see it in focus.</p>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
