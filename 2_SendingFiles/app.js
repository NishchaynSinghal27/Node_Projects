const express=require('express')
const app=express()
const path=require('path') //used to join 'a','/b' or 'a/','b' give same result
app.get('/',(req,res)=>{
   res.sendFile(path.join(__dirname,'/index.html')) //we have to give absolute address
   // res.sendFile('/Users/kartikmathur/Desktop/C++/WebDev-LiveBatch-15Jan/L22-ExpressJS/2_sendingfiles/index.html');
})
//agar ye dono nhi karenge to html file server se request karega of script.js and style.css file
app.get('/script.js',(req,res)=>{
    res.sendFile(path.join(__dirname,'/script.js'))
})
app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, '/style.css'))
})
// Every inclusion of css or js file is a new request to the server
/*
app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">

<head>
    <title>Document</title>

    <script>
        console.log("Hello world");
    </script>
</head>

<body>
    <h1 style='background-color: black; color: white;'>Hello world</h1>

    <p style="background-color: orange;">Welcome to my app, I am a para</p>
</body>

</html>`)
}) // This is not going to work
*/


app.listen(4444,()=>{
    console.log("http://localhost:4444")
})