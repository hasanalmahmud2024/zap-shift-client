import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaEye, FaUserCheck } from 'react-icons/fa';
import { HiUserRemove } from 'react-icons/hi';
import { MdDeleteForever } from 'react-icons/md';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';

const RiderApproval = () => {
    const axiosSecure = useAxiosSecure();

    const { refetch, data: riders = [] } = useQuery({
        queryKey: ['riders', 'pending'],
        queryFn: async () => {
            const res = await axiosSecure.get('/rider');
            return res.data;
        }
    })

    const updateRiderStatus = (rider, status) => {
        const updateInfo = { status: status, email: rider.email }
        Swal.fire({
            title: ` ${rider.name}`,
            text: `Change ${rider.name} status to ${status}?`,
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes"
        }).then(result => {
            if (result.isConfirmed) {
        axiosSecure.patch(`/rider/${rider._id}`, updateInfo)
            .then(res => {
                if (res.data.modifiedCount) {
                    refetch();
                    Swal.fire({
                        position: 'top-end',
                        title: 'Rider Status Changed',
                        text: `Rider status set to ${status}`,
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    })
                }
            })
            .catch(err => {
                console.error('Update failed:', err);   // Handle error 
            });
        }})
    }

    const handleApproval = rider => updateRiderStatus(rider, "Approved");
    const handleRejection = rider => updateRiderStatus(rider, "Rejected");

    const handleRiderDelete = (rider) => {
        Swal.fire({
            title: `Delete "${rider.name}"`,
            text: "This cannot be undone",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(result => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/rider/${rider._id}`)
                    .then(res => {
                        console.log(res.data);
                        if (res.data.deletedCount) {
                            refetch();
                            Swal.fire({
                                title: "Deleted!",
                                text: "Rider application deleted.",
                                icon: "success",
                            });
                        }
                    })
            }
        })
    }

    return (
        <div>
            <h2 className="text-4xl text-center font-bold my-6">Rider Approval Pending: ({riders.length})</h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra text-center">
                    {/* table head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Region</th>
                            <th>District</th>
                            <th>Date</th>
                            <th>Details</th>
                            <th>Applicaton Status</th>
                            <th>Work Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            riders.map((rider, index) =>
                                <tr key={index}>
                                    <th>{index + 1}</th>
                                    <td>{rider.name}</td>
                                    <td>{rider.email}</td>
                                    <td>{rider.riderRegion}</td>
                                    <td>{rider.riderDistrict}</td>
                                    <td>{new Date(rider.createdAt).toLocaleString('en-GB')}</td>
                                    <td>
                                        <button className="btn text-xs">Details</button>
                                    </td>
                                    <td>
                                        <p className={`${rider.status === 'Approved'
                                            ? "text-green-800" : rider.status === 'pending' && "text-red-600"
                                            }`}>{rider.status}</p>
                                    </td>
                                    <td>{rider.workStatus}</td>
                                    <td className='flex gap-2 justify-center'>
                                        <button onClick={() => handleApproval(rider)} className={rider.status === "Approved" ? "hidden" : "btn btn-sm text-lg btn-success"}>
                                            <FaUserCheck />
                                        </button>
                                        <button onClick={() => handleRejection(rider)} className={rider.status === "Rejected" ? "hidden" : "btn btn-sm text-lg btn-warning"}>
                                            <HiUserRemove />
                                        </button>
                                        <button onClick={() => handleRiderDelete(rider)} className="btn btn-sm text-lg btn-error">
                                            <MdDeleteForever />
                                        </button>

                                    </td>
                                </tr>)
                        }
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default RiderApproval;