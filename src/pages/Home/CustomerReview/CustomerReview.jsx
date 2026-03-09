import React from 'react';
import customerImg from '../../../assets/customer-top.png'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ReviewCard from './ReviewCard';


const testimonials = [
    {
        id: 1,
        name: "Awlad Hossin",
        role: "Senior Product Designer",
        text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day."
    },
    {
        id: 2,
        name: "Rasel Ahamed",
        role: "CTO",
        text: "Using this posture corrector daily has improved my comfort while working long hours at a desk."
    },
    {
        id: 3,
        name: "Nasir Uddin",
        role: "Laundry man",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 4,
        name: "Jamir Uddin",
        role: "passer-by",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 5,
        name: "Khalil Uddin",
        role: "Student",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 6,
        name: "Nasir Khawaja",
        role: "Student",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
];

const CustomerReview = () => {
    return (
        <div className='py-14 mx-auto text-center'>
            <img src={customerImg} alt="" className='mx-auto mb-12' />
            <h2 className="text-4xl font-bold text-secondary">What our customers are saying</h2>
            <p className='lg:mx-64 py-6'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>

            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
                slidesPerView={"auto"}
                spaceBetween={10}
                loop
                autoplay={true}
                centeredSlides
                pagination={{ clickable: true }}
                navigation
                breakpoints={{
                    1024: { slidesPerView: 3 }
                }}
                className="overflow-hidden!"
            >
                {testimonials.map((item) => (
                    <SwiperSlide key={item.id}>
                        <ReviewCard item={item}></ReviewCard>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default CustomerReview;