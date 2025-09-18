import React from 'react';
import { Mode, Quality, ImageState } from '../types';
import { FileUpload } from './FileUpload';
import { Button } from './Button';

interface ControlPanelProps {
  mode: Mode;
  setMode: (mode: Mode) => void;
  images: ImageState;
  handleSingleImageUpload: (type: 'model' | 'background', file: File | null) => void;
  handleProductImageUpload: (files: FileList | null) => void;
  handleRemoveProductImage: (index: number) => void;
  userPrompt: string;
  setUserPrompt: (prompt: string) => void;
  bgPrompt: string;
  setBgPrompt: (prompt: string) => void;
  quality: Quality;
  setQuality: (quality: Quality) => void;
  onGenerate: () => void;
  isLoading: boolean;
  error: string | null;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  setMode,
  images,
  handleSingleImageUpload,
  handleProductImageUpload,
  handleRemoveProductImage,
  userPrompt,
  setUserPrompt,
  bgPrompt,
  setBgPrompt,
  quality,
  setQuality,
  onGenerate,
  isLoading,
  error,
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Chế độ</label>
        <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode(Mode.CREATE_IMAGE)}
              className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                mode === Mode.CREATE_IMAGE
                  ? 'bg-blue-600 text-white shadow-sm focus:ring-blue-500'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-indigo-500'
              }`}
            >
              Tạo ảnh mới
            </button>
            <button
              onClick={() => setMode(Mode.EDIT_IMAGE)}
              className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                mode === Mode.EDIT_IMAGE
                  ? 'bg-orange-500 text-white shadow-sm focus:ring-orange-400'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-indigo-500'
              }`}
            >
              Ghép ảnh
            </button>
        </div>
      </div>

      {mode === Mode.EDIT_IMAGE && (
        <>
          <FileUpload 
            label="Tải lên ảnh người mẫu" 
            onFileChange={(file) => handleSingleImageUpload('model', file)} 
            previewUrl={images.model?.base64}
            required 
          />
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Tải lên ảnh sản phẩm (tối đa 4)</label>
            <div className="space-y-2">
              {images.products.map((image, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded-md border">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <img src={image.base64} alt={image.file.name} className="w-12 h-12 object-cover rounded-md flex-shrink-0" />
                    <p className="text-sm text-gray-800 truncate" title={image.file.name}>{image.file.name}</p>
                  </div>
                  <button 
                    onClick={() => handleRemoveProductImage(index)} 
                    className="ml-2 text-red-600 hover:text-red-800 text-2xl font-bold leading-none flex-shrink-0"
                    aria-label={`Xóa ${image.file.name}`}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
            {images.products.length < 4 && (
              <label 
                htmlFor="product-upload" 
                className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-500"
              >
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l10 10m0 0v12m0-12h-8a2 2 0 01-2-2V8h10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <p className="pl-1">Nhấp để tải ảnh lên</p>
                    <input 
                      id="product-upload" 
                      name="product-upload" 
                      type="file" 
                      className="sr-only" 
                      onChange={(e) => handleProductImageUpload(e.target.files)} 
                      accept="image/png, image/jpeg, image/webp" 
                      multiple 
                    />
                  </div>
                   <p className="text-xs text-gray-500">PNG, JPG, WEBP tối đa 10MB</p>
                </div>
              </label>
            )}
          </div>

          <FileUpload 
            label="Tải lên ảnh nền (Tùy chọn)" 
            onFileChange={(file) => handleSingleImageUpload('background', file)}
            previewUrl={images.background?.base64}
           />
        </>
      )}

      <div className="space-y-2">
        <label htmlFor="user-prompt" className="block text-sm font-medium text-gray-700">Mô tả phong cách/diện mạo mong muốn</label>
        <textarea
          id="user-prompt"
          rows={3}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
          placeholder="Ví dụ: Ánh sáng studio, nền trắng, váy lụa, bóng đổ mềm"
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="bg-prompt" className="block text-sm font-medium text-gray-700">
            {images.background ? "Ghi chú để tích hợp nền" : "Mô tả nền (nếu không có ảnh)"}
        </label>
        <textarea
          id="bg-prompt"
          rows={3}
          className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-900"
          placeholder="Ví dụ: Phố cổ ban ngày, sàn diễn thời trang cao cấp"
          value={bgPrompt}
          onChange={(e) => setBgPrompt(e.target.value)}
        />
      </div>
      
       <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Chất lượng hình ảnh</label>
        <div className="grid grid-cols-3 gap-2">
            {(Object.values(Quality) as Quality[]).map((q) => (
              <button
                key={q}
                onClick={() => setQuality(q)}
                className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                  quality === q
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {q}
              </button>
            ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Lỗi: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <div className="pt-2">
        <Button onClick={onGenerate} isLoading={isLoading} disabled={isLoading}>
          {mode === Mode.CREATE_IMAGE ? 'Tạo ảnh' : 'Ghép ảnh'}
        </Button>
      </div>
    </div>
  );
};