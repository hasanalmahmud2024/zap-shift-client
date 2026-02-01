import React, { useState } from 'react';
import Logo from '../../../components/Logo/Logo';
import { NavLink } from 'react-router';
import { BsArrowUpRightCircleFill } from 'react-icons/bs';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const links = <>
        <li><NavLink to={``}>Services</NavLink></li>
        <li><NavLink to={`/coverage`}>Coverage</NavLink></li>
        <li><NavLink to={`/about-us`}>About Us</NavLink></li>
        <li><NavLink to={``}>Pricing</NavLink></li>
        <li><NavLink to={``}>Blog</NavLink></li>
        <li><NavLink to={``}>Contact</NavLink></li>
    </>
    return (
        <div className="navbar fixed top-1 left-0 w-full z-50 shadow-lg rounded-xl bg-white border border-gray-200">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} onClick={() => setIsOpen(!isOpen)} role="button" className="lg:hidden shadow-none hover:scale-110 transition-transform">
                        {/* hamburger icon */}
                        <svg
                            className="swap-off fill-current w-8 h-8"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512">
                            <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
                        </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className="ml-5 text-xl"><Logo></Logo></div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                    {/* <li>
                        <details>
                            <summary>Parent</summary>
                            <ul className="p-2 bg-base-100 w-40 z-1">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                        </details>
                    </li> */}
                </ul>
            </div>
            <div className="navbar-end flex">
                <a className="btn text-[#606060]">Sign In</a>
                <a className="btn bg-primary ms-2">Sign Up</a>
                <BsArrowUpRightCircleFill className="text-4xl bg-primary rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-xl" />
            </div>
        </div>
    );
};

export default NavBar;