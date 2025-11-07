import express from "express"
import cors from "cors"
const PORT = 4000;
const app = express();

app.use(express.json());
app.use(cors(
{
    origin: [
         "http://localhost:5173",
         "http://localhost:5174"
    ]
}
))

app.get("/api", (req,res)=>{
     res.json({ message: "Response from the API" });
})

app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Port is listening at :http://localhost:${PORT}`);
})