import express from 'express';
import { createDataBaseConnection } from '../app.js';

const router = express.Router();

router.delete("/:id", async (req, res) => {
  const courseid = req.params.id;

  try {

    const connection = await createDataBaseConnection();
    const [result] = await connection.query(
      "DELETE FROM courses WHERE id = ?",
      [courseid]
    );

    await connection.end();

    res.send({ message: "Course deleted" });
  } catch (err) {
    console.error("Error deleting course:", err);
    res.send({ error: "Internal server error" });
  }
});

export default router;