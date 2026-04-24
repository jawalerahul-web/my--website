var express=require('express');
var app=express();


app.get('/',(req,res)=>{

res.redirect('/about.ejs');

})

app.get('/about',(req,res)=>{

 res.render('about.ejs');


    })

app.get('/gallery',(req,res)=>{
    
    res.render('gallery.ejs');
})


app.get('/blog',(req,res)=>{
    
    res.render('blog.ejs');
})


app.get('/contact',(req,res)=>{
    
    res.render('contact.ejs');
})



app.get('/service',(req,res)=>{
    
    res.render('service.ejs');
})



app.listen(3000);