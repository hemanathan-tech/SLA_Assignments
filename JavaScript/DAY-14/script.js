
// TASK 1: Print numbers from 1 to 20

function task1() {
    let result = [];
    for (let i = 1; i <= 20; i++) {
        result.push(i);
    }
    return result.join(", ");
}

const task1Arrow = () => {
    let result = [];
    for (let i = 1; i <= 20; i++) {
        result.push(i);
    }
    return result.join(", ");
};


// TASK 2: Print odd numbers from 1 to 20

function task2() {
    let result = [];
    for (let i = 1; i <= 20; i += 2) {
        result.push(i);
    }
    return result.join(", ");
}

const task2Arrow = () => {
    let result = [];
    for (let i = 1; i <= 20; i += 2) {
        result.push(i);
    }
    return result.join(", ");
};


// TASK 3: Print even numbers from 0 to 20

function task3() {
    let result = [];
    for (let i = 0; i <= 20; i += 2) {
        result.push(i);
    }
    return result.join(", ");
}

const task3Arrow = () => {
    let result = [];
    for (let i = 0; i <= 20; i += 2) {
        result.push(i);
    }
    return result.join(", ");
};


// TASK 4: Multiples of 5 from 0 to 25

function task4() {
    let result = [];
    for (let i = 0; i <= 25; i += 5) {
        result.push(i);
    }
    return result.join(", ");
}

const task4Arrow = () => {
    let result = [];
    for (let i = 0; i <= 25; i += 5) {
        result.push(i);
    }
    return result.join(", ");
};


// TASK 5: Sum of numbers from 1 to 20

function task5() {
    let sum = 0;
    for (let i = 1; i <= 20; i++) {
        sum += i;
    }
    return sum;
}

const task5Arrow = () => {
    let sum = 0;
    for (let i = 1; i <= 20; i++) {
        sum += i;
    }
    return sum;
};


// TASK 6: Sum of even numbers from 0 to 20

function task6() {
    let sum = 0;
    for (let i = 0; i <= 20; i += 2) {
        sum += i;
    }
    return sum;
}

const task6Arrow = () => {
    let sum = 0;
    for (let i = 0; i <= 20; i += 2) {
        sum += i;
    }
    return sum;
};


// TASK 7: Sum of odd numbers from 1 to 20

function task7() {
    let sum = 0;
    for (let i = 1; i <= 20; i += 2) {
        sum += i;
    }
    return sum;
}

const task7Arrow = () => {
    let sum = 0;
    for (let i = 1; i <= 20; i += 2) {
        sum += i;
    }
    return sum;
};


// TASK 8: Sum of multiples of 5 from 0 to 25

function task8() {
    let sum = 0;
    for (let i = 0; i <= 25; i += 5) {
        sum += i;
    }
    return sum;
}

const task8Arrow = () => {
    let sum = 0;
    for (let i = 0; i <= 25; i += 5) {
        sum += i;
    }
    return sum;
};


// TASK 9: 1/1! + 2/2! + 3/3! + 4/4! + 5/5!

function task9() {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 5; i++) {
        factorial *= i;
        sum += i / factorial;
    }

    return sum;
}

const task9Arrow = () => {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 5; i++) {
        factorial *= i;
        sum += i / factorial;
    }

    return sum;
};


// TASK 10: 0/0! + 2/2! + 4/4! + 6/6!

function task10() {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 6; i++) {
        factorial *= i;

        if (i % 2 === 0) {
            sum += i / factorial;
        }
    }

    return sum;
}

const task10Arrow = () => {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 6; i++) {
        factorial *= i;

        if (i % 2 === 0) {
            sum += i / factorial;
        }
    }

    return sum;
};


// TASK 11: 1/1! + 3/3! + 5/5! + 7/7! + 9/9!

function task11() {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 9; i++) {
        factorial *= i;

        if (i % 2 !== 0) {
            sum += i / factorial;
        }
    }

    return sum;
}

