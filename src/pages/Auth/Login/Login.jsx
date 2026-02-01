import React from 'react';
import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { signInUser, signInGoogle } = useAuth();

    const handleLogin = (data) => {
        console.log('form data', data);
        signInUser(data.email, data.password)
        .then(result=>{
            console.log(result);
            alert("login succesful")
        })
        .catch(error=>{
            console.log(error);
            alert(error.message);
        })
    }

    const handleGoogleSignIn = () => {
        signInGoogle()
            .then(result => {
                console.log(result);
            }).catch(error => {
                console.log(error);
                alert(error.message)
            })
    }

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 mx-auto">
            <h2 className="text-4xl font-extrabold text-center">Welcome Back</h2>
            <p className='text-md text-center py-2'>Login With ZapShift</p>
            <form onSubmit={handleSubmit(handleLogin)} className="card-body">
                <fieldset className="fieldset">
                    <label className="label text-black font-semibold text-[16px]">Email</label>
                    <input type="email" {...register('email', { required: 'Email required' })} className="input" placeholder="Email" />
                    {errors.email && <p className="text-red-500">{errors.email.message}</p>}

                    {/* password */}
                    <label className="label text-black font-semibold text-[16px]">Password</label>
                    <input type="password" {...register('password', {
                        required: 'Password required',

                    })} className="input" placeholder="Password" />
                    <div><a className="link no-underline hover:border-b border-[#606060] text-lg text-[#606060]">Forgot password?</a></div>
                    <button className="btn btn-primary mt-2 text-secondary">Login</button>
                </fieldset>
                <p className='text-[#606060]'>Don't have any account? <Link to={'/register'} className='text-[#8FA748]'>Register</Link> </p>
                <p className="text-center border-[#606060]">or</p>
                <button onClick={handleGoogleSignIn} className="btn bg-gray-200 text-black border-[#e5e5e5] font-bold">
                    <FcGoogle />Login with Google
                </button>

            </form>
        </div>
    );
};

export default Login;