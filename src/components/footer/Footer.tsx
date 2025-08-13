"use client";
import React, { useState } from 'react'
import HeroImage from "/public/images/her.jpg";
import Image from 'next/image';
import Logo from "/public/images/cloudtach.png";
import BackgroundImageFoot from "/public/images/services.jpg";



export default function footer() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setsuccessMessage] = useState('');
    const [loader, setLoader] = useState(false);

    const handleSubmitSubcribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setLoader(true);
        // setFormData({ name: '', email: '', phone: '', message: '' }); // Reset form
        if (email == '') {
            setError('Please insert email to proceed!');
            return;
        }
        var subscriber_email = { 'subcriber_email': email };
        fetch('/api/subscribe', {
            method: 'Post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(subscriber_email),
        })
            .then((response) => {
                setLoader(false);
                if (!response.ok) {
                    // console.log(response);
                    setError(response.statusText);
                }
                return response.json();
            })
            .then((data) => {
                setLoader(false);
                setsuccessMessage(data.message);
            })
            .catch((error) => {
                setLoader(false);
                setError(error.message);
                // Handle errors, e.g., show an error message to the user
            });
    }

    return (
        <div className='footer_ p-4 pt-10 border-t-2 border-zinc-900 bg-black'>
            <div className="wrap-footer">
                <div className="container mx-auto">
                    <div className="grid grid-cols-2">
                        <div className="foter-col1">
                            <div className="footer-widget-inner text-white">

                                <div className="reach-out">
                                    <div className='flex items-center mb-2'>
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M2.038 5.61A2.01 2.01 0 0 0 2 6v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-.12-.01-.238-.03-.352l-.866.65-7.89 6.032a2 2 0 0 1-2.429 0L2.884 6.288l-.846-.677Z" />
                                            <path d="M20.677 4.117A1.996 1.996 0 0 0 20 4H4c-.225 0-.44.037-.642.105l.758.607L12 10.742 19.9 4.7l.777-.583Z" />
                                        </svg>
                                        <span className='ml-4 text-[17px] roboto-regular'>info@cloudtach.com</span>
                                    </div>
                                    <div className='flex items-center mb-2'>
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.8 13.938h-.011a7 7 0 1 0-11.464.144h-.016l.14.171c.1.127.2.251.3.371L12 21l5.13-6.248c.194-.209.374-.429.54-.659l.13-.155Z" />
                                        </svg>

                                        <span className='ml-4 text-left text-[17px] roboto-regular'>
                                            {/* MT 59901, Ste 500, Kalispell, Montana, USA */}
                                            1001 South Main St, Ste 500, Montana, MT 59901, USA
                                        </span>
                                    </div>
                                    {/* <div className='flex items-center mb-2'>
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.8 13.938h-.011a7 7 0 1 0-11.464.144h-.016l.14.171c.1.127.2.251.3.371L12 21l5.13-6.248c.194-.209.374-.429.54-.659l.13-.155Z" />
                                        </svg>

                                        <span className='ml-4 text-[17px] roboto-regular'>Karachi, Pakistan</span>
                                    </div> */}

                                    <div className='flex items-center mb-2'>
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.427 14.768 17.2 13.542a1.733 1.733 0 0 0-2.45 0l-.613.613a1.732 1.732 0 0 1-2.45 0l-1.838-1.84a1.735 1.735 0 0 1 0-2.452l.612-.613a1.735 1.735 0 0 0 0-2.452L9.237 5.572a1.6 1.6 0 0 0-2.45 0c-3.223 3.2-1.702 6.896 1.519 10.117 3.22 3.221 6.914 4.745 10.12 1.535a1.601 1.601 0 0 0 0-2.456Z" />
                                        </svg>


                                        <span className='ml-4 text-[17px] roboto-regular'><a href="tel:+18253055570">+1 (825) 305‑5570</a></span></div>
                                </div>

                                <div className="social-icons flex w-[160px] mt-7 justify-between">
                                    <a href="https://www.linkedin.com/company/cloud-tach/" target='_blank' className="social-icon">
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clipRule="evenodd" />
                                            <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
                                        </svg>

                                    </a>
                                    <a href="https://www.facebook.com/cloudtach" target='_blank' className="social-icon">
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" d="M13.135 6H15V3h-1.865a4.147 4.147 0 0 0-4.142 4.142V9H7v3h2v9.938h3V12h2.021l.592-3H12V6.591A.6.6 0 0 1 12.592 6h.543Z" clipRule="evenodd" />
                                        </svg>

                                    </a>
                                    <a href="https://www.instagram.com/cloudtach/" target='_blank' className="social-icon">
                                        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                            <path fill="currentColor" fillRule="evenodd" d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" clipRule="evenodd" />
                                        </svg>

                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="foter-col2">
                            {/* newsletter form  */}
                            <p className='text-gray-100 text-right'>Stay ahead of the curve! <br />
                                Subscribe now for expert insights.
                            </p>
                            <form onSubmit={handleSubmitSubcribe} className='w-[300px] ml-auto mt-3'>
                                <div className="items-center mx-auto mb-3 space-y-4 max-w-screen-sm sm:flex sm:space-y-0">
                                    <div className="relative w-full">
                                        <label htmlFor="email" className="hidden mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Email address</label>
                                        <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
                                            <svg className="w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
                                        </div>
                                        <input className="block p-3 pl-10 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 sm:rounded-none sm:rounded-l-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                            placeholder="Enter your email" type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>
                                    <div>
                                        {
                                            !loader ? <button type="submit" className="flex items-center py-3 px-5 w-full text-sm font-medium text-center text-white border-b cursor-pointer bg-primary-700 border-primary-600 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Subscribe</button>
                                                : ''
                                        }

                                        {/* loader */}
                                        {
                                            loader && loader ?
                                                <div role="status" className='loader_area'>
                                                    <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-gray-600 dark:fill-gray-300" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                                    </svg>
                                                    <span className="sr-only">Loading...</span>
                                                </div>
                                                : ''
                                        }
                                    </div>
                                </div>
                                {
                                    error && error ?
                                        <div className="error-message text-red-500 text-center">{error}</div>
                                        : ''
                                }
                                {
                                    successMessage && successMessage ?
                                        <div className="p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400" role="alert">
                                            <span className="font-medium">{successMessage}</span>
                                        </div>
                                        : ''
                                }

                            </form>
                        </div>
                    </div>
                    <div className="copyright-area border-t border-solid border-x-stone-50 pt-[20px] mt-10">
                        <p className='text-center uppercase dark:text-white text-white pb-0'>Copyright: &copy; {new Date().getFullYear()} Cloudtach All Right Reserved. <a href="/privacy-policy" className='text-primary'>PRIVACY</a> </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
