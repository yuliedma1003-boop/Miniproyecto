import { Router } from 'express';
import {
  getInventory,
  getInventoryById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem
} from '../controllers/inventory.controller';

const router = Router();

router.get('/', getInventory);
router.get('/:id', getInventoryById);
router.post('/', createInventoryItem);
router.patch('/:id', updateInventoryItem);
router.delete('/:id', deleteInventoryItem);

export default router;