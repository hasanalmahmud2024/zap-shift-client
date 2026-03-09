import Logo from '../../../components/Logo/Logo';
import { Link, NavLink } from 'react-router';
import { BsArrowUpRightCircleFill } from 'react-icons/bs';
import useAuth from '../../../hooks/useAuth';

const NavBar = () => {
    const { user, logOut } = useAuth();

    const links = <>
        {/* <li><NavLink to={``}>Services</NavLink></li> */}
        <li><NavLink to={`/coverage`}>Coverage</NavLink></li>
        <li><NavLink to={`/about-us`}>About Us</NavLink></li>
        {/* <li><NavLink to={``}>Pricing</NavLink></li> */}
        <li><NavLink to={`/send-parcel`}>Send Parcel</NavLink></li>
        {/* <li><NavLink to={``}>Contact</NavLink></li> */}
        {
            user && <>
                <li><NavLink to={`/dashboard`}>My Dashboard</NavLink></li>

            </>
        }
    </>

    const handleLogOut = () => {
        logOut()
            .then()
            .catch(error => {
                console.log(error);
                alert(error.message)
            })
    }
    return (
        <div className="navbar fixed top-1 left-0 w-full z-50 shadow-lg rounded-xl bg-white border border-gray-200">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className="ml-5 text-xl text-neutral"><Logo></Logo></div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end flex">
                {user ?
                    <button onClick={handleLogOut} className="btn text-base-content">Log Out</button>
                    : <Link to={'/auth/login'} className="btn text-base-content">Login</Link>
                }
                <Link to={'/be-a-rider'} className="btn bg-primary ms-2">Be a Rider</Link>
                <BsArrowUpRightCircleFill className="text-4xl bg-primary rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-xl" />
            </div>
        </div>
    );
};

export default NavBar;