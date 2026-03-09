import React from 'react';
import useAuth from '../../../hooks/useAuth';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div>
            {/* <h2 className="text-4xl text-center font-bold my-6">Profile</h2> */}

            <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
                <div className="flex flex-col items-center">
                    {/* Profile Image */}
                    <img
                        src={user?.photoURL || "https://i.ibb.co/7JXByyTj/silhouette-of-a-guy-with-a-cap-at-red-sky-sunset-free-image.webp"}
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
                    />

                    {/* User Info */}
                    <h2 className="mt-4 text-2xl font-bold text-gray-800">{user?.displayName}</h2>
                    <p className="text-sm text-gray-600">{user?.email}</p>
                    {!user?.emailVerified && (
                        <span className="mt-2 px-3 py-1 text-sm text-yellow-800 bg-yellow-100 rounded-full">
                            Email not verified
                        </span>
                    )}

                    {/* Metadata */}
                    <div className="mt-4 text-center text-sm text-gray-500">
                        <p>Member since: {user?.metadata?.creationTime?.split(' ')?.slice(1, 4).join(' ')}</p>
                        <p>UID: <span className="font-mono text-xs">{user?.uid}</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;