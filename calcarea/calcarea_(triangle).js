"use strict";

let trianglesidea = +prompt("Write first side of a triangle");
let trianglesideb = +prompt("Write second side of a triangle");
let trianglesidec = +prompt("Write third side of a trianglr");

function triangleArea(trianglesidea, trianglesideb, trianglesidec) {
    const SEMIPERIMETER = (trianglesidea + trianglesideb + trianglesidec) / 2;
    const TRIANGLEAREA = Math.sqrt(
        SEMIPERIMETER *
        (SEMIPERIMETER - trianglesidea) *
        (SEMIPERIMETER - trianglesideb) *
        (SEMIPERIMETER - trianglesidec)
    );
    const ROUNDEDANSWER = Math.round(TRIANGLEAREA * 100) / 100;
    return ROUNDEDANSWER;
    
}



alert(triangleArea(trianglesidea, trianglesideb, trianglesidec) + " The answer is rounded up");