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

// GET /api/users - Get all users with pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('verified').optional().isBoolean().withMessage('Verified must be a boolean'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { page = 1, limit = 10, verified, search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Build where clause
    const where = {};
    if (verified !== undefined) where.isVerified = verified === 'true';
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip: parseInt(skip),
        take: parseInt(limit),
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          address: true,
          skillDescription: true,
          experience: true,
          earnings: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
          _count: {
            products: true
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.user.count({ where })
    ]);
    
    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET /api/users/:id - Get a single user by ID
router.get('/:id', [
  param('id').isString().withMessage('User ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        skillDescription: true,
        experience: true,
        earnings: true,
        isVerified: true,
        createdAt: true,
        updatedAt: true,
        products: {
          select: {
            id: true,
            name: true,
            price: true,
            category: true,
            status: true,
            isPublished: true,
            createdAt: true
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// POST /api/users - Create a new user
router.post('/', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('name').isString().isLength({ min: 1, max: 255 }).withMessage('Name is required and must be less than 255 characters'),
  body('phone').optional().isString().isLength({ max: 20 }).withMessage('Phone must be less than 20 characters'),
  body('address').optional().isString().isLength({ max: 500 }).withMessage('Address must be less than 500 characters'),
  body('skillDescription').optional().isString().isLength({ max: 1000 }).withMessage('Skill description must be less than 1000 characters'),
  body('experience').optional().isString().isLength({ max: 1000 }).withMessage('Experience must be less than 1000 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { email, name, phone, address, skillDescription, experience } = req.body;
    
    // Check if user with email already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    
    const user = await prisma.user.create({
      data: {
        email,
        name,
        phone: phone || null,
        address: address || null,
        skillDescription: skillDescription || null,
        experience: experience || null
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        skillDescription: true,
        experience: true,
        earnings: true,
        isVerified: true,
        createdAt: true,
        updatedAt: true
      }
    });
    
    res.status(201).json(user);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// PUT /api/users/:id - Update a user
router.put('/:id', [
  param('id').isString().withMessage('User ID must be a string'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('name').optional().isString().isLength({ min: 1, max: 255 }).withMessage('Name must be less than 255 characters'),
  body('phone').optional().isString().isLength({ max: 20 }).withMessage('Phone must be less than 20 characters'),
  body('address').optional().isString().isLength({ max: 500 }).withMessage('Address must be less than 500 characters'),
  body('skillDescription').optional().isString().isLength({ max: 1000 }).withMessage('Skill description must be less than 1000 characters'),
  body('experience').optional().isString().isLength({ max: 1000 }).withMessage('Experience must be less than 1000 characters'),
  body('earnings').optional().isFloat({ min: 0 }).withMessage('Earnings must be a positive number'),
  body('isVerified').optional().isBoolean().withMessage('isVerified must be a boolean'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { id } });
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // If email is being updated, check for conflicts
    if (updateData.email && updateData.email !== existingUser.email) {
      const emailConflict = await prisma.user.findUnique({ where: { email: updateData.email } });
      if (emailConflict) {
        return res.status(400).json({ error: 'User with this email already exists' });
      }
    }
    
    // Convert earnings to float if provided
    if (updateData.earnings) {
      updateData.earnings = parseFloat(updateData.earnings);
    }
    
    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        skillDescription: true,
        experience: true,
        earnings: true,
        isVerified: true,
        createdAt: true,
        updatedAt: true
      }
    });
    
    res.json(user);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE /api/users/:id - Delete a user
router.delete('/:id', [
  param('id').isString().withMessage('User ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { id } });
    if (!existingUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Delete user (this will cascade delete products due to schema)
    await prisma.user.delete({ where: { id } });
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// PATCH /api/users/:id/verify - Toggle user verification status
router.patch('/:id/verify', [
  param('id').isString().withMessage('User ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isVerified: !user.isVerified },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        address: true,
        skillDescription: true,
        experience: true,
        earnings: true,
        isVerified: true,
        createdAt: true,
        updatedAt: true
      }
    });
    
    res.json(updatedUser);
  } catch (error) {
    console.error('Error toggling user verification:', error);
    res.status(500).json({ error: 'Failed to update user verification status' });
  }
});

// GET /api/users/:id/stats - Get user statistics
router.get('/:id/stats', [
  param('id').isString().withMessage('User ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const stats = await prisma.product.groupBy({
      by: ['status'],
      where: { userId: id },
      _count: { status: true }
    });
    
    const totalProducts = await prisma.product.count({ where: { userId: id } });
    const publishedProducts = await prisma.product.count({ 
      where: { userId: id, isPublished: true } 
    });
    
    const formattedStats = {
      totalProducts,
      publishedProducts,
      pendingProducts: totalProducts - publishedProducts,
      statusBreakdown: stats.reduce((acc, stat) => {
        acc[stat.status] = stat._count.status;
        return acc;
      }, {}),
      earnings: user.earnings
    };
    
    res.json(formattedStats);
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: 'Failed to fetch user statistics' });
  }
});

export default router;