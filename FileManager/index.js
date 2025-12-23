const express= require('express');
const app = express();
const path = require('path');
const fs = require('fs');


app.set('view engine','ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")));


app.get('/',function(req,res){
    fs.readdir(`./files`, function(err,files){
        res.render("index", {files: files});
    })
    
})

app.get('/file/:filename', function(req,res){
    const filename = req.params.filename;
    fs.readFile(`./files/${filename}`,"utf-8" ,function(err, filedata){
            res.render("show",{filename: filename, filedata: filedata});
    })
})

app.get('/edit/:filename', function(req,res){
    const filename = req.params.filename;
    res.render('edit',{filename:filename})
})

app.get('/delete/:filename', function(req,res){
    const filename = req.params.filename;
    fs.access(`./files/${filename}`, (err)=>{
        if(!err){
            console.log(`${filename} exists`);
            fs.unlink(`./files/${filename}`,function(){
                console.log("File Deleted");
                
            })
        }else{
            return console.error(err);
        }
        res.redirect('/');
    })
    
})


app.post('/create',function(req,res){
    console.log(req.body);
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function(err){
        res.redirect("/");
    })
})

app.post('/edit/:filename',function(req,res){
    const newname = req.body.new;
    const prevname = req.body.previous;
    fs.rename(`./files/${prevname}`,`./files/${newname}`,function(err){
        console.log('Mission Successfull');
    })
    res.redirect('/');
})


app.listen(3000,function(req,res){
    console.log("OK Running");
})