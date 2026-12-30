import Head from 'next/head'
import React from 'react'
export default function PrivacyPolicy() {
    return (
        <>
            <Head>
                <title>Privacy Policy - CloudTach</title>
                <meta name="description" content="Privacy policy for CloudTach's services." />
            </Head>

            <div className='privacy-page mt-[100px]'>


                <div className="max-w-3xl mx-auto px-6 py-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Privacy Policy Statement</h1>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        CloudTach is highly committed to keeping clients' personal information safe and secure. We collect only essential and inevitable information to process your order. We never share any of your information with any individual outside our company in any way until you agree to permit us to do so.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Information Collection</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        We collect clients’ information via Email, Phone, Contact Us, and Order Form, and it is protected as per the privacy policy set by CloudTach. Clients’ information is never disclosed, shared, or sold to any third-party services.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        The personal information we require includes the client's name, company name, billing address, email address, secondary email, phone and fax numbers, order details, and place of residence, some of which are optional. Along with this, we need information in a creative brief in order to start working on your order.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Usage of Collected Information</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        The information we collect helps us to understand exactly what product you need and any special requirements. Billing information is necessary for the payment process.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        The email addresses are used for communication about order status, comments, opinions, and delivery of the finalized product.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Privacy of Payments</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        To ensure the best privacy for payments, we offer multiple payment options. The payment processor where clients enter their billing information uses Secure Sockets Layer (SSL), indicated in the domain as “https://”.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Confidentiality</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        Confidentiality is a serious concern, and we are fully aware of its importance. Therefore, we never compromise on the confidentiality of our clients’ information.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Amendments</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        CloudTach may amend its privacy policy to enhance security measures if needed. However, any amendments concerning personal information security will be declared with prior notice.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Conditions of Information Disclosure</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        Our top priority is to avoid the disclosure of information. However, disclosure may occur if required by law.
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Contact Us</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        If you have any concerns regarding our privacy policies, you can contact us via our <a href="/contact" className="text-blue-600 hover:underline">Contact Us</a> form.
                    </p>
                </div>
            </div>
        </>
    )
}
