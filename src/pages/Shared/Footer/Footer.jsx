import React from 'react';
import Logo from '../../../components/Logo/Logo';
import { BsTwitterX } from 'react-icons/bs';
import { FaFacebook, FaLinkedin, FaYoutube } from 'react-icons/fa';


const Footer = () => {
    return (
        <footer className="w-[99.5%] mx-auto lg:my-1 footer footer-horizontal bg-black text-white footer-center p-10 rounded-lg">
            <aside>
                <Logo></Logo>
                <p className="">
                    Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br /> business shipments — we deliver on time, every time.
                </p>
                {/* <p>Copyright © {new Date().getFullYear()} - All right reserved</p> */}
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a>
                        <FaLinkedin />
                    </a>
                    <a>
                        <FaYoutube />
                    </a>
                    <a>
                        <FaFacebook />
                    </a>
                    <a ><BsTwitterX /></a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;