"use client";

import { useState } from 'react';
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import EbookDocument from './EbookDocument';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface Chapter {
  title: string;
  content: string;
}

export default function EbookCreator() {
  const [title, setTitle] = useState('My Awesome Ebook');
  const [author, setAuthor] = useState('AI Agent');
  const [chapters, setChapters] = useState<Chapter[]>([
    { title: 'Chapter 1', content: 'This is the content of the first chapter.' },
    { title: 'Chapter 2', content: 'This is the content of the second chapter.' },
  ]);
  const [ready, setReady] = useState(false);

  // Debounce ready state to avoid flashing PDF viewer
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const addChapter = () => {
    setChapters([...chapters, { title: `Chapter ${chapters.length + 1}`, content: '' }]);
  };

  const handleChapterChange = (index: number, field: 'title' | 'content', value: string) => {
    const newChapters = [...chapters];
    newChapters[index][field] = value;
    setChapters(newChapters);
  };

  const saveToLibrary = () => {
    const libraryItems = JSON.parse(localStorage.getItem('digitalProductLibrary') || '[]');
    const newItem = {
      id: Date.now(),
      title,
      type: 'Ebook',
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('digitalProductLibrary', JSON.stringify([newItem, ...libraryItems]));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <h2 className="text-2xl font-bold mb-4">Ebook Content</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>

        <h3 className="text-xl font-semibold mb-2">Chapters</h3>
        {chapters.map((chapter, index) => (
          <div key={index} className="mb-4 p-4 border rounded-md">
            <input
              type="text"
              value={chapter.title}
              onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm font-semibold"
            />
            <textarea
              value={chapter.content}
              onChange={(e) => handleChapterChange(index, 'content', e.target.value)}
              rows={5}
              className="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
        ))}
        <Button onClick={addChapter} variant="secondary">Add Chapter</Button>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold mb-4">Preview & Download</h2>
        {ready ? (
          <>
            <PDFViewer width="100%" height="500px">
              <EbookDocument title={title} author={author} chapters={chapters} />
            </PDFViewer>
            <div className="mt-4 text-center">
              <div onClick={saveToLibrary}>
                <PDFDownloadLink
                  document={<EbookDocument title={title} author={author} chapters={chapters} />}
                  fileName={`${title.replace(/\s/g, '_')}.pdf`}
                >
                  {({ loading }) => (
                    <Button>{loading ? 'Generating PDF...' : 'Download PDF'}</Button>
                  )}
                </PDFDownloadLink>
              </div>
            </div>
          </>
        ) : (
          <p>Loading Preview...</p>
        )}
      </Card>
    </div>
  );
}

// Need to add this to avoid SSR issues with @react-pdf/renderer
import { useEffect } from 'react';

