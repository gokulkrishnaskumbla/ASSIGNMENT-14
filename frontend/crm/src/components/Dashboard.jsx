import React from 'react';
import CustomerForm from './CustomerForm';
import CustomerList from './CustomerList';

export default function Dashboard() {
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white flex flex-col">
        <div className="p-6 text-center border-b border-indigo-600">
          <h1 className="text-2xl font-bold">CRM Panel</h1>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-4">
            <li>
              <button className="w-full text-left px-4 py-2 rounded hover:bg-indigo-600 transition-colors">
                Dashboard
              </button>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-indigo-600">
          <button
            onClick={handleLogout}
            className="w-full bg-white text-indigo-700 font-semibold px-4 py-2 rounded hover:bg-gray-200"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Add Customer Form */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Customer</h2>
          <div className="bg-white p-6 rounded-lg shadow">
            <CustomerForm />
          </div>
        </section>

        {/* Customer List Table */}
        <section>
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Customer List</h2>
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <CustomerList />
          </div>
        </section>
      </main>
    </div>
  );
}
