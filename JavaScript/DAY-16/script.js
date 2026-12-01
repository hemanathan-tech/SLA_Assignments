

// ADVANCED ARRAY TASKS
// ==========================================


// TASK 1: Insert multiple elements using splice()

function task1() {
    let numbers = [10, 20, 40, 50];

    numbers.splice(2, 0, 25, 30);

    return numbers.join(", ");
}


// TASK 2: Remove the last two elements using splice()

function task2() {
    let numbers = [10, 20, 30, 40, 50];

    numbers.splice(-2);

    return numbers.join(", ");
}


// TASK 3: Extract the last four elements using slice()

function task3() {
    let numbers = [10, 20, 30, 40, 50, 60];

    let result = numbers.slice(-4);

    return result.join(", ");
}


// TASK 4: Convert all strings to lowercase using map()

function task4() {
    let names = ["APPLE", "BANANA", "ORANGE", "MANGO"];

    let result = names.map(name => name.toLowerCase());

    return result.join(", ");
}


// TASK 5: Add 100 to every number using map()

function task5() {
    let numbers = [10, 20, 30, 40, 50];

    let result = numbers.map(number => number + 100);

    return result.join(", ");
}


// TASK 6: Filter all odd numbers

function task6() {
    let numbers = [10, 15, 20, 25, 30, 35, 40];

    let result = numbers.filter(number => number % 2 !== 0);

    return result.join(", ");
}


// TASK 7: Filter names starting with A

function task7() {
    let names = ["Arun", "Bala", "Anand", "David", "Ajay"];

    let result = names.filter(name => name.startsWith("A"));

    return result.join(", ");
}


// TASK 8: Find the first negative number

function task8() {
    let numbers = [10, 20, -5, -15, 30, -40];

    let result = numbers.find(number => number < 0);

    return result;
}


// TASK 9: Find the first string with more than five characters

function task9() {
    let words = ["Apple", "Mango", "JavaScript", "Orange"];

    let result = words.find(word => word.length > 5);

    return result;
}


// TASK 10: Calculate the average using reduce()

function task10() {
    let numbers = [10, 20, 30, 40, 50];

    let sum = numbers.reduce((total, number) => {
        return total + number;
    }, 0);

    let average = sum / numbers.length;

    return average;
}


// TASK 11: Count total characters using reduce()

function task11() {
    let words = ["HTML", "CSS", "JavaScript"];

    let totalCharacters = words.reduce((total, word) => {
        return total + word.length;
    }, 0);

    return totalCharacters;
}


// TASK 12: Find minimum value using reduce()

function task12() {
    let numbers = [45, 12, 78, 5, 32, 20];

    let minimum = numbers.reduce((min, number) => {
        return number < min ? number : min;
    });

    return minimum;
}


// TASK 13: Calculate 18% GST using map()

function task13() {
    let prices = [100, 200, 500, 1000];

    let gstAmounts = prices.map(price => price * 0.18);

    return gstAmounts.join(", ");
}


// TASK 14: Filter students scoring above 75

function task14() {
    let students = [
        { name: "Arun", marks: 85 },
        { name: "Bala", marks: 65 },
        { name: "David", marks: 90 },
        { name: "Kumar", marks: 70 },
        { name: "Ajay", marks: 80 }
    ];

    let result = students.filter(student => student.marks > 75);

    return result.map(student =>
        student.name + " - " + student.marks
    ).join("\n");
}


// TASK 15: Find first employee earning above ₹50,000

function task15() {
    let employees = [
        { name: "Arun", salary: 30000 },
        { name: "Bala", salary: 45000 },
        { name: "David", salary: 60000 },
        { name: "Kumar", salary: 75000 }
    ];

    let result = employees.find(employee => employee.salary > 50000);

    return result.name + " - ₹" + result.salary;
}


// TASK 16: Remove the middle element using splice()

function task16() {
    let numbers = [10, 20, 30, 40, 50];

    let middleIndex = Math.floor(numbers.length / 2);

    numbers.splice(middleIndex, 1);

    return numbers.join(", ");
}


// TASK 17: Replace two elements using splice()

function task17() {
    let numbers = [10, 20, 30, 40, 50];

    numbers.splice(1, 2, 99, 100);

    return numbers.join(", ");
}


// TASK 18: Copy part of an array using slice()

function task18() {
    let numbers = [10, 20, 30, 40, 50, 60];

    let result = numbers.slice(1, 4);

    return result.join(", ");
}


// TASK 19: Create an array of cubes using map()

function task19() {
    let numbers = [1, 2, 3, 4, 5];

    let cubes = numbers.map(number => number ** 3);

    return cubes.join(", ");
}


