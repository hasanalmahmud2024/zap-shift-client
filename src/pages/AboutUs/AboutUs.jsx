import React from 'react';

const AboutUs = () => {
    return (
        <div className='w-[98%] mx-auto px-6 py-10 bg-white mt-24 mb-16 rounded-2xl shadow-xl border border-gray-200'>
            <div className='space-y-5 '>
                <h2 className="text-5xl text-secondary font-extrabold">About Us</h2>
                <p className='text-sm text-[#606060]'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. <br /> From personal packages to business shipments — we deliver on time, every time.</p>
            </div>

            {/* divider */}
            <div className="border border-gray-200 my-10"></div>

            <div>
                {/*daisyUI: name of each tab group should be unique */}
                <div className="tabs text-[#606060]">
                    <input type="radio" name="my_tabs_2" className="tab text-2xl font-bold checked:text-[#5B6A2E] hover:text-[#5B6A2E]" aria-label="Story" />
                    <div className="tab-content border-base-300 bg-base-100 p-10">
                        <p>Founded with a simple idea — delivery should be effortless — our journey began with a small team and a big ambition. What started as a local delivery service quickly evolved into a trusted logistics platform serving thousands of customers. By combining technology, operational excellence, and a customer-first mindset, we've grown into a reliable partner for individuals and businesses alike.</p>
                    </div>

                    <input type="radio" name="my_tabs_2" className="tab text-2xl font-bold checked:text-[#5B6A2E] hover:text-[#5B6A2E]" aria-label="Mission" defaultChecked />
                    <div className="tab-content border-base-300 bg-base-100 p-10">
                        <p>Our mission is to make parcel delivery simple, fast, and reliable for everyone. We connect people and businesses through smart logistics solutions that move packages safely, on time, and with full transparency. From local deliveries to nationwide shipping, we aim to remove friction from the delivery experience and help our customers focus on what matters most.</p>
                        <br />
                        <p>We provide end-to-end parcel delivery solutions designed to meet modern shipping needs:</p>
                        <ul className='list-disc pl-6'>
                            <li>Same-day and next-day deliveries</li>
                            <li>Real-time tracking and notifications</li>
                            <li>Secure handling and insurance options</li>
                            <li>Business logistics and bulk shipping</li>
                            <li>Customer support you can rely on</li>
                        </ul>
                    </div>

                    <input type="radio" name="my_tabs_2" className="tab text-2xl font-bold checked:text-[#5B6A2E] hover:text-[#5B6A2E]" aria-label="Success" />
                    <div className="tab-content border-base-300 bg-base-100 p-10">
                        <p>Over the years, we've successfully delivered millions of parcels across cities and regions. Our growing network, optimized routes, and dedicated team allow us to maintain high delivery success rates and fast turnaround times. Trusted by businesses of all sizes, we continue to expand our reach while maintaining the quality and reliability our customers expect.</p>
                    </div>

                    <input type="radio" name="my_tabs_2" className="tab text-2xl font-bold checked:text-[#5B6A2E] hover:text-[#5B6A2E]" aria-label="Team & Others" />
                    <div className="tab-content border-base-300 bg-base-100 p-10">
                        <p>Behind every successful delivery is a passionate team of professionals. From couriers and operations managers to engineers and customer support specialists, our people work together to ensure every parcel arrives safely. We believe in teamwork, accountability, and continuous improvement — and it shows in everything we do.</p>
                        <br />

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Delivery Partners : </strong>
                            Trained couriers committed to fast, safe, and reliable deliveries. Every parcel handled with care, every route optimized.</p>

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Operations Team : </strong>
                            The engine behind our logistics. Planning routes, monitoring shipments, and solving issues in real time.</p>

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Technology Team : </strong>
                            Building the systems that power tracking, dispatch, and performance. Focused on speed, reliability, and simplicity.</p>

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Customer Support : </strong>
                            Friendly experts ready to help. From tracking updates to delivery questions, we’re always here.</p>

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Leadership & Management : </strong>
                            Experienced leaders guiding our vision and growth. Focused on innovation, quality, and long-term success.</p>

                        <p className="text-sm">
                            <strong className="text-lg mb-1 font-bold">Our Culture : </strong>
                            Driven by teamwork, accountability, and continuous improvement. We grow by empowering our people.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;