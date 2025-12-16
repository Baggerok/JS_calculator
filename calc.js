const numButtons = document.querySelectorAll(".number"); 
const operatorsButtons = document.querySelectorAll(".operator");
const display = document.getElementById("textField");
const equalsButton = document.getElementById("equals");

function bindButton (button) {
    if (button.textContent != "=" && button.textContent != "C") 
    {
        button.onclick = function (){
            if (display.value == "err") {
                display.value = "";
            }
            display.value += button.textContent;
        };
    }
    
}

function ClearAll () {
    display.value = "";
}

function Calculate () {
    try {
        display.value = eval(display.value);
    }catch(Exception) {
        display.value = "err";
    }
}

numButtons.forEach(bindButton);
operatorsButtons.forEach(bindButton);