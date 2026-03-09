import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const PaymentHistory = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: payments = [], } = useQuery({
        queryKey: ['payments', user?.email],
        queryFn: async () => {
            const res = await axiosSecure(`/payments?email=${user.email}`)
            return res.data;
        }
    })

    console.log(payments);

    return (
        <div>
            <h2 className="text-4xl text-center font-bold my-6">Payment History: {payments.length}</h2>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Parcel Name</th>
                            <th>Transaction ID</th>
                            <th>Amount</th>
                            <th>Payment Time</th>
                            <th>Tracking Id</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            payments?.map((payment, index) => (
                                <tr key={payment?._id}>
                                    <th>{index + 1}</th>
                                    <th>{payment?.parcelName}</th>
                                    <td>{payment?.transactionId}</td>
                                    <td>${payment?.amount}</td>
                                    <td>{payment?.paidAt}</td>
                                    <td>{payment?.trackingId}</td>
                                    <td>Blue</td>
                                </tr>))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PaymentHistory;