"use client";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f7f8fc] flex font-[500] text-gray-700">

      {/* SIDEBAR */}

      <aside className="w-64 bg-white border-r px-6 py-8 flex flex-col justify-between">

        <div>

          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center font-bold text-white shadow">
              R
            </div>
            <span className="text-xl font-bold text-gray-800">flex</span>
          </div>

          <p className="text-xs mb-4 text-gray-400 uppercase tracking-wider">
            Menu
          </p>

          <nav className="space-y-2 text-sm">

            <div className="flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg">
              <i className="fa-solid fa-house"></i>
              Dashboard
            </div>

            <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
              <i className="fa-solid fa-bag-shopping"></i>
              Orders
            </div>

            <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
              <i className="fa-solid fa-box"></i>
              Products
            </div>

            <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
              <i className="fa-solid fa-chart-column"></i>
              Analytics
            </div>

            <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
              <i className="fa-solid fa-bullhorn"></i>
              Marketing
            </div>

            <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">

              <div className="flex items-center gap-3">
                <i className="fa-solid fa-comment"></i>
                Messages
              </div>

              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                26
              </span>

            </div>

          </nav>

          <p className="text-xs mt-10 mb-4 text-gray-400 uppercase tracking-wider">
            Integrations
          </p>

          <div className="space-y-3 text-sm text-gray-600">

            <div className="flex items-center gap-2">
              <i className="fa-brands fa-jira text-blue-500"></i> Jira
            </div>

            <div className="flex items-center gap-2">
              <i className="fa-brands fa-slack text-purple-500"></i> Slack
            </div>

            <div className="flex items-center gap-2">
              <i className="fa-brands fa-intercom text-blue-400"></i> Intercom
            </div>

          </div>

        </div>

        <div className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black">
          <i className="fa-solid fa-right-from-bracket"></i>
          Logout
        </div>

      </aside>



      {/* MAIN */}

      <main className="flex-1 p-10">

        {/* SEARCH */}

        <div className="flex justify-between items-center mb-10">

          <div className="relative">

            <i className="fa-solid fa-search absolute left-4 top-3 text-gray-400"></i>

            <input
              className="bg-white border rounded-full pl-10 pr-6 py-2 w-96 shadow-sm focus:outline-none"
              placeholder="Search"
            />

          </div>

          <div className="flex items-center gap-8">

            <i className="fa-solid fa-bell text-gray-500"></i>

            <div className="text-sm text-right">
              <p className="text-gray-400">Your Balance</p>
              <p className="font-bold text-indigo-600">$5.456</p>
            </div>

            <div className="flex items-center gap-3 font-medium">
              <img
                src="https://i.pravatar.cc/40"
                className="w-10 h-10 rounded-full"
              />
              Hi, Lay
            </div>

          </div>

        </div>



        {/* HEADER */}

        <div className="flex justify-between items-center mb-6">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 bg-indigo-500 text-white rounded-xl flex items-center justify-center shadow">
              <i className="fa-solid fa-house"></i>
            </div>

            <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>

          </div>

          <div className="flex gap-3">

            <button className="border bg-white rounded-full px-5 py-2 shadow-sm text-sm">
              This Month
            </button>

            <button className="bg-gradient-to-r from-green-400 to-green-500 text-white px-6 py-2 rounded-full shadow-lg">
              Download Report
            </button>

          </div>

        </div>



        {/* CONTENEDOR */}

        <div className="bg-[#eef0f6] rounded-3xl p-6 space-y-6">

          {/* CARDS */}

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-sm">

              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                <i className="fa-solid fa-cart-shopping text-indigo-500"></i>
              </div>

              <div>
                <p className="text-sm text-gray-400">Total Sales</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">263k</p>
                  <span className="text-green-500 text-sm">↑ 15.6%</span>
                </div>
              </div>

            </div>



            <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-sm">

              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                <i className="fa-solid fa-users text-indigo-500"></i>
              </div>

              <div>
                <p className="text-sm text-gray-400">Total Visitors</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">35k</p>
                  <span className="text-red-500 text-sm">↓ 6.2%</span>
                </div>
              </div>

            </div>



            <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-sm">

              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                <i className="fa-solid fa-bag-shopping text-indigo-500"></i>
              </div>

              <div>
                <p className="text-sm text-gray-400">Total Orders</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold">165k</p>
                  <span className="text-green-500 text-sm">↑ 3.5%</span>
                </div>
              </div>

            </div>

          </div>



          {/* GRID */}

          <div className="grid lg:grid-cols-3 gap-6">

            {/* ONLINE STORE */}

            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">

              <div className="flex justify-between mb-6">

                <h3 className="font-semibold text-gray-800">
                  Online Store Sessions
                </h3>

                <button className="border px-4 py-1 rounded-full text-sm bg-white">
                  View Report
                </button>

              </div>



              <div className="flex items-center gap-4 mb-6">

                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-users text-indigo-500"></i>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Visitors</p>
                  <p className="text-3xl font-bold">68</p>
                </div>

                <div className="ml-auto text-right text-sm">
                  <p className="text-green-500">↑ 15.6%</p>
                  <p className="text-red-500">26 ↓ 1.6%</p>
                </div>

              </div>



              {/* HEADER GRAFICA */}

              <div className="flex justify-between items-center mb-2">

                <p className="text-sm text-gray-500">
                  Sessions Over Time
                </p>

                <button className="border px-3 py-1 rounded-lg text-sm">
                  February
                </button>

              </div>



              {/* GRAFICA */}

              <svg viewBox="0 0 400 150" className="w-full h-40">

                <line x1="0" y1="130" x2="400" y2="130" stroke="#e5e7eb"/>
                <line x1="0" y1="90" x2="400" y2="90" stroke="#e5e7eb"/>
                <line x1="0" y1="50" x2="400" y2="50" stroke="#e5e7eb"/>
                <line x1="0" y1="10" x2="400" y2="10" stroke="#e5e7eb"/>

                <path
                  d="M0 130 
                     C50 40, 90 40, 120 90
                     S200 20, 250 80
                     S320 120, 400 20"
                  fill="none"
                  stroke="#5b5ce2"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

              </svg>



              {/* DIAS */}

              <div className="flex items-center justify-between mt-4 text-sm text-gray-500">

                <button className="w-7 h-7 rounded-full border flex items-center justify-center">
                  ‹
                </button>

                <span className="bg-indigo-500 text-white w-8 h-8 flex items-center justify-center rounded-full">
                  21
                </span>

                <span>22</span>
                <span>23</span>
                <span>24</span>
                <span>25</span>

                <button className="w-7 h-7 rounded-full border flex items-center justify-center">
                  ›
                </button>

              </div>

            </div>



            {/* RIGHT SIDE */}

            <div className="space-y-6">

              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-2xl shadow-lg">

                <h3 className="text-lg mb-2 font-semibold">
                  Need More Stats?
                </h3>

                <p className="text-sm mb-4 opacity-90">
                  Upgrade to pro for added benefits.
                </p>

                <button className="bg-green-400 text-black px-5 py-2 rounded-full font-medium">
                  Go Pro Now
                </button>

              </div>



              {/* CONVERSION */}

              <div className="bg-white p-6 rounded-2xl text-center shadow-sm">

                <h3 className="mb-6 font-semibold">Conversion</h3>

                <svg viewBox="0 0 200 120" className="mx-auto">

                  <path
                    d="M10 100 A90 90 0 0 1 190 100"
                    stroke="#e5e7eb"
                    strokeWidth="20"
                    fill="none"
                  />

                  <path
                    d="M10 100 A90 90 0 0 1 140 40"
                    stroke="#5b5ce2"
                    strokeWidth="20"
                    fill="none"
                    strokeLinecap="round"
                  />

                </svg>

                <p className="text-3xl font-bold mt-2">58,19%</p>

                <p className="text-green-500 text-sm">↑ 3.5%</p>

                <div className="flex justify-between mt-6 text-sm text-gray-500">

                  <span>Income $542,317</span>
                  <span>Expenses $497,456</span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}