import React from 'react';
import serviceImg from '../../../assets/service.png'

const OurServices = () => {
    const services = [
        { title: 'Express  & Standard Delivery', description: 'We deliver parcels within 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4-6 hours from pick-up to drop-off.' },
        { title: `Nationwide Delivery`, description: `We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48-72 hours.` },
        { title: `Fulfillment Solution`, description: `We also offer customized service with inventory management support, online order processing, packaging, and after sales support.` },
        { title: `Cash on Home Delivery`, description: `100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.` },
        { title: `Corporate Service / Contract In Logistics`, description: `Customized corporate services which includes warehouse and inventory management support.` },
        { title: `Parcel Return`, description: `Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.` },
    ]

    return (
        <section className="p-16 bg-secondary text-center rounded-2xl">
            <h2 className="text-white text-4xl font-bold mb-6">Our Services</h2>
            <p className='text-white mb-8 lg:px-32'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 mx-auto">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-white hover:bg-primary p-5 rounded-lg shadow-sm transition-transform hover:scale-102 space-y-3 duration-500 ease-in-out "
                    >
                        <img src={serviceImg} className='w-12 mx-auto' alt="" />
                        <h3 className="text-lg text-secondary font-semibold mb-2">{service.title}</h3>
                        <p className="text-[#606060] text-sm">{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default OurServices;