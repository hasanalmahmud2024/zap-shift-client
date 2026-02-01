import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from 'react-router';
import { FiSearch } from 'react-icons/fi';

const Coverage = () => {
    const serviceCenters = useLoaderData();
    // console.log(serviceCenters);
    const position = [23.6850, 90.3563]; // bangladesh 
    const mapRef = useRef(null);

    const handleSearch = e =>{
        e.preventDefault();
        const location = e.target.location.value;
        const district = serviceCenters.find(c=> c.district.toLowerCase().includes(location.toLowerCase()))

        if (district) {
            const cordi = [district.latitude, district.longitude];
            // console.log(cordi, district);
            // go to the location
            mapRef.current.flyTo(cordi, 10)
        }
    }

    return (
        <div className='w-[98%] mx-auto p-6 bg-white mt-24 mb-16 rounded-2xl shadow-xl border border-gray-200'>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-secondary my-8">We are available in 64 districts</h3>

            {/* search field */}
            <form onSubmit={handleSearch} className="w-full max-w-md my-5">
                <div className="flex items-center bg-gray-200 rounded-full p-1">
                    <FiSearch className="ml-4 text-gray-500 text-lg" />
                    <input
                        name='location'
                        type="text"
                        placeholder="Search here"
                        className="input input-ghost flex-1 bg-transparent focus:outline-none px-3 text-base font-semibold"
                    />
                    <button type='submit' className="btn rounded-full bg-primary hover:bg-lime-500 px-8">
                        Search
                    </button>
                </div>
            </form>

            {/* divider */}
            <div className="border border-gray-200 my-10"></div>

            {/* map */}
            <div className='my-6'>
                <h4 className="text-xl lg:text-2xl font-extrabold text-secondary my-6">We deliver almost all over Bangladesh</h4>
                <MapContainer
                    center={position}
                    zoom={8}
                    scrollWheelZoom={false}
                    className='h-100 rounded-xl z-10'
                    ref={mapRef}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {
                        serviceCenters.map((center, index) => (
                            <Marker key={index} position={[center.latitude, center.longitude]}>
                                <Popup>
                                    <strong>{center.city}</strong>
                                    <br />
                                    <strong>Service Area: </strong>{center.covered_area.join(', ')}
                                    <br />
                                    <strong>{center.status}</strong>
                                </Popup>
                            </Marker>
                        ))
                    }
                </MapContainer>
            </div>
        </div>
    );
};

export default Coverage;

