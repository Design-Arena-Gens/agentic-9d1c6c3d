export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome to the Autonomous Research Agent</h1>
      <p className="text-lg text-gray-600 mb-8">
        Your AI-powered assistant for discovering market trends and creating digital products.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">1. Research Trends</h2>
          <p className="text-gray-600">
            Analyze real-time data from top marketplaces to identify high-potential product opportunities.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">2. Create Products</h2>
          <p className="text-gray-600">
            Generate digital products like ebooks, journals, and more with our AI-powered creation tools.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-2">3. Launch & Grow</h2>
          <p className="text-gray-600">
            Download your high-quality digital products and start selling.
          </p>
        </div>
      </div>
    </div>
  );
}