const {mongoose} = require('mongoose')

mongoose.connect('mongodb://onyebenneth20_db_user:EqH26RGdhBwR5tzh@ac-xl62b9t-shard-00-00.9anmbu7.mongodb.net:27017,ac-xl62b9t-shard-00-01.9anmbu7.mongodb.net:27017,ac-xl62b9t-shard-00-02.9anmbu7.mongodb.net:27017/myDB?tls=true&authSource=admin&retryWrites=true&w=majority' )

.then(() => {
 console.log('Database connected successfully');
})
.catch((error)=>{
    console.log(error.message)
});