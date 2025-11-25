import express from 'express'

const app= express()
const port = 3000

// auth middleware
const auth = (req,res,next)=>{
    try {
        const userId = ({id:1,user:"student"})
        if(req.userId){
            next()
        }else{
        res.json({success:false,massege:"Get varified first"})
        }
    } catch (error) {
        console.log(error)
    }
}
// student middleware
const student=(req,res,next)=>{
    try {
        if(req.userId ==="student"){
            next()
        }else{
            res.json({success:false,massege:"you are not student"})
        }
    } catch (error) {
        console.log(error)
    }
}
// admin middleware
const admin = (req,res,next)=>{
    try {
        if(req.userId==="admin"){
            next()
        }else{
            res.json({success:false,massege:"you are not admin"})
        }
    } catch (error) {
        console.log(error)
    }
}

// path
app.get("/auth",auth,(req,res)=>{
    res.send("<h2> You are varified </h2>")
}).get("/admin",auth,admin,(req,res)=>{
    res.send("<h2> You are admin welcom</h2>")
}).get("/student",auth,student,(req,res)=>{
    res.send("<h2>Welcome Student</h2>")
})


app.listen(3000,()=>{
    console.log(`app running on port ${port}`)
})