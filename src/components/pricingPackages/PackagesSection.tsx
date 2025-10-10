import React from 'react';
import Link from 'next/link';

const PackagesSection = () => {
  const packages = [
    {
      name: "Scale",
      price: "$6,900",
      period: "/month",
      description: "For enterprises requiring full-stack solutions",
      features: [
        "Web AND mobile development included",
        "Wireframes & clickable prototype (Figma)",
        "Push notification integration",
        "Chat/Live chat integration",
        "Enterprise-grade architecture",
        "Weekly feature releases",
        "Dedicated project manager",
        "Strategic development planning",
        "Priority feature requests",
        "90 days free post launch support",
        "Flexible monthly billing • upgrade/cancel anytime"
      ],
      popular: false
    },
    {
      name: "Growth",
      price: "$3,900",
      period: "/month",
      description: "Ideal for scaling businesses with complex requirements",
      features: [
        "Advanced web or mobile applications",
        "Wireframes & clickable prototype (Figma)",
        "Complex integrations & third-party APIs",
        "Android/iOS/Platforms",
        "Bi-weekly feature releases",
        "Priority support (24-hour response)",
        "Bi-weekly strategy calls",
        "Security audits and updates",
        "60 days free post launch support",
        "Flexible monthly billing • upgrade/cancel anytime"
      ],
      popular: true
    },
    {
      name: "Starter",
      price: "$1,900",
      period: "/month",
      description: "Perfect for early-stage startups and MVP development",
      features: [
        "Complete web or mobile app development",
        "IOS/Andriod development",
        "Admin panel",
        "Include source code",
        "Monthly feature releases",
        "Email support",
        "Monthly progress reports",
        "30 days free post launch support",
        "Flexible monthly billing • upgrade/cancel anytime"
      ],
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-[26px] text-center md:text-left md:text-[62px] mb-[10px] font-bold text-dark lexend-giga" >
            Pricing
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl roboto-regular text-center md:text-left">
            Choose the plan that matches your growth stage. Every package includes our proven process, dedicated support, and results that speak for themselves.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                pkg.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold lexend-giga">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 lexend-giga">
                  {pkg.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900 lexend-giga">{pkg.price}</span>
                  <span className="text-gray-600">{pkg.period}</span>
                </div>
                <p className="text-gray-600">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="text-center">
                <Link
                  href="https://calendly.com/ubaidismail/30min"
                  target="_blank"
                  className={`inline-block w-full py-3 px-6 roboto-bold rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-blue-500 text-white hover:bg-blue-600'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 lexend-giga">
              Every Plan Includes Our Success Formula
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Complete code ownership & IP rights</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Future-proof technology stack</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Cloud deployment & scaling setup</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Comprehensive documentation & training</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Ongoing support & maintenance</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Performance monitoring & analytics</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          {/* <p className="text-gray-600 mb-4">
            <strong>Add-On Services:</strong> Additional development hours at $100/hour | Rush delivery +50% premium
          </p> */}
          <Link
            href="https://calendly.com/ubaidismail/30min"
            target="_blank"
            className="inline-flex items-center text-blue-500 font-semibold hover:text-blue-600 roboto-bold"
          >
            Schedule a consultation to discuss your project
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PackagesSection;