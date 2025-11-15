import express from 'express';
import mysql from 'mysql2/promise';
//courses
import getCoursesRoutes from "./routers/getcourses.js";
import postCourseRoutes from './routers/postcourses.js';
import putCourseRoutes from './routers/putcourses.js';
import patchCourseRoutes from './routers/patchcourses.js';
import deleteCourseRoutes from './routers/deletecourses.js';



const app = express();
app.use(express.json());

export async function createDataBaseConnection() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'codingnest',
  });
  return connection;
}

app.use('/courses', getCoursesRoutes);
app.use('/courses', postCourseRoutes);
app.use('/courses', putCourseRoutes);
app.use('/courses', patchCourseRoutes);
app.use('/courses', deleteCourseRoutes);

const port = 3000;
app.listen(port, () => {
  console.log("Server started at 3000");
});
