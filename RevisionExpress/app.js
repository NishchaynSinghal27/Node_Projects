const express= require('express')
const app=express()
const PORT=4444;
const path=require('path')

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.send("HI");
});
app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT)
})