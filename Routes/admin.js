const express= require("express");
const route = express.Router();
const exe = require("./../connection");

route.get("/",function(req,res){
  
    res.render("admin/index.ejs")
});

route.get("/about_company", async function(req,res){
      var data = await exe(`SELECT * FROM company_details`);
    var obj = {"about_company": data};
    res.render("admin/about_company.ejs",obj)
});


route.post("/about_company", async function(req,res){
    var d= req.body;
    var sql = ` UPDATE company_details SET 
    company_name='${d.company_name}',
    company_mobile ='${d.company_mobile}',
    company_email = '${d.company_email}', 
    company_address='${d.company_address}',
    company_what = '${d.company_what}',
    youtube = '${d.youtube}',
    instagram = '${d.instagram}', 
    telegram = '${d.telegram}'`

    var data = await exe(sql)
    res.redirect("/admin/about_company")
});

route.get("/slider",function (req,res){
    res.render("admin/slider.ejs")
})


route.post("/slider", async function(req,res){
    var d= req.body ;

    // step 1 
     
    if(req.files){
        var FileName = Date.now()+req.files.slider_image.name;
        req.files.slider_image.mv("public/"+FileName);
    }

    var sql = `INSERT INTO slider(title,details,btn_text,btn_url,slider_image)
    VALUES
    ('${d.title}','${d.details}','${d.btn_text}','${d.btn_url}','${FileName}')`;

     var data = await exe(sql);
    res.redirect("/admin/slider");
});
module.exports = route;
