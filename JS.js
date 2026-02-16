let count = 0;

function tickUp() {
    count = count + 1;
    document.getElementById("counter").innerText = count;
}
function tickDown() {
    count = count - 1;
    document.getElementById("counter").innerText = count;
}
function runForLoop() {
    let result = "";
    for (let i = 0; i <= count; i++) {
        result = result + i + " ";
    }
    document.getElementById("forLoopResult").innerText = result;
}
function showOddNumbers() {
    let result = "";
    for (let i = 1; i <= count; i++) {
        if (i % 2 !== 0) {
            result = result + i + " ";
        }
    }
    document.getElementById("oddNumberResult").innerText = result;
}
function addMultiplesToArray() {
    let multiplesList = [];
    for (let i = count; i >= 5; i--) {
        if (i % 5 === 0) {
            multiplesList.push(i);
        }
    }
    console.log(multiplesList);
}
function printCarObject() {
    let typeValue = document.getElementById("carType").value;
    let mpgValue = document.getElementById("carMPG").value;
    let colorValue = document.getElementById("carColor").value;

    let myCar = {
        cType: typeValue,
        cMPG: mpgValue,
        cColor: colorValue
    };
    console.log(myCar);
}
function loadCar(num) {
    let carLoad;

    if (num === 1) {
        carLoad = carObject1;
    } else if (num === 2) {
        carLoad = carObject2;
    } else {
        carLoad = carObject3;
    }
    document.getElementById("carType").value = carLoad.cType;
    document.getElementById("carMPG").value = carLoad.cMPG;
    document.getElementById("carColor").value = carLoad.cColor;
}
function changeColor(num) {
    let para = document.getElementById("styleParagraph");
    
    if (num === 1) {
        para.style.color = "red";
    } else if (num === 2) {
        para.style.color = "green";
    } else if (num === 3) {
        para.style.color = "blue";
    }
}