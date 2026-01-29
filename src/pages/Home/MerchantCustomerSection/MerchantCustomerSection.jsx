import React from 'react';
import merchantBgImg from '../../../assets/be-a-merchant-bg.png'
import locationMerchantImg from '../../../assets/location-merchant.png'

const MerchantCustomerSection = () => {
    return (
        <section className="max-w-6xl my-16 mx-auto">
            <div className="relative bg-secondary rounded-2xl">
                {/* Background Image */}
                <img
                    src={merchantBgImg}
                    alt="Merchant Background"
                    className="w-full h-80 object-cover opacity-80 rounded-tl-2xl"
                />

                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-between p-6 lg:p-10 text-white">
                    {/* Left Side - Text & Buttons */}
                    <div className="lg:w-1/2 mt-12">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">
                            Merchant and Customer Satisfaction is Our First Priority
                        </h3>
                        <p className="mb-6 text-sm font-medium text-gray-400">
                            We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
                        </p>
                        <div className="flex flex-row flex-wrap gap-4">
                            <button className="btn btn-primary text-black font-bold rounded-lg  hover:bg-opacity-90 transition">
                                Become a Merchant
                            </button>
                            <button className="btn btn-primary btn-outline border-2 text-primary font-bold rounded-lg hover:text-secondary transition">
                                Earn with ZapShift Courier
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="lg:w-1/2 hidden lg:flex justify-end items-center">
                        <img
                            src={locationMerchantImg}
                            alt="Location"
                            className="w-full max-w-xs md:max-w-sm lg:max-w-md"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MerchantCustomerSection;   