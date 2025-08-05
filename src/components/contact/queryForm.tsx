'use client'; // Required for client-side interactivity

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const QueryForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        // company: '',
        message: '',
    });
    const [error, setError] = useState('');
    const [successMessage, setsuccessMessage] = useState('');
    const [loader, setLoader] = useState(false);
    const [ScheduleBtn, SetScheduleBtn] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === '/contact') {
            SetScheduleBtn(false);
        } else {
            SetScheduleBtn(true);
        }
    }, [pathname]);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formData.name == '' || formData.email == '' || formData.message == '') {
            setError('Please fill all the fields');
            return;
        }
        // if (isNaN(Number(formData.phone)) || formData.phone.trim() === '') {
        //     setError('Please enter a valid phone number');
        //     return false;
        // }
        setLoader(true);

        fetch('/api/contactMail', {
            method: 'Post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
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


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    return (
        <div className={`max-w-md mx-auto  ${ScheduleBtn == false? 'bg-white p-6 shadow-lg rounded-lg':'' }`}>
            <h2 className="text-2xl font-bold mb-6 text-center lexend-giga">Talk To Strategist.</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Field */}
                {
                    error && error != '' ? <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-red-50 dark:text-red-600" role="alert">
                        <span className="font-medium">Error:</span> {error}
                    </div> : ''
                }
                {
                    successMessage && successMessage != '' ? <div className="p-4 mb-4 text-sm text-green-800 rounded-lg bg-green-50 dark:bg-green-700 dark:text-green-100" role="alert">
                        <span className="font-medium">{successMessage}</span>
                    </div> : ''
                }
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Name <span className='text-red-400 text-[15px]'>*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Email Field */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email <span className='text-red-400 text-[15px]'>*</span>
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Phone Field */}
                {/* <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                        Company Name <span className='text-red-400 text-[15px]'>*</span>
                    </label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div> */}

                {/* Message Field */}
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        Please Provide Any Further Details <span className='text-red-400 text-[15px]'>*</span>
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        // value={''}
                        onChange={handleChange}
                        required
                        rows={3}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit Button */}
                {
                    !loader ?
                        <div>
                            <button className="px-8 py-2 rounded-md bg-black text-white font-bold transition duration-200 hover:bg-white hover:text-black border-2 border-transparent hover:border-black w-full">
                                Send Message
                            </button>
                        </div>
                        : ''
                }
                {/* loader */}
                {
                    loader && loader ?
                        <div role="status" className='loader_area'>
                            <svg aria-hidden="true" className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-black-600 dark:fill-gray-300" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                            </svg>
                            <span className="sr-only">Loading...</span>
                        </div>
                        : ''
                }
            </form>
            {/* if page is contact do not show */}
            {
                ScheduleBtn && (
                    <>
                        <Link href="https://calendly.com/ubaidismail/30min" target="_blank" className="schedule-cta-popup hero-cta p-[3px] mt-[10px] relative w-full text-center lg:inline-block xl:inline-block text-center mx-auto justify-center ">
                            <div className="absolute inset-0 bg-[#fff] rounded-lg " />
                            <div className="font-bold btn-wrap px-8 flex items-center justify-center py-2  bg-[#3991ff] rounded-[6px] relative group transition duration-200 text-white hover:text-white hover:bg-[#3991ff]">
                                Schedule a Call!  <svg className="w-6 h-6 -rotate-45 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                                </svg>

                            </div>
                        </Link>
                    </>
                )
            }

        </div>
    );
};

export default QueryForm;