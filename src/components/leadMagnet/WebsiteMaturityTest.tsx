'use client'
import React from "react";
import Link from "next/link";

export default function WebsiteMaturityTest() {
    return (
        <section className="website-maturity-test py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 lexend-giga">
                        Discover Your Business Hidden Revenue Potential
                    </h2>

                    {/* Subheading */}
                    <p className="text-xl text-gray-700 mb-8 roboto-regular max-w-3xl mx-auto">
                        Take our free Website Maturity Test and get personalized recommendations
                        on how to boost your website's performance, conversions, and revenue.
                    </p>

                    {/* Benefits Grid */}
                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="text-3xl mb-4 flex justify-center">
                            <svg className="w-6 h-6 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.891 15.107 15.11 8.89m-5.183-.52h.01m3.089 7.254h.01M14.08 3.902a2.849 2.849 0 0 0 2.176.902 2.845 2.845 0 0 1 2.94 2.94 2.849 2.849 0 0 0 .901 2.176 2.847 2.847 0 0 1 0 4.16 2.848 2.848 0 0 0-.901 2.175 2.843 2.843 0 0 1-2.94 2.94 2.848 2.848 0 0 0-2.176.902 2.847 2.847 0 0 1-4.16 0 2.85 2.85 0 0 0-2.176-.902 2.845 2.845 0 0 1-2.94-2.94 2.848 2.848 0 0 0-.901-2.176 2.848 2.848 0 0 1 0-4.16 2.849 2.849 0 0 0 .901-2.176 2.845 2.845 0 0 1 2.941-2.94 2.849 2.849 0 0 0 2.176-.901 2.847 2.847 0 0 1 4.159 0Z"/>
</svg>

                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Your Score</h3>
                            <p className="text-gray-600 text-sm">Comprehensive analysis of your website's current performance across key metrics</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="text-3xl mb-4 flex justify-center"><svg className="w-6 h-6 text-gray-800 text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m11.0001 18-.8536-.8536c-.0937-.0937-.1464-.2209-.1464-.3535v-4.4172c0-.2422-.08794-.4762-.24744-.6585L4.45127 5.6585C3.88551 5.01192 4.34469 4 5.20385 4H18.7547c.8658 0 1.3225 1.02544.7433 1.66896L16.5001 9m-2.5 9.3754c.3347.3615.7824.6134 1.2788.7195.4771.1584 1.0002.1405 1.464-.05.4638-.1906.8338-.5396 1.0356-.977.2462-.8286-.6363-1.7337-1.7735-1.9948-1.1372-.2611-2.016-1.1604-1.7735-1.9948.2016-.4375.5716-.7868 1.0354-.9774.4639-.1905.9871-.2082 1.4643-.0496.491.1045.9348.3517 1.2689.7067m-1.9397 5.41V20m0-8v.9771" />
                            </svg></div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Revenue Insights</h3>
                            <p className="text-gray-600 text-sm">Discover specific opportunities to increase conversions and revenue</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <div className="text-3xl mb-4 flex justify-center"><svg className="w-6 h-6 text-gray-800 text-black" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v15a1 1 0 0 0 1 1h15M8 16l2.5-5.5 3 3L17.273 7 20 9.667" />
                            </svg></div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Action Plan</h3>
                            <p className="text-gray-600 text-sm">Personalized recommendations to improve your website's effectiveness</p>
                        </div>
                    </div>

                    {/* Social Proof */}
                    <div className="mb-8">
                        <p className="text-gray-600 roboto-regular">
                            <span className="font-semibold text-gray-900">500+ businesses</span> have already optimized their websites using our insights
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            href="https://form.typeform.com/to/vgYxYDKF"
                            target="_blank"
                            className="p-[3px] relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                            <div className="px-8 py-4 bg-white rounded-lg roboto-bold relative group-hover:bg-transparent group-hover:text-white transition-all duration-300 text-black">
                                Take Free Website Maturity Test
                            </div>
                        </Link>

                        <Link
                            href="/portfolio"
                            className="p-[3px] relative group"
                        >
                            <div className="absolute inset-0 bg-gray-200 rounded-lg group-hover:bg-gray-300 transition-colors" />
                            <div className="px-8 py-4 bg-transparent rounded-lg roboto-bold relative group-hover:bg-gray-800 group-hover:text-white transition-all duration-300 text-gray-700">
                                See Our Work
                            </div>
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            100% Free
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            No Spam
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            2 Minutes
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
