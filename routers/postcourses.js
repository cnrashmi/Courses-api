import express from 'express';
import { createDataBaseConnection } from '../app.js';

const router = express.Router();


router.post('/', async (req, res) => {
  const { course_name, fees, duration, end_day } = req.body;

  
  if (!course_name || !fees || !duration || !end_day) {
    return res.send('All fields required.');
  }

  try {
    const connection = await createDataBaseConnection();
    const [result] = await connection.query(
      'INSERT INTO courses (course_name, fees, duration, end_day) VALUES (?, ?, ?, ?)',
      [course_name, fees, duration, end_day]);
    

    res.send({
      message: ' Course added successfully!',
      courseId: result.insertId,
    });

    await connection.end();
  } catch (err) {
    console.error(' Database error:', err.message);
    res.send('Error');
  }
});

export default router;
