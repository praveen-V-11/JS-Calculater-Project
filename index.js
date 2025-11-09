var input = document.querySelector("input")

function addVal(a){
    input.value += a
}

function clearVal(){
    input.value = "0"
}

function DelFun(){
    input.value = input.value.slice(0,input.value.length-1)
}

function final(){
    input.value =  eval(input.value)
}