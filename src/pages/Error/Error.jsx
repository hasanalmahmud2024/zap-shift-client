import React from 'react';
import errorImg from '../../assets/error-image.png'
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className="w-[97%] mx-auto min-h-[50vh] mt-24 mb-10 py-12 tracking-wider gap-5 flex flex-col justify-center items-center bg-white rounded-2xl shadow-xl border border-gray-200">
            <img src={errorImg} alt="" className='w-[25%]' />
            <Link to={'/'} className='btn btn-primary text-secondary'>Go Home</Link>
        </div>
    );
};

export default Error;