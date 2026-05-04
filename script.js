"use strict";

/*
    gradeCalculator.js

    This program defines a reusable function called calculateGrade().
    The function accepts a numeric score and returns the matching letter grade.
    It also checks whether the score is within the valid range of 0 to 100.
*/

function calculateGrade(score) {
    // Check if the score is outside the valid range
    if (score < 0 || score > 100) {
        return "Invalid score";
    }

    // Determine the letter grade
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// Test the function with different scores
console.log("Score: 95 - Grade: " + calculateGrade(95));
console.log("Score: 82 - Grade: " + calculateGrade(82));
console.log("Score: 73 - Grade: " + calculateGrade(73));
console.log("Score: 65 - Grade: " + calculateGrade(65));
console.log("Score: 50 - Grade: " + calculateGrade(50));
console.log("Score: -5 - Grade: " + calculateGrade(-5));
console.log("Score: 105 - Grade: " + calculateGrade(105));

// Optional User Interaction: Prompt the user for a score and display the corresponding grade
let userInput = prompt("Enter a score between 0 and 100:");
let score = Number(userInput);

console.log("Score: " + score + " - Grade: " + calculateGrade(score));