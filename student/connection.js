const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://keerthna:keerthna@cluster0.qwiwz.mongodb.net/book?retryWrites=true&w=majority&appName=Cluster0")
.then(() =>{ 
    console.log('Connected!')
})
.catch((err)=>{
    console.log(err)
})