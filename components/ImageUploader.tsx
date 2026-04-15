import React, { useState, useCallback, ChangeEvent } from 'react';
import { ImageData } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (imageData: ImageData) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        const [header, base64Data] = result.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] || 'application/octet-stream';
        onImageUpload({ base64: base64Data, mimeType });
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">1. Tải Ảnh Lên</h2>
      <div className="relative border-2 border-dashed border-gray-600 rounded-xl p-4 text-center cursor-pointer hover:border-purple-400 transition-colors duration-300 group">
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="Tải lên hình ảnh"
        />
        {preview ? (
          <img src={preview} alt="Xem trước ảnh" className="mx-auto max-h-64 rounded-lg object-contain" />
        ) : (
          <div className="flex flex-col items-center justify-center py-10">
            <PhotoIcon className="h-12 w-12 text-gray-500 group-hover:text-purple-400 transition-colors" />
            <p className="mt-2 text-gray-400">
              <span className="font-semibold text-purple-400">Nhấn để tải lên</span> hoặc kéo và thả
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
          </div>
        )}
      </div>
      {preview && (
        <button 
          onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
        >
          <UploadIcon className="h-5 w-5" />
          Chọn ảnh khác
        </button>
      )}
    </div>
  );
};
