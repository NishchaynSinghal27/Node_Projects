const express=require('express')
const app=express()
const PORT=4444;

app.get('/',(req,res)=>{
    res.send("Hello")
})
//http://localhost:4444/greet?name=aman
//[Object: null prototype] { name: 'aman' }

//http://localhost:4444/greet?user=hello
//[Object: null prototype] { user: 'hello' }

//http://localhost:4444/greet?name=virat&last=kohli
//[Object: null prototype] { name: 'virat', last: 'kohli' }

//query parameter
app.get('/greet',(req,res)=>{
    console.log(req.query)
    const name=req.query.name
    res.send(`Welcome to the app ${name}`)
})
//Params
//url:http://localhost:4444/greet/rohit
//Welcome to the app rohit
app.get('/greet/:name',(req,res)=>{
    const name=req.params.name
    res.send(`Welcome to the app ${name}`)
})
app.listen(PORT, () => {
    console.log("http://localhost:" + PORT);
});
