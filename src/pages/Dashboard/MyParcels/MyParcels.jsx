import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaEdit } from 'react-icons/fa';
import { FaMagnifyingGlass, FaTrashCan } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyParcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: parcels = [], refetch } = useQuery({
        queryKey: ['myParcels', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user?.email}`);
            return res.data;
        }
    });

    const handleParcelDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/parcels/${id}`)
                    .then(res => {
                        // console.log(res.data);
                        if (res.data.deletedCount) {
                            refetch();
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your parcel request has been deleted.",
                                icon: "success",
                            });
                        }
                    })
            }
        });
    }

    const handlePayment = async(parcel)=>{
        const paymentInfo = {
            cost: parcel.cost,
            parcelName: parcel.parcelName,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
        }
        const res = await axiosSecure.post('/payment-checkout-session', paymentInfo);
        console.log(res.data.url);
        window.location.assign(res.data.url);
    }

    return (
        <div>
            <h2 className="text-4xl text-center font-bold my-6">My Parcels</h2>

            <p>All of my parcels: {parcels.length}</p>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Cost</th>
                            <th>Payment</th>
                            <th>Tracking ID</th>
                            <th>Delivery Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            parcels?.map((parcel, index) => (<tr key={parcel._id}>
                                <th>{index + 1}</th>
                                <td>{parcel.parcelName}</td>
                                <td>{parcel.cost}</td>
                                <td>
                                    {
                                        parcel.paymentStatus === 'paid' ?
                                            <span className="text-black ms-1">Paid</span>
                                            : <button onClick={()=>handlePayment(parcel)} className='btn btn-sm btn-primary'>Pay</button>
                                            // : <Link to={`/dashboard/payment/${parcel._id}`} className='btn btn-sm btn-primary'>Pay</Link>
                                    }
                                </td>
                                <td>{parcel.trackingId}</td>
                                <td>{parcel.deliveryStatus}</td>
                                <td className='space-x-1'>
                                    <button className="btn btn-square hover:bg-primary">
                                        <FaMagnifyingGlass />
                                    </button>
                                    <button className="btn btn-square hover:bg-primary">
                                        <FaEdit></FaEdit>
                                    </button>
                                    <button onClick={() => handleParcelDelete(parcel._id)} className="btn btn-square hover:bg-primary">
                                        <FaTrashCan></FaTrashCan>
                                    </button>
                                </td>
                            </tr>))
                        }

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyParcels;