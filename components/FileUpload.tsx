import React, { useRef } from 'react';

interface FileUploadProps {
  label: string;
  onFileChange: (file: File | null) => void;
  previewUrl?: string | null;
  required?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ label, onFileChange, previewUrl, required = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onFileChange(file);
    if(event.target) {
        event.target.value = ''; // Allow re-uploading the same file
    }
  };
  
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const uniqueId = `file-upload-${label.replace(/\s+/g, '-')}`;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div 
        className="mt-1 flex justify-center items-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-500 relative min-h-[150px]"
        onClick={handleClick}
        title={previewUrl ? 'Nhấp để thay đổi ảnh' : 'Nhấp để tải ảnh lên'}
      >
        <input ref={fileInputRef} id={uniqueId} name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
        
        {previewUrl ? (
          <div className="text-center">
            <img src={previewUrl} alt="Xem trước" className="max-h-32 mx-auto rounded-md shadow-sm" />
             <p className="mt-2 text-xs text-gray-500">Nhấp để thay đổi</p>
          </div>
        ) : (
          <div className="space-y-1 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l10 10m0 0v12m0-12h-8a2 2 0 01-2-2V8h10z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex text-sm text-gray-600">
              <p className="pl-1">Nhấp để tải ảnh lên</p>
            </div>
            <p className="text-xs text-gray-500">PNG, JPG, WEBP tối đa 10MB</p>
          </div>
        )}
      </div>
    </div>
  );
};