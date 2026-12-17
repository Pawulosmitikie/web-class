let studentName = "abebe";
let mathmaticsScore = 85;
let physicsScore = 90;
let logicScore = 80;    
// use arithmetic operators to calculate the total score and average score
let totalScore = mathmaticsScore + physicsScore + logicScore;
let averageScore = totalScore / 3;
//use assignment operator to update one of the scores
mathmaticsScore += 5; // Adds 5 to the mathmatics score
// use comparison operators to check if the student passed or failed
let passingScore = 60;
let hasPassed = (mathmaticsScore >= passingScore) && (physicsScore >= passingScore) && (logicScore >= passingScore);
// use logical operators to check if the student excelled in any subject
let excelledInMath = mathmaticsScore > 90;
let excelledInPhysics = physicsScore > 90;
let excelledInLogic = logicScore > 90;
let hasExcelled = excelledInMath || excelledInPhysics || excelledInLogic;
console.log(`Student Name: ${studentName}`);
console.log(`Total Score: ${totalScore}`);
console.log(`Average Score: ${averageScore}`);  