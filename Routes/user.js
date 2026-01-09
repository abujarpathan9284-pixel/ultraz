const express= require("express");
const route = express.Router();
const exe = require("./../connection")

route.get("/",  async function(req,res){
    var data = await exe(`SELECT * FROM company_details `);
    var slider = await exe( `SELECT * FROM slider`);
    var obj = {"about_company":data, "slider":slider};
    res.render("user/index.ejs", obj)
});

route.get("/about",async function(req,res){
      var data = await exe(`SELECT * FROM company_details `);
    var obj = {"about_company":data};
    res.render("user/about.ejs",obj)
})
route.get("/shop",async function(req,res){
      var data = await exe(`SELECT * FROM company_details `);
    var obj = {"about_company":data};
    res.render("user/shop.ejs",obj)
})
route.get("/blog",async function(req,res){
      var data = await exe(`SELECT * FROM company_details `);
    var obj = {"about_company":data};
    res.render("user/blog.ejs",obj)
});
route.get("/contact",async function(req,res){
      var data = await exe(`SELECT * FROM company_details `);
    var obj = {"about_company":data};
    res.render("user/contact.ejs",obj)
})


module.exports = route;