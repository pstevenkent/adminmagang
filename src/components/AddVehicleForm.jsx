import React, { useState, useEffect, useRef } from "react";
import ImageUpload from "./ImageUpload";
import { PinataSDK } from "pinata";

export const pinataConfig = new PinataSDK({
  pinataJwt: `${import.meta.env.VITE_JWT}`,
  pinataGateway: `${import.meta.env.VITE_CLOUD}`,
});

export default function AddVehicleForm({ initialData, onSave }) {
  const isEditMode = Boolean(initialData);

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

  const imageUploadKey = useRef(0);

  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData({
        ...initialFormState,
        ...initialData,
        customerNameUpdateDate: initialData.customerNameUpdateDate?.split("T")[0] || "",
        pdiDate: initialData.pdiDate?.split("T")[0] || "",
        warrantyStartDate: initialData.warrantyStartDate?.split("T")[0] || "",
        warrantyEndDate: initialData.warrantyEndDate?.split("T")[0] || "",
      });
    }
  }, [initialData, isEditMode]);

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

      const url = isEditMode ? `http://localhost:8080/api/v1/vehicles/${initialData.id}` : "http://localhost:8080/api/v1/vehicles";
      const method = isEditMode ? "PATCH" : "POST";
      
      const response = await fetch(url, { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(finalCarData) 
      });

      const result = await response.json();
      if (!response.ok || result.status !== "success") {
        throw new Error(result.message || `Gagal ${isEditMode ? "memperbarui" : "menambahkan"} data kendaraan.`);
      }

      setMessage(`Sukses! Data kendaraan berhasil ${isEditMode ? "diperbarui" : "ditambahkan"}.`);
      if (!isEditMode) {
        setFormData(initialFormState);
        setImageFiles([]);
        imageUploadKey.current += 1;
      }
      if (onSave) onSave();
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="font-porsche text-porscheBlack">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold uppercase tracking-wider sm:text-4xl">{isEditMode ? "Edit Vehicle Data" : "Add New Vehicle Data"}</h1>
        <p className="mt-2 text-lg text-porscheGray-dark">{isEditMode ? `Mengedit data untuk VIN ${initialData.vin}` : "Isi detail untuk data kendaraan baru."}</p>
      </header>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="space-y-3 rounded-lg border border-porscheGray p-4">
            <h2 className="text-xl font-bold">Vehicle Photos</h2>
            <ImageUpload 
                key={imageUploadKey.current} 
                onFilesChange={handleFilesChange} 
                initialPreviews={isEditMode ? formData.carPhotos : []} 
                multiple={true} 
            />
        </div>
        
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-porscheBlack">Customer & Driver Information</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="customerName" className="mb-2 block text-sm font-bold text-porscheGray-dark">Customer Name</label>
                    <input type="text" id="customerName" name="customerName" value={formData.customerName} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3" required/>
                </div>
                <div>
                    <label htmlFor="customerNameUpdateDate" className="mb-2 block text-sm font-bold text-porscheGray-dark">Last Ownership Change Date (Optional)</label>
                    <input type="date" id="customerNameUpdateDate" name="customerNameUpdateDate" value={formData.customerNameUpdateDate} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="customerPhone" className="mb-2 block text-sm font-bold text-porscheGray-dark">Customer Phone Number</label>
                    <input type="tel" id="customerPhone" name="customerPhone" value={formData.customerPhone} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="customerEmail" className="mb-2 block text-sm font-bold text-porscheGray-dark">Customer Email</label>
                    <input type="email" id="customerEmail" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="driverName" className="mb-2 block text-sm font-bold text-porscheGray-dark">Driver Name</label>
                    <input type="text" id="driverName" name="driverName" value={formData.driverName} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="driverPhone" className="mb-2 block text-sm font-bold text-porscheGray-dark">Driver Phone Number</label>
                    <input type="tel" id="driverPhone" name="driverPhone" value={formData.driverPhone} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
            </div>
        </div>
        
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-porscheBlack">Vehicle Details & Service History</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <label htmlFor="vin" className="mb-2 block text-sm font-bold text-porscheGray-dark">VIN</label>
                    <input type="text" id="vin" name="vin" value={formData.vin} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3" required/>
                </div>
                <div>
                    <label htmlFor="licensePlate" className="mb-2 block text-sm font-bold text-porscheGray-dark">License Plate Number</label>
                    <input type="text" id="licensePlate" name="licensePlate" value={formData.licensePlate} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="carType" className="mb-2 block text-sm font-bold text-porscheGray-dark">Car Type</label>
                    <input type="text" id="carType" name="carType" value={formData.carType} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3" required/>
                </div>
                <div>
                    <label htmlFor="pdiDate" className="mb-2 block text-sm font-bold text-porscheGray-dark">PDI Date</label>
                    <input type="date" id="pdiDate" name="pdiDate" value={formData.pdiDate} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                    <label htmlFor="warrantyYears" className="mb-2 block text-sm font-bold text-porscheGray-dark">Warranty (years, extendable)</label>
                    <input type="number" id="warrantyYears" name="warrantyYears" value={formData.warrantyYears} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="warrantyStartDate" className="mb-2 block text-sm font-bold text-porscheGray-dark">Warranty Start Date</label>
                    <input type="date" id="warrantyStartDate" name="warrantyStartDate" value={formData.warrantyStartDate} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
                <div>
                    <label htmlFor="warrantyEndDate" className="mb-2 block text-sm font-bold text-porscheGray-dark">Warranty End Date</label>
                    <input type="date" id="warrantyEndDate" name="warrantyEndDate" value={formData.warrantyEndDate} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
                </div>
            </div>
            <div>
                <label htmlFor="servicePackageYears" className="mb-2 block text-sm font-bold text-porscheGray-dark">Service Package (years, extendable)</label>
                <input type="number" id="servicePackageYears" name="servicePackageYears" value={formData.servicePackageYears} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
            </div>
            <div>
                <label htmlFor="complaintNotes" className="mb-2 block text-sm font-bold text-porscheGray-dark">Complaint Notes</label>
                <textarea id="complaintNotes" name="complaintNotes" value={formData.complaintNotes} onChange={handleChange} rows="4" className="w-full rounded-lg border border-porscheGray p-3"></textarea>
            </div>
            <div>
                <label htmlFor="backorderedParts" className="mb-2 block text-sm font-bold text-porscheGray-dark">Backordered Parts</label>
                <input type="text" id="backorderedParts" name="backorderedParts" value={formData.backorderedParts} onChange={handleChange} className="w-full rounded-lg border border-porscheGray p-3"/>
            </div>
        </div>

        <div className="border-t border-porscheGray pt-6">
          <button type="submit" disabled={isLoading} className="w-full rounded-lg bg-porscheRed py-4 text-lg font-bold uppercase tracking-wider text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-gray-500">
            {isLoading ? "Menyimpan..." : isEditMode ? "Update Data" : "Save Data"}
          </button>
          {message && (<p className={`mt-4 text-center text-sm font-bold ${message.startsWith("Error") ? "text-red-500" : "text-green-500"}`}>{message}</p>)}
        </div>
      </form>
    </div>
  );
}