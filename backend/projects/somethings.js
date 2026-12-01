const students = [
    { id: 1, name: "Azad", course: "B.Tech" },
    { id: 2, name: "Rahul", course: "M.Tech" },
    { id: 3, name: "Arjun", course: "B.Sc" }
];

function getStudentById(id){
    let student = students.find((x)=>x.id==id)
    return new Promise((resolve,reject)=>{
        console.log("excecutor method is exceuting..")
        if(student != undefined){
        setTimeout(()=>resolve(student),2000)
        }else{
            setTimeout(()=>reject("No student present",2000))
        }
    })

}
console.log("before function")
getStudentById(20)
.then((student)=>{
console.log("student data recieved",student)
})
.catch((errror)=>{
    console.log(errror)
})
console.log("after function")