const Products = require('./Models/product')
require('dotenv').config()

const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }))

const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_DB_URL)
    .then(() => console.log('Connected!'))
    .catch((err) => { console.log(err) });

app.get('/', async (req, res) => {
    let result = await Products.find()
        .sort({ _id: -1 })
        .limit(9);
    let cursor = result.length > 0
        ? result[result.length - 1]._id
        : null; 
    res.render("home.ejs", { result, cursor:cursor, category_id: -1 })
})

app.post('/products', async (req, res) => {
    if (req.body.search) {
        let result = await Products.find({ category_id: req.body.search })
            .sort({ _id: -1 })
            .limit(9);
        let cursor = result.length > 0
        ? result[result.length - 1]._id
        : null; 
        res.render('home.ejs', { result, cursor:cursor, category_id: req.body.search })
    }
    else {
        let result = await Products.find()
            .sort({ _id: -1 })
            .limit(9);
        let cursor = result.length > 0
        ? result[result.length - 1]._id
        : null;    
        res.render("home.ejs", { result, cursor:cursor, category_id: -1 })
    }
})

app.post('/products/next/:category_id', async (req, res) => {
    // console.log(req.query)
    // console.log(req.params.category_id)
    let cursor=req.query.cursor
    if (req.params.category_id >= 0) {
        let result = await Products.find({ category_id: req.params.category_id ,_id: { $lt: cursor }})
            .sort({ _id: -1 })
            .limit(9);
        cursor = result.length > 0
        ? result[result.length - 1]._id
        : null;   
        return res.render('home.ejs', { result, cursor:cursor, category_id: req.params.category_id })
    }
    else {
        let result = await Products.find({_id: { $lt: cursor }})
            .sort({ _id: -1 })
            .limit(9);
        cursor = result.length > 0
        ? result[result.length - 1]._id
        : null; 
        return res.render('home.ejs', { result, cursor:cursor, category_id: -1 })
    }

})

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`servere is listening on port ${PORT}`)
})