// TASK 20: Double only even numbers using filter() and map()

function task20() {
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

    let result = numbers
        .filter(number => number % 2 === 0)
        .map(number => number * 2);

    return result.join(", ");
}



// DESTRUCTURING TASKS
// ==========================================


// TASK 1: Array destructuring

function destructuring1() {
    let numbers = [10, 20, 30, 40, 50];

    let [first, second] = numbers;

    return "First: " + first + " | Second: " + second;
}


// TASK 2: Array destructuring with rest operator

function destructuring2() {
    let colors = ["Red", "Blue", "Green", "Yellow", "Orange"];

    let [first, ...remainingColors] = colors;

    return "First Color: " + first +
        "\nRemaining Colors: " + remainingColors.join(", ");
}


// TASK 3: Object destructuring

function destructuring3() {
    let person = {
        name: "Arun",
        age: 25,
        city: "Chennai"
    };

    let { name, age, city } = person;

    return "Name: " + name +
        "\nAge: " + age +
        "\nCity: " + city;
}


// TASK 4: Rename property using destructuring

function destructuring4() {
    let student = {
        name: "Kumar",
        age: 22,
        course: "JavaScript"
    };

    let { name: studentName, age, course } = student;

    return "Student Name: " + studentName +
        "\nAge: " + age +
        "\nCourse: " + course;
}



// REST OPERATOR TASKS
// ==========================================


// TASK 5: Sum using rest operator

function restTask5(...numbers) {
    let sum = numbers.reduce((total, number) => {
        return total + number;
    }, 0);

    return sum;
}


// TASK 6: First argument as name, remaining as array

function restTask6(name, ...subjects) {
    return "Name: " + name +
        "\nSubjects: " + subjects.join(", ");
}


// TASK 7: Array destructuring with rest operator

function restTask7() {
    let numbers = [10, 20, 30, 40, 50, 60];

    let [first, ...remaining] = numbers;

    return "First Element: " + first +
        "\nRemaining Elements: " + remaining.join(", ");
}



// DISPLAY OUTPUTS ON WEBPAGE
// ==========================================

function displayTasks(tasks, containerId) {
    const output = document.getElementById(containerId);

    tasks.forEach(function(task) {
        const card = document.createElement("div");
        card.className = "task-card";

        const heading = document.createElement("h3");
        heading.textContent = task[0];

        const outputBox = document.createElement("div");
        outputBox.className = "output-box";

        const outputHeading = document.createElement("h4");
        outputHeading.textContent = "Output";

        const result = document.createElement("p");
        result.textContent = task[1]();

        outputBox.appendChild(outputHeading);
        outputBox.appendChild(result);

        card.appendChild(heading);
        card.appendChild(outputBox);

        output.appendChild(card);
    });
}


// Advanced Array Task List

const advancedTasks = [
    ["Task 1: Insert Multiple Elements", task1],
    ["Task 2: Remove Last Two Elements", task2],
    ["Task 3: Extract Last Four Elements", task3],
    ["Task 4: Convert Strings to Lowercase", task4],
    ["Task 5: Add 100 to Every Number", task5],
    ["Task 6: Filter Odd Numbers", task6],
    ["Task 7: Names Starting with A", task7],
    ["Task 8: Find First Negative Number", task8],
    ["Task 9: Find String Longer Than Five Characters", task9],
    ["Task 10: Calculate Average", task10],
    ["Task 11: Count Total Characters", task11],
    ["Task 12: Find Minimum Value", task12],
    ["Task 13: Calculate 18% GST", task13],
    ["Task 14: Students Above 75 Marks", task14],
    ["Task 15: Employee Salary Above ₹50,000", task15],
    ["Task 16: Remove Middle Element", task16],
    ["Task 17: Replace Two Elements", task17],
    ["Task 18: Copy Part of an Array", task18],
    ["Task 19: Calculate Cubes", task19],
    ["Task 20: Double Only Even Numbers", task20]
];


// Destructuring and Rest Task List

const destructuringTasks = [
    ["Task 1: Array Destructuring", destructuring1],
    ["Task 2: Destructuring with Rest Operator", destructuring2],
    ["Task 3: Object Destructuring", destructuring3],
    ["Task 4: Rename Property using Destructuring", destructuring4],
    ["Task 5: Sum using Rest Operator", () => restTask5(10, 20, 30, 40)],
    ["Task 6: Name and Remaining Arguments", () => restTask6("Arun", "HTML", "CSS", "JavaScript")],
    ["Task 7: Array Destructuring with Rest", restTask7]
];


// Display automatically

displayTasks(advancedTasks, "advancedOutput");

displayTasks(destructuringTasks, "destructuringOutput");
