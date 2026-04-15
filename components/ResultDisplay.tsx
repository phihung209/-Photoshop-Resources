import React from 'react';
import { ImageData } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';

interface ResultDisplayProps {
  originalImage: ImageData | null;
  generatedImage: string | null;
  isLoading: boolean;
}

const ImagePlaceholder: React.FC<{ title: string }> = ({ title }) => (
  <div className="w-full aspect-square bg-gray-800 rounded-2xl flex flex-col items-center justify-center p-4 text-center shadow-inner">
    <PhotoIcon className="h-16 w-16 text-gray-600 mb-4" />
    <h3 className="text-lg font-semibold text-gray-400">{title}</h3>
    <p className="text-sm text-gray-500">
      {title === 'Ảnh Gốc'
        ? 'Tải lên một ảnh để bắt đầu'
        : 'Kết quả sẽ xuất hiện ở đây'}
    </p>
  </div>
);

const LoadingSkeleton: React.FC = () => (
  <div className="w-full aspect-square bg-gray-800 rounded-2xl p-4 animate-pulse flex flex-col items-center justify-center">
    <div className="w-2/3 h-8 bg-gray-700 rounded-lg mb-4"></div>
    <div className="w-full h-full bg-gray-700 rounded-lg"></div>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  originalImage,
  generatedImage,
  isLoading,
}) => {
  // --- Hàm nâng size ảnh gấp 3 và tải xuống ---
  const handleDownloadUpscaled = async () => {
    if (!generatedImage) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = generatedImage;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Không thể tải ảnh'));
    });

    // Gấp 3 lần kích thước gốc
    const scale = 3;
    const canvas = document.createElement('canvas');
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    // @ts-ignore
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const upscaledDataUrl = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.href = upscaledDataUrl;
    link.download = 'anh_da_chinh_sua_3x.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">3. Kết Quả</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {originalImage ? (
          <div className="space-y-2">
            <h3 className="text-center font-medium text-gray-400">Ảnh Gốc</h3>
            <img
              src={`data:${originalImage.mimeType};base64,${originalImage.base64}`}
              alt="Original"
              className="w-full h-auto object-contain rounded-lg aspect-square"
            />
          </div>
        ) : (
          <ImagePlaceholder title="Ảnh Gốc" />
        )}

        {isLoading ? (
          <div className="space-y-2">
            <h3 className="text-center font-medium text-gray-400">
              Ảnh Đã Chỉnh Sửa
            </h3>
            <LoadingSkeleton />
          </div>
        ) : generatedImage ? (
          <div className="space-y-3">
            <h3 className="text-center font-medium text-gray-400">
              Ảnh Đã Chỉnh Sửa
            </h3>
            <img
              src={generatedImage}
              alt="Generated"
              className="w-full h-auto object-contain rounded-lg aspect-square"
            />

            {/* Nút nâng size và tải xuống */}
            <button
              onClick={handleDownloadUpscaled}
              className="mt-1 w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
            >
              Nâng Size ảnh lên 4K và tải xuống
            </button>
          </div>
        ) : (
          <ImagePlaceholder title="Ảnh Đã Chỉnh Sửa" />
        )}
      </div>
    </div>
  );
};
