 let c=0;
 const myFun=() => {
    //console.log("hello..");
    let display=document.getElementById("display");
   
   // display.innerHTML=display.innerHTML =="Hello"?"Bye":"Hello"
   
    if(c%2==0) { 
        display.innerHTML="Hello"
    display.style.color="red"
    }
    else{
        display.innerHTML="Bye"
        display.style.color="blue"
    }
    c++;
};