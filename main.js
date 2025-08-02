let inputHeight= document.querySelector("#height");
let inputWeight= document.querySelector("#weight");
let calcBtn= document.querySelector("#calcBtn") 
let rstBtn= document.querySelector("#rstBtn")
let msg= document.querySelector("#msg")

rstBtn.addEventListener("click", function () {
    inputHeight.value=0
    inputWeight.value=0
    msg.textContent = "Enter your Height and Weight";
});
function TextMsg(bmi){
    if(bmi<= 18.5){
        msg.textContent= "Underweight";
    }else if(bmi >= 18.5 && bmi <=24.9 ){
        msg.textContent= "Normal weight";
    }else if(bmi >=25 && bmi <= 29.9){
        msg.textContent= "Overweight";
    }else if(bmi >=30){
        msg.textContent= "Obese";
}}


calcBtn.addEventListener("click",function(){
    let height = Number(inputHeight.value)
    let weight= Number(inputWeight.value)
    if (height <= 0 || weight <= 0) {
        msg.textContent = "Please enter valid height and weight!";
        return;
    }
    let heightMtrSqr= Math.pow((height / 100),2)
    let bmi= (weight /  heightMtrSqr).toFixed(2) 
     
    TextMsg(bmi)

})
