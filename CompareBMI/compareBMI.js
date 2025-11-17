"use strict";


// MARK
let markheight = +prompt("Write Mark's height in centimeters, when it automatically converts to meters")
    / 100;
let markweight = +prompt("Write Mark's weight in KG");

//JOHN
let johnheight = +prompt("Write John's height in centimeters, when it automatically converts to meters")
    / 100;
let johnweight = +prompt("Write John's weight in KG");

//FUNCTION

function compareBmi(markheight, markweight, johnheight, johnweight) {
    const MARKBMI = markweight / (markheight ** 2);
    const JOHNBMI = johnweight / (johnheight ** 2);
    return MARKBMI > JOHNBMI;

}

alert(compareBmi(markheight, markweight, johnheight, johnweight));