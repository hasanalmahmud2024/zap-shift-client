import React from 'react';
import bookingImg from '../../../assets/bookingIcon.png'

const HowItWorks = () => {
    const steps = [
        { title: "Booking Pick & Drop", description: "From personal packages to business shipments — we deliver on time, every time." },
        { title: "Cash On Delivery", description: "From personal packages to business shipments — we deliver on time, every time." },
        { title: "Delivery Hub", description: "From personal packages to business shipments — we deliver on time, every time." },
        { title: "Booking SME & Corporate", description: "From personal packages to business shipments — we deliver on time, every time." },
    ];

    return (
        <section className="py-16 px-5 lg:px-16 text-secondary">
            <h2 className="text-3xl font-bold mb-12 text-center md:text-left">How It Works</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mx-auto">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className="p-4 lg:p-6 rounded-lg shadow-md hover:shadow-lg transition-transform scale-105 space-y-3"
                    >
                        <img src={bookingImg} className='w-12 ml-2' alt="" />
                        <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                        <p className="text-base-content text-sm">{step.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;   