const task11Arrow = () => {
    let sum = 0;
    let factorial = 1;

    for (let i = 1; i <= 9; i++) {
        factorial *= i;

        if (i % 2 !== 0) {
            sum += i / factorial;
        }
    }

    return sum;
};


// TASK 12: Factorial of a number

function task12() {
    let number = 5;
    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    return factorial;
}

const task12Arrow = () => {
    let number = 5;
    let factorial = 1;

    for (let i = 1; i <= number; i++) {
        factorial *= i;
    }

    return factorial;
};


// TASK 13: Check whether a number is prime

function task13() {
    let number = 17;
    let isPrime = number > 1;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    return isPrime ? number + " is Prime" : number + " is Not Prime";
}

const task13Arrow = () => {
    let number = 17;
    let isPrime = number > 1;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    return isPrime ? number + " is Prime" : number + " is Not Prime";
};


// TASK 14: Print prime numbers from 1 to 100

function task14() {
    let result = [];

    for (let number = 2; number <= 100; number++) {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(number); i++) {
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            result.push(number);
        }
    }

    return result.join(", ");
}

const task14Arrow = () => {
    let result = [];

    for (let number = 2; number <= 100; number++) {
        let isPrime = true;

        for (let i = 2; i <= Math.sqrt(number); i++) {
            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            result.push(number);
        }
    }

    return result.join(", ");
};


// TASK 15: Check Armstrong number

function task15() {
    let number = 153;
    let temp = number;
    let digits = 0;
    let sum = 0;

    for (let n = number; n > 0; n = Math.floor(n / 10)) {
        digits++;
    }

    for (let n = temp; n > 0; n = Math.floor(n / 10)) {
        let digit = n % 10;
        sum += digit ** digits;
    }

    return sum === number
        ? number + " is an Armstrong Number"
        : number + " is Not an Armstrong Number";
}

const task15Arrow = () => {
    let number = 153;
    let temp = number;
    let digits = 0;
    let sum = 0;

    for (let n = number; n > 0; n = Math.floor(n / 10)) {
        digits++;
    }

    for (let n = temp; n > 0; n = Math.floor(n / 10)) {
        let digit = n % 10;
        sum += digit ** digits;
    }

    return sum === number
        ? number + " is an Armstrong Number"
        : number + " is Not an Armstrong Number";
};


// TASK 16: Armstrong numbers from 1 to 1000

function task16() {
    let result = [];

    for (let number = 1; number <= 1000; number++) {
        let digits = 0;
        let sum = 0;

        for (let n = number; n > 0; n = Math.floor(n / 10)) {
            digits++;
        }

        for (let n = number; n > 0; n = Math.floor(n / 10)) {
            let digit = n % 10;
            sum += digit ** digits;
        }

        if (sum === number) {
            result.push(number);
        }
    }

    return result.join(", ");
}

const task16Arrow = () => {
    let result = [];

    for (let number = 1; number <= 1000; number++) {
        let digits = 0;
        let sum = 0;

        for (let n = number; n > 0; n = Math.floor(n / 10)) {
            digits++;
        }

        for (let n = number; n > 0; n = Math.floor(n / 10)) {
            let digit = n % 10;
            sum += digit ** digits;
        }

        if (sum === number) {
            result.push(number);
        }
    }

    return result.join(", ");
};


// TASK 17: Fibonacci series (10 terms)

function task17() {
    let first = 0;
    let second = 1;
    let result = [];

    for (let i = 1; i <= 10; i++) {
        result.push(first);

        let next = first + second;
        first = second;
        second = next;
    }

    return result.join(", ");
}

const task17Arrow = () => {
    let first = 0;
    let second = 1;
    let result = [];

    for (let i = 1; i <= 10; i++) {
        result.push(first);

        let next = first + second;
        first = second;
        second = next;
    }

    return result.join(", ");
};


// TASK 18: Multiplication table of 5

