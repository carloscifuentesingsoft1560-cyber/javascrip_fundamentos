function appendToDisplay(value){
 document.getElementById('display').value += value;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    try{
        document.getElementById('display').value = eval(document.getElementById('display').value);
    } catch{
        alert('operacion no correcta.');
    }
};