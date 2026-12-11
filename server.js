const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

// Seed data
const MENU_SEED = [
  { name: 'Margherita Pizza', price: 12.99, category: 'Pizza', description: 'Classic tomato and mozzarella' },
  { name: 'Caesar Salad', price: 9.99, category: 'Salad', description: 'Romaine, croutons, parmesan' },
  { name: 'Tiramisu', price: 6.99, category: 'Dessert', description: 'Coffee-flavored Italian dessert' }
];

const PHOTOS_SEED = [
  { alt: 'Restaurant interior', url: '/images/interior.jpg', caption: 'Cozy dining area' },
  { alt: 'Chef in kitchen', url: '/images/kitchen.jpg', caption: 'Our talented chef' },
  { alt: 'Outdoor terrace', url: '/images/terrace.jpg', caption: 'Al fresco dining' }
];

const HOURS_SEED = [
  { day: 'Monday', open: '09:00', close: '22:00' },
  { day: 'Tuesday', open: '09:00', close: '22:00' },
  { day: 'Wednesday', open: '09:00', close: '22:00' }
];

async function start() {
  const menu = store.collection('menu');
  const photos = store.collection('photos');
  const hours = store.collection('hours');

  await menu.init(MENU_SEED);
  await photos.init(PHOTOS_SEED);
  await hours.init(HOURS_SEED);

  // ----- MENU -----
  app.get('/api/menu', async (req, res) => {
    try {
      const items = await menu.list();
      res.json(items);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/menu', async (req, res) => {
    try {
      const { name, price, category, description } = req.body;
      const item = await menu.create({ name, price, category, description });
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/menu/:id', async (req, res) => {
    try {
      const item = await menu.get(Number(req.params.id));
      if (!item) return res.status(404).json({ error: 'not found' });
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/menu/:id', async (req, res) => {
    try {
      const { name, price, category, description } = req.body;
      const updated = await menu.update(Number(req.params.id), { name, price, category, description });
      if (!updated) return res.status(404).json({ error: 'not found' });
      res.json(updated);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/menu/:id', async (req, res) => {
    try {
      const deleted = await menu.remove(Number(req.params.id));
      if (!deleted) return res.status(404).json({ error: 'not found' });
      res.status(204).end();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // ----- PHOTOS -----
  app.get('/api/photos', async (req, res) => {
    try {
      const items = await photos.list();
      res.json(items);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/photos', async (req, res) => {
    try {
      const { alt, url, caption } = req.body;
      const item = await photos.create({ alt, url, caption });
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/photos/:id', async (req, res) => {
    try {
      const item = await photos.get(Number(req.params.id));
      if (!item) return res.status(404).json({ error: 'not found' });
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // ----- HOURS -----
  app.get('/api/hours', async (req, res) => {
    try {
      const items = await hours.list();
      res.json(items);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/hours/:id', async (req, res) => {
    try {
      const { day, open, close } = req.body;
      const updated = await hours.update(Number(req.params.id), { day, open, close });
      if (!updated) return res.status(404).json({ error: 'not found' });
      res.json(updated);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // 404 for unknown /api routes
  app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
