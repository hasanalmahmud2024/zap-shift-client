import React from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import Logo from '../components/Logo/Logo';
import { TbTruckDelivery } from "react-icons/tb";
import { MdDashboardCustomize, MdDirectionsBike } from "react-icons/md";
import { FaHistory, FaUserPlus, FaUsers } from 'react-icons/fa';
import { CgProfile } from "react-icons/cg";
import useRole from '../hooks/useRole';

const DashboardLayout = () => {
    const { role } = useRole();

    return (
        <div className="drawer md:drawer-open max-w-7xl mx-auto bg-base-300">
            <input id="my-drawer-4" type="checkbox" className="drawer-toggle" defaultChecked />
            <div className="drawer-content">
                {/* Navbar */}
                <nav className="navbar w-[99%] mx-auto bg-base-100 shadow rounded-lg border border-gray-200">
                    <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
                        {/* Sidebar toggle icon */}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4">
                            <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                            <path d="M9 4v16"></path>
                            <path d="M14 10l2 2l-2 2"></path>
                        </svg>
                    </label>
                    <div className="px-4 font-black">Zap Shift Dashboard</div>
                </nav>
                {/* Page content here */}
                <div className='w-[98%] mx-auto p-8'>
                    <Outlet></Outlet>
                </div>
            </div>

            <div className="drawer-side is-drawer-close:overflow-visible">
                <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="flex min-h-full flex-col items-start bg-base-100 is-drawer-close:w-14 is-drawer-open:w-64 ">
                    {/* Sidebar content here */}
                    <ul className="menu w-full grow is-drawer-close:mt-6 space-y-2">
                        <div className="is-drawer-close:hidden">
                            <Logo></Logo>
                        </div>
                        <p className="is-drawer-close:text-xs p-1 text-lg is-drawer-open:p-2">Menu</p>

                        {/* List item: dashboard */}
                        <li>
                            <NavLink to={'/dashboard'} end className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Dashboard">
                                <MdDashboardCustomize />
                                <span className="is-drawer-close:hidden">Dashboard</span>
                            </NavLink>
                        </li>
                        {/* List item: profile */}
                        <li>
                            <NavLink to={'/dashboard/profile'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Profile">
                                <CgProfile />
                                <span className="is-drawer-close:hidden">Profile</span>
                            </NavLink>
                        </li>
                        {/* List item: my parcels */}
                        <li>
                            <NavLink to={'/dashboard/my-parcels'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Parcels">
                                <TbTruckDelivery />
                                <span className="is-drawer-close:hidden">My parcels</span>
                            </NavLink>
                        </li>
                        {/* List item: payment history */}
                        <li>
                            <NavLink to={'/dashboard/payment-history'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Payment History">
                                <FaHistory />
                                <span className="is-drawer-close:hidden">Payment History</span>
                            </NavLink>
                        </li>

                        {
                            role === "admin" && <>
                                {/* List item: rider approval */}
                                <li>
                                    <NavLink to={'/dashboard/rider-approval'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Rider Approval">
                                        <MdDirectionsBike />
                                        <span className="is-drawer-close:hidden">Rider Approval</span>
                                    </NavLink>
                                </li>
                                {/* List item: assign rider */}
                                <li>
                                    <NavLink to={'/dashboard/assign-rider'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Assign Rider">
                                        <FaUserPlus />
                                        <span className="is-drawer-close:hidden">Assign Rider</span>
                                    </NavLink>
                                </li>
                                {/* List item: user management */}
                                <li>
                                    <NavLink to={'/dashboard/user-management'} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="User Management">
                                        <FaUsers />
                                        <span className="is-drawer-close:hidden">User Management</span>
                                    </NavLink>
                                </li>
                            </>
                        }

                        {/* List item: Settings */}
                        <li>
                            <button className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                                {/* Settings icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>
                                <span className="is-drawer-close:hidden">Settings</span>
                            </button>
                        </li>

                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;