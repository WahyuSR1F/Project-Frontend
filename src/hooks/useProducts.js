'use client'

import { useState, useEffect, useCallback } from 'react'
import { productService } from '@/services/productService'

const ITEMS_PER_PAGE = 10

export function useProducts() {
  const [allProducts, setAllProducts]           = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchQuery, setSearchQuery]           = useState('')
  const [currentPage, setCurrentPage]           = useState(1)
  const [loading, setLoading]                   = useState(true)
  const [error, setError]                       = useState(null)

  // Fetch semua produk sekali saat mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await productService.getAllProducts()
        setAllProducts(data)
        setFilteredProducts(data)
      } catch (err) {
        setError(err.message || 'Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // Filter produk saat searchQuery berubah
  useEffect(() => {
    const q = searchQuery.toLowerCase().trim()
    const filtered = q
      ? allProducts.filter((p) => p.title.toLowerCase().includes(q))
      : allProducts

    setFilteredProducts(filtered)
    setCurrentPage(1) // reset ke halaman 1 saat search
  }, [searchQuery, allProducts])

  // Hitung total halaman dan slice produk untuk halaman aktif
  const totalPages       = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  // Tambah produk baru ke state lokal tanpa reload
  const addProduct = useCallback((newProduct) => {
    setAllProducts((prev) => [newProduct, ...prev])
  }, [])

  return {
    products: paginatedProducts,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    addProduct,
  }
}