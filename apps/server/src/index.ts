import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'express-backend' });
});

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'Hello from Express backend' });
});

app.listen(port, () => {
  console.log(`Express backend listening on http://localhost:${port}`);
});
