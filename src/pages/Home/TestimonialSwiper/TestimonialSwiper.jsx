// TestimonialSwiper.jsx (updated)
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import quoteImg from '../../../assets/reviewQuote.png'
import customerImg from '../../../assets/customer-top.png'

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
        role: "CEO",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 4,
        name: "Nasir Uddin",
        role: "CEO",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 5,
        name: "Nasir Uddin",
        role: "CEO",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
    {
        id: 6,
        name: "Nasir Uddin",
        role: "CEO",
        text: "The design is minimal yet effective, and it blends perfectly with my everyday routine."
    },
];

const TestimonialCard = ({ item, active }) => (
    <div
        className={
            "card w-full max-w-md mx-auto rounded-3xl transition-all duration-300 " +
            (active
                ? "bg-base-100 shadow-2xl scale-100"
                : "bg-base-200/60 shadow-sm scale-95 opacity-60")
        }
    >
        <div className="card-body px-10 py-8 relative">
            {/* Quote icon at top-left */}
            <div className="absolute top-4 left-4 w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <img src={quoteImg} alt="" />
            </div>

            <p className="text-sm text-slate-600 text-left leading-relaxed mb-6 mt-14">
                {item.text}
            </p>
            <div className="border-t border-dashed border-slate-200 mb-6" />
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary" >
                    <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" alt="" />
                </div>
                <div className="text-left">
                    <p className="font-semibold text-slate-900 text-sm">
                        {item.name}
                    </p>
                    <p className="text-xs text-slate-400">{item.role}</p>
                </div>
            </div>
        </div>
    </div>
);

const TestimonialSwiper = () => {
    return (
        <section className="max-w-screen bg-slate-50 py-16">
            <div className="max-w-5xl mx-auto px-4 text-center">
                <img src={customerImg} alt="" className='mx-auto mb-12' />
                <h2 className="text-4xl font-bold text-secondary">What our customers are saying</h2>
                <p className='lg:mx-32 py-6'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    slidesPerView={1}
                    spaceBetween={16}
                    loop
                    autoplay={true}
                    centeredSlides
                    pagination={{ clickable: true }}
                    navigation
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 }
                    }}
                    className="overflow-hidden!"
                >
                    {testimonials.map((item) => (
                        <SwiperSlide key={item.id}>
                            {({ isActive }) => (
                                <TestimonialCard item={item} active={isActive} />
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default TestimonialSwiper;
