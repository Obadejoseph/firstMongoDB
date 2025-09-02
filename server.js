require('dotenv').config();
require('./database/database')
const express = require('express');

const PORT = process.env.PORT || 3467;
const userRouter = require('./router/userRouter');
const app = express(); 

app.use(express.json());
 app.use(userRouter);
app.listen(PORT, ()=>{
    console.log(`server is run on Port${PORT}`);
    
}) 