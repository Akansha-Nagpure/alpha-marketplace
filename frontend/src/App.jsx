import React, { useState, useEffect } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStockFilter, setSelectedStockFilter] = useState('all');

  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', stockQuantity: '' });
  const [formSubmitLoading, setFormSubmitLoading] = useState(false);
  const [formError, setFormError] = useState(null);

  const fetchInventory = () => {
    setLoading(true);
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
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Execute Dynamic Delete API Callback Operation
  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you absolutely sure you want to delete this product profile out of database storage?')) {
      fetch(`http://localhost:8080/api/products/${id}`, {
        method: 'DELETE',
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to process inventory removal command.');
          }
          // Dynamic state filter update - removes item out of browser memory instantly
          setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
        })
        .catch((err) => alert(err.message));
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesStock = true;
    if (selectedStockFilter === 'instock') {
      matchesStock = product.stockQuantity >= 10;
    } else if (selectedStockFilter === 'lowstock') {
      matchesStock = product.stockQuantity > 0 && product.stockQuantity < 10;
    }

    return matchesSearch && matchesStock;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError(null);
    setFormSubmitLoading(true);

    if (!newProduct.name.trim() || !newProduct.description.trim() || !newProduct.price || !newProduct.stockQuantity) {
      setFormError('All inventory data specification fields are required.');
      setFormSubmitLoading(false);
      return;
    }

    fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        stockQuantity: parseInt(newProduct.stockQuantity, 10)
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Server validation rejected input parameters.');
        }
        return response.json();
      })
      .then(() => {
        setNewProduct({ name: '', description: '', price: '', stockQuantity: '' });
        setShowForm(false);
        setFormSubmitLoading(false);
        fetchInventory();
      })
      .catch((err) => {
        setFormError(err.message);
        setFormSubmitLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 relative">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-blue-500 tracking-tight">Alpha Marketplace</h1>
          <p className="text-slate-400 text-sm mt-1">Live Database Connected Enterprise Storefront</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg cursor-pointer flex items-center gap-2"
        >
          <span>➕</span> Add New Product
        </button>
      </header>

      {/* Control Search Panel */}
      <section className="max-w-6xl mx-auto mb-8 bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="w-full md:w-2/3 relative">
            <input
              type="text"
              placeholder="Search products by name or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pl-11 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors text-sm"
            />
            <span className="absolute left-4 top-3.5 text-slate-500 text-base">🔍</span>
          </div>

          <div className="w-full md:w-1/3 flex items-center gap-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">Availability:</label>
            <select
              value={selectedStockFilter}
              onChange={(e) => setSelectedStockFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:border-blue-500/50 transition-colors text-sm cursor-pointer"
            >
              <option value="all">All Inventory levels</option>
              <option value="instock">High Stock (10 or more items)</option>
              <option value="lowstock">Running Low (Fewer than 10 items)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Interactive Modal Form Popup */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">Create Inventory Record</h2>
            <p className="text-sm text-slate-400 mb-6">Submit data layers directly to PostgreSQL storage.</p>

            {formError && (
              <div className="bg-rose-500/10 text-rose-400 p-3 rounded-xl mb-4 text-xs font-semibold">
                ⚠️ Error: {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={newProduct.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Ultra Gaming Monitor"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description</label>
                <textarea
                  name="description"
                  value={newProduct.description}
                  onChange={handleInputChange}
                  placeholder="Provide rich details..."
                  rows="3"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50 resize-none"
                  required
                ></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Price (INR)</label>
                  <input
                    type="number"
                    name="price"
                    value={newProduct.price}
                    onChange={handleInputChange}
                    placeholder="7500"
                    min="0"
                    step="0.01"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Stock Units</label>
                  <input
                    type="number"
                    name="stockQuantity"
                    value={newProduct.stockQuantity}
                    onChange={handleInputChange}
                    placeholder="20"
                    min="0"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/50"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formSubmitLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800/40 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg cursor-pointer"
                >
                  {formSubmitLoading ? 'Saving data...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Grid View */}
      <main className="max-w-6xl mx-auto">
        {loading && (
          <div className="text-center text-slate-400 py-12 animate-pulse">Loading catalog...</div>
        )}

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-sm">No products match your criteria</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-blue-500/40 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 className="text-lg font-bold text-slate-100">{product.name}</h3>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg bg-slate-950/40 border border-slate-800/80 hover:border-rose-500/20 transition-all cursor-pointer shrink-0"
                        title="Delete Item"
                      >
                        🗑️
                      </button>
                    </div>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Price</p>
                        <p className="text-lg font-bold text-blue-400">
                          ₹{parseFloat(product.price).toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Stock</p>
                        <span
                          className={`text-sm font-bold ${
                            product.stockQuantity >= 10 ? 'text-blue-400' : 'text-amber-400'
                          }`}
                        >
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