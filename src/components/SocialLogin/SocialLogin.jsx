import React from 'react';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    const { signInGoogle } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const axiosSecure = useAxiosSecure();

    const handleGoogleSignIn = () => {
        signInGoogle()
            .then(result => {
                console.log('Google sign-in result:', result);
                const userInfo = {
                    email: result.user.email,
                    displayName: result.user.displayName,
                    photoURL: result.user.photoURL,
                };

                axiosSecure.post('/users', userInfo)
                    .then(res => {
                        console.log('Server response:', res.data);
                        navigate(location?.state || '/');
                    })
                    .catch(error => {
                        console.error('Error posting user data:', error);
                        alert('Failed to save user data. Please try again.');
                    });
            })
            .catch(error => {
                console.error('Google sign-in error:', error);
                alert(error.message);
            });
    };


    return (
        <div>
            <button onClick={handleGoogleSignIn} className="btn w-full bg-gray-200 text-black border-[#e5e5e5] font-bold">
                <FcGoogle />SignIn with Google
            </button>
        </div>
    );
};

export default SocialLogin;