import React from 'react';

const FAQ = () => {
    const faqs = [
        {
            question: "How can I track my parcel?",
            answer: "You can track your parcel using the tracking number provided at the time of shipment. Visit the tracking page on our website or app to monitor your parcel's status in real time."
        },
        {
            question: "What is the estimated delivery time?",
            answer: "Delivery times vary based on destination and service type. Standard delivery within Bangladesh typically takes 1-3 business days, while remote areas may take longer."
        },
        {
            question: "Can I reschedule my delivery?",
            answer: "Yes, you can reschedule your delivery through the tracking page or by contacting our customer support team before the first delivery attempt."
        },
        {
            question: "What should I do if my parcel is delayed?",
            answer: "If your parcel is delayed, check the tracking status for updates. If no information is available, contact our 24/7 support team for assistance."
        },
        {
            question: "Is my parcel insured?",
            answer: "Yes, all parcels are insured for loss or damage. If your parcel is lost or damaged, file a claim with your tracking number and proof of shipment."
        },
        {
            question: "Can I change the delivery address after shipment?",
            answer: "Once a parcel is dispatched, the delivery address cannot be changed. However, you can request to hold the parcel at a nearby service point for pickup."
        },
        {
            question: "Do you deliver on weekends?",
            answer: "Yes, we offer delivery services seven days a week, including weekends and public holidays."
        },
        {
            question: "How do I become a merchant?",
            answer: "You can sign up as a merchant through our website. Fill out the registration form, and our team will contact you with onboarding details and pricing plans."
        },
        {
            question: "How can I earn as a rider?",
            answer: "To become a rider, visit the 'Earn with Us' section, submit your application, and complete the verification process. Once approved, you can start accepting delivery jobs."
        },
        {
            question: "Are there any prohibited items?",
            answer: "Yes, items such as flammable goods, weapons, and hazardous materials are prohibited. Refer to our shipping guidelines for a complete list of restricted items."
        }
    ];
    return (
        <section className='px-16 mt-12'>
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 text-center text-green-950">Frequently Asked Question (FAQ)</h2>
            <p className='text-base-content text-center mb-6 lg:mx-32'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>

            {/* accordion */}
            {
                faqs.map((faq, index) => (
                    <details key={index} className="collapse collapse-arrow bg-base-100 border border-base-300 mb-3" name="my-accordion-det-1" open>
                        <input type="radio" name="my-accordion-2" />
                        <summary className="collapse-title font-bold text-secondary">{faq.question}</summary>
                        <div className="relative collapse-content">
                            <div className=" text-sm font-semibold text-base-content pt-3">
                                {faq.answer}
                            </div>
                            <div className="absolute -top-8 left-5 right-8 h-px bg-teal-900 "></div>
                        </div>
                    </details>
                ))
            }

        </section>
    );
};

export default FAQ;