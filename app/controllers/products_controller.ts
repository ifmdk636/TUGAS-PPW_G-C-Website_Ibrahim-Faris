import Product from '#models/product'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProductsController {
  // Get all products with optional search
  public async index({ request, response }: HttpContext) {
    const { search } = request.qs()
    const query = Product.query()

    if (search) {
      query
        .where('title_product', 'like', `%${search}%`)
        .orWhere('description', 'like', `%${search}%`)
    }

    const products = await query.exec()
    return response.json(products)
  }

  // Get a single product by ID
  public async show({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    return response.json(product)
  }

  // Create a new product
  public async store({ request, response }: HttpContext) {
    const data = request.only(['image', 'title_product', 'description', 'price'])
    const product = await Product.create(data)
    return response.status(201).json(product)
  }

  // Update a product
  public async update({ params, request, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    const data = request.only(['image', 'title_product', 'description', 'price'])
    product.merge(data)
    await product.save()
    return response.json(product)
  }

  // Delete a product
  public async destroy({ params, response }: HttpContext) {
    const product = await Product.findOrFail(params.id)
    await product.delete()
    return response.status(204).json(null)
  }
}