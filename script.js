document.getElementById("btn").onclick = function () {

    var val = document.getElementById("inputData").value;

    if (val != "") {
        document.getElementById("text").innerText += val;
        document.getElementById("inputData").value = "";
    }

}

document.getElementById("red").onclick = function (){
    document.getElementById("red").style.backgroundColor = "red";
}

document.getElementById("blue").onclick = function () {
    document.getElementById("blue").style.backgroundColor = "blue";
}

document.getElementById("green").onclick = function () {
    document.getElementById("green").style.backgroundColor = "green";
}

document.getElementById("yellow").onclick = function () {
    document.getElementById("yellow").style.backgroundColor = "yellow"
}