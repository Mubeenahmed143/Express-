import express from  'express'
const router=express.Router();
import StudentController from '../controllers/studentcontroller.js';

router.get('/',StudentController.GetAllDoc)

router.post('/',StudentController.CreateDoc)


router.get('/:id',StudentController.GetSingleADocById)
router.delete('/:id',StudentController.deleteDocById)
router.put('/:id',StudentController.updateDocById)



export default router