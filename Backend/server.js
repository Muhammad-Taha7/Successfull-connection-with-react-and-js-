import app from "./app.js";
import express from 'express';
import zod from 'zod';

import { configDotenv } from "dotenv";
configDotenv();


const envSchema = zod.object({
    PORT: zod.coerce.number()
})


const env = envSchema.parse(process.env);
const port = env.PORT;

app.listen(port, ()=>
{
    console.log("server is running");
});

app.get('/api', (req, res) => {
    res.json({message: "Hello World"});
});