import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);

  const load = async () => {
    try {
      const res = await API.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      alert('Failed to load customers');
    }
  };

  useEffect(() => {
    load();
    const handler = () => load();
    window.addEventListener('customer_changed', handler);
    return () => window.removeEventListener('customer_changed', handler);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await API.delete(`/customers/${id}`);
      setCustomers(customers.filter((c) => c._id !== id));
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {customers.map((c) => (
          <tr key={c._id}>
            <td className="px-6 py-4 whitespace-nowrap">{c.name}</td>
            <td className="px-6 py-4 whitespace-nowrap">{c.company}</td>
            <td className="px-6 py-4 whitespace-nowrap">{c.email}</td>
            <td className="px-6 py-4 whitespace-nowrap">{c.phone}</td>
            <td className="px-6 py-4 whitespace-nowrap space-x-2">
              <button
                className="text-red-600 hover:underline"
                onClick={() => handleDelete(c._id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
