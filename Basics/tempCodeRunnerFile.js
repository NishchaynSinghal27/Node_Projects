const write=require('write')
write('foo.txt','this is my content..')
.then(()=>{
    console.log("All done")
})