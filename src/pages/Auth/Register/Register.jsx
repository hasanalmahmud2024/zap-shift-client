import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import SocialLogin from '../../../components/SocialLogin/SocialLogin';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";


const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { registerUser, updateUserProfile } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const handleRegistration = (data) => {
        // console.log('after reg: ', data.image[0]);
        const profileImg = data.image[0];

        registerUser(data.email, data.password)
            .then(() => {
                // 1. store the image in FormData
                const formData = new FormData();
                formData.append('image', profileImg)

                // 2. upload the image to store and get the url
                const image_API_url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`
                axios.post(image_API_url, formData)
                    .then(res => {
                        const photoURL = res.data.data.url;

                        //  create user in the database
                        const userInfo = {
                            email: data.email,
                            displayName: data.name,
                            photoURL: photoURL,
                        }
                        axiosSecure.post('/users', userInfo)
                            .then(res => {
                                if (res.data.insertedId) {
                                    console.log('user created in the database');
                                }
                            })

                        // 3. update user profile url to firebase
                        const userProfile = {
                            displayName: data.name,
                            photoURL: photoURL,
                        }
                        updateUserProfile(userProfile)
                            .then(() => {
                                // console.log('user profile updated');
                                navigate(location?.state || '/');
                            })
                            .catch(error => {
                                console.log(error)
                                alert(error.message)
                            })
                    })
            }).catch(error => {
                console.log(error)
                alert(error.message)
            })
    }

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 mx-auto">
            <h2 className="text-4xl font-extrabold text-center">Create an account</h2>
            <p className='text-md text-center py-2'>Sign Up With ZapShift</p>
            <div className="card-body">
                <form onSubmit={handleSubmit(handleRegistration)}>
                    <fieldset className="fieldset">
                        {/* name field */}
                        <label className="label text-black font-semibold text-[16px]">Name</label>
                        <input type="text" {...register('name', { required: true })} className="input" placeholder="Name" />
                        {errors.name?.type === 'required' && <p className="text-red-500">Name required</p>}

                        {/* image field */}
                        <label className="label text-black font-semibold text-[16px]">Photo</label>
                        <input type="file" {...register('image', { required: true })} className="file-input" />
                        {errors.image?.type === 'required' && <p className="text-red-500">Image required</p>}

                        {/* email */}
                        <label className="label text-black font-semibold text-[16px]">Email</label>
                        <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                        {errors.email?.type === 'required' && <p className="text-red-500">Email required</p>}

                        {/* password */}
                        <label className="label text-black font-semibold text-[16px]">Password</label>
                        <div className="relative">
                            <input type={showPassword ? 'text' : 'password'} {...register('password', {
                                required: 'Password required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters'
                                },
                                validate: {
                                    hasLower: v => /[a-z]/.test(v) || 'Password must have lowercase',
                                    hasUpper: v => /[A-Z]/.test(v) || 'Password must have uppercase',
                                    hasNumber: v => /\d/.test(v) || 'Password must have a number',
                                    hasSpecial: v => /[@$!%*?&]/.test(v) || 'Password must have a special character'
                                }
                            })} className="input" placeholder="Password" />
                            {/* button sits inside the relative wrapper, pinned right */}
                                                        <button
                                                            type="button"         // ← prevents form submit
                                                            onClick={() => togglePasswordVisibility((prev) => !prev)}
                                                            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                                        >
                                                            {showPassword
                                                                ? <AiOutlineEyeInvisible size={18} />
                                                                : <AiOutlineEye size={18} />}
                                                        </button>
                        </div>
                        {/* error message */}
                        {errors.password && <p className="text-red-500">{errors.password.message}</p>} 
                        <button className="btn btn-primary mt-2 text-secondary">Register</button>
                    </fieldset>
                    <p className='text-base-content'>Already have an account? <Link to={'/auth/login'} className='text-[#8FA748] link-hover'>Login</Link> </p>
                </form>
                <p className="text-center text-base-content text-lg">or</p>
                <SocialLogin></SocialLogin>
                <Link to={'/'} className='btn btn-primary text-secondary'>Go Home</Link>
            </div>
        </div>
    );
};

export default Register;


// email "a@b.com"
// password "Asdf123!"