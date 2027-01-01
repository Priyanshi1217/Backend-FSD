import express from 'express'
import cors from 'cors'
const app=express();
app.use(cors());
app.use('/files',express.static("Files"));
app.listen(5008,()=>{
    console.log("server is running on http://localhost:5008");
})