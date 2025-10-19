"use client";

import { useEffect, useState } from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Search, Star, BarChart2, Users } from 'lucide-react';

interface ProductOpportunity {
  id: number;
  platform: string;
  product: string;
  searchVolume: number;
  competition: number;
  avgRating: number;
  salesVelocity: number;
  keywords: string[];
}

export default function ResearchPage() {
  const [opportunities, setOpportunities] = useState<ProductOpportunity[]>([]);
  const [filteredOpportunities, setFilteredOpportunities] = useState<ProductOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchVolume, setSearchVolume] = useState(10000);
  const [competition, setCompetition] = useState(500);
  const [sortBy, setSortBy] = useState('searchVolume');

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/research');
        const data = await res.json();
        setOpportunities(data);
        setFilteredOpportunities(data);
      } catch (error) {
        console.error('Failed to fetch research data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const applyFilters = () => {
    const filtered = opportunities
      .filter(op => op.searchVolume >= searchVolume && op.competition <= competition);

    filtered.sort((a, b) => {
        if (sortBy === 'searchVolume') return b.searchVolume - a.searchVolume;
        if (sortBy === 'competition') return a.competition - b.competition;
        if (sortBy === 'salesVelocity') return b.salesVelocity - a.salesVelocity;
        return 0;
    });
    
    setFilteredOpportunities(filtered);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Market Research</h1>
      <p className="text-lg text-gray-600 mb-8">
        Analyze market data to find your next winning product.
      </p>

      <Card className="mb-8">
        <CardHeader>
            <h2 className="text-xl font-semibold">Opportunity Filters</h2>
        </CardHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Min. Search Volume</label>
            <input 
              type="number"
              value={searchVolume}
              onChange={(e) => setSearchVolume(Number(e.target.value))}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Max. Competition</label>
            <input 
              type="number"
              value={competition}
              onChange={(e) => setCompetition(Number(e.target.value))}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            />
          </div>
          <Select label="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="searchVolume">Search Volume</option>
            <option value="competition">Competition (Lowest)</option>
            <option value="salesVelocity">Sales Velocity</option>
          </Select>
          <div className="flex items-end">
            <Button onClick={applyFilters} className="w-full">
              <Search className="w-5 h-5 mr-2" />
              Find Opportunities
            </Button>
          </div>
        </div>
      </Card>

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map(op => (
            <Card key={op.id}>
                <CardHeader>
                    <h3 className="text-lg font-bold">{op.product}</h3>
                    <p className="text-sm text-gray-500">{op.platform}</p>
                </CardHeader>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold flex items-center"><BarChart2 className="w-4 h-4 mr-2 text-blue-500"/>Search Volume</span>
                  <span>{op.searchVolume.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold flex items-center"><Users className="w-4 h-4 mr-2 text-red-500"/>Competition</span>
                  <span>{op.competition} listings</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold flex items-center"><Star className="w-4 h-4 mr-2 text-yellow-500"/>Avg. Rating</span>
                  <span>{op.avgRating}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}