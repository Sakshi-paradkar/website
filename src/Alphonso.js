import React, { useState, useEffect } from 'react';
import { db } from './firebaseConfig'; // Corrected import path to firebaseConfig.js
import { collection, addDoc, getDocs } from 'firebase/firestore';

function Alphonso() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({
    name: '',
    contact: '',
    quantity: '',
    amount: '',
    total: '',
    status: 'unpaid'
  });

  // Fetch orders from Firestore on component mount
  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "orders"));
        const orders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEntries(orders);
      } catch (error) {
        console.error("Error fetching orders: ", error.message, error.stack);
      }
    };
    fetchEntries();
  }, []);

  // Handle input changes and calculate total amount
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      const newForm = {
        ...prev,
        [name]: value,
      };
      const quantity = name === 'quantity' ? Number(value) : Number(prev.quantity);
      const amount = name === 'amount' ? Number(value) : Number(prev.amount);
      newForm.total = (quantity && amount) ? quantity * amount : '';
      return newForm;
    });
  };

  // Add new order entry to Firestore and update local state
  const addEntry = async () => {
    if (form.name && form.contact && form.quantity && form.amount) {
      try {
        const formToAdd = { ...form };
        if ('id' in formToAdd) {
          delete formToAdd.id;
        }
        console.log("Adding order:", formToAdd);
        await addDoc(collection(db, "orders"), formToAdd);
        // Re-fetch orders after adding new one to update the list
        const querySnapshot = await getDocs(collection(db, "orders"));
        const orders = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEntries(orders);
        setForm({
          name: '',
          contact: '',
          quantity: '',
          amount: '',
          total: '',
          status: 'unpaid'
        });
      } catch (error) {
        console.error("Error adding order: ", error.message, error.stack);
      }
    } else {
      console.error("Form validation failed: Missing required fields");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">🥭 Alphonso Mango Orders</h1>
          <p className="text-xl text-gray-600">Manage customer orders for Alphonso mangoes</p>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Order</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
              <input
                type="tel"
                name="contact"
                value={form.contact}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder="Enter contact"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (kg)</label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder="Enter quantity"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount per kg (₹)</label>
              <input
                type="number"
                name="amount"
                value={form.amount}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                placeholder="Enter amount"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Total Amount (₹)</label>
              <input
                type="number"
                name="total"
                value={form.total}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              >
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <button
              onClick={addEntry}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3 rounded-full transition"
            >
              Add Order
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <h2 className="text-2xl font-bold text-gray-900 p-6 bg-gray-50">Order History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity (kg)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount/kg (₹)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total (₹)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{entry.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.contact}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.quantity}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        entry.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {entries.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 whitespace-nowrap text-center text-gray-500">No orders yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Alphonso;
