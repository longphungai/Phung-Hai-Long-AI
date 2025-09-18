import React, { useState, useCallback } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { ImageViewer } from './components/ImageViewer';
import { Header } from './components/Header';
import { Mode, Quality, ImageState } from './types';
import { generateFashionImage, editFashionImage } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<Mode>(Mode.CREATE_IMAGE);
  const [images, setImages] = useState<ImageState>({
    model: null,
    products: [],
    background: null,
  });
  const [userPrompt, setUserPrompt] = useState('');
  const [bgPrompt, setBgPrompt] = useState('');
  const [quality, setQuality] = useState<Quality>(Quality.HD);
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSingleImageUpload = useCallback((type: 'model' | 'background', file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => ({ ...prev, [type]: { file, base64: reader.result as string } }));
      };
      reader.readAsDataURL(file);
    } else {
      setImages(prev => ({ ...prev, [type]: null }));
    }
  }, []);

  const handleProductImageUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    const filesToProcess = Array.from(files).slice(0, 4 - images.products.length);
    if (filesToProcess.length === 0) return;

    const readAsDataURL = (file: File): Promise<{ file: File, base64: string }> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve({ file, base64: reader.result as string });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    };

    Promise.all(filesToProcess.map(readAsDataURL)).then(newImages => {
      setImages(prev => ({ ...prev, products: [...prev.products, ...newImages] }));
    });
  }, [images.products.length]);

  const handleRemoveProductImage = useCallback((indexToRemove: number) => {
    setImages(prev => ({
      ...prev,
      products: prev.products.filter((_, index) => index !== indexToRemove),
    }));
  }, []);


  const handleGenerate = async () => {
    setError(null);

    if (mode === Mode.EDIT_IMAGE && !images.model) {
      setError('Cần có ảnh người mẫu cho Chế độ chỉnh sửa.');
      return;
    }
    
    setIsLoading(true);
    setGeneratedImage(null);

    try {
      let resultImage: string | null = null;
      if (mode === Mode.CREATE_IMAGE) {
        resultImage = await generateFashionImage(userPrompt, bgPrompt, quality);
      } else {
        resultImage = await editFashionImage(images, userPrompt, bgPrompt, quality);
      }
      setGeneratedImage(resultImage);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Đã xảy ra một lỗi không xác định.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `fashion-composer-result.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ControlPanel
              mode={mode}
              setMode={setMode}
              images={images}
              handleSingleImageUpload={handleSingleImageUpload}
              handleProductImageUpload={handleProductImageUpload}
              handleRemoveProductImage={handleRemoveProductImage}
              userPrompt={userPrompt}
              setUserPrompt={setUserPrompt}
              bgPrompt={bgPrompt}
              setBgPrompt={setBgPrompt}
              quality={quality}
              setQuality={setQuality}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              error={error}
            />
          </div>
          <div className="lg:col-span-8">
            <ImageViewer
              generatedImage={generatedImage}
              isLoading={isLoading}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
