import React from 'react';

export default function CarCard({ car }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105">
            <img src={car.image} alt={car.carType} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h3 className="text-lg font-bold text-porscheBlack mb-1">{car.carType}</h3>
                <p className="text-sm text-porscheGray-dark font-medium mb-3">VIN: {car.vin}</p>
                <div className="border-t border-porscheGray-light pt-3">
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-2">Service List</h4>
                    <ul className="text-sm list-disc list-inside space-y-1 text-gray-700">
                        {car.serviceList && car.serviceList.length > 0 ? (
                            car.serviceList.map((service, index) => (
                                <li key={index}>{service}</li>
                            ))
                        ) : (
                            <li className="text-xs italic text-gray-400">No services listed.</li>
                        )}
                    </ul>
                </div>
                <button className="mt-4 w-full bg-porscheBlack text-white py-3 rounded-lg font-bold text-sm uppercase transition hover:opacity-90">
                    View Details
                </button>
            </div>
        </div>
    );
}