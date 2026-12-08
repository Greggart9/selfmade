"use client";

import React, { useState } from "react";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { Product } from "@/types/product";
import { Plus, Trash2, Package, ShoppingCart, Calendar, ShieldCheck, Search, Eye } from "lucide-react";

export function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>(FEATURED_PRODUCTS);
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "bookings">("products");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New product form state
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newBadge, setNewBadge] = useState("DROP 01 • 101 LIMIT");
  const [newStock, setNewStock] = useState("101");
  const [newCategory, setNewCategory] = useState<"streetwear" | "accessory">("streetwear");
  const [newImage, setNewImage] = useState("");
  const [newSizes, setNewSizes] = useState("S, M, L, XL");
  const [newDescription, setNewDescription] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Product = {
      id: `prod-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/\s+/g, "-"),
      title: newTitle,
      price: parseFloat(newPrice) || 0,
      category: newCategory,
      badge: newBadge,
      stockLimit: parseInt(newStock) || 101,
      stockRemaining: parseInt(newStock) || 101,
      images: {
        primary: newImage || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000",
        alt: newTitle
      },
      sizes: newSizes.split(",").map(s => s.trim()),
      colorways: ["Black", "White"],
      description: newDescription,
      isDropActive: true
    };

    setProducts([created, ...products]);
    setIsAddModalOpen(false);
    // Reset form
    setNewTitle("");
    setNewPrice("");
    setNewImage("");
    setNewDescription("");
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to delete this product drop?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Sample Mock Orders
  const sampleOrders = [
    {
      id: "ORD-101-094",
      date: "Today, 14:22",
      customer: "Marcus Vance",
      email: "marcus.v@gmail.com",
      items: "The Selfmade Beanie (Black/White)",
      total: "£20.00",
      status: "Processing"
    },
    {
      id: "ORD-101-093",
      date: "Yesterday",
      customer: "Chloe Harrison",
      email: "chloe.h@outlook.com",
      items: "Artistry Signature Tee (Size L)",
      total: "£40.00",
      status: "Shipped"
    },
    {
      id: "ORD-101-092",
      date: "11 Nov 2026",
      customer: "Devon Miller",
      email: "devon.m@icloud.com",
      items: "The Selfmade Beanie x 2",
      total: "£40.00",
      status: "Shipped"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-black">
      {/* Top Admin Nav */}
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <span className="text-lg font-black tracking-tighter uppercase">SELFMADE</span>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono uppercase">
            Admin CMS v1.0
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="text-neutral-400">Logged in as: <strong className="text-white">Jalil Bancey (Admin)</strong></span>
          <a href="/" target="_blank" className="flex items-center gap-1 text-white hover:underline">
            <Eye className="h-3.5 w-3.5" />
            <span>View Live Site</span>
          </a>
        </div>
      </header>

      {/* Main Admin Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 border border-neutral-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Total Live Drops</p>
            <p className="text-2xl font-black mt-1">{products.length}</p>
            <p className="text-[10px] text-emerald-600 mt-1">101 Pieces Scarcity Active</p>
          </div>
          <div className="bg-white p-5 border border-neutral-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Units Remaining</p>
            <p className="text-2xl font-black mt-1">
              {products.reduce((acc, p) => acc + p.stockRemaining, 0)} / {products.length * 101}
            </p>
            <p className="text-[10px] text-neutral-500 mt-1">Across all editions</p>
          </div>
          <div className="bg-white p-5 border border-neutral-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Recent Orders</p>
            <p className="text-2xl font-black mt-1">{sampleOrders.length}</p>
            <p className="text-[10px] text-emerald-600 mt-1">100% Payment Secured via Stripe</p>
          </div>
          <div className="bg-white p-5 border border-neutral-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Platform Cost</p>
            <p className="text-2xl font-black mt-1">£0.00 / mo</p>
            <p className="text-[10px] text-neutral-500 mt-1">Direct Cloudflare + Supabase</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-neutral-300 gap-6 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "products"
                ? "border-black text-black"
                : "border-transparent text-neutral-400 hover:text-black"
            }`}
          >
            <Package className="h-4 w-4" />
            <span>Products & Drops ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "orders"
                ? "border-black text-black"
                : "border-transparent text-neutral-400 hover:text-black"
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Orders & Shipping ({sampleOrders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("bookings")}
            className={`pb-3 flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "bookings"
                ? "border-black text-black"
                : "border-transparent text-neutral-400 hover:text-black"
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>Consultation Inquiries</span>
          </button>
        </div>

        {/* TAB 1: PRODUCTS MANAGEMENT */}
        {activeTab === "products" && (
          <div className="bg-white border border-neutral-200 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold uppercase tracking-tight">Active Drop Inventory</h2>
                <p className="text-xs text-neutral-500">Add, edit, or delete items from the public 101 catalogue.</p>
              </div>

              <button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-black text-white hover:bg-neutral-800 px-4 py-2.5 text-xs font-bold uppercase tracking-widest flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                <span>+ Add New Drop</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-y border-neutral-200 text-neutral-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">Image</th>
                    <th className="py-3 px-4">Title & Slug</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock Limit</th>
                    <th className="py-3 px-4">Remaining</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {products.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50">
                      <td className="py-3 px-4">
                        <img src={item.images.primary} alt={item.title} className="h-10 w-10 object-cover border" />
                      </td>
                      <td className="py-3 px-4 font-bold">
                        <p className="text-black">{item.title}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">/product/{item.slug}</p>
                      </td>
                      <td className="py-3 px-4 font-semibold">£{item.price.toFixed(2)}</td>
                      <td className="py-3 px-4">{item.stockLimit} units</td>
                      <td className="py-3 px-4">
                        <span className="font-bold text-black">{item.stockRemaining}</span> left
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                          item.isDropActive ? "bg-emerald-100 text-emerald-800" : "bg-neutral-200 text-neutral-700"
                        }`}>
                          {item.isDropActive ? "Active Drop" : "Archived / Soon"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeleteProduct(item.id)}
                          className="text-neutral-400 hover:text-red-600 transition-colors p-1"
                          title="Delete drop"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === "orders" && (
          <div className="bg-white border border-neutral-200 p-6 space-y-6">
            <div>
              <h2 className="text-base font-bold uppercase tracking-tight">Recent Customer Orders</h2>
              <p className="text-xs text-neutral-500">Live order queue from Stripe checkouts.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 border-y border-neutral-200 text-neutral-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Fulfillment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {sampleOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-neutral-50">
                      <td className="py-3 px-4 font-mono font-bold">{ord.id}</td>
                      <td className="py-3 px-4 text-neutral-500">{ord.date}</td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-black">{ord.customer}</p>
                        <p className="text-[10px] text-neutral-400">{ord.email}</p>
                      </td>
                      <td className="py-3 px-4">{ord.items}</td>
                      <td className="py-3 px-4 font-bold">{ord.total}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                          ord.status === "Shipped" ? "bg-neutral-100 text-neutral-800" : "bg-amber-100 text-amber-800"
                        }`}>
                          {ord.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: BOOKINGS */}
        {activeTab === "bookings" && (
          <div className="bg-white border border-neutral-200 p-6 space-y-4">
            <h2 className="text-base font-bold uppercase tracking-tight">Consultation Inquiries</h2>
            <p className="text-xs text-neutral-500">Direct booking submissions for 1:1 strategy calls.</p>
            <div className="p-6 border border-dashed border-neutral-300 text-center text-xs text-neutral-400">
              No new pending consultation requests. Submissions from <code>/services</code> will populate here.
            </div>
          </div>
        )}
      </div>

      {/* ADD PRODUCT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="bg-white max-w-lg w-full p-6 shadow-2xl border border-neutral-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-neutral-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-black">
                + Create New 101 Drop
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-400 hover:text-black font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold uppercase text-black block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Heavyweight Zip Hoodie"
                  className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold uppercase text-black block mb-1">Price (£ GBP) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="e.g. 75.00"
                    className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="font-semibold uppercase text-black block mb-1">Stock Cap (Units)</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(e.target.value)}
                    placeholder="101"
                    className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold uppercase text-black block mb-1">Badge Tag</label>
                <input
                  type="text"
                  value={newBadge}
                  onChange={(e) => setNewBadge(e.target.value)}
                  placeholder="e.g. DROP 02 • 101 LIMIT"
                  className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="font-semibold uppercase text-black block mb-1">Image URL</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="font-semibold uppercase text-black block mb-1">Available Sizes (Comma separated)</label>
                <input
                  type="text"
                  value={newSizes}
                  onChange={(e) => setNewSizes(e.target.value)}
                  placeholder="S, M, L, XL"
                  className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="font-semibold uppercase text-black block mb-1">Fabrication & Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Fabric composition, fit notes, etc."
                  className="w-full border border-neutral-300 p-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 text-neutral-600 font-semibold uppercase text-[11px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-black text-white font-bold uppercase text-[11px] hover:bg-neutral-800"
                >
                  Publish Drop
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
