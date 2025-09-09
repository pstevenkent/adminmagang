import React, { useState, useEffect } from "react";

export default function ImageUpload({ onFilesChange, initialPreviews = [], multiple = false }) {
  const [previews, setPreviews] = useState(initialPreviews);
  const [fileList, setFileList] = useState([]);

  useEffect(() => {
    onFilesChange(fileList);
  }, [fileList, onFilesChange]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFileList(multiple ? files : [files[0]]);
    
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPreviews(multiple ? newPreviews : [newPreviews[0]]);
  };

  const handleRemoveImage = (indexToRemove) => {
    setFileList(prev => prev.filter((_, index) => index !== indexToRemove));
    setPreviews(prev => prev.filter((_, index) => index !== indexToRemove));
  };
  
  return (
    <div className="space-y-4">
      <input
        type="file"
        multiple={multiple}
        accept="image/*"
        onChange={handleFileChange}
        className="block w-full text-sm text-black file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-porscheGray-light file:text-porscheBlack hover:file:bg-gray-200"
      />
      {previews.length > 0 && (
        <div className={`grid gap-4 ${multiple ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4' : 'grid-cols-1'}`}>
          {previews.map((src, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden border border-gray-300 aspect-video">
              <img src={src} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs leading-none transition hover:bg-red-700"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}