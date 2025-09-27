console.log("bismillah")

//19.09.2025; 


let inp = document.getElementById("inp");
let checkValue = ()=>{
    let reges = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
if(inp.value.match(reges)){
    console.log("correct")
}else{
    inp.style.borderBlockColor = "red";
    console.log("incorrect")
}
}