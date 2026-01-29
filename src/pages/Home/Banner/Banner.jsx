import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import banner1 from '../../../assets/banner/banner1.png'
import banner2 from '../../../assets/banner/banner2.png'
import banner3 from '../../../assets/banner/banner3.png'
import { BsArrowUpRightCircleFill } from 'react-icons/bs';

const Banner = () => {

    const banners = [banner1, banner2, banner3];

    return (
        <Carousel
            className="mt-18"
            autoPlay
            infiniteLoop
            showStatus={false}
            showThumbs={false}
            showArrows
            interval={2000}
            transitionTime={1000}
        >
            {
                banners.map((image, index) => (

                    <div key={index} className='relative'>
                        <img src={image} />
                        <div className="flex absolute bottom-4 lg:bottom-10 left-10 lg:left-21 items-center">
                            <button onClick={() => alert('Button clicked!')} className="btn bg-primary lg:p-5 rounded-4xl">
                                Track Your Parcel
                            </button>
                            <BsArrowUpRightCircleFill className="text-4xl bg-primary rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-xl" />
                            
                            <button onClick={() => alert('Button clicked!')} className="btn lg:p-5 ms-3">
                                Be A Rider
                            </button>
                        </div>
                    </div>
                ))
            }

        </Carousel>
    );
};

export default Banner;