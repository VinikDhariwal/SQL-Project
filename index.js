const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
const methodoverride = require("method-override");

app.use(methodoverride("_method"));
app.use(express.urlencoded({extended: true}));

// View Engine Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MySQL Connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'Delta',
  password: 'Vinik@1312',
});

// Random User Generator
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};



// ================= HOME ROUTE =================
app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) AS count FROM user`;

  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Some error in Database");
    }

    let count = result[0].count;
    res.render("home", { count });
  });
});



// ================= SHOW USERS ROUTE =================
app.get("/user", (req, res) => {
  let q = `SELECT * FROM user`;

  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Some error in Database");
    }

    res.render("user", { users: result });
  });
});

// ================= EDIT ROUTE =================
app.get("/user/:id/edit", (req,res)=>{
    let {id} = req.params;
    let q = `SELECT * FROM user WHERE id="${id}"`;

    try{
     connection.query(q, (err, result) => {
    if (err) throw err;
    let user = result[0];
      res.render("edit.ejs", {user});
     });
    }catch(err) {
        console.log(err);
        res.send("Some error in Database");
    }
});


// ================= UPDATE  DB ROUTE ================= b5K2Igy5t0TlJLR
app.patch("/user/:id", (req,res)=>{
    let {id} = req.params;
    let {password : formPass , username : newUser} = req.body;
    let q = `SELECT * FROM user WHERE id="${id}"`;

    try{
        connection.query(q, (err, result) => {
            if (err) throw err;

            let user = result[0];

            if(formPass != user.password){
                res.send("Wrong Password");
            } else {
                let q2 = `UPDATE user SET username = "${newUser}" WHERE id = "${id}"`;

                connection.query(q2, (err, result) => {
                    if (err) throw err;
                    res.redirect("/user");
                });
            }
        });
    }catch(err) {
        console.log(err);
        res.send("Some error in Database");
    }
});


// ================= SERVER =================
app.listen(8080, () => {
  console.log("App is listening on port 8080");
});
