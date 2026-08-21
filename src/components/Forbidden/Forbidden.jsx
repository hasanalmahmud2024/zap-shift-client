import React from "react";
import { Link } from "react-router";

const Forbidden = () => {
    return (
        <div className="min-h-screeen bg-base-100 flex items-center justify-center px-2 py-12">
            <div className="w-full max-w-3xl text-center">
                {/* Illustration */}
                <div className="relative mx-auto mb-8 w-64 h-64 sm:w-50 sm:h-50">
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />

                    <div className="relative w-full h-full flex items-center justify-center">
                        <svg
                            viewBox="0 0 400 400"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-full drop-shadow-xl"
                        >
                            {/* Background circle */}
                            <circle
                                cx="200"
                                cy="200"
                                r="150"
                                fill="#F5F7F8"
                            />

                            {/* Shield */}
                            <path
                                d="M200 95L290 128V192C290 255 251 305 200 330C149 305 110 255 110 192V128L200 95Z"
                                fill="#03373D"
                            />

                            {/* Shield inner */}
                            <path
                                d="M200 118L266 142V191C266 240 237 280 200 301C163 280 134 240 134 191V142L200 118Z"
                                fill="#CAEB66"
                            />

                            {/* Lock body */}
                            <rect
                                x="158"
                                y="185"
                                width="84"
                                height="70"
                                rx="12"
                                fill="#03373D"
                            />

                            {/* Lock shackle */}
                            <path
                                d="M176 185V164C176 150.745 186.745 140 200 140C213.255 140 224 150.745 224 164V185"
                                stroke="#03373D"
                                strokeWidth="14"
                                strokeLinecap="round"
                            />

                            {/* Keyhole */}
                            <circle
                                cx="200"
                                cy="215"
                                r="9"
                                fill="#CAEB66"
                            />
                            <path
                                d="M200 224V239"
                                stroke="#CAEB66"
                                strokeWidth="8"
                                strokeLinecap="round"
                            />

                            {/* Warning dots */}
                            <circle cx="85" cy="175" r="8" fill="#CAEB66" />
                            <circle cx="315" cy="220" r="8" fill="#CAEB66" />
                            <circle cx="115" cy="292" r="6" fill="#03373D" />
                            <circle cx="290" cy="120" r="6" fill="#03373D" />
                        </svg>
                    </div>
                </div>

                {/* Text */}
                <div className="space-y-4">
                    <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-secondary">
                        403 — Access Denied
                    </p>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral">
                        You are forbidden to access this page.
                    </h1>

                    <p className="mx-auto max-w-2xl text-sm sm:text-md font-medium leading-relaxed text-base-content">
                        Please contact the administrator if you believe this is an error.
                    </p>
                </div>

                {/* Buttons */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        to="/"
                        className="btn btn-primary w-full sm:w-auto min-w-40 px-7 py-3 text-base"
                    >
                        Go Home
                    </Link>

                    <Link
                        to="/dashboard"
                        className="btn btn-outline border-secondary text-secondary hover:bg-secondary hover:text-white w-full sm:w-auto min-w-40 px-7 py-3 text-base"
                    >
                        Dashboard
                    </Link>
                </div>

                {/* Bottom message */}
                <p className="mt-10 text-sm font-semibold text-base-content/60">
                    You don&apos;t have permission to view this resource.
                </p>
            </div>
        </div>
    );
};

export default Forbidden;