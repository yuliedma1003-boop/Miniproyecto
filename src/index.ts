import express from 'express';
import inventoryRoutes from './routes/inventory.routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/inventory', inventoryRoutes);

app.listen(PORT, () => {
  console.log(`Servidor de TechStore corriendo en http://localhost:${PORT}`);
});