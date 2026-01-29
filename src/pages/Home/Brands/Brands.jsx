import React from 'react';
import brandImg1 from '../../../assets/brands/casio.png'
import brandImg2 from '../../../assets/brands/amazon.png'
import brandImg3 from '../../../assets/brands/moonstar.png'
import brandImg4 from '../../../assets/brands/star.png'
import brandImg5 from '../../../assets/brands/start_people.png'
import brandImg6 from '../../../assets/brands/randstad.png'
import brandImg7 from '../../../assets/brands/amazon_vector.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

const Brands = () => {
    // Example logo URLs (replace with your actual logo paths)
    const logos = [
        brandImg1,
        brandImg2,
        brandImg3,
        brandImg4,
        brandImg5,
        brandImg6,
        brandImg7,
    ];

    return (
        <div>
            {/* <section className="py-12 mx-4 mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-secondary">
                    We've helped thousands of sales teams
                </h2>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 ">
                    {logos.map((logo, index) => (
                        <img
                            key={index}
                            src={logo}
                            alt={`Company ${index + 1}`}
                            className="h-5 opacity-70 hover:opacity-200 transition duration-300"
                        />
                    ))}
                </div>
            </section> */}

            <section className="py-16">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-secondary">
                    We've helped thousands of sales teams
                </h2>
                <Swiper
                    modules={[Autoplay]}
                    slidesPerView={3}
                    spaceBetween={20}
                    grabCursor={true}
                    loop
                    centeredSlides
                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                    }}
                >
                    {
                        logos.map((logo, index) => (
                            <SwiperSlide key={index}>
                                <img src={logo} alt={`Company ${index + 1}`} className="h-5 opacity-70 hover:opacity-200 transition duration-300" />
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </section>
        </div>
    );
};

export default Brands;   