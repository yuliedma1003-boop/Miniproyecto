import type { Request, Response } from 'express';
import { inventory, generateNextId } from '../data/inventory';
import type { InventoryItem } from '../types/inventory';

// GET /api/inventory
export const getInventory = (req: Request, res: Response): void => {
  const { active, search } = req.query;
  let filtered = [...inventory];

  if (active !== undefined) {
    if (active === 'true') {
      filtered = filtered.filter(item => item.active === true);
    } else if (active === 'false') {
      filtered = filtered.filter(item => item.active === false);
    } else {
      res.status(400).json({ error: 'El parámetro active debe ser true o false' });
      return;
    }
  }

  if (typeof search === 'string' && search.trim() !== '') {
    const term = search.trim().toLowerCase();
    filtered = filtered.filter(item => item.name.toLowerCase().includes(term));
  }

  res.status(200).json({
    success: true,
    total: filtered.length,
    data: filtered
  });
};

// GET /api/inventory/:id
export const getInventoryById = (req: Request, res: Response): void => {
  const numericId = Number(req.params.id);

  if (isNaN(numericId) || !Number.isInteger(numericId) || numericId <= 0) {
    res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
    return;
  }

  const item = inventory.find(i => i.id === numericId);
  if (!item) {
    res.status(404).json({ error: 'Elemento no encontrado' });
    return;
  }

  res.status(200).json(item);
};

// POST /api/inventory
export const createInventoryItem = (req: Request, res: Response): void => {
  const { name, sku, price, stock, active } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'Nombre inválido o vacío' });
    return;
  }
  if (typeof sku !== 'string' || sku.trim() === '') {
    res.status(400).json({ error: 'SKU inválido o vacío' });
    return;
  }
  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
    res.status(400).json({ error: 'El precio debe ser un número mayor a 0' });
    return;
  }
  if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
    res.status(400).json({ error: 'El stock debe ser un entero mayor o igual a 0' });
    return;
  }
  if (typeof active !== 'boolean') {
    res.status(400).json({ error: 'El campo active debe ser booleano' });
    return;
  }

  const newItem: InventoryItem = {
    id: generateNextId(),
    name: name.trim(),
    sku: sku.trim(),
    price,
    stock,
    active
  };

  inventory.push(newItem);
  res.status(201).json(newItem);
};

// PATCH /api/inventory/:id
export const updateInventoryItem = (req: Request, res: Response): void => {
  const numericId = Number(req.params.id);

  if (isNaN(numericId) || !Number.isInteger(numericId) || numericId <= 0) {
    res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
    return;
  }

  const index = inventory.findIndex(i => i.id === numericId);
  if (index === -1) {
    res.status(404).json({ error: 'Elemento no encontrado' });
    return;
  }

  const bodyKeys = Object.keys(req.body);
  const allowedFields = ['name', 'sku', 'price', 'stock', 'active'];

  if (bodyKeys.length === 0 || 'id' in req.body) {
    res.status(400).json({ error: 'Body vacío o intento no permitido de modificar id' });
    return;
  }

  if (bodyKeys.some(key => !allowedFields.includes(key))) {
    res.status(400).json({ error: 'Propiedades desconocidas en la solicitud' });
    return;
  }

  const { name, sku, price, stock, active } = req.body;

  if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
    res.status(400).json({ error: 'Nombre inválido' });
    return;
  }
  if (sku !== undefined && (typeof sku !== 'string' || sku.trim() === '')) {
    res.status(400).json({ error: 'SKU inválido' });
    return;
  }
  if (price !== undefined && (typeof price !== 'number' || !Number.isFinite(price) || price <= 0)) {
    res.status(400).json({ error: 'Precio inválido' });
    return;
  }
  if (stock !== undefined && (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0)) {
    res.status(400).json({ error: 'Stock inválido' });
    return;
  }
  if (active !== undefined && typeof active !== 'boolean') {
    res.status(400).json({ error: 'Active debe ser booleano' });
    return;
  }

  const current = inventory[index];
  const updatedItem: InventoryItem = {
    id: current.id,
    name: name !== undefined ? name.trim() : current.name,
    sku: sku !== undefined ? sku.trim() : current.sku,
    price: price !== undefined ? price : current.price,
    stock: stock !== undefined ? stock : current.stock,
    active: active !== undefined ? active : current.active
  };

  inventory[index] = updatedItem;
  res.status(200).json(inventory[index]);
};

// DELETE /api/inventory/:id
export const deleteInventoryItem = (req: Request, res: Response): void => {
  const numericId = Number(req.params.id);

  if (isNaN(numericId) || !Number.isInteger(numericId) || numericId <= 0) {
    res.status(400).json({ error: 'El ID debe ser un número entero positivo' });
    return;
  }

  const index = inventory.findIndex(i => i.id === numericId);
  if (index === -1) {
    res.status(404).json({ error: 'Elemento no encontrado' });
    return;
  }

  inventory.splice(index, 1);
  res.status(204).send();
};