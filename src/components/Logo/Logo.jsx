import React from 'react';
import logo from '../../assets/logo.png'


const Logo = () => {
    return (
        <div className='flex items-end hover:scale-104 transition-transform'>
            <img src={logo} alt="" />
            <h3 className="text-3xl font-bold -ms-4">zapShift</h3>
        </div>
    );
};

export default Logo;