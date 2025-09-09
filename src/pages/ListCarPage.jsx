import React from 'react';
import CarCard from '../components/CarCard';

const dummyCars = [
  {
    vin: "123456789",
    carType: "718 Spyder RS",
    image: "/images/car1.jpg",
    serviceList: ["Oil Change", "Brake Inspection"]
  },
  {
    vin: "987654321",
    carType: "718 Boxster Style Edition",
    image: "/images/car2.jpg",
    serviceList: ["Tire Rotation", "Engine Diagnostics"]
  },
  {
    vin: "543216789",
    carType: "718 Boxster Style Edition",
    image: "/images/car3.jpg",
    serviceList: ["Check Fluid Levels", "Suspension Check"]
  },
  {
    vin: "678912345",
    carType: "718 Boxster Style Edition",
    image: "/images/car4.jpg",
    serviceList: ["Wheel Alignment"]
  },
  {
    vin: "876543219",
    carType: "Cayenne S E-Hybrid",
    image: "/images/car5.jpg",
    serviceList: ["Hybrid System Check", "Battery Health Test"]
  },
];

export default function ListCarPage() {
  return (
    <div className="font-sans text-black">
      <header className="text-center py-10">
        <h1 className="text-3xl font-bold uppercase tracking-wider">List of Cars in Service</h1>
        <p className="mt-2 text-porscheGray-dark">Daftar kendaraan yang sedang diservis di bengkel.</p>
        <div className="mt-6 mx-auto max-w-lg">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search by VIN, Car Type..." 
              className="w-full pl-10 pr-4 py-3 border border-porscheGray rounded-full transition focus:border-porscheRed focus:outline-none focus:ring-2 focus:ring-porscheRed/50" 
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-porscheGray-dark" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {dummyCars.map((car, index) => (
          <CarCard key={index} car={car} />
        ))}
      </div>
    </div>
  );
}