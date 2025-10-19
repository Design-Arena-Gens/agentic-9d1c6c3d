import { NextResponse } from 'next/server';

export async function GET() {
  const mockData = [
    {
      id: 1,
      platform: 'Amazon',
      product: 'Minimalist Digital Planner',
      searchVolume: 15000,
      competition: 250,
      avgRating: 4.8,
      salesVelocity: 120,
      keywords: ['digital planner', 'goodnotes planner', 'ipad planner'],
    },
    {
      id: 2,
      platform: 'Etsy',
      product: 'Watercolor Procreate Brushes',
      searchVolume: 8000,
      competition: 150,
      avgRating: 4.9,
      salesVelocity: 80,
      keywords: ['procreate brushes', 'watercolor brushes', 'digital art'],
    },
    {
      id: 3,
      platform: 'Amazon',
      product: 'Self-Care Journal Prompts',
      searchVolume: 12000,
      competition: 100,
      avgRating: 4.7,
      salesVelocity: 95,
      keywords: ['journal prompts', 'self-care journal', 'printable journal'],
    },
    {
      id: 4,
      platform: 'Etsy',
      product: 'Notion Template for Students',
      searchVolume: 25000,
      competition: 500,
      avgRating: 4.9,
      salesVelocity: 200,
      keywords: ['notion template', 'student planner', 'aesthetic notion'],
    },
    {
        id: 5,
        platform: 'Amazon',
        product: 'Printable Coloring Pages for Kids',
        searchVolume: 18000,
        competition: 300,
        avgRating: 4.6,
        salesVelocity: 150,
        keywords: ['coloring pages', 'kids activities', 'printable art'],
    },
    {
        id: 6,
        platform: 'Etsy',
        product: 'Customizable Wedding Invitation Template',
        searchVolume: 22000,
        competition: 800,
        avgRating: 4.9,
        salesVelocity: 180,
        keywords: ['wedding invitation', 'editable template', 'modern wedding'],
    },
  ];

  return NextResponse.json(mockData);
}
