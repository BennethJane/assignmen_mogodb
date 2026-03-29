const express = require('express')
require('dotenv').config()
const PORT = 2025
require('./database/database');
const userRouter = require('./routes/userRouter')

const app = express();

app.use(express.json())
app.use(userRouter)


app.listen(PORT,()=>{
 console.log(`app listening to Port:${PORT}`)
})