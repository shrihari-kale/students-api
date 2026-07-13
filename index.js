const express = require("express");
const app = express();

app.use(express.json());

let students = [
  {
    id: 1,
    name: "shrihari",
    city: "pune",
  },
  {
    id: 2,
    name: "yogesh",
    city: "nashik",
  },
  {
    id: 3,
    name: "om",
    city: "mumbai",
  },
  {
    id: 4,
    name: "prem",
    city: "Amt",
  },
];

app.get("/students",(req,res)=>{
  res.send(students); //array ko client ko bhejta hai. Express automatically usse JSON response bana deta hai.
});

app.get("/students/:id",(req,res)=>{
    const student = students.find((student) => student.id == req.params.id);
           
if(!student){
  return res.send("student not found");
}
res.send(student);
});

app.post("/students",(req,res)=>{
    students.push(req.body);
    res.status(201).json({
      message:"Student Added"
    });
});

app.put("/students/:id",(req,res)=>{
   const student = students.find((student)=> student.id == req.params.id);

   if(!student){
    return res.status(404).json({
      message: "Student not found",
    });
   }

  student.name = req.body.name;
  student.city = req.body.city;

   res.status(200).json({
     message: "Student Updated Successfully",
     student: student,
   });
});

app.delete("/students/:id",(req,res)=>{
  students =students.filter((student)=>student.id != req.params.id);
   res.send("student delete successfullBy");
})

app.listen(3000,()=>{
    console.log("server Running...");
});


