import React, { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import ScrollToTop from "./components/ScrollToTop.jsx"
import SearchResults from "./components/SearchResults.jsx"

import HomePage from "./pages/HomePage.jsx"
import CategoriesPage from "./pages/CategoriesPage.jsx"
import PopularPage from "./pages/PopularPage.jsx"
import AboutPage from "./pages/AboutPage.jsx"
import FaqPage from "./pages/FaqPage.jsx"
import CategoryPage from "./pages/CategoryPage.jsx"
import LegalPage from "./pages/LegalPage.jsx"

export default function App() {
  const [query, setQuery] = useState("")
  const location = useLocation()
  const isSearching = query.trim().length > 0

  // Navigating to another page clears the global search overlay
  useEffect(() => {
    setQuery("")
  }, [location.pathname])

  return (
    <>
      <ScrollToTop />
      <Header query={query} setQuery={setQuery} />

      {isSearching ? (
        <SearchResults query={query} setQuery={setQuery} />
      ) : (
        <Routes>
          <Route
            path="/"
            element={<HomePage query={query} setQuery={setQuery} />}
          />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/popular" element={<PopularPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/c/:slug" element={<CategoryPage setQuery={setQuery} />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/legal/:slug" element={<LegalPage />} />
        </Routes>
      )}

      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  )
}