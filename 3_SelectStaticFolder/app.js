const express=require('express')
const app=express()
const path=require('path') //used to join 'a','/b' or 'a/','b' give same result
// Middleware: Built-in middleware
// By default this will work for '/' request and it will load the index.html
// on to the browser
app.use(express.static(path.join(__dirname, 'public')));
//static files are those files jo sabke liye same ho, kisi ke liye different na ho
// This will not work if there is index.html inside the public folder
app.get('/', (req, res) => {
    res.send("Hiii!!");
})


app.listen(5555, () => {
    console.log("http://localhost:5555");
})