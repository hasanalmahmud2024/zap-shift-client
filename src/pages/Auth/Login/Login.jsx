import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import SocialLogin from '../../../components/SocialLogin/SocialLogin';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [showPassword, setShowPassword] = useState(false);
    const { signInUser } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin = (data) => {
        // console.log('form data', data);
        signInUser(data.email, data.password)
            .then(result => {
                console.log(result);
                navigate(location?.state || '/');
            })
            .catch(error => {
                console.log(error);
                alert(error.message);
            })
    }
    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };


    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 mx-auto">
            <h2 className="text-4xl font-extrabold text-center">Welcome Back</h2>
            <p className='text-md text-center py-2'>Login With ZapShift</p>
            
            <div className="card-body">
                <form onSubmit={handleSubmit(handleLogin)}>
                    <fieldset className="fieldset">
                        <label className="label text-black font-semibold text-[16px]">Email</label>
                        <input type="email" {...register('email', { required: 'Email required' })} className="input" placeholder="Email" />
                        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
                        {/* password */}
                        <label className="label text-black font-semibold text-[16px]">Password</label>
                        <div className="relative">
                            <input type={showPassword ? 'text': 'password'} {...register('password', {
                                required: 'Password required',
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
                        <div><Link className="link link-hover text-[#8FA748]">Forgot password?</Link></div>
                        <button className="btn btn-primary mt-2 text-secondary">Login</button>
                    </fieldset>
                    <p className='text-base-content py-2 text-md'>
                        New to ZapShift?
                        <Link to={'/auth/register'} state={location.state} className='text-[#8FA748] link-hover'> Register</Link>
                    </p>
                    <p className="text-center border-base-content">or</p>
                </form>
                <SocialLogin></SocialLogin>
                <Link to={'/'} className='btn btn-primary text-secondary'>Go Home</Link>
            </div>
        </div>
    );
};

export default Login;