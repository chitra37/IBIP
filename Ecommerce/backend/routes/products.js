import express from 'express';
import {
  createProduct,
  getAllProducts,
  deleteProduct,
  updateProduct
} from '../controllers/productController.js';

import { verifyAdmin } from '../middleware/auth.js';
import { upload } from '../middleware/multer.js'; // ✅ named import

const router = express.Router();

router.get('/', getAllProducts);
router.post('/', verifyAdmin, upload.single('image'), createProduct);
router.put('/:id', verifyAdmin, upload.single('image'), updateProduct);
router.delete('/:id', verifyAdmin, deleteProduct);

export default router;
