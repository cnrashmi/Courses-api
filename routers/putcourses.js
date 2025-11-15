import express from 'express';
import { createDataBaseConnection } from '../app.js';

const router = express.Router();

router.put('/:id', async(req , res)=>{
    try{
        const id = req.params.id;
        const { course_name, fees, duration, end_day } = req.body;
         if (!course_name || !fees || !duration || !end_day) {
         return res.send('All fields required.');
  }
         const connection = await createDataBaseConnection();
         const [result] = await connection.query(
                'UPDATE courses SET course_name = ? ,fees = ? , duration = ? , end_day =? WHERE id= ?',
                 [course_name, fees, duration, end_day,id]);
    
        res.send(' Course Updated .');
    }
    catch (err) {
    console.error(err);
    res.send('Server error');  
  }s
} )
export default router;