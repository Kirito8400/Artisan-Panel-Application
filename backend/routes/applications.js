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

// GET /api/applications - Get all applications with filtering and pagination
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('status').optional().isIn(['PENDING', 'APPROVED', 'REJECTED']).withMessage('Invalid status'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Build where clause
    const where = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    const [applications, total] = await Promise.all([
      prisma.application.findMany({
        where,
        skip: parseInt(skip),
        take: parseInt(limit),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.application.count({ where })
    ]);
    
    res.json({
      applications,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET /api/applications/:id - Get a single application by ID
router.get('/:id', [
  param('id').isString().withMessage('Application ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const application = await prisma.application.findUnique({
      where: { id }
    });
    
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ error: 'Failed to fetch application' });
  }
});

// POST /api/applications - Create a new application
router.post('/', [
  body('name').isString().isLength({ min: 1, max: 255 }).withMessage('Name is required and must be less than 255 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').isString().isLength({ min: 1, max: 20 }).withMessage('Phone is required and must be less than 20 characters'),
  body('address').isString().isLength({ min: 1, max: 500 }).withMessage('Address is required and must be less than 500 characters'),
  body('skillDescription').isString().isLength({ min: 1, max: 1000 }).withMessage('Skill description is required and must be less than 1000 characters'),
  body('experience').isString().isLength({ min: 1, max: 1000 }).withMessage('Experience is required and must be less than 1000 characters'),
  body('idProofUrl').optional().isURL().withMessage('ID proof URL must be a valid URL'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { name, email, phone, address, skillDescription, experience, idProofUrl } = req.body;
    
    // Check if application with email already exists
    const existingApplication = await prisma.application.findUnique({ where: { email } });
    if (existingApplication) {
      return res.status(400).json({ error: 'Application with this email already exists' });
    }
    
    const application = await prisma.application.create({
      data: {
        name,
        email,
        phone,
        address,
        skillDescription,
        experience,
        idProofUrl: idProofUrl || null
      }
    });
    
    res.status(201).json(application);
  } catch (error) {
    console.error('Error creating application:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// PUT /api/applications/:id - Update an application
router.put('/:id', [
  param('id').isString().withMessage('Application ID must be a string'),
  body('name').optional().isString().isLength({ min: 1, max: 255 }).withMessage('Name must be less than 255 characters'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('phone').optional().isString().isLength({ min: 1, max: 20 }).withMessage('Phone must be less than 20 characters'),
  body('address').optional().isString().isLength({ min: 1, max: 500 }).withMessage('Address must be less than 500 characters'),
  body('skillDescription').optional().isString().isLength({ min: 1, max: 1000 }).withMessage('Skill description must be less than 1000 characters'),
  body('experience').optional().isString().isLength({ min: 1, max: 1000 }).withMessage('Experience must be less than 1000 characters'),
  body('idProofUrl').optional().isURL().withMessage('ID proof URL must be a valid URL'),
  body('status').optional().isIn(['PENDING', 'APPROVED', 'REJECTED']).withMessage('Invalid status'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Check if application exists
    const existingApplication = await prisma.application.findUnique({ where: { id } });
    if (!existingApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    // If email is being updated, check for conflicts
    if (updateData.email && updateData.email !== existingApplication.email) {
      const emailConflict = await prisma.application.findUnique({ where: { email: updateData.email } });
      if (emailConflict) {
        return res.status(400).json({ error: 'Application with this email already exists' });
      }
    }
    
    const application = await prisma.application.update({
      where: { id },
      data: updateData
    });
    
    res.json(application);
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// DELETE /api/applications/:id - Delete an application
router.delete('/:id', [
  param('id').isString().withMessage('Application ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if application exists
    const existingApplication = await prisma.application.findUnique({ where: { id } });
    if (!existingApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    await prisma.application.delete({ where: { id } });
    
    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    console.error('Error deleting application:', error);
    res.status(500).json({ error: 'Failed to delete application' });
  }
});

// PATCH /api/applications/:id/approve - Approve an application and create user
router.patch('/:id/approve', [
  param('id').isString().withMessage('Application ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const application = await prisma.application.findUnique({ where: { id } });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    if (application.status === 'APPROVED') {
      return res.status(400).json({ error: 'Application is already approved' });
    }
    
    // Use transaction to ensure data consistency
    const result = await prisma.$transaction(async (tx) => {
      // Update application status
      const updatedApplication = await tx.application.update({
        where: { id },
        data: { status: 'APPROVED' }
      });
      
      // Create user from application data
      const user = await tx.user.create({
        data: {
          email: application.email,
          name: application.name,
          phone: application.phone,
          address: application.address,
          skillDescription: application.skillDescription,
          experience: application.experience,
          isVerified: true
        }
      });
      
      return { application: updatedApplication, user };
    });
    
    res.json({
      message: 'Application approved and user created successfully',
      application: result.application,
      user: result.user
    });
  } catch (error) {
    console.error('Error approving application:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    res.status(500).json({ error: 'Failed to approve application' });
  }
});

// PATCH /api/applications/:id/reject - Reject an application
router.patch('/:id/reject', [
  param('id').isString().withMessage('Application ID must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { id } = req.params;
    
    const application = await prisma.application.findUnique({ where: { id } });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    
    const updatedApplication = await prisma.application.update({
      where: { id },
      data: { status: 'REJECTED' }
    });
    
    res.json({
      message: 'Application rejected successfully',
      application: updatedApplication
    });
  } catch (error) {
    console.error('Error rejecting application:', error);
    res.status(500).json({ error: 'Failed to reject application' });
  }
});

// GET /api/applications/stats - Get application statistics
router.get('/stats/overview', async (req, res) => {
  try {
    const stats = await prisma.application.groupBy({
      by: ['status'],
      _count: { status: true }
    });
    
    const total = await prisma.application.count();
    
    const formattedStats = {
      total,
      statusBreakdown: stats.reduce((acc, stat) => {
        acc[stat.status] = stat._count.status;
        return acc;
      }, {})
    };
    
    res.json(formattedStats);
  } catch (error) {
    console.error('Error fetching application stats:', error);
    res.status(500).json({ error: 'Failed to fetch application statistics' });
  }
});

export default router;