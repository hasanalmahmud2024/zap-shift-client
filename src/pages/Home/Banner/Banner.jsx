import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import banner1 from '../../../assets/banner/banner1.png'
import banner2 from '../../../assets/banner/banner2.png'
import banner3 from '../../../assets/banner/banner3.png'
import { BsArrowUpRightCircleFill } from 'react-icons/bs';
import { Link } from 'react-router';

const Banner = () => {

    const banners = [banner1, banner2, banner3];

    return (
        <Carousel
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
                        <img src={image}  className=''/>
                        <div className="flex absolute bottom-3 lg:bottom-16 left-8 lg:left-21 items-center">
                            <button onClick={() => alert('Button clicked!')} className="btn btn-sm lg:btn-md bg-primary lg:p-5 rounded-4xl">
                                Track Your Parcel
                            </button>
                            <BsArrowUpRightCircleFill className="text-4xl bg-primary rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-xl" />
                            
                            <Link to={'/be-a-rider'} className="btn btn-sm lg:btn-md lg:p-5 ms-3">
                                Be A Rider
                            </Link>
                        </div>
                    </div>
                ))
            }

        </Carousel>
    );
};

export default Banner;