import express from 'express'
import  cors from 'cors'
import mongoose  from 'mongoose'
import conection from './test/mongoDb.js'
import connection from './test/mongose.js'

const app  = express()
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
const uri = "mongodb+srv://pppppp:kFTVYYbN9YyWT8cB@cluster0.ziol6sq.mongodb.net/yosef"
// const Db   = await conection(uri ,"yosef","morad")
// const Schemamongoes = connection(uri)
    
 
await mongoose.connect(uri)
       const userschema = new mongoose.Schema({
   
           fullName: String ,
   
   age: String})
   





// app.post("/register" ,async (req ,res)=>{
//     console.log(req.body.PreferredCourse);
//      await Db.insertOne({name:req.fullname,age:req.age})
//      res.send('seeee')
    
// })

app.post("/register" ,async(req ,res)=>{

    const User =   mongoose.model("morad"  ,userschema)
    const uesr = new User({name:req.fullname ,age:req.age})
    await uesr.save()
    await mongoose.disconnect()
})




app.listen(3000 ,()=>{
    console.log("server run on port 3000");
    
})