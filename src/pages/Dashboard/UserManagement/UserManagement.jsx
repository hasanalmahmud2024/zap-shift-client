import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaSearch, FaUserShield, FaUserSlash } from "react-icons/fa";
import Swal from 'sweetalert2';


const UserManagement = () => {
    const axiosSecure = useAxiosSecure();
    const [searchText, setSearchText] = useState('');

    const { refetch, data: users = [] } = useQuery({
        queryKey: ['users', searchText],
        queryFn: async () => {
            const res = await axiosSecure.get(`/users?searchText=${searchText}`);
            return res.data;
        }
    })

    const handleMakeAdmin = user => {
        const roleInfo = { role: 'admin' };

        Swal.fire({
            title: `Make "${user.displayName}" Admin`,
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes"
        })
            .then(result => {
                if (result.isConfirmed) {
                    axiosSecure.patch(`/users/${user._id}/role`, roleInfo)
                        .then(res => {
                            console.log(res.data);

                            if (res.data.modifiedCount) {
                                refetch()
                                Swal.fire({
                                    title: "Success",
                                    text: `${user.displayName} marked as Admin`,
                                    icon: "success",
                                });
                            }

                        })
                }
            })
    }

    const handleRemoveAdmin = user => {
        const roleInfo = { role: 'user' };
        Swal.fire({
            title: `Remove "${user.displayName}" from Admin?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove!"
        }).then(res => {
            if (res.isConfirmed) {
                axiosSecure.patch(`/users/${user._id}/role`, roleInfo)
                    .then(res => {
                        console.log(res.data);
                        if (res.data.modifiedCount) {
                            refetch()
                            Swal.fire({
                                title: "Success",
                                text: `${user.displayName} removed from Admin`,
                                icon: "success",
                            });
                        }
                    })
            }
        })
    }

    return (
        <div>
            <h2 className="text-4xl text-center font-bold my-6">Manage Users: ({users.length})</h2>

            {/* search input field */}
            <label className="input m -3">
                <FaSearch />
                <input onChange={(e)=> setSearchText(e.target.value)} type="search" required placeholder="Search User" />
            </label>

            {/* users data in table */}
            <div className="overflow-x-auto">
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Details</th>
                                <th>Actions</th>
                                <th>Other actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr key={index}>
                                    <td>
                                        {index + 1}
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src={user.photoURL}
                                                        alt={`${user.displayNamename}'s avatar`} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{user.displayName}</div>
                                                <div className="text-sm opacity-50">{new Date(user.createdAt).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        {user.role === 'admin' ?
                                            (<button onClick={() => handleRemoveAdmin(user)} className="btn btn-error">
                                                <FaUserSlash />
                                            </button>) :
                                            (<button onClick={() => handleMakeAdmin(user)} className="btn btn-success">
                                                <FaUserShield />
                                            </button>)
                                        }
                                    </td>
                                    <th>
                                        <button className="btn btn-ghost btn-xs">details</button>
                                    </th>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>
            </div>


        </div>
    );
};

export default UserManagement;