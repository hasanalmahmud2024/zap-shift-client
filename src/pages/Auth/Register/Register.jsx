import React from 'react';
import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { registerUser, signInGoogle } = useAuth();

    const handleRegistration = (data) => {
        console.log('after reg: ', data);
        registerUser(data.email, data.password)
            .then(result => {
                console.log(result.user);
            }).catch(error => {
                console.log(error)
            })
    }

    const handleGoogleSignIn = () => {
        signInGoogle()
            .then(result => {
                console.log(result);
            }).catch(error=>{
                console.log(error);
                alert(error.message)
            })
    }


    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 mx-auto">
            <h2 className="text-4xl font-extrabold text-center">Create an account</h2>
            <p className='text-md text-center py-2'>Sign Up With ZapShift</p>
            <form onSubmit={handleSubmit(handleRegistration)} className="card-body">
                <fieldset className="fieldset">
                    <label className="label text-black font-semibold text-[16px]">Name</label>
                    <input type="text" {...register('name', { required: true })} className="input" placeholder="Name" />
                    {errors.email?.type === 'required' && <p className="text-red-500">Name required</p>}

                    {/* email */}
                    <label className="label text-black font-semibold text-[16px]">Email</label>
                    <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                    {errors.email?.type === 'required' && <p className="text-red-500">Email required</p>}

                    {/* password */}
                    <label className="label text-black font-semibold text-[16px]">Password</label>
                    <input type="password" {...register('password', {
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
                    {errors.password && <p className="text-red-500">{errors.password.message}</p>}

                    <div><a className="link link-hover text-lg text-[#606060]">Forgot password?</a></div>
                    <button className="btn btn-primary mt-2 text-secondary">Sign Up</button>
                </fieldset>
                <p className='text-[#606060]'>Already have an account? <Link to={'/login'} className='text-[#8FA748] link-hover'>Login</Link> </p>
                <p className="text-center text-[#606060] text-lg">or</p>
                <button onClick={handleGoogleSignIn} className="btn bg-gray-200 text-black border-[#e5e5e5] font-bold">
                    <FcGoogle />Register with Google
                </button>
            </form>
        </div>
    );
};

export default Register;


// email "a@b.com"
// password "Asdf123!"