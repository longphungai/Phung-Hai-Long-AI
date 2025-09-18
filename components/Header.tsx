
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Trình Tạo Ảnh Thời Trang</h1>
        <p className="text-sm text-gray-500 mt-1">Trợ lý AI để tạo và chỉnh sửa hình ảnh thời trang.</p>
      </div>
    </header>
  );
};
