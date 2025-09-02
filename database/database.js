const mongoose = require('mongoose')

const db = process.env.DATABASE_URI
console.log(db);

mongoose.connect(db).then(()=>{
    console.log('connection to database has been establish sucessfully');
    
}).catch((error)=>{
    console.log('Error connecting to database', error.message);
    
})
