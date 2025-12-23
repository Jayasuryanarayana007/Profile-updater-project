const express = require('express');
const app = express();
const path = require('path');

const userModel = require('./models/user')

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req,res)=>{
    res.render("index");
})

app.post('/create', async (req,res)=>{
    console.log("Route Hit!")
    let {name, email, image} = req.body;

    let createdUser = await userModel.create({
        name: name,
        email: email,
        image: image
    })
    res.redirect('/');
})

app.get('/read', async (req,res)=>{
    let allUsers = await userModel.find()
    res.render("read",{users: allUsers});
})

app.get('/delete/:id',async (req,res)=>{
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/");
})

app.listen(3000);