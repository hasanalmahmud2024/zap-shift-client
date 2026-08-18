import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendParcel = () => {
    const [calculatedCost, setCalculatedCost] = useState(0);
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region);
    const regions = [...new Set(regionsDuplicate)];

    // const senderRegion = watch('senderRegion'); // Compilation Skipped: Use of incompatible library
    const senderRegion = useWatch({ control, name: 'senderRegion' });
    const receiverRegion = useWatch({ control, name: 'receiverRegion' });

    const districtsByRegion = region => {
        const regionDistricts = serviceCenters.filter(c => c.region === region);
        const districts = regionDistricts.map(c => c.district);
        return districts;
    }

    const handleSendParcel = data => {
        // console.log('send parcel form', data);
        const isDocument = data.parcelType === `document`;
        const isSameDistrict = data.senderDistrict === data.receiverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight)
        // console.log(isDocument, isSameDistrict);

        let cost = 0;
        if (isDocument) {
            cost = isSameDistrict ? 60 : 80;
        } else if (parcelWeight < 3) {
            cost = isSameDistrict ? 110 : 150;
        } else {
            const minCharge = isSameDistrict ? 110 : 150;
            const extraWeight = parcelWeight - 3;
            const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;
            cost = minCharge + extraCharge;
        }
        data.cost = cost;
        setCalculatedCost(cost)

        Swal.fire({
            title: "Do you agree with the price?",
            text: `You have to pay ${cost}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm and continue payment!"
        }).then((result) => {
            if (result.isConfirmed) {
                // save the data to database
                axiosSecure.post('/parcels', data)
                    .then(res => {
                        // console.log("after saving", res.data);
                        if (res.data.insertedId) {
                            navigate('/dashboard/my-parcels')
                            Swal.fire({
                                position: 'top-end',
                                title: "Order created, please pay",
                                icon: "success",
                                showConfirmButton: false,
                                timer: 1500,
                            });
                        }
                    }).catch(error => {
                        console.log(error);
                    })
            }
        });

    }


    return (
        <div className='w-[98%] mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-200'>
            <h2 className="text-5xl font-extrabold text-secondary my-8">Send A Parcel</h2>

            <form onSubmit={handleSubmit(handleSendParcel)}>
                <div className="card-body">
                    <h3 className="text-2xl text-secondary font-extrabold">Enter Your Parcel Details</h3>
                    {/* divider */}
                    <div className="border border-gray-200 my-6"></div>
                    {/* parcel type radio-button */}
                    <div className='space-x-6'>
                        <label className="label text-secondary">
                            <input type="radio" {...register('parcelType')} value="document" className="radio radio-primary" defaultChecked />
                            Document
                        </label>
                        <label className="label text-secondary">
                            <input type="radio" {...register('parcelType')} value="non-document" className="radio radio-primary" />
                            Non-Document
                        </label>
                    </div>
                    {/* parcel info: name, weight */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                        {/* parcel name */}
                        <fieldset className="fieldset">
                            <label className="label text-neutral font-semibold text-[16px]">Parcel Name</label>
                            <input type="text" {...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
                        </fieldset>
                        {/* weight */}
                        <fieldset className="fieldset">
                            <label className="label text-neutral font-semibold text-[16px]">Parcel Weight(KG)</label>
                            <input type="number" {...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight(KG)" />
                        </fieldset>
                    </div>

                    {/* divider */}
                    <div className="border border-gray-200 my-6"></div>

                    {/* two columns, SENDER DETAILS | RECEIVER DETAILS */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                        {/* sender Details */}
                        <fieldset className="fieldset">
                            <h3 className="text-2xl text-secondary font-extrabold mb-6">Sender Details</h3>

                            {/* sender name */}
                            <label className="label text-neutral font-semibold text-[16px]">Sender Name</label>
                            <input type="text" defaultValue={user?.displayName} {...register('senderName')} className="input w-full" placeholder="Sender Name" />

                            {/* sender email */}
                            <label className="label text-neutral font-semibold text-[16px]">Sender Email</label>
                            <input type="email" defaultValue={user?.email} {...register('senderEmail')} className="input w-full" placeholder="Sender Email" />

                            {/* sender Address */}
                            <label className="label text-neutral font-semibold text-[16px]">Address</label>
                            <input type="text" {...register('senderAddress')} className="input w-full" placeholder="Address" />

                            {/* Sender Phone no */}
                            <label className="label text-neutral font-semibold text-[16px]">Sender Phone no</label>
                            <input type="number" {...register('senderPhone')} className="input w-full" placeholder="Sender Phone no" />

                            {/* sender region */}
                            <label className="label text-neutral font-semibold text-[16px]">Sender Region</label>
                            <select defaultValue="Select sender region" {...register('senderRegion')} className="select w-full">
                                <option disabled={true}>Select sender region</option>
                                {
                                    regions.map((region, i) => <option key={i} value={region}>{region}</option>)
                                }
                            </select>

                            {/* sender district */}
                            <label className="label text-neutral font-semibold text-[16px]">Sender District</label>
                            <select defaultValue="Select sender district" {...register('senderDistrict')} className="select w-full">
                                <option disabled={true}>Select sender district</option>
                                {
                                    districtsByRegion(senderRegion).map((district, i) => <option key={i} value={district}>{district}</option>)
                                }
                            </select>

                            {/* pickup instruction */}
                            <label className="label text-neutral font-semibold text-[16px]">Pickup Instruction</label>
                            <textarea type="text" {...register('pickup-instr')} className="textarea w-full" placeholder="Pickup Instruction" />
                        </fieldset>

                        {/* receiver Details */}
                        <fieldset className="fieldset">
                            <h3 className="text-2xl text-secondary font-extrabold mb-6">Receiver Details</h3>

                            {/* receiver name */}
                            <label className="label text-neutral font-semibold text-[16px]">Receiver Name</label>
                            <input type="text" {...register('receiverName')} className="input w-full" placeholder="Receiver Name" />

                            {/* receiver email */}
                            <label className="label text-neutral font-semibold text-[16px]">Receiver Email</label>
                            <input type="email" {...register('receiverEmail')} className="input w-full" placeholder="Receiver Email" />

                            {/* receiver Address */}
                            <label className="label text-neutral font-semibold text-[16px]">Address</label>
                            <input type="text" {...register('receiverAddress')} className="input w-full" placeholder="Address" />

                            {/* Receiver Phone no */}
                            <label className="label text-neutral font-semibold text-[16px]">Receiver Phone no</label>
                            <input type="number" {...register('receiverPhone')} className="input w-full" placeholder="Receiver Phone no" />

                            {/* receiver region */}
                            <label className="label text-neutral font-semibold text-[16px]">Receiver Region</label>
                            <select defaultValue="Select receiver region" {...register('receiverRegion')} className="select w-full">
                                <option disabled={true}>Select receiver region</option>
                                {
                                    regions.map((region, i) => <option key={i} value={region}>{region}</option>)
                                }
                            </select>

                            {/* receiver district */}
                            <label className="label text-neutral font-semibold text-[16px]">Receiver District</label>
                            <select defaultValue="Select receiver district" {...register('receiverDistrict')} className="select w-full">
                                <option disabled={true}>Select receiver district</option>
                                {
                                    districtsByRegion(receiverRegion).map((district, i) => <option key={i} value={district}>{district}</option>)
                                }
                            </select>

                            {/* delivery instruction */}
                            <label className="label text-neutral font-semibold text-[16px]">Delivery Instruction</label>
                            <textarea type="text" {...register('delivery-instr')} className="textarea w-full" placeholder="Delivery Instruction" />
                        </fieldset>
                    </div>
                </div>

                <div className="w-full mx-auto">
                    <p>Calculated Cost: {calculatedCost}</p>
                    <button className="btn btn-primary btn-wide mt-2 text-secondary">Submit</button>
                </div>
            </form>

        </div>
    );
};

export default SendParcel;