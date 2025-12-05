"use client";

import React, { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function SystemSettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [earnRate, setEarnRate] = useState("100");
  const [earnCurrency, setEarnCurrency] = useState("LKR");
  const [redeemRate, setRedeemRate] = useState("95");
  const [redeemCurrency, setRedeemCurrency] = useState("LKR");
  const [flaggedAlerts, setFlaggedAlerts] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [appearance, setAppearance] = useState("system");
  const [currency, setCurrency] = useState("LKR");
  const [showEarnDropdown, setShowEarnDropdown] = useState(false);
  const [showRedeemDropdown, setShowRedeemDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

  const currencyOptions = ["LKR", "USD", "EUR", "GBP"];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full overflow-x-hidden" style={{ background: "#FCF9EF" }}>
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <AppSidebar
        isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex-1 overflow-auto min-w-0">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-800">
                    System Settings
                  </h1>
                  <p className="text-sm text-gray-500">
                    Customize system settings and user preferences
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium">AW</span>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">Anne Watson</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-6 max-w-2xl">
            {/* Loyalty Rules Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Loyalty Rules</h2>
              
              {/* Earn Rate */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Earn Rate
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={earnRate}
                    onChange={(e) => setEarnRate(e.target.value)}
                    className="w-24 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                  <div className="relative">
                    <button
                      onClick={() => setShowEarnDropdown(!showEarnDropdown)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 min-w-[100px]"
                    >
                      {earnCurrency}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {showEarnDropdown && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowEarnDropdown(false)} />
                        <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20">
                          {currencyOptions.map((curr) => (
                            <button
                              key={curr}
                              onClick={() => {
                                setEarnCurrency(curr);
                                setShowEarnDropdown(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                            >
                              {curr}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  <span className="text-gray-600">=</span>
                  <span className="text-sm text-gray-700">1 Kasi</span>
                </div>
              </div>

              {/* Redeem Rate */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Redeem Rate
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={redeemRate}
                    onChange={(e) => setRedeemRate(e.target.value)}
                    className="w-24 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                  <div className="relative">
                    <button
                      onClick={() => setShowRedeemDropdown(!showRedeemDropdown)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 min-w-[100px]"
                    >
                      {redeemCurrency}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    {showRedeemDropdown && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowRedeemDropdown(false)} />
                        <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20">
                          {currencyOptions.map((curr) => (
                            <button
                              key={curr}
                              onClick={() => {
                                setRedeemCurrency(curr);
                                setShowRedeemDropdown(false);
                              }}
                              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                            >
                              {curr}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  <span className="text-gray-600">=</span>
                  <span className="text-sm text-gray-700">1 Kasi</span>
                </div>
              </div>
            </div>

            {/* Notifications Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Notifications</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Flagged Alerts</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={flaggedAlerts}
                      onChange={() => setFlaggedAlerts(!flaggedAlerts)}
                      className="sr-only peer"
                    />
                    <div className={`w-11 h-6 rounded-full peer ${
                      flaggedAlerts ? "bg-green-600" : "bg-gray-300"
                    } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Transaction Alerts</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={transactionAlerts}
                      onChange={() => setTransactionAlerts(!transactionAlerts)}
                      className="sr-only peer"
                    />
                    <div className={`w-11 h-6 rounded-full peer ${
                      transactionAlerts ? "bg-green-600" : "bg-gray-300"
                    } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Appearance Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Appearance</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">System Default</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="appearance"
                      checked={appearance === "system"}
                      onChange={() => setAppearance("system")}
                      className="sr-only peer"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      appearance === "system" ? "border-green-600" : "border-gray-300"
                    }`}>
                      {appearance === "system" && (
                        <div className="w-3 h-3 rounded-full bg-green-600"></div>
                      )}
                    </div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Light</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="appearance"
                      checked={appearance === "light"}
                      onChange={() => setAppearance("light")}
                      className="sr-only peer"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      appearance === "light" ? "border-green-600" : "border-gray-300"
                    }`}>
                      {appearance === "light" && (
                        <div className="w-3 h-3 rounded-full bg-green-600"></div>
                      )}
                    </div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Dark</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="appearance"
                      checked={appearance === "dark"}
                      onChange={() => setAppearance("dark")}
                      className="sr-only peer"
                    />
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      appearance === "dark" ? "border-green-600" : "border-gray-300"
                    }`}>
                      {appearance === "dark" && (
                        <div className="w-3 h-3 rounded-full bg-green-600"></div>
                      )}
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Currency Section */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-6">Currency</h2>
              
              <div className="flex items-start gap-4">
                <label className="text-sm text-gray-700 pt-2">Select your currency</label>
                <div className="relative">
                  <button
                    onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 min-w-[120px]"
                  >
                    {currency}
                    <ChevronDown className="w-4 h-4 ml-auto" />
                  </button>
                  {showCurrencyDropdown && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShowCurrencyDropdown(false)} />
                      <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-20">
                        {currencyOptions.map((curr) => (
                          <button
                            key={curr}
                            onClick={() => {
                              setCurrency(curr);
                              setShowCurrencyDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            {curr}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-yellow-500 text-white text-sm font-medium rounded-lg hover:bg-yellow-600">
                Save Changes
              </button>
              <button className="px-8 py-3 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}