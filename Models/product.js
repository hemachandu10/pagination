const mongoose = require('mongoose');

const ProductSchema=new mongoose.Schema({
    name: String,
    category_id: Number,
    price: Number,
    created_at: String,
})

module.exports=mongoose.model("product",ProductSchema);