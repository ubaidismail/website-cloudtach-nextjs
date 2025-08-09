'use client';

import { useState, useEffect } from 'react';
import QueryForm from '../contact/queryForm';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ContactPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const pathname= usePathname();
   
    useEffect(() => {
        // Wait for the page to be fully loaded
        const handlePageLoad = () => {
            // Show popup after 5 seconds once page is loaded
            setTimeout(() => {
                if(pathname !== '/contact'){
                    setIsVisible(true);
                }
            }, 3000);
        };

        if (document.readyState === 'complete') {
            // Page is already loaded
            handlePageLoad();
        } else {
            // Wait for page to load
            window.addEventListener('load', handlePageLoad);
            return () => window.removeEventListener('load', handlePageLoad);
        }
    }, []);

    const closePopup = () => {
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex item items-center justify-center p-4 z-[9999]"
                onClick={closePopup}
            >
                {/* Popup Container */}
                <div 
                    className="max-w-md w-full bg-white shadow-2xl rounded-lg relative animate-fade-in"
                    onClick={(e) => e.stopPropagation()}
                >
                    
                    {/* Close Button */}
                    <button
                        onClick={closePopup}
                        className="absolute top-4 right-4 text-gray-800 hover:text-gray-700 text-2xl font-bold z-10"
                        aria-label="Close popup"
                    >
                        ×
                    </button>

                    {/* Popup Content */}
                    <div className="p-8">
                    <QueryForm/>
                    </div>
                </div>
            </div>
            

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: scale(0.9);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out;
                }
            `}</style>
        </>
    );
};

export default ContactPopup;