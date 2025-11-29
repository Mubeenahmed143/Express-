import express from 'express';

const router = express.Router();

router.get('/', (req,res)=> {
    res.send('Welcome to our Middleware Routing');
});

export default router ;