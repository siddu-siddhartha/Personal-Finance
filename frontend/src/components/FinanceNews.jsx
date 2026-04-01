import { useState, useEffect } from 'react';

const NEWSAPI_KEY = import.meta.env.VITE_NEWSAPI_KEY || '';

export default function FinanceNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    if (!NEWSAPI_KEY) {
      setError('NewsAPI key not configured. Please add VITE_NEWSAPI_KEY to your .env file');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=finance+investing+market&sortBy=publishedAt&language=en&pageSize=6&apiKey=${NEWSAPI_KEY}`
      );

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      setNews(data.articles || []);
      setError('');
    } catch (err) {
      console.error('News fetch error:', err);
      setError(`Failed to load news: ${err.message}`);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-6">Finance News</h3>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-700 h-24 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">Finance News</h3>
        <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4">
          <p className="text-yellow-200 text-sm">{error}</p>
          <p className="text-yellow-300 text-xs mt-2">
            Get a free API key at <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-100">newsapi.org</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Latest Finance News</h3>
        <button
          onClick={fetchNews}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {news.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {news.map((article, index) => (
            <a
              key={index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-700/50 hover:bg-gray-700/80 rounded-lg p-4 transition-all duration-200 flex flex-col h-full border border-gray-600 hover:border-blue-500"
            >
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
              )}
              <h4 className="text-sm font-bold text-white line-clamp-2 mb-2">
                {article.title}
              </h4>
              <p className="text-xs text-gray-300 line-clamp-2 mb-3 flex-grow">
                {article.description}
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">{article.source.name}</span>
                <span className="text-gray-500">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-400">No news articles found</p>
        </div>
      )}
    </div>
  );
}
