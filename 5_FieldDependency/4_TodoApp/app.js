const express=require('express')
const app=express()
const path=require('path')
const PORT=4444

const { v4: uuidv4 } = require('uuid');
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));//to make req.body visible we use this
let todos=[
    // {
    //     task:'cricket',
    //     id:'unique',
    //     status:'false'
    // }
]
app.get('/todos',(req,res)=>{
    res.send(todos)
})
app.post('/todos',(req,res)=>{
    const {task}=req.body;
    todos.push({
        task,
        status:false,
        id:uuidv4()
    }
    )
    res.send("Task added sucessfully")
})
app.put('/todos', (req, res) => {
    const { id } = req.body;

    todos = todos.map((item) => {
        if (id == item.id) {
            return {
                ...item,
                status: !item.status
            }
        }
        else return item;
    })

    res.send({
        msg: 'Task status updated successfully',
        todos
    })
})
app.delete('/todos', (req, res) => {
    const { id } = req.body;

    todos = todos.filter(item => {
        return id !== item.id
    })

    res.send({
        msg: 'Todo deleted successfully',
        todos
    })
})
app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT)
})