import express from 'express';
import cors from 'cors';
import stocksRouter from './api/stocks';
import newsRouter from './api/news';
const router = express.Router();

router.use(cors());
/* API routes */
router.use('/stocks', stocksRouter);
router.use('/news', newsRouter);

export default router;