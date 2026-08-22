import React, { useRef, useState } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaMagnifyingGlass, FaTrashCan } from 'react-icons/fa6';
import { FaEdit } from 'react-icons/fa';
import Swal from 'sweetalert2';

const AssignRider = () => {
    const [selectedParcel, setSelectedParcel] = useState(null);
    const axiosSecure = useAxiosSecure();
    const riderModalRef = useRef();

    const { data: parcels = [], refetch: parcelsRefetch } = useQuery({
        queryKey: ['parcel', 'pending-pickup'],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?deliveryStatus=pending-pickup`)
            return res.data;
        }
    })

    const { data: riders = [] } = useQuery({
        queryKey: ['riders', selectedParcel?.senderDistrict, 'available'],
        enabled: !!selectedParcel?.senderDistrict,
        queryFn: async () => {
            const res = await axiosSecure.get(`/rider?status=Approved&riderDistrict=${selectedParcel.senderDistrict}&workStatus=available`);
            return res.data;
        }
    })
    console.log(riders);

    const openAssignRiderModal = parcel => {
        setSelectedParcel(parcel)
        riderModalRef.current.showModal()
    }

    const handleAssignRider = (rider) => {
        const assignedRiderInfo = {
            riderId: rider._id,
            riderName: rider.name,
            riderEmail: rider.emal,
            riderPhone: rider.riderPhone,
        }

        axiosSecure.patch(`/parcel/${selectedParcel._id}`, assignedRiderInfo)
            .then(res => {
                if (res.data.modifiedCount) {
                    riderModalRef.current.close();
                    parcelsRefetch();
                    Swal.fire({
                        title: "Rider Assigned",
                        text: "Rider has been assigned.",
                        icon: "success",
                    });
                }
            })
    }

    return (
        <div>
            <h1 className='text-4xl text-center font-bold my-6'>Assign Rider: {parcels.length}</h1>

            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Cost</th>
                            <th>Created At</th>
                            <th>Payment</th>
                            <th>Parcel District</th>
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
                                <td>{new Date(parcel.createdAt).toLocaleDateString()}</td>
                                <td>{parcel.paymentStatus}</td>
                                <td>{parcel.senderDistrict}</td>
                                <td>{parcel.trackingId}</td>
                                <td>{parcel.deliveryStatus}</td>
                                <td className='space-x-1'>
                                    <button onClick={() => openAssignRiderModal(parcel)} className="btn btn-primary ">
                                        Find Rider
                                    </button>

                                </td>
                            </tr>))
                        }

                    </tbody>
                </table>
            </div>


            <dialog ref={riderModalRef} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Riders: ({riders.length})</h3>
                    <p className="py-4">Select a rider to assign this parcel to:</p>
                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            {/* head */}
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {riders.map((rider, index) =>
                                (<tr key={rider._id}>
                                    <th>{index + 1}</th>
                                    <td>{rider.name}</td>
                                    <td>{rider.email}</td>
                                    <td>{rider.riderPhone}</td>
                                    <td>
                                        <button
                                            onClick={() => handleAssignRider(rider)}
                                            className="btn btn-primary">Assign Rider</button>
                                    </td>
                                </tr>)
                                )}

                            </tbody>
                        </table>
                    </div>
                    <div className="modal-action">
                        <form method="dialog">
                            {/* if there is a button in form, it will close the modal */}
                            <button className="btn">Close</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default AssignRider;