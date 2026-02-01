import React from 'react';

const LoadingPage = () => {
    return (
        <div className="min-h-screen text-4xl font-bold tracking-wider gap-5 flex flex-col justify-center items-center opacity-50 ">
            <span>Loading ...</span>
            <progress className="progress w-56"></progress>
        </div>
    );
};

export default LoadingPage;