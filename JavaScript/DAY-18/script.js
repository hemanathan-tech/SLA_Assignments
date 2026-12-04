// Task 1
function changeHeading() {
    document.getElementById("heading").innerHTML = "Welcome to JavaScript!";
}

// Task 2
function changeStyle() {
    let p = document.getElementById("para");
    p.style.color = "blue";
    p.style.fontSize = "25px";
}

// Task 3
function changeColor() {
    let p = document.getElementsByTagName("p");

    for (let i = 0; i < p.length; i++) {
        p[i].style.color = "green";
    }
}

// Task 4
function countItems() {
    let items = document.getElementsByTagName("li");
    document.getElementById("count").innerHTML =
        "Total List Items: " + items.length;
}

// Task 5
function changeBackground() {
    let p = document.getElementsByClassName("sample");

    for (let i = 0; i < p.length; i++) {
        p[i].style.backgroundColor = "lightblue";
    }
}

// Task 6
function disableButtons() {
    let btn = document.getElementsByClassName("disableBtn");

    for (let i = 0; i < btn.length; i++) {
        btn[i].disabled = true;
    }
}

// Task 7
function changeTitle() {
    document.querySelector("#title").innerHTML =
        "Heading Changed Successfully!";
}

// Task 8
function changeTexts() {
    let elements = document.querySelectorAll(".text");

    elements.forEach(function(item) {
        item.style.color = "blue";
        item.style.fontStyle = "italic";
    });
}
