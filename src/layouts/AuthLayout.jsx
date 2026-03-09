import React from 'react';
import Logo from '../components/Logo/Logo';
import { Outlet } from 'react-router';
import authImage from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto bg-base-200'>
            <div className='flex'>
                {/* Left Side */}
                <div className='flex-1 flex flex-col space-y-10 min-h-screen'>
                    <div className="px-12 pt-6">
                        <Logo />
                    </div>
                    <div className="flex-1">
                        <Outlet />
                    </div>
                </div>

                {/* Right Side */}
                <div className='flex-1 hidden bg-green-50 md:flex items-center justify-center'>
                    <img src={authImage} alt="" className="mt-24 w-full object-cover" />
                </div>
            </div>
        </div>   
    );
};

export default AuthLayout;