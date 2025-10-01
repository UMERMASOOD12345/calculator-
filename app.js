// var string = ""; 
// var input = document.getElementById('InpVal');

// function addValue(val)
// {
//     input.value += val;
// }

// function ClrScreen()
// {
//     input.value = " ";
// }


// function Equal()
// {
//     try{
//     input.value = res;
//     }
//     catch{
//         input.value = "Error!"
//     }
// }


let display = document.getElementById(`InputBox`)
let buttons = document.querySelectorAll(`button`)



var string = ``;

let buttonArray = Array.from(buttons);

buttonArray.forEach(btn => {
    
 btn.addEventListener(`click`,(e) =>{


   //  if(e.target.innerHTML == "C"){
        
   //      string=string.substring(0,string.
   //       length-1);
   //      display.value =string;
   //  }
    
     if(e.target.innerHTML == `C`){
      string= ``;
      display.value=string;
    }
   else if(e.target.innerHTML == `=`){
      string = eval(string);
       display.value = string;

   }

   else{
       string += e.target.innerHTML;
    display.value = string;
   }

    
    
 })

})














// var buttonArray = Array.from(buttons);


// buttonArray.forEach(function(btn){

//     console.log(btn);
    
// })











