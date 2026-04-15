import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { PromptInput } from './components/PromptInput';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { editImageWithPrompt } from './services/geminiService';
import { ImageData } from './types';

function App() {
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageData: ImageData) => {
    setOriginalImage(imageData);
    setGeneratedImage(null);
    setError(null);
  };

  const handleSubmit = useCallback(async () => {
    if (!prompt || !originalImage) {
      setError('Vui lòng tải lên một hình ảnh và nhập yêu cầu chỉnh sửa.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const newImageBase64 = await editImageWithPrompt(prompt, originalImage);
      setGeneratedImage(`data:image/png;base64,${newImageBase64}`);
    } catch (err) {
      setError('Không thể tạo ảnh. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, originalImage]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-full mb-4">
            <SparklesIcon className="h-6 w-6 text-purple-400" />
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Xử Lý Ảnh Nhanh
            </h1>
          </div>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Chỉnh sửa ảnh của bạn bằng sức mạnh của AI. Tải ảnh lên, mô tả thay đổi bạn muốn, và xem điều kỳ diệu xảy ra.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="w-full space-y-6">
            <ImageUploader onImageUpload={handleImageUpload} />
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              isReady={!!originalImage}
            />
             {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}
          </div>
          <div className="w-full">
            <ResultDisplay
              originalImage={originalImage}
              generatedImage={generatedImage}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Cung cấp bởi Gemini 2.5 Flash Image</p>
      </footer>
    </div>
  );
}

export default App;
