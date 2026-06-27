
// declaring the number, operators and essential things...

let numbers = document.querySelectorAll(".number");
let operators = document.querySelectorAll(".operator");
const display = document.getElementById("display");
let first="";
let second="";
let operator="";
numbers.forEach((button) => {
    button.addEventListener("click", () => {
        display.value += button.innerText;
       
       if(operator==""&&display.value!="ERROR"){
       first+=button.innerText;
       }
       else{
        second+=button.innerText;
       }
      
       
    });
});
  // logic for operators selections...
operators.forEach((button) => {
    button.addEventListener("click", () => {

        // Agar first aur second dono hain
        if (first != "" && second != "") {

            let ans;

            if (operator == "+") {
                ans = Number(first) + Number(second);
            }
             if(operator=="-"){
                 ans = Number(first) - Number(second);
             }
              if(operator=="*"){
                 ans = Number(first) * Number(second);
             }
              if(operator=="/"){
                 ans = Number(first) / Number(second);
             }
              if(operator=="%"){
                 ans = Number(first) % Number(second);
             }
             
            first = ans.toString();
            second = "";
            operator = button.innerText;

            display.value = first + operator;
        }

        // Pehli baar operator press hua
        else if (first != "" && operator == "") {
            operator = button.innerText;
            display.value += operator;
        }

    });
});
// logic for = button.....means result
function calculate(){
    let result=document.querySelector(".result");
    result.addEventListener("click",()=>{
        if(first!=""&&second!=""){
            if(operator=="+"){
               let ans= Number(first)+Number(second);
              
                 first = ans
                 second = "";
                  operator = "";
                  display.value = ans;
            }
           else if(operator=="-"){
                let ans=Number(first)-Number(second);
                display.value=ans;
                 first = ans.toString();
    second = "";
    operator = "";
    display.value = ans;
                
            }
               else if(operator=="*"){
                let ans=Number(first)*Number(second);
                display.value=ans;
                 first = ans.toString();
    second = "";
    operator = "";
    display.value = ans;
            }
            else if(operator=="%"){
                let ans=Number(first)%Number(second);
                display.value=ans;
                 first = ans.toString();
    second = "";
    operator = "";
    display.value = ans;
            }
         else  if(operator=="/"){
    if(Number(second)==0){
        display.value="Error";
        first="";
        second="";
        operator="";
        return;
    }

    let ans = Number(first)/Number(second);
    display.value = ans;
}
        }
    });
}
calculate();

let point = document.querySelector(".dot");

point.addEventListener("click", () => {

    if (operator == "") {

        if (!first.includes(".")) {
            first += ".";
            display.value += ".";
        }

    } else {

        if (!second.includes(".")) {
            second += ".";
            display.value += ".";
        }

    }

});

// for clearing every thing on screen....RESET.


function reset(){
    let del=document.querySelector(".clear");
    del.addEventListener("click",()=>{
        display.value="";
        first="";
        second="";
        operator="";
    });
}
reset();



//for delete just one digit....


    let del = document.querySelector(".delete");

del.addEventListener("click", () => {
    let last = display.value.slice(-1);

    display.value = display.value.slice(0, -1);

    if (last == operator) {
        operator = "";
    }
    else if (operator == "") {
        first = first.slice(0, -1);
    }
    else {
        second = second.slice(0, -1);
    }
});

 // for negates the value of operand ....works with only single operand
let negates=document.querySelector(".negate");
negates.addEventListener("click",()=>{
    if(first!=""&&second==""&&operator==""){
        let ans=-(first);
        display.value=ans;
    }
});
