


// SET-TIMEOUT TASKS


// Task 1
document.getElementById("timeout1").addEventListener("click", function() {
    document.getElementById("output1").innerHTML = "Please wait...";

    setTimeout(function() {
        document.getElementById("output1").innerHTML = "Hello World";
    }, 3000);
});


// Task 2
document.getElementById("timeout2").addEventListener("click", function() {
    let output = document.getElementById("output2");
    output.innerHTML = "";

    for (let i = 5; i >= 1; i--) {
        setTimeout(function() {
            output.innerHTML += i + " ";
        }, (6 - i) * 1000);
    }
});


// Task 3
document.getElementById("timeout3").addEventListener("click", function() {
    let output = document.getElementById("output3");

    output.innerHTML = "Loading...";

    setTimeout(function() {
        output.innerHTML += "<br>Loaded";
    }, 2000);
});


// Task 4
document.getElementById("timeout4").addEventListener("click", function() {
    let output = document.getElementById("output4");
    output.innerHTML = "Fixed output: ";

    // let creates a separate value for each iteration
    for (let i = 1; i <= 5; i++) {
        setTimeout(function() {
            output.innerHTML += i + " ";
        }, 1000);
    }
});


// Task 5
let timer;

document.getElementById("startTimeout").addEventListener("click", function() {
    clearTimeout(timer);

    document.getElementById("output5").innerHTML = "Timer started...";

    timer = setTimeout(function() {
        document.getElementById("output5").innerHTML = "Timer completed!";
    }, 5000);
});

document.getElementById("cancelTimeout").addEventListener("click", function() {
    clearTimeout(timer);
    document.getElementById("output5").innerHTML = "Timer cancelled!";
});



// SET-INTERVAL TASKS


// Task 1
let helloTimer;

document.getElementById("interval1").addEventListener("click", function() {
    clearInterval(helloTimer);

    helloTimer = setInterval(function() {
        document.getElementById("intervalOutput1").innerHTML += "Hello<br>";
    }, 1000);
});

document.getElementById("stopInterval1").addEventListener("click", function() {
    clearInterval(helloTimer);
});


// Task 2
let clockTimer;

document.getElementById("interval2").addEventListener("click", function() {
    clearInterval(clockTimer);

    clockTimer = setInterval(function() {
        document.getElementById("clock").innerHTML =
            new Date().toLocaleTimeString();
    }, 1000);
});

document.getElementById("stopClock").addEventListener("click", function() {
    clearInterval(clockTimer);
});


// Task 3
let number = 1;
let numberTimer;

document.getElementById("interval3").addEventListener("click", function() {
    clearInterval(numberTimer);

    number = 1;
    document.getElementById("intervalOutput3").innerHTML = "";

    numberTimer = setInterval(function() {
        document.getElementById("intervalOutput3").innerHTML += number + " ";

        number++;

        if (number > 5) {
            clearInterval(numberTimer);
        }
    }, 1000);
});


// Task 4
let counter = 0;
let counterTimer;

document.getElementById("interval4").addEventListener("click", function() {
    clearInterval(counterTimer);

    counter = 0;

    counterTimer = setInterval(function() {
        counter++;

        document.getElementById("intervalOutput4").innerHTML = counter;

        if (counter === 10) {
            clearInterval(counterTimer);
        }
    }, 1000);
});


// Task 5
let fiveSecondTimer;

document.getElementById("interval5").addEventListener("click", function() {
    clearInterval(fiveSecondTimer);

    let seconds = 0;
    document.getElementById("intervalOutput5").innerHTML = "Started...";

    fiveSecondTimer = setInterval(function() {
        seconds++;

        document.getElementById("intervalOutput5").innerHTML =
            "Seconds: " + seconds;

        if (seconds === 5) {
            clearInterval(fiveSecondTimer);
            document.getElementById("intervalOutput5").innerHTML =
                "Interval stopped after 5 seconds!";
        }
    }, 1000);
});



// CALLBACK FUNCTION TASKS


// Task 1
function calculate(a, b, callback) {
    callback(a + b);
}

document.getElementById("callback1").addEventListener("click", function() {
    calculate(10, 20, function(result) {
        document.getElementById("callbackOutput1").innerHTML =
            "Addition: " + result;
    });
});


// Task 2
function greetUser(name, callback) {
    callback("Welcome, " + name + "!");
}

document.getElementById("callback2").addEventListener("click", function() {
    greetUser("Hemanathan", function(message) {
        document.getElementById("callbackOutput2").innerHTML = message;
    });
});


// Task 3
function processArray(arr, callback) {
    callback(arr.map(function(num) {
        return num * 2;
    }));
}

document.getElementById("callback3").addEventListener("click", function() {
    processArray([1, 2, 3, 4, 5], function(result) {
        document.getElementById("callbackOutput3").innerHTML =
            "Doubled Array: " + result;
    });
});


// Task 4
function findNumber(arr, callback) {
    callback(arr.find(function(num) {
        return num % 2 === 0;
    }));
}

document.getElementById("callback4").addEventListener("click", function() {
    findNumber([1, 3, 5, 8, 10], function(result) {
        document.getElementById("callbackOutput4").innerHTML =
            "First Even Number: " + result;
    });
});


// Task 5
function removeNegative(arr, callback) {
    callback(arr.filter(function(num) {
        return num >= 0;
    }));
}

document.getElementById("callback5").addEventListener("click", function() {
    removeNegative([10, -5, 20, -8, 30], function(result) {
        document.getElementById("callbackOutput5").innerHTML =
            "Positive Values: " + result;
    });
});


// Task 6
function checkEligibility(age, callback) {
    callback(age >= 18 ? "Eligible to vote" : "Not eligible to vote");
}

document.getElementById("callback6").addEventListener("click", function() {
    checkEligibility(20, function(message) {
        document.getElementById("callbackOutput6").innerHTML = message;
    });
});
