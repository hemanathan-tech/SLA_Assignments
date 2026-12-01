
// TASK 1: Add an Element in an Array

function task1() {
    let numbers = [10, 20, 30, 40];

    numbers.push(50);

    return numbers.join(", ");
}


// TASK 2: Remove the Last Element

function task2() {
    let numbers = [10, 20, 30, 40, 50];

    numbers.pop();

    return numbers.join(", ");
}


// TASK 3: Add an Element at the Beginning

function task3() {
    let numbers = [20, 30, 40, 50];

    numbers.unshift(10);

    return numbers.join(", ");
}


// TASK 4: Remove the First Element

function task4() {
    let numbers = [10, 20, 30, 40, 50];

    numbers.shift();

    return numbers.join(", ");
}


// TASK 5: Display All Elements

function task5() {
    let numbers = [10, 20, 30, 40, 50];

    return numbers.join(", ");
}


// TASK 6: Find the Sum of Array Elements

function task6() {
    let numbers = [10, 20, 30, 40, 50];

    let sum = numbers.reduce((total, current) => {
        return total + current;
    }, 0);

    return sum;
}


// TASK 7: Find the Largest Number in an Array

function task7() {
    let numbers = [25, 10, 75, 40, 60];

    let largest = Math.max(...numbers);

    return largest;
}


// TASK 8: Count Even and Odd Numbers

function task8() {
    let numbers = [10, 15, 20, 25, 30, 35, 40];

    let evenCount = numbers.filter(number => number % 2 === 0).length;

    let oddCount = numbers.filter(number => number % 2 !== 0).length;

    return "Even Numbers: " + evenCount +
           " | Odd Numbers: " + oddCount;
}


// TASK 9: Print Array Elements in Reverse Order

function task9() {
    let numbers = [10, 20, 30, 40, 50];

    let reversed = [...numbers].reverse();

    return reversed.join(", ");
}


// TASK 10: Search for an Element in an Array

function task10() {
    let numbers = [10, 20, 30, 40, 50];

    let searchElement = 30;

    if (numbers.includes(searchElement)) {
        return searchElement + " is Found in the Array";
    } else {
        return searchElement + " is Not Found in the Array";
    }
}


// DISPLAY ALL OUTPUTS ON THE WEBPAGE

const tasks = [
    ["Task 1: Add an Element", task1],
    ["Task 2: Remove the Last Element", task2],
    ["Task 3: Add an Element at the Beginning", task3],
    ["Task 4: Remove the First Element", task4],
    ["Task 5: Display All Elements", task5],
    ["Task 6: Sum of Array Elements", task6],
    ["Task 7: Largest Number", task7],
    ["Task 8: Count Even and Odd Numbers", task8],
    ["Task 9: Reverse Array Elements", task9],
    ["Task 10: Search an Element", task10]
];

const output = document.getElementById("output");

tasks.forEach(function(task) {

    const card = document.createElement("section");
    card.className = "task-card";

    const heading = document.createElement("h2");
    heading.textContent = task[0];

    const resultBox = document.createElement("div");
    resultBox.className = "output-box";

    const resultHeading = document.createElement("h3");
    resultHeading.textContent = "Output";

    const result = document.createElement("p");
    result.textContent = task[1]();

    resultBox.appendChild(resultHeading);
    resultBox.appendChild(result);

    card.appendChild(heading);
    card.appendChild(resultBox);

    output.appendChild(card);
});
