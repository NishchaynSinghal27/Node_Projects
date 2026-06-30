const express=require('express')
const app=express()
const path=require('path')
const PORT=4444;

app.use(express.static(path.join(__dirname,'')))
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));//to make req.body visible we use this

app.get('/',(req,res)=>{
    //req.query gives the object
    // console.log(req.query)  //[Object: null prototype] { name: 'raj' }
    const {name}=req.query
    res.send(`hello ${name}`)
})
// to make the params not visible we use post request
app.post('/',(req,res)=>{
    console.log(req.body)
    // The fix: fallback to an empty object if req.body is undefined
    const { name } = req.body; 
    console.log({name})
    res.send(`hello ${name}`)
})
app.put('/',(req,res)=>{
    const { name } = req.body; 
    console.log({name})
    res.send(`hello via put request ${name}`)
})
app.delete('/',(req,res)=>{
    const { name } = req.body; 
    console.log({name})
    res.send(`hello via delete request ${name}`)
})
app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT)
})