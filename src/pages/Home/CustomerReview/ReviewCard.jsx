import React from 'react';
import { useSwiperSlide } from 'swiper/react';
import quoteImg from '../../../assets/reviewQuote.png'

const ReviewCard = ({ item }) => {
    const slide = useSwiperSlide();
    return (
        <div className={`card my-6 bg-base-100 w-64 p-3 shadow-2xl mx-auto transition-all duration-300 hover:scale-105 ${slide.isActive ? 'opacity-100 scale-100' : 'opacity-20 scale-95'}`}>
            <div className="card-body text-left">
                <img src={quoteImg} alt="" className="w-12 h-12 opacity-70" />
                <p className="italic font-semibold text-base-content">{item.text}</p>
                <div className="border-b-2 border-dashed border-secondary opacity-70 my-2"></div>
                <div className="flex items-center gap-5">
                    <div className="avatar">
                        <div className="w-10 rounded-full">
                            <img src="https://img.daisyui.com/images/profile/demo/averagebulk@192.webp" alt="" />
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-extrabold text-secondary">{item.name}</h4>
                        <p className="text-xs font-semibold text-gray-500">{item.role}</p>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default ReviewCard;