let todos = [
    { name: 'Cricket', id: 1, status: false },
    { name: 'Dance', id: 2, status: false },
    { name: 'Sing', id: 3, status: false },
]

let id = 3; // Change the status
todos=todos.map((item)=>{
    if(id==item.id) return{
        ...item, //baki sab cheez same
        status:!item.status //sirf id change
    }
    else return item;
})
console.log(todos)