const express = require('express')
const bodyparser = require('body-parser')
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cors({
    origin:"*",
    methods:['GET',"POST","OPTIONS","DELETE","UPDATE"],
    allowedHeaders:["Content-Type"],
    credentials:false
}))

const authRouter = require('./routers/authRouter')

app.use('/api/v1/auth', authRouter);

module.exports = app;