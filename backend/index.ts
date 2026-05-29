import express from "express";
import { prisma } from "./utils/db";
import jwt from "jsonwebtoken"
import { authMiddleware } from "./middlewares/authmiddleware";
const app = express();


app.use(express.json())

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  const CreateUser = await prisma.user.create({
    data: {
      name,
      email,
      password,
    },
  });
  res.json({
    message: "User created successfully",
    CreateUser,
  });
});

app.post("/api/auth/login" , async (req, res)=>{
    const {email , password} = req.body

    const findUser = await prisma.user.findFirst({
        where:{
            email,
            password
        }
    })
    if(!findUser){
        return res.status(403).json({
            Message:"user not found"
        })
    }

    const token = jwt.sign({
        userId : findUser.id
    },"TripGenie112")

    res.json({
        message:"signIn successfully",
        token
    })

})

app.post("/api/upload", authMiddleware, async (require,res)=>{
    
})
app.post("/api/itinerary/generate", authMiddleware, async (require,res)=>{

})
app.get("/api/itinerary/history", authMiddleware, async (require,res)=>{

})
app.get("/api/share/:id", authMiddleware, async (require,res)=>{

})

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
