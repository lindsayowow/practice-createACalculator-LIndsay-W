const readline = require('readline-sync');
let calculationType = readline.question(`Please enter the type of function you wish to perform: 
    Absolute Value, Power Calculation, Square Root, Maximum Finder, Minimum Finder, Random Number Generator, Rounding.  `);
if (calculationType === "Absolute Value") {
let numABSV = readline.questionFloat("Enter a number to return the absolute value: "); 
console.log("Result: ", Math.abs(numABSV));
} else if (calculationType === "Power Calculation") {
let numPowerOne = readline.questionFloat("Enter the base number: "); 
let numPowerTwo = readline.questionFloat("Enter the power number: ");
console.log("Result: ", Math.pow(numPowerOne,numPowerTwo));
} else if (calculationType === "Square Root") {
let numUnSqr = readline.questionFloat("Enter the base number: "); 
console.log("Result: ", Math.sqrt(numUnSqr));
} else if (calculationType === "Maximum Finder" || calculationType === "Minimum Finder" ) {
let numMaxMinOne = readline.questionFloat("To find the largest or smallest of a set of 5 numbers, please enter the first number to evaluate: ");
let numMaxMinTwo = readline.questionFloat("Enter the second number: "); 
let numMaxMinThree = readline.questionFloat("Enter the third number: ");
let numMaxMinFour = readline.questionFloat("Enter the fourth number: "); 
let numMaxMinFive = readline.questionFloat("Enter the fifth number: "); 
if (calculationType === "Maximum Finder") {
    console.log("The largest number in the set is: ", Math.max(numMaxMinOne,numMaxMinTwo,numMaxMinThree,numMaxMinFour,numMaxMinFive))
} else {
    console.log("The smallest number in the set is: ",  Math.min(numMaxMinOne,numMaxMinTwo,numMaxMinThree,numMaxMinFour,numMaxMinFive))
} 
} else if (calculationType === "Random Number Generator") {
    let numRandom = readline.questionFloat("Enter the total number of entries to generate a random number selection: ");
console.log("Random number selection: ", Math.floor(Math.random() * numRandom)); 
} else if (calculationType === "Rounding") {
let numRound = readline.questionFloat("Enter the number you wish to round: ");
let numDecimal = readline.questionFloat("Enter the desired number of decimal points (up to four): ");
if (numDecimal === 0) {
console.log("Result: ", Math.round(numRound));
} else if (numDecimal === 1) {
    console.log("Result: ", Math.round(numRound*10)/10);
} else if (numDecimal === 2) {
    console.log("Result: ", Math.round(numRound*100)/100);
} else if (numDecimal === 3) {
    console.log("Result: ", Math.round(numRound*1000)/1000);
} else if (numDecimal === 4) {
    console.log("Result: ", Math.round(numRound*10000)/10000);
} else {
    console.log("Please restart the calculator and choose a valid number of decimals.");
}
} else {
    console.log("Please check your spelling and restart the calculator to choose a valid calculation.");
}

/*4. Test the calculator by performing the following: 
/● Find the absolute value of -45.67. // Output:  Result:  45.67
● Raise 5 to the power of 3. // Output: Result:  125
● Calculate the square root of 144. // Output: Result:  12
● Determine the largest and smallest values from [3, 78, -12, 
0.5, 27]. // Output: The smallest number in the set is:  -12 The largest number in the set is:  78
● Generate a random number between 1 and 50. // Output: Random number selection:  31
● Round 23.67891 to 2 decimal places. // Output: Result:  23.68 */

