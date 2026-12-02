
// ==========================================
// TASK 1: CREATE A PERSON CLASS
// ==========================================

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        return `Hi, my name is ${this.name} and I am ${this.age} years old.`;
    }
}

function task1() {
    let person1 = new Person("Alex", 25);

    return person1.greet();
}


// ==========================================
// TASK 2: STUDENT GRADE SYSTEM
// ==========================================

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    getGrade() {
        if (this.marks >= 90) {
            return "A";
        } else if (this.marks >= 75) {
            return "B";
        } else if (this.marks >= 50) {
            return "C";
        } else {
            return "Fail";
        }
    }
}

function task2() {
    let student1 = new Student("Arun", 95);
    let student2 = new Student("Bala", 78);
    let student3 = new Student("Kumar", 45);

    return (
        student1.name + " - " + student1.getGrade() + "\n" +
        student2.name + " - " + student2.getGrade() + "\n" +
        student3.name + " - " + student3.getGrade()
    );
}


// ==========================================
// TASK 3: BANK ACCOUNT
// ==========================================

class BankAccount {
    constructor(accountHolder, balance) {
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            return "Deposited: ₹" + amount;
        } else {
            return "Invalid deposit amount";
        }
    }

    withdraw(amount) {
        if (amount <= 0) {
            return "Invalid withdrawal amount";
        }

        if (amount <= this.balance) {
            this.balance -= amount;
            return "Withdrawn: ₹" + amount;
        } else {
            return "Insufficient balance!";
        }
    }

    checkBalance() {
        return "Current Balance: ₹" + this.balance;
    }
}

function task3() {
    let account1 = new BankAccount("Alex", 5000);

    let result = [];

    result.push("Account Holder: " + account1.accountHolder);
    result.push(account1.checkBalance());

    result.push(account1.deposit(2000));
    result.push(account1.checkBalance());

    result.push(account1.withdraw(1500));
    result.push(account1.checkBalance());

    result.push(account1.withdraw(10000));
    result.push(account1.checkBalance());

    return result.join("\n");
}


// ==========================================
// TASK 4: EMPLOYEE → MANAGER
// ==========================================

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    getDetails() {
        return "Name: " + this.name +
               "\nSalary: ₹" + this.salary;
    }
}

class Manager extends Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }

    getDetails() {
        let parentDetails = super.getDetails();

        return parentDetails +
               "\nDepartment: " + this.department;
    }
}

function task4() {
    let employee1 = new Employee("Arun", 30000);

    let manager1 = new Manager(
        "Alex",
        75000,
        "Development"
    );

    return (
        "EMPLOYEE DETAILS\n" +
        employee1.getDetails() +
        "\n\nMANAGER DETAILS\n" +
        manager1.getDetails()
    );
}


// ==========================================
// TASK 5: SHAPE → RECTANGLE
// ==========================================

class Shape {
    getArea() {
        return 0;
    }
}

class Rectangle extends Shape {
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }

    getArea() {
        return this.length * this.width;
    }
}

function task5() {
    let shape1 = new Shape();

    let rectangle1 = new Rectangle(10, 5);

    return (
        "Shape Area: " + shape1.getArea() +
        "\nRectangle Length: " + rectangle1.length +
        "\nRectangle Width: " + rectangle1.width +
        "\nRectangle Area: " + rectangle1.getArea()
    );
}


// ==========================================
// TASK 6: VEHICLE → ELECTRIC CAR
// ==========================================

class Vehicle {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    accelerate(value) {
        this.speed += value;

        return "Speed increased by " + value +
               " km/h. Current Speed: " +
               this.speed + " km/h";
    }
}

class ElectricCar extends Vehicle {
    constructor(brand, speed, batteryLevel) {
        super(brand, speed);
        this.batteryLevel = batteryLevel;
    }

    chargeBattery() {
        this.batteryLevel = Math.min(
            this.batteryLevel + 20,
            100
        );

        return "Battery charged. Current Level: " +
               this.batteryLevel + "%";
    }
}

function task6() {
    let car1 = new ElectricCar("Tesla", 60, 50);

    let result = [];

    result.push("Brand: " + car1.brand);
    result.push("Initial Speed: " + car1.speed + " km/h");
    result.push("Initial Battery: " + car1.batteryLevel + "%");

    // Inherited method from Vehicle class
    result.push(car1.accelerate(30));

    // ElectricCar's own method
    result.push(car1.chargeBattery());

    return result.join("\n");
}


// ==========================================
// TASK 7: USER → ADMIN
// ==========================================

class User {
    constructor(username) {
        this.username = username;
    }

    login() {
        return this.username + " logged in successfully.";
    }
}

class Admin extends User {
    login() {
        return "Admin " + this.username +
               " logged in successfully.";
    }

    deleteUser(username) {
        return "User " + username +
               " has been deleted by Admin.";
    }
}

function task7() {
    let user1 = new User("Arun");

    let admin1 = new Admin("AdminAlex");

    return (
        "USER LOGIN\n" +
        user1.login() +
        "\n\nADMIN LOGIN\n" +
        admin1.login() +
        "\n\nADMIN ACTION\n" +
        admin1.deleteUser("Bala")
    );
}


// ==========================================
// DISPLAY ALL OUTPUTS ON WEBPAGE
// ==========================================

const tasks = [
    ["Task 1: Person Class", task1],
    ["Task 2: Student Grade System", task2],
    ["Task 3: Bank Account", task3],
    ["Task 4: Employee → Manager", task4],
    ["Task 5: Shape → Rectangle", task5],
    ["Task 6: Vehicle → ElectricCar", task6],
    ["Task 7: User → Admin", task7]
];

const output = document.getElementById("output");

tasks.forEach(function(task) {
    const card = document.createElement("section");
    card.className = "task-card";

    const heading = document.createElement("h2");
    heading.textContent = task[0];

    const outputBox = document.createElement("div");
    outputBox.className = "output-box";

    const outputHeading = document.createElement("h3");
    outputHeading.textContent = "Output";

    const result = document.createElement("p");
    result.textContent = task[1]();

    outputBox.appendChild(outputHeading);
    outputBox.appendChild(result);

    card.appendChild(heading);
    card.appendChild(outputBox);

    output.appendChild(card);
});
