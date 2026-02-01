import React from 'react';
import casioImg from '../../../assets/brands/casio.png'
import amazonImg1 from '../../../assets/brands/amazon.png'
import moonstarImg from '../../../assets/brands/moonstar.png'
import starImg from '../../../assets/brands/star.png'
import start_peopleImg from '../../../assets/brands/start_people.png'
import randstadImg from '../../../assets/brands/randstad.png'
import amazon_vector from '../../../assets/brands/amazon_vector.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

const Brands = () => {
    // Example logo URLs (replace with your actual logo paths)
    const logos = [
        amazonImg1,
        casioImg,
        moonstarImg,
        starImg,
        amazon_vector,
        start_peopleImg,
        randstadImg,
        casioImg,
        moonstarImg,
        amazon_vector,
        starImg,
        start_peopleImg,
        randstadImg,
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
                    slidesPerView={4}
                    spaceBetween={16}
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