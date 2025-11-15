import express from 'express';
import { createDataBaseConnection } from '../app.js';

const router = express.Router();

router.patch("/:id", async (req, res) => {
  const courseId = req.params.id;
  const connection = await createDataBaseConnection();
  const { id, course_name, fees, duration, end_day } = req.body;

    if (!course_name || !fees || !duration || !end_day) {
    return res.send("All fields are required!");
  }

  try {
  
    const connection = await createDataBaseConnection();

  
    const [result] = await connection.query(
      "UPDATE courses SET course_name = ?, fees = ?, duration = ?, end_day = ? WHERE id = ?",
      [course_name, fees, duration, end_day, courseId]
    );
  
    res.send("Course updated successfully!");

    await connection.end();
  } catch (err) {
    console.error("Database error:", err.message);
    res.send("Something went wrong!");
  }
});

export default router;