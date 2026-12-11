import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { createApiRouter } from './src/server/apiRouter.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(createApiRouter());

// Direct standalone MP4 video serving route (streams video directly in any browser/player)
app.get(['/acreflow_demo_video.mp4', '/demo.mp4', '/video.mp4'], (_req: Request, res: Response) => {
  const videoPath = path.resolve(process.cwd(), 'public/acreflow_demo_video.mp4');
  res.setHeader('Content-Type', 'video/mp4');
  res.sendFile(videoPath);
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AcreFlow AI] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
