function btninput (value){
    document.getElementById("display").innerHTML += value;
    
}

function calculate (){

    document.getElementById("display").innerHTML = eval(document.getElementById("display").innerHTML);

}

function square () {

    document.getElementById("display").innerHTML = document.getElementById("display").innerHTML * document.getElementById("display").innerHTML;
     
}

function cubedd () {

document.getElementById("display").innerHTML = document.getElementById("display").innerHTML * document.getElementById("display").innerHTML * document.getElementById("display").innerHTML;

}

function cancel(){
    
    document.getElementById("display").innerHTML = '';

}
    