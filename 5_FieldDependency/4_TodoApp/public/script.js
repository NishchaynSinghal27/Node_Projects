// fetch('/todos')
//     .then(res => res.json())
//     .then(data => {
//         console.log(data);
//         let taskList = document.querySelector('.taskList');
//         console.log(taskList)
//     })

axios.get('/todos').then(data=>{
    console.log(data)
    console.log(data.data)
}).catch(err=>{
    console.log(err)
})