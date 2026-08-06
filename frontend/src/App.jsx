import React, { useState, useEffect } from 'react';

function App() {
  // 1. Local state variables to handle data, loading cycles, and errors
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Lifecycle hook to fire off our network API call on page load
  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to communicate with Alpha server architecture.');
        }
        return response.json(); // Parses the incoming Java JSON array text
      })
      .then((data) => {
        setProducts(data); // Stores the real rows in browser memory
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto mb-12 flex justify-between items-center border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-4xl font-extrabold text-blue-500 tracking-tight">Alpha Marketplace</h1>
          <p className="text-slate-400 text-sm mt-1">Live Database Connected Enterprise Storefront</p>
        </div>
        <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-xs font-semibold border border-emerald-500/20 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Java System Core Synced
        </div>
      </header>

      {/* Main Grid View */}
      <main className="max-w-6xl mx-auto">
        {/* State Handler 1: Loading State */}
        {loading && (
          <div className="text-center text-slate-400 text-lg py-12 animate-pulse">
            Fetching secure marketplace inventory layers...
          </div>
        )}

        {/* State Handler 2: Error Connection State */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-center max-w-xl mx-auto">
            ⚠️ Connection Breach: {error}. Make sure your Eclipse Java application is running!
          </div>
        )}

        {/* State Handler 3: Active Visual Data Display */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-white tracking-tight">{product.name}</h2>
                    <span className="bg-slate-800 text-slate-400 text-xs px-2.5 py-1 rounded-md font-mono">
                      ID: #{product.id}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-3 mb-6">{product.description}</p>
                </div>

                <div className="flex justify-between items-center border-t border-slate-800/60 pt-4 mt-auto">
                  <div>
                    <span className="text-xs text-slate-500 block uppercase tracking-wider font-semibold">Price</span>
                    <span className="text-2xl font-black text-emerald-400 font-mono">
                      ₹{parseFloat(product.price).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 block uppercase tracking-wider font-semibold">Stock</span>
                    <span className={`text-sm font-bold ${product.stockQuantity > 0 ? 'text-blue-400' : 'text-rose-400'}`}>
                      {product.stockQuantity} available
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
