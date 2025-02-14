'use client'; // Required for client-side interactivity

import { useState } from 'react';

const QueryForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [error, setError] = useState('');
    const [successMessage, setsuccessMessage] = useState('');
    

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // setFormData({ name: '', email: '', phone: '', message: '' }); // Reset form
        if(formData.name == '' || formData.email == '' || formData.phone == '' || formData.message == ''){
            setError('Please fill all the fields');
            return;
        }
        
        fetch('/api/contactMail', {
            method: 'Post',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
            .then((response) => {
                if (!response.ok) {
                    // console.log(response);
                    setError(response.statusText);
                }
                return response.json();
            })
            .then((data) => {
                setsuccessMessage(data.message);
            })
            .catch((error) => {
                setError(error);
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
        <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-center lexend-giga">Let's Discuss Your Project!</h2>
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
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                        Phone <span className='text-red-400 text-[15px]'>*</span>
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                {/* Message Field */}
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        Message <span className='text-red-400 text-[15px]'>*</span>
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
                <div>

                    <button className="px-8 py-2 rounded-md bg-black text-white font-bold transition duration-200 hover:bg-white hover:text-black border-2 border-transparent hover:border-black w-full">
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
};

export default QueryForm;