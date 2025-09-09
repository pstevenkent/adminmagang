import React, { useState, useEffect, useRef } from "react";
import ImageUpload from "../components/ImageUpload";
import { PinataSDK } from "pinata";

export const pinataConfig = new PinataSDK({
  pinataJwt: `${import.meta.env.VITE_JWT}`,
  pinataGateway: `${import.meta.env.VITE_CLOUD}`,
});

export default function AddCarPage({ onSave }) {
  const initialFormState = {
    customerName: "",
    customerNameUpdateDate: "",
    customerPhone: "",
    customerEmail: "",
    driverName: "",
    driverPhone: "",
    carPhotos: [],
    vin: "",
    licensePlate: "",
    carType: "",
    warrantyYears: "",
    servicePackageYears: "",
    pdiDate: "",
    warrantyStartDate: "",
    warrantyEndDate: "",
    complaintNotes: "",
    backorderedParts: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [imageFiles, setImageFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isNewCar, setIsNewCar] = useState(true);
  const [vinSearch, setVinSearch] = useState("");
  const [existingCarData, setExistingCarData] = useState(null);

  const imageUploadKey = useRef(0);

  const handleVinSearch = async () => {
    setMessage("");
    setIsLoading(true);
    setExistingCarData(null);
    setIsNewCar(true);

    setTimeout(() => {
      if (vinSearch.trim() === 'VIN12345') {
        setExistingCarData({
          id: 'mock-uuid-1',
          vin: 'VIN12345',
          carType: 'Porsche 911',
          customerName: 'John Doe'
        });
        setIsNewCar(false);
        setMessage("VIN ditemukan. Mobil ini sudah terdaftar.");
      } else {
        setIsNewCar(true);
        setFormData(prev => ({ ...prev, vin: vinSearch }));
        setMessage(`VIN baru. Silakan isi formulir untuk menambahkan mobil.`);
      }
      setIsLoading(false);
    }, 1000);
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilesChange = (files) => {
    setImageFiles(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      let imageUrls = formData.carPhotos;

      if (imageFiles.length > 0) {
        const uploads = await Promise.all(
          imageFiles.map(async (file) => {
            const upload = await pinataConfig.upload.public.file(file);
            return `https://gateway.pinata.cloud/ipfs/${upload.cid}`;
          })
        );
        imageUrls = uploads;
      }
      
      const finalCarData = {
        ...formData,
        carPhotos: imageUrls,
        warrantyYears: parseInt(formData.warrantyYears, 10) || 0,
        servicePackageYears: parseInt(formData.servicePackageYears, 10) || 0,
      };

      const url = "http://localhost:8080/api/v1/vehicles";
      const method = "POST";
      
      const response = await fetch(url, { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(finalCarData) 
      });

      const result = await response.json();
      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || "Gagal menambahkan data kendaraan.");
      }

      setMessage("Sukses! Data kendaraan berhasil ditambahkan.");
      setFormData(initialFormState);
      setImageFiles([]);
      imageUploadKey.current += 1;
      if (onSave) onSave();
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="font-sans text-black">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-wider sm:text-4xl">Add New Vehicle Data</h1>
      </header>

      <div className="space-y-4 rounded-lg border border-gray-300 p-6 mb-8">
        <h2 className="text-xl font-bold text-center">Find or Add a Vehicle</h2>
        <div className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Enter VIN..."
            value={vinSearch}
            onChange={(e) => setVinSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-porscheRed"
          />
          <button
            type="button"
            onClick={handleVinSearch}
            disabled={isLoading}
            className="rounded-lg bg-porscheRed px-6 py-3 text-white font-bold uppercase tracking-wide transition hover:opacity-90 disabled:bg-gray-500"
          >
            {isLoading ? "Searching..." : "Search VIN"}
          </button>
        </div>
        {message && (
          <p className={`mt-2 text-center text-sm font-bold ${message.startsWith("Error") ? "text-red-500" : "text-green-500"}`}>{message}</p>
        )}
      </div>

      {isNewCar ? (
        <form onSubmit={handleSubmit} className="space-y-8">
          <p className="mt-2 text-lg text-gray-500 text-center">Isi detail untuk data kendaraan baru.</p>
          <div className="space-y-3 rounded-lg border border-gray-300 p-4">
              <h2 className="text-xl font-bold">Vehicle Photos</h2>
              <ImageUpload 
                  key={imageUploadKey.current} 
                  onFilesChange={handleFilesChange} 
                  initialPreviews={[]} 
                  multiple={true} 
              />
          </div>
          
          <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center text-black">Customer & Driver Information</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                      <label htmlFor="customerName" className="mb-2 block text-sm font-bold text-gray-700">Customer Name</label>
                      <input type="text" id="customerName" name="customerName" value={formData.customerName} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3" required/>
                  </div>
                  <div>
                      <label htmlFor="customerNameUpdateDate" className="mb-2 block text-sm font-bold text-gray-700">Last Ownership Change Date (Optional)</label>
                      <input type="date" id="customerNameUpdateDate" name="customerNameUpdateDate" value={formData.customerNameUpdateDate} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="customerPhone" className="mb-2 block text-sm font-bold text-gray-700">Customer Phone Number</label>
                      <input type="tel" id="customerPhone" name="customerPhone" value={formData.customerPhone} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="customerEmail" className="mb-2 block text-sm font-bold text-gray-700">Customer Email</label>
                      <input type="email" id="customerEmail" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="driverName" className="mb-2 block text-sm font-bold text-gray-700">Driver Name</label>
                      <input type="text" id="driverName" name="driverName" value={formData.driverName} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="driverPhone" className="mb-2 block text-sm font-bold text-gray-700">Driver Phone Number</label>
                      <input type="tel" id="driverPhone" name="driverPhone" value={formData.driverPhone} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
              </div>
          </div>
          
          <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center text-black">Vehicle Details & Service History</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                      <label htmlFor="vin" className="mb-2 block text-sm font-bold text-gray-700">VIN</label>
                      <input type="text" id="vin" name="vin" value={formData.vin} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3" required/>
                  </div>
                  <div>
                      <label htmlFor="licensePlate" className="mb-2 block text-sm font-bold text-gray-700">License Plate Number</label>
                      <input type="text" id="licensePlate" name="licensePlate" value={formData.licensePlate} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="carType" className="mb-2 block text-sm font-bold text-gray-700">Car Type</label>
                      <input type="text" id="carType" name="carType" value={formData.carType} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3" required/>
                  </div>
                  <div>
                      <label htmlFor="pdiDate" className="mb-2 block text-sm font-bold text-gray-700">PDI Date</label>
                      <input type="date" id="pdiDate" name="pdiDate" value={formData.pdiDate} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div>
                      <label htmlFor="warrantyYears" className="mb-2 block text-sm font-bold text-gray-700">Warranty (years, extendable)</label>
                      <input type="number" id="warrantyYears" name="warrantyYears" value={formData.warrantyYears} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="warrantyStartDate" className="mb-2 block text-sm font-bold text-gray-700">Warranty Start Date</label>
                      <input type="date" id="warrantyStartDate" name="warrantyStartDate" value={formData.warrantyStartDate} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
                  <div>
                      <label htmlFor="warrantyEndDate" className="mb-2 block text-sm font-bold text-gray-700">Warranty End Date</label>
                      <input type="date" id="warrantyEndDate" name="warrantyEndDate" value={formData.warrantyEndDate} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
                  </div>
              </div>
              <div>
                  <label htmlFor="servicePackageYears" className="mb-2 block text-sm font-bold text-gray-700">Service Package (years, extendable)</label>
                  <input type="number" id="servicePackageYears" name="servicePackageYears" value={formData.servicePackageYears} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
              </div>
              <div>
                  <label htmlFor="complaintNotes" className="mb-2 block text-sm font-bold text-gray-700">Complaint Notes</label>
                  <textarea id="complaintNotes" name="complaintNotes" value={formData.complaintNotes} onChange={handleChange} rows="4" className="w-full rounded-lg border border-gray-300 p-3"></textarea>
              </div>
              <div>
                  <label htmlFor="backorderedParts" className="mb-2 block text-sm font-bold text-gray-700">Backordered Parts</label>
                  <input type="text" id="backorderedParts" name="backorderedParts" value={formData.backorderedParts} onChange={handleChange} className="w-full rounded-lg border border-gray-300 p-3"/>
              </div>
          </div>

          <div className="border-t border-gray-300 pt-6">
            <button type="submit" disabled={isLoading} className="w-full rounded-lg bg-porscheRed py-4 text-lg font-bold uppercase tracking-wider text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-gray-500">
              {isLoading ? "Menyimpan..." : "Save Data"}
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-gray-100 p-8 rounded-lg shadow-inner text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Kendaraan Ditemukan!</h2>
          <p className="text-lg text-gray-700 mb-2">
            VIN **{existingCarData.vin}** milik **{existingCarData.customerName}** ({existingCarData.carType}) sudah terdaftar.
          </p>
          <p className="text-gray-500">
            Anda dapat menambahkannya ke daftar servis dengan mengklik tombol di bawah.
          </p>
          <button
            onClick={() => alert(`Menambahkan mobil dengan VIN ${existingCarData.vin} ke daftar servis!`)}
            className="mt-6 rounded-lg bg-blue-600 px-8 py-3 text-white font-bold uppercase transition hover:bg-blue-700"
          >
            Add to Service List
          </button>
        </div>
      )}
    </div>
  );
}