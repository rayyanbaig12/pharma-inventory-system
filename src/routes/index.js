import { Router } from 'express';
import categoriesRouter from './categories.js';
import suppliersRouter from './suppliers.js';
import productsRouter from './products.js';
import batchesRouter from './batches.js';
import stockMovementsRouter from './stock-movements.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    service: 'Pharma API',
    resources: {
      categories: '/api/categories',
      suppliers: '/api/suppliers',
      products: '/api/products',
      batches: '/api/batches',
      stockMovements: '/api/stock-movements',
    },
  });
});

router.use('/categories', categoriesRouter);
router.use('/suppliers', suppliersRouter);
router.use('/products', productsRouter);
router.use('/batches', batchesRouter);
router.use('/stock-movements', stockMovementsRouter);

export default router;
