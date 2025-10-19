"use client";

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Book, Trash2 } from 'lucide-react';

interface LibraryItem {
  id: number;
  title: string;
  type: string;
  createdAt: string;
}

export default function LibraryPage() {
  const [libraryItems, setLibraryItems] = useState<LibraryItem[]>([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('digitalProductLibrary') || '[]');
    setLibraryItems(items);
  }, []);

  const deleteItem = (id: number) => {
    const updatedItems = libraryItems.filter(item => item.id !== id);
    setLibraryItems(updatedItems);
    localStorage.setItem('digitalProductLibrary', JSON.stringify(updatedItems));
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Your Product Library</h1>
      <p className="text-lg text-gray-600 mb-8">
        Here are the digital products you&apos;ve created.
      </p>
      
      {libraryItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {libraryItems.map(item => (
            <Card key={item.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                    <div className="flex items-center mb-4">
                        <Book className="w-8 h-8 mr-3 text-blue-600" />
                        <div>
                            <h2 className="text-xl font-semibold">{item.title}</h2>
                            <p className="text-sm text-gray-500">{item.type}</p>
                        </div>
                    </div>
                    <button onClick={() => deleteItem(item.id)} className="text-gray-400 hover:text-red-500">
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
                <p className="text-sm text-gray-500">
                  Created on: {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold text-gray-700">Your library is empty</h2>
            <p className="text-gray-500 mt-2">Go to the &quot;Create&quot; page to start generating digital products.</p>
        </div>
      )}
    </div>
  );
}