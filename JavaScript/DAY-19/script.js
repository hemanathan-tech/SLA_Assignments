

// DOM EVENTS

// Task 1
function hello() {
    document.getElementById("hello").innerHTML = "Hello, World!";
}

// Task 2
function changeColor() {
    document.getElementById("colorText").style.color = "blue";
}

// Task 3
function showInput() {
    let value = document.getElementById("userInput").value;
    document.getElementById("output").innerHTML = value;
}

// Task 4
let clicks = 0;
function countClick() {
    clicks++;
    document.getElementById("clickCount").innerHTML = "Clicks: " + clicks;
}

// Task 5
function hoverIn(box) {
    box.style.backgroundColor = "lightgreen";
}

function hoverOut(box) {
    box.style.backgroundColor = "lightblue";
}

// Task 6
function doubleClick() {
    alert("Button Double Clicked!");
}

// Task 7
function showKey(event) {
    document.getElementById("keyOutput").innerHTML =
        "Key Pressed: " + event.key;
}

// Task 8
function toggleText() {
    let p = document.getElementById("hideText");
    p.style.display = p.style.display === "none" ? "block" : "none";
}

// Task 9
let imageChanged = false;

function changeImage() {
    let img = document.getElementById("myImage");

    if (!imageChanged) {
        img.src = "https://placehold.co/150x100/90EE90/000000?text=Image+2";
    } else {
        img.src = "https://placehold.co/150x100/87CEEB/000000?text=Image+1";
    }

    imageChanged = !imageChanged;
}

// Task 10
function focusIn(input) {
    input.style.border = "2px solid blue";
}

function focusOut(input) {
    input.style.border = "1px solid gray";
}


// EVENT LISTENERS

// Task 1
let count = 0;

document.getElementById("counterBtn").addEventListener("click", function() {
    count++;
    document.getElementById("counterOutput").innerHTML = "Count: " + count;
});

// Task 2
document.getElementById("changeBtn").addEventListener("click", function() {
    document.getElementById("changeText").innerHTML = "Hello, JavaScript!";
});

// Task 3
document.getElementById("darkBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// Task 4
let box = document.getElementById("eventBox");

box.addEventListener("mouseenter", function() {
    box.style.backgroundColor = "lightgreen";
});

box.addEventListener("mouseleave", function() {
    box.style.backgroundColor = "lightblue";
});

// Task 5
document.getElementById("liveInput").addEventListener("input", function() {
    document.getElementById("liveOutput").innerHTML = this.value;
});

// Task 6
document.getElementById("message").addEventListener("input", function() {
    document.getElementById("charCount").innerHTML =
        "Characters: " + this.value.length;
});

// Task 7
document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        document.getElementById("formOutput").innerHTML = "Please fill all fields!";
    } else {
        document.getElementById("formOutput").innerHTML =
            "Form submitted successfully!";
    }
});

// Task 8
document.getElementById("enterInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        document.getElementById("enterOutput").innerHTML =
            "You pressed Enter!";
    }
});

// Task 9
document.getElementById("addBtn").addEventListener("click", function() {
    let input = document.getElementById("itemInput");
    let value = input.value.trim();

    if (value !== "") {
        let li = document.createElement("li");
        li.textContent = value;
        document.getElementById("itemList").appendChild(li);
        input.value = "";
    }
});

// Task 10
document.getElementById("deleteList").addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {
        event.target.remove();
    }
});