function task18() {
    let result = [];

    for (let i = 1; i <= 10; i++) {
        result.push("5 x " + i + " = " + (5 * i));
    }

    return result.join("\n");
}

const task18Arrow = () => {
    let result = [];

    for (let i = 1; i <= 10; i++) {
        result.push("5 x " + i + " = " + (5 * i));
    }

    return result.join("\n");
};


// TASK 19: Sum of digits of 1234

function task19() {
    let number = 1234;
    let sum = 0;

    for (let n = number; n > 0; n = Math.floor(n / 10)) {
        sum += n % 10;
    }

    return sum;
}

const task19Arrow = () => {
    let number = 1234;
    let sum = 0;

    for (let n = number; n > 0; n = Math.floor(n / 10)) {
        sum += n % 10;
    }

    return sum;
};


// TASK 20: Check palindrome

function task20() {
    let word = "MALAYALAM";
    let reverse = "";

    for (let i = word.length - 1; i >= 0; i--) {
        reverse += word[i];
    }

    return word === reverse
        ? word + " is a Palindrome"
        : word + " is Not a Palindrome";
}

const task20Arrow = () => {
    let word = "MALAYALAM";
    let reverse = "";

    for (let i = word.length - 1; i >= 0; i--) {
        reverse += word[i];
    }

    return word === reverse
        ? word + " is a Palindrome"
        : word + " is Not a Palindrome";
};


// DISPLAY ALL OUTPUTS ON THE WEBPAGE

const tasks = [
    ["Task 1: Print numbers 1 to 20", task1, task1Arrow],
    ["Task 2: Print odd numbers", task2, task2Arrow],
    ["Task 3: Print even numbers", task3, task3Arrow],
    ["Task 4: Multiples of 5", task4, task4Arrow],
    ["Task 5: Sum of numbers 1 to 20", task5, task5Arrow],
    ["Task 6: Sum of even numbers", task6, task6Arrow],
    ["Task 7: Sum of odd numbers", task7, task7Arrow],
    ["Task 8: Sum of multiples of 5", task8, task8Arrow],
    ["Task 9: Factorial series", task9, task9Arrow],
    ["Task 10: Even factorial series", task10, task10Arrow],
    ["Task 11: Odd factorial series", task11, task11Arrow],
    ["Task 12: Factorial of 5", task12, task12Arrow],
    ["Task 13: Prime number check", task13, task13Arrow],
    ["Task 14: Prime numbers 1 to 100", task14, task14Arrow],
    ["Task 15: Armstrong number check", task15, task15Arrow],
    ["Task 16: Armstrong numbers 1 to 1000", task16, task16Arrow],
    ["Task 17: Fibonacci series", task17, task17Arrow],
    ["Task 18: Multiplication table of 5", task18, task18Arrow],
    ["Task 19: Sum of digits", task19, task19Arrow],
    ["Task 20: Palindrome check", task20, task20Arrow]
];

const output = document.getElementById("output");

tasks.forEach((task) => {
    const card = document.createElement("section");
    card.className = "task-card";

    const heading = document.createElement("h2");
    heading.textContent = task[0];

    const normalBox = document.createElement("div");
    normalBox.className = "output-box";

    const normalHeading = document.createElement("h3");
    normalHeading.textContent = "Normal Function";

    const normalResult = document.createElement("p");
    normalResult.textContent = task[1]();

    normalBox.appendChild(normalHeading);
    normalBox.appendChild(normalResult);

    const arrowBox = document.createElement("div");
    arrowBox.className = "output-box";

    const arrowHeading = document.createElement("h3");
    arrowHeading.textContent = "Arrow Function";

    const arrowResult = document.createElement("p");
    arrowResult.textContent = task[2]();

    arrowBox.appendChild(arrowHeading);
    arrowBox.appendChild(arrowResult);

    card.appendChild(heading);
    card.appendChild(normalBox);
    card.appendChild(arrowBox);

    output.appendChild(card);
});
