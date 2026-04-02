import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

export default function AdminLayout({ children }) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="min-h-screen bg-gray-100">

      {/* Mobile Overlay */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}

      <div
        className={`fixed left-0 top-0 z-50 h-screen w-64 transform bg-[#2f6f4f] transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        <Sidebar />
      </div>

      {/* Main Wrapper */}

      <div className="lg:ml-64">

        {/* Fixed Header */}

        <header className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between border-b bg-white px-4 py-3 lg:left-64">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <h1 className="text-sm font-semibold text-gray-700 sm:text-base">
              Admin Panel
            </h1>

          </div>

        </header>


        {/* Page Content */}

        <main className="p-4 pt-16">

          {children}

        </main>

      </div>

    </div>

  );

}