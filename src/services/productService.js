import api from './api'

export const productService = {
  /**
   * GET /products?offset=0&limit=200
   * Fetch semua produk sekaligus untuk search client-side
   */
  getAllProducts: async () => {
    const response = await api.get('/products', {
      params: { offset: 0, limit: 200 },
    })
    return response.data
  },

  /**
   * GET /products?offset=X&limit=Y
   * Fetch produk dengan server-side pagination (opsional)
   */
  getProducts: async (offset = 0, limit = 10) => {
    const response = await api.get('/products', {
      params: { offset, limit },
    })
    return response.data
  },

  /**
   * POST /products
   * Body: { title, price, description, categoryId, images }
   */
  createProduct: async (productData) => {
    const response = await api.post('/products', productData)
    return response.data
  },

  /**
   * GET /categories
   */
  getCategories: async () => {
    const response = await api.get('/categories')
    return response.data
  },
}