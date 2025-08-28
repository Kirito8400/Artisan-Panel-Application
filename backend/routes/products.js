import express from 'express';
import { body, validationResult, param, query } from 'express-validator';
import prisma from '../lib/prisma.js';

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation Error',
      details: errors.array()
    });
  }
  next();
};

// GET /api/products - Get all products with filtering and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('category').optional().isString().withMessage('Category must be a string'),
  query('status').optional().isIn(['PENDING', 'APPROVED', 'REJECTED', 'PUBLISHED']).withMessage('Invalid status'),
  query('userId').optional().isString().withMessage('UserId must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { page = 1, limit = 10, category, status, userId, search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Build where clause
    const where = {};
    if (category) where.category = category;
    if (status) where.status = status;
    if (userId) where.userId = userId;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip: parseInt(skip),
        take: parseInt(limit),
        include: {
          user: {
            select: { id: true, name: true, email: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ]);
    
    res.json({
      products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:id - Get a single product by ID
router.get('/:id', [
  param('id').isString().withMessage('Product ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /api/products - Create a new product
router.post('/', [
  body('name').isString().isLength({ min: 1, max: 255 }).withMessage('Name is required and must be less than 255 characters'),
  body('description').isString().isLength({ min: 1, max: 2000 }).withMessage('Description is required and must be less than 2000 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').isString().isLength({ min: 1, max: 100 }).withMessage('Category is required and must be less than 100 characters'),
  body('userId').isString().withMessage('User ID is required'),
  body('imageUrl').optional().isString().withMessage('Image URL must be a string'),
  body('materials').optional().isString().isLength({ max: 500 }).withMessage('Materials must be less than 500 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { name, description, price, category, userId, imageUrl, materials } = req.body;
    
    // Verify user exists
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        userId,
        imageUrl: imageUrl || null,
        materials: materials || null
      },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });
    
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', [
  param('id').isString().withMessage('Product ID must be a string'),
  body('name').optional().isString().isLength({ min: 1, max: 255 }).withMessage('Name must be less than 255 characters'),
  body('description').optional().isString().isLength({ min: 1, max: 2000 }).withMessage('Description must be less than 2000 characters'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').optional().isString().isLength({ min: 1, max: 100 }).withMessage('Category must be less than 100 characters'),
  body('imageUrl').optional().isURL().withMessage('Image URL must be a valid URL'),
  body('status').optional().isIn(['PENDING', 'APPROVED', 'REJECTED', 'PUBLISHED']).withMessage('Invalid status'),
  body('isPublished').optional().isBoolean().withMessage('isPublished must be a boolean'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Check if product exists
    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Convert price to float if provided
    if (updateData.price) {
      updateData.price = parseFloat(updateData.price);
    }
    
    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });
    
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', [
  param('id').isString().withMessage('Product ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if product exists
    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    await prisma.product.delete({ where: { id } });
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// PATCH /api/products/:id/publish - Toggle product publish status
router.patch('/:id/publish', [
  param('id').isString().withMessage('Product ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const updatedProduct = await prisma.product.update({
      where: { id },
      data: { 
        isPublished: !product.isPublished,
        status: !product.isPublished ? 'PUBLISHED' : 'PENDING'
      },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });
    
    res.json(updatedProduct);
  } catch (error) {
    console.error('Error toggling product publish status:', error);
    res.status(500).json({ error: 'Failed to update product publish status' });
  }
});

export default router;