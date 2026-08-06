import React, { useState, useEffect } from 'react';

function App() {
  // 1. Core Data State Layers
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Interactive Filtering State Layers
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStockFilter, setSelectedStockFilter] = useState('all'); // options: 'all', 'instock', 'lowstock'

  // 3. API Synchronization Hook
  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to communicate with Alpha server architecture.');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 4. Computed State (Filters the local array instantly in browser memory as the user types)
  const filteredProducts = products.filter((product) => {
    // Match search term against name or description (case-insensitive)
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Match stock filter constraints
    let matchesStock = true;
    if (selectedStockFilter === 'instock') {
      matchesStock = product.stockQuantity >= 10;
    } else if (selectedStockFilter === 'lowstock') {
      matchesStock = product.stockQuantity > 0 && product.stockQuantity < 10;
    }

    return matchesSearch && matchesStock;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-500 tracking-tight">Alpha Marketplace</h1>
          <p className="text-slate-400 text-sm mt-1">Live Database Connected Enterprise Storefront</p>
        </div>
        <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-xs font-semibold border border-emerald-500/20 flex items-center gap-2 self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Java System Core Synced
        </div>
      </header>

      {/* Control Panel: Search & Filter Infrastructure */}
      <section className="max-w-6xl mx-auto mb-8 bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Input Box */}
          <div className="w-full md:w-2/3 relative">
            <input
              type="text"
              placeholder="Search products by name or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pl-11 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
            />
            {/* Visual Search Lens Icon */}
            <span className="absolute left-4 top-3.5 text-slate-500 text-base">🔍</span>
          </div>

          {/* Stock Filter Selector Dropdown */}
          <div className="w-full md:w-1/3 flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">Availability:</label>
            <select
              value={selectedStockFilter}
              onChange={(e) => setSelectedStockFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-blue-500/50 transition-colors text-sm cursor-pointer appearance-none"
            >
              <option value="all">All Inventory levels</option>
              <option value="instock">High Stock (≥ 10 items)</option>
              <option value="lowstock">Running Low (&lt; 10 items)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Grid Inventory View */}
      <main className="max-w-6xl mx-auto">
        {/* Status Check 1: Server Load Active */}
        {loading && (
          <div className="text-center text-slate-400 text-lg py-12 animate-pulse">
            Fetching secure marketplace inventory layers...
          </div>
        )}

        {/* Status Check 2: Connection Interrupted */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-center max-w-xl mx-auto text-sm">
            ⚠️ Connection Breach: {error}. Make sure your Eclipse Java application is running!
          </div>
        )}

        {/* Status Check 3: Active Layout Presentation */}
        {!loading && !error && (
          <>
            {/* Zero Results Safe Boundary */}
            {filteredProducts.length === 0 ? (
              <div className="text-center bg-slate-900 border border-slate-800 rounded-2xl py-16 px-4 max-w-xl mx-auto">
                <p className="text-lg font-medium text-slate-300">No products match your criteria</p>
                <p className="text-sm text-slate-500 mt-1">Try updating your filters or refining your search parameters.</p>
              </div>
            ) : (
              /* Product Rendering Display Grid Matrix */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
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
                        <span className={`text-sm font-bold ${product.stockQuantity >= 10 ? 'text-blue-400' : 'text-amber-400'}`}>
                          {product.stockQuantity} available
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
