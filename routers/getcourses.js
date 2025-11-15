import express from 'express';
import { createDataBaseConnection } from '../app.js';

const router = express.Router();

// GET all courses
router.get('/', async (req, res) => {
  try {
    const connection = await createDataBaseConnection();
    const [results] = await connection.query('SELECT * FROM courses');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.send('Server errors');
  }
});

// GET one course by id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await createDataBaseConnection();
    const [results] = await connection.query('SELECT * FROM courses WHERE id = ?', [id]);

    if (!results || results.length === 0) {
      return res.send('Course not found');
    }

    res.json(results[0]);
  } catch (err) {
    console.error(err);
    res.send('Server error');
  }
});

export default router;
