// //without npm module we cant able to do it
// //unlike js, we dont need to require fs module
const write=require('write')
write('foo.txt','this is my content..')
.then(()=>{
    console.log("All done")
})

// const express=require('express')
// // server jiska kaam hai request aayi ya nhi isko sunna
// const app=express()
// const PORT=4444
// //Get request ke badle response bhejne ka code
// app.get('/',function(req,res){
//     // console.log(req)
//     res.send('Hello World')
// })
// app.get('/hello',function(req,res){
//     // console.log(req)
//     res.send('<h1 style="background-color: black; color: white">Hello! I am a computer</h1>')
// })

// app.listen(PORT, () => {
//     console.log("http://localhost:" + PORT);
// });