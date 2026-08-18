import React from 'react';
import agentPendingImg from '../../assets/agent-pending.png'
import { useForm, useWatch } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import { useLoaderData } from 'react-router';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const BeRider = () => {
    const { register, handleSubmit, control, formState: { errors } } = useForm();
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region);
    const regions = [...new Set(regionsDuplicate)];

    const riderRegion = useWatch({ control, name: 'riderRegion' });

    const districtsByRegion = riderRegion => {
        const regionDistricts = serviceCenters.filter(c => c.region === riderRegion);
        const districts = regionDistricts.map(c => c.district);
        return districts;
    }

    const handleRiderForm = (data) => {
        console.log('form data', data);

        axiosSecure.post('/rider', data)
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        position: 'top-end',
                        title: 'Application Submitted',
                        text: "Application has been submitted successfully, we will reach out to you within 14 days",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                }
            }).catch(error => console.log(error))
    }

    return (
        <div className='w-[98%] mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-200'>
            <div className='flex items-center'>
                {/* Left Side */}
                <div className='flex-1 min-h-screen'>
                    <div className="hero">
                        <div className="hero-content flex-col items-start">
                            <div className="text-center lg:text-left">
                                <h1 className="text-4xl font-extrabold text-secondary">Be A Rider</h1>
                                <p className="py-4 text-sm">
                                    Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
                                </p>
                            </div>
                            <div className="card w-full max-w-sm shrink-0">
                                <h3 className="text-2xl font-extrabold text-secondary lg:ms-4">Tell us about yourself</h3>
                                <form onSubmit={handleSubmit(handleRiderForm)} className="card-body">
                                    <fieldset className="fieldset">
                                        {/* rider name */}
                                        <label className="label text-neutral font-semibold text-[16px]">Your Name</label>
                                        <input type="text" {...register('name', { required: 'Name required' })} defaultValue={user?.displayName} className="input w-full" placeholder="Your Name" />
                                        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

                                        {/* driving license number */}
                                        <label className="label text-neutral font-semibold text-[16px]">Driving License Number</label>
                                        <input type="number" {...register('drivingLicense', { required: 'Driving License Number required' })} className="input w-full" placeholder="Driving License Number" />
                                        {errors.drivingLicense && <p className="text-red-500">{errors.drivingLicense.message}</p>}

                                        {/* NID */}
                                        <label className="label text-neutral font-semibold text-[16px]">National Identification Number</label>
                                        <input type="number" {...register('nidNumber', { required: 'NID Number required' })} className="input w-full" placeholder="NID Number" />
                                        {errors.nidNumber && <p className="text-red-500">{errors.nidNumber.message}</p>}

                                        {/* bike information */}
                                        <label className="label text-neutral font-semibold text-[16px]">Bike Information</label>
                                        <input type="text" {...register('bikeInfo')} className="input w-full" placeholder="bike information" />

                                        {/* rider email */}
                                        <label className="label text-neutral font-semibold text-[16px]">Your Email</label>
                                        <input type="email" {...register('email', { required: 'Email required' })} defaultValue={user?.email} className="input w-full" placeholder="Your Email" />
                                        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

                                        {/* rider region */}
                                        <label className="label text-neutral font-semibold text-[16px]">Rider Region</label>
                                        <select defaultValue="Select rider region" {...register('riderRegion')} className="select w-full">
                                            <option disabled={true}>Select rider region</option>
                                            {
                                                regions.map((region, i) => <option key={i} value={region}>{region}</option>)
                                            }
                                        </select>

                                        {/* rider district */}
                                        <label className="label text-neutral font-semibold text-[16px]">Rider District</label>
                                        <select defaultValue="Select rider district" {...register('riderDistrict')} className="select w-full">
                                            <option disabled={true}>Select rider district</option>
                                            {
                                                districtsByRegion(riderRegion).map((district, i) => <option key={i} value={district}>{district}</option>)
                                            }
                                        </select>

                                        {/* rider Address */}
                                        <label className="label text-neutral font-semibold text-[16px]">Address</label>
                                        <input type="text" {...register('riderAddress')} className="input w-full" placeholder="Address" />

                                        {/* Rider Phone no */}
                                        <label className="label text-neutral font-semibold text-[16px]">Phone</label>
                                        <input type="number" {...register('riderPhone')} className="input w-full" placeholder="Rider Phone no" />

                                        {/* more about yourself */}
                                        <label className="label text-neutral font-semibold text-[16px]">Tell us about yourself</label>
                                        <textarea type="text" {...register('about-rider')} className="textarea w-full" placeholder="Tell us about yourself" />


                                        <button className="btn btn-primary mt-2 text-secondary">Apply</button>
                                    </fieldset>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className='flex-1 hidden md:flex items-center justify-center'>
                    <img src={agentPendingImg} alt="" className="w-100 object-cover" />
                </div>
            </div>
        </div>
    );
};

export default BeRider;

