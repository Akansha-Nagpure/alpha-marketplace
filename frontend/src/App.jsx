import React, { useState, useEffect } from 'react';

function App() {
  // 1. Core System Data States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Interactive Filtering States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStockFilter, setSelectedStockFilter] = useState('all');

  // 3. New Product Creation Form States
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', stockQuantity: '' });
  const [formSubmitLoading, setFormSubmitLoading] = useState(false);
  const [formError, setFormError] = useState(null);

  // 4. TRANSACTIONAL SHOPPING CART STATES
  const [cart, setCart] = useState([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);

  // 5. API Core Synchronizer (Fetches catalog from Java)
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

  // 6. Execute Dynamic Delete API Callback Operation
  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you absolutely sure you want to delete this product profile out of database storage?')) {
      fetch(`http://localhost:8080/api/products/${id}`, {
        method: 'DELETE',
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to process inventory removal command.');
          }
          setProducts((prevProducts) => prevProducts.filter((p) => p.id !== id));
          // Clean out from cart if deleted from store database catalog
          setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        })
        .catch((err) => alert(err.message));
    }
  };

  // 7. SHOPPING CART ENGINE CORE OPERATIONS
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // Business Rule Guard: Prevent purchasing more than actual warehouse stock limits
        if (existingItem.quantity >= product.stockQuantity) {
          alert(`Insufficient warehouse stock! Only ${product.stockQuantity} units available.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + amount;
          if (newQty <= 0) return item; // Handled separately by remove button action
          if (newQty > item.stockQuantity) {
            alert(`Cannot exceed maximum available stock allocations (${item.stockQuantity} items).`);
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  // 8. CALCULATE CART FINANCIAL SUB-TOTAL METRICS
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubTotal = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);

  // 9. Computed Catalog State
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
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 relative overflow-x-hidden">
      {/* Header Section */}
      <header className="max-w-6xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-blue-500 tracking-tight">Alpha Marketplace</h1>
          <p className="text-slate-400 text-sm mt-1">Live Database Connected Enterprise Storefront</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={() => setShowCartDrawer(true)}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2 relative active:scale-95"
          >
            <span>🛒</span> Shopping Bag
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                {cartItemCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg cursor-pointer flex items-center gap-2 active:scale-95"
          >
            <span>➕</span> Add Product
          </button>
        </div>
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

      {/* Slide-Out Shopping Cart Sidebar Panel Overlay */}
      {showCartDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          {/* Transparent Backdrop Click Closer */}
          <div className="absolute inset-0" onClick={() => setShowCartDrawer(false)} />

          {/* Main Sidebar Menu Block */}
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full relative z-10 flex flex-col justify-between p-6 shadow-2xl shadow-black/80 overflow-y-auto">
            <div>
              <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
                <div>
                  <h2 className="text-xl font-black text-white tracking-tight">Your Selection Bag</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Summary calculation breakdown</p>
                </div>
                <button
                  onClick={() => setShowCartDrawer(false)}
                  className="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-950/40 border border-slate-800 cursor-pointer text-sm font-bold hover:border-slate-700 transition-colors"
                >
                  ✕ Close
                </button>
              </div>

              {/* Dynamic Cart Table Rows List */}
              {cart.length === 0 ? (
                <div className="text-center text-slate-500 text-sm py-12">
                  <p className="text-3xl mb-2">🛍️</p>
                  Your shopping bag is currently empty.
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 border-b border-slate-800/60 pb-4">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-100 truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">₹{parseFloat(item.price).toLocaleString('en-IN')} each</p>
                      </div>

                      {/* Quantity Controls Increment Modulators */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center font-bold text-xs rounded hover:bg-slate-800 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-sm w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center font-bold text-xs rounded hover:bg-slate-800 cursor-pointer"
                        >
                          +
                        </button>

                        {/* Line Item Deletion Action */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-500 hover:text-rose-400 text-sm p-1.5 rounded-lg border border-slate-800 hover:border-rose-500/20 cursor-pointer transition-colors"
                          title="Remove Item"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Foot Checkout Aggregate Section */}
            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-800 mt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-slate-400">Estimated Total:</span>
                  <span className="text-xl font-bold text-blue-400">
                    ₹{cartSubTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <button
                  onClick={() => alert('Enterprise Order Placement Checkout Pipeline triggered! Connecting bank gateways...')}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3.5 rounded-xl transition-all duration-200 shadow-xl shadow-emerald-900/10 active:scale-[0.98] cursor-pointer text-center"
                >
                  Proceed to Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Interactive Modal Create Form Popup */}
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
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-blue-500/40 transition-colors flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 className="text-lg font-bold text-slate-100">{product.name}</h3>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg bg-slate-950/40 border border-slate-800/80 hover:border-rose-500/20 transition-all cursor-pointer shrink-0"
                        title="Delete Item From Store"
                      >
                        🗑️
                      </button>
                    </div>
                    <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-1">{product.description}</p>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-800 mb-4">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Price</p>
                        <p className="text-lg font-bold text-blue-400">
                          ₹{parseFloat(product.price).toLocaleString('en-IN')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Stock:</p>
                        <span
                          className={`text-xs font-bold ${
                            product.stockQuantity >= 10 ? 'text-blue-400' : 'text-amber-400'
                          }`}
                        >
                          {product.stockQuantity} items
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stockQuantity <= 0}
                      className="bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 disabled:bg-slate-800/50 disabled:text-slate-600 disabled:border-transparent font-bold text-xs px-3.5 py-2 rounded-xl transition-all duration-200 cursor-pointer active:scale-95 w-full"
                    >
                      {product.stockQuantity <= 0 ? 'Out of stock' : 'Add to Bag'}
                    </button>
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