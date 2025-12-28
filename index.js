const express = require("express");
const app = express();
const port =8080;
const path = require("path");
const {v4:uuidv4}= require("uuid");
const methodOverride = require("method-override");



app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));


let posts = [
    {
        id:uuidv4(),
        username:"Kumar",
        content: "I love Coding",
    },

    {
        id:uuidv4(),
        username:"Dev",
        content: "Hard work is importnat to acheive success",
    },

    {
        id:uuidv4(),
        username:"Rahul Kumar",
        content: "I got selected for my 1st intership!",
    },


];

app.get("/posts",(req,res)=>{
    //res.send("server working well");
    res.render("index.ejs",{posts});
});


app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");

});

app.post("/posts",(req,res)=>{
    let {username,content} = req.body;
    let id =uuidv4();
    posts.push({id,username,content});
  //  console.log(req.body);
    //res.send("post request working ");
    res.redirect("/posts");
});


app.get("/posts/:id", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id == id); // loose equality works for string/number

    if (!post) {
        return res.send("Post not found");
    }

    res.render("show.ejs", { post });
});


app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;

    const post = posts.find(p => p.id == id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.content = newContent;

    res.send("Post updated successfully");
});



app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find(p => p.id == id);

    if (!post) {
        return res.send("Post not found");
    }

    res.render("edit.ejs", { post });
});




app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;

    posts = posts.filter(p => p.id != id); // remove the post

    res.redirect("/posts"); // redirect to main page
});




app.listen(port,()=>{
    console.log("listening to port :8080");
});



