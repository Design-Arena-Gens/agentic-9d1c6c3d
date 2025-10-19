"use client";

import { useState } from 'react';
import { Book, BookOpen } from 'lucide-react';
import EbookCreator from '@/components/EbookCreator';
// import JournalCreator from '@/components/JournalCreator'; // This will be created next

export default function CreatePage() {
  const [productType, setProductType] = useState<'ebook' | 'journal' | null>(null);

  const renderCreator = () => {
    switch (productType) {
      case 'ebook':
        return <EbookCreator />;
      // case 'journal':
      //   return <JournalCreator />;
      default:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Select a product to create</h2>
            <p className="text-gray-600 mb-8">Choose a digital product type to start the creation process.</p>
            <div className="flex justify-center gap-8">
              <button
                onClick={() => setProductType('ebook')}
                className="flex flex-col items-center p-8 border rounded-lg hover:bg-gray-100 hover:shadow-md transition-all"
              >
                <Book className="w-12 h-12 mb-4 text-blue-600" />
                <span className="text-lg font-semibold">Ebook</span>
              </button>
              <button
                // onClick={() => setProductType('journal')} // Will be enabled later
                disabled
                className="flex flex-col items-center p-8 border rounded-lg hover:bg-gray-100 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <BookOpen className="w-12 h-12 mb-4 text-purple-600" />
                <span className="text-lg font-semibold">Journal (Coming Soon)</span>
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-center">Create a New Digital Product</h1>
      {renderCreator()}
    </div>
  );
}