const Products=require('./Models/product')
require('dotenv').config()
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');

//db connection
console.log(process.env.MONGO_DB_URL)
mongoose.connect(process.env.MONGO_DB_URL)
  .then(() => console.log('Connected!'))
  .catch((err)=>{console.log(err)});


function createRandomUser() {
  return {
    name: faker.commerce.productName(),
    category_id: Math.floor(Math.random() * 10) + 1,
    price: faker.number.int({ min: 100, max: 5000 }),
    created_at: new Date()
  };
}
let products=[]
for(let i=0;i<200000;i++){
    // createRandomUser(); return object
    products.push(createRandomUser())
}

function initData(){
    Products.deleteMany({}).then(()=>console.log('deleted')).catch((err)=>consle.log(err));
    Products.insertMany(products).then(()=>console.log('inserted')).catch((err)=>consle.log(err));
    
}
initData()
//console.log(products)
