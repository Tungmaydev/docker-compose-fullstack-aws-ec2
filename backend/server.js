
import dotenv from "dotenv";
import express from 'express';
import mysql from "mysql";
import cors from "cors";
import bcryptjs from 'bcrypt';
dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE
})

const port = 8081;
app.listen(port,()=>{
    console.log("listening");
})

app.post('/register',(req, res) =>{
    
    const hashedPassword = bcryptjs.hashSync(req.body.password, 10);
    const values = [
        req.body.name,
        req.body.email,
        hashedPassword
    ] 
    
    const sql = "INSERT INTO register (`name`,`email`, `password`) VALUES (?, ?, ?)";
    db.query(sql, values,(err,data) =>{

        if(err){
            console.error(err);
            return res.json("Error");
          
        }
        if(data.affectedRows > 0){
            return res.json({ status: "Success" });
        }
        else{
            return res.json({ status: "Fail"});
        
        }
    })
});



app.post('/login',(req,res) =>{

   const sql = "SELECT * FROM register WHERE email =?";
    db.query(sql, [req.body.email],(err , data) =>{

        if(err) {
            return res.json("Error");
        }
        if(data.length === 0){ // ไม่พบ email ในระบบ
            return res.json("User not found");
        }
 
     // แปลง password ที่ส่งมาจาก frontend เป็น string ถ้าเป็น array
        const plainPassword = Array.isArray(req.body.password) 
            ? req.body.password[0] 
            : req.body.password;

     // password ที่ hash ใน db
        const hashedPassword = data[0].password.toString();

    // เทียบ password ที่ user กรอก กับที่ hash เก็บไว้
        const validPassword = bcryptjs.compareSync(plainPassword, hashedPassword);

        if (validPassword) {
                return res.json("Success");
            }else {
                return res.json("Fail");
            }
    })

});