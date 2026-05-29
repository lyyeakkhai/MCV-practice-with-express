import { articles } from '../models/data.js';

export const getArticles = (req, res) => {
    res.json(articles);
};
