import React from 'react';
import safeDeliveryImg from '../../../../assets/safe-delivery.png'
import liveTrackingImg from '../../../../assets/live-tracking.png'

const Features = () => {
    const cards = [
        {
            title: "Live Parcel Tracking",
            description:
                "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
            img: liveTrackingImg,
        },
        {
            title: "100% Safe Delivery",
            description:
                "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
            img: safeDeliveryImg,
        },
        {
            title: "24/7 Call Center Support",
            description:
                "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
            img: safeDeliveryImg,
        },
    ];

    return (
        <section className="mx-4">
            <div className='max-w-lg lg:max-w-5xl mx-auto mb-12 border-t-2 border-dashed border-secondary opacity-65'></div>
            <div className="max-w-4xl mx-auto space-y-4">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="flex flex-col md:flex-row items-center justify-center rounded-lg overflow-hidden hover:scale-102 transition shadow-sm"
                    >
                        {/* Image (1/3 width) */}
                        <div className="md:w-1/3 w-full md:h-auto">
                            <img
                                src={card.img}
                                alt={card.title}
                                className="h-25 lg:h-40 object-cover mx-auto"
                            />
                        </div>

                        {/* Dashed Divider */}
                        <div className="mx-4 border-r-2 border-dashed border-secondary h-32 opacity-70 hidden lg:block"></div>

                        {/* Content (2/3 width) */}
                        <div className="md:w-2/3 py-6 px-6 text-center lg:text-left">
                            <h3 className="text-xl font-extrabold mb-2 text-secondary">{card.title}</h3>
                            <p className="text-base-content font-medium text-sm">{card.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='max-w-lg lg:max-w-5xl mx-auto mt-12 border-t-2 border-dashed border-secondary opacity-65'></div>
        </section>
    );
};

export default Features;   