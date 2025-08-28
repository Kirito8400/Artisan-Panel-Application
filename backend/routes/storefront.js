import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/storefront/categories - Get all storefront categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await prisma.storefrontCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' }
    });
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching storefront categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// GET /api/storefront/categories/admin - Get all categories for admin (including inactive)
router.get('/categories/admin', async (req, res) => {
  try {
    const categories = await prisma.storefrontCategory.findMany({
      orderBy: { sortOrder: 'asc' }
    });
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching admin categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// POST /api/storefront/categories - Create new storefront category
router.post('/categories', async (req, res) => {
  try {
    const { name, description, image, itemCount, color, sortOrder } = req.body;
    
    if (!name || !description || !image || !color) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const category = await prisma.storefrontCategory.create({
      data: {
        name,
        description,
        image,
        itemCount: itemCount || 0,
        color,
        sortOrder: sortOrder || 0
      }
    });

    res.status(201).json({ category });
  } catch (error) {
    console.error('Error creating storefront category:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// PUT /api/storefront/categories/:id - Update storefront category
router.put('/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, image, itemCount, color, isActive, sortOrder } = req.body;

    const category = await prisma.storefrontCategory.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(image && { image }),
        ...(itemCount !== undefined && { itemCount }),
        ...(color && { color }),
        ...(isActive !== undefined && { isActive }),
        ...(sortOrder !== undefined && { sortOrder })
      }
    });

    res.json({ category });
  } catch (error) {
    console.error('Error updating storefront category:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// DELETE /api/storefront/categories/:id - Delete storefront category
router.delete('/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.storefrontCategory.delete({
      where: { id }
    });

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting storefront category:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

// GET /api/storefront/config - Get storefront configuration
router.get('/config', async (req, res) => {
  try {
    const config = await prisma.storefrontConfig.findMany();
    
    // Convert to key-value object
    const configObj = config.reduce((acc, item) => {
      acc[item.key] = item.value;
      return acc;
    }, {});

    res.json({ config: configObj });
  } catch (error) {
    console.error('Error fetching storefront config:', error);
    res.status(500).json({ error: 'Failed to fetch configuration' });
  }
});

// PUT /api/storefront/config - Update storefront configuration
router.put('/config', async (req, res) => {
  try {
    const { config } = req.body;

    if (!config || typeof config !== 'object') {
      return res.status(400).json({ error: 'Invalid configuration data' });
    }

    // Update or create configuration entries
    const updates = Object.entries(config).map(([key, value]) => 
      prisma.storefrontConfig.upsert({
        where: { key },
        update: { value: String(value) },
        create: { key, value: String(value) }
      })
    );

    await Promise.all(updates);

    res.json({ message: 'Configuration updated successfully' });
  } catch (error) {
    console.error('Error updating storefront config:', error);
    res.status(500).json({ error: 'Failed to update configuration' });
  }
});

// GET /api/storefront/featured-products - Get featured products for "Our Collection"
router.get('/featured-products', async (req, res) => {
  try {
    const featuredProducts = await prisma.product.findMany({
      where: {
        status: 'APPROVED',
        isPublished: true
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 12 // Limit to 12 featured products
    });

    res.json({ products: featuredProducts });
  } catch (error) {
    console.error('Error fetching featured products:', error);
    res.status(500).json({ error: 'Failed to fetch featured products' });
  }
});

export default router;