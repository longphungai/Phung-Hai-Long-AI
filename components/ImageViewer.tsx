
import React from 'react';

interface ImageViewerProps {
  generatedImage: string | null;
  isLoading: boolean;
  onDownload: () => void;
}

const LoadingState: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-lg p-8 text-center">
        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg font-semibold text-gray-700">Đang tạo hình ảnh của bạn...</p>
        <p className="text-sm text-gray-500">Quá trình này có thể mất một chút thời gian. AI đang làm việc.</p>
    </div>
);

const PlaceholderState: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l10 10m0 0v12m0-12h-8a2 2 0 01-2-2V8h10z" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">Hình ảnh của bạn sẽ xuất hiện ở đây</h3>
        <p className="mt-1 text-sm text-gray-500">Điều chỉnh cài đặt bên trái và nhấp 'Tạo ảnh'.</p>
    </div>
);


export const ImageViewer: React.FC<ImageViewerProps> = ({ generatedImage, isLoading, onDownload }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md sticky top-8">
        <div className="aspect-[3/4] w-full relative">
            {isLoading ? (
                <LoadingState />
            ) : generatedImage ? (
                <img src={generatedImage} alt="Generated fashion" className="w-full h-full object-contain rounded-lg"/>
            ) : (
                <PlaceholderState />
            )}
        </div>
        {generatedImage && !isLoading && (
            <div className="mt-4">
                 <button 
                    onClick={onDownload}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                    Tải xuống kết quả
                </button>
            </div>
        )}
    </div>
  );
};
