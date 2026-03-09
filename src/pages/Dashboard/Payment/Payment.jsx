import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import LoadingPage from '../../../components/Loadingpage/LoadingPage';

const Payment = () => {
    const { parcelId } = useParams();
    const axiosSecure = useAxiosSecure();

    const { isLoading, data: parcel } = useQuery({
        queryKey: ['parcel', parcelId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels/${parcelId}`);
            return res.data;
        }
    })

    const handlePayment = async() => {
        const paymentInfo = {
            cost: parcel.cost,
            parcelName: parcel.parcelName,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
        }
        const res = await axiosSecure.post('/create-checkout-session', paymentInfo);
        // console.log(res.data.url);
        window.location.href = res.data.url;
    }

    if (isLoading) {
        return <LoadingPage></LoadingPage>
    }

    return (
        <div>
            <h2 className='text-4xl font-extrabold'>Ready to pay?</h2>

            <p className='my-6'>Please pay ${parcel.cost} for {parcel?.parcelName}</p>
            <button onClick={handlePayment} className="btn btn-wide btn-primary">Pay</button>

        </div>
    );
};

export default Payment;