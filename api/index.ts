import express from 'express';
import { createApiRouter } from '../src/server/apiRouter.js';

const app = express();
app.use(express.json());
app.use(createApiRouter());

export default app;
