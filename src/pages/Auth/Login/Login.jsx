import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import SocialLogin from '../../../components/SocialLogin/SocialLogin';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { signInUser} = useAuth();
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
                        <input type="password" {...register('password', {
                            required: 'Password required',
                        })} className="input" placeholder="Password" />
                        <div><Link className="link link-hover text-[#8FA748]">Forgot password?</Link></div>
                        <button className="btn btn-primary mt-2 text-secondary">Login</button>
                    </fieldset>
                    <p className='text-base-content py-2 text-lg'>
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