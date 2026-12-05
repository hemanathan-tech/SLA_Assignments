

        // Task 1: Basic Async Function

        async function showMessage() {
            let result = await new Promise(resolve => {
                setTimeout(() => resolve("Task completed"), 2000);
            });

            console.log(result);
            document.getElementById("task1").innerHTML = result;
        }

        showMessage();


        // Task 2: Fetch User Data

        function getUser() {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve({
                        id: 1,
                        name: "Rahul",
                        email: "rahul@gmail.com"
                    });
                }, 1500);
            });
        }

        async function displayUser() {
            let user = await getUser();

            console.log(user);
            document.getElementById("task2").innerHTML =
                "User Name: " + user.name + "<br>Email: " + user.email;
        }

        displayUser();


        // Task 3: Error Handling

        async function loginUser(isLoggedIn) {
            try {
                if (isLoggedIn) {
                    return "Login successful";
                } else {
                    throw new Error("Invalid credentials");
                }
            } catch (error) {
                return error.message;
            }
        }

        async function checkLogin() {
            let success = await loginUser(true);
            let failure = await loginUser(false);

            console.log(success, failure);
            document.getElementById("task3").innerHTML =
                success + "<br>" + failure;
        }

        checkLogin();


        // Task 4: Sequential Async Operations

        function getOrder() {
            return new Promise(resolve => {
                setTimeout(() => resolve("Order received"), 1000);
            });
        }

        function processOrder() {
            return new Promise(resolve => {
                setTimeout(() => resolve("Order processed"), 1000);
            });
        }

        function deliverOrder() {
            return new Promise(resolve => {
                setTimeout(() => resolve("Order delivered"), 1000);
            });
        }

        async function orderFood() {
            let a = await getOrder();
            console.log(a);
            document.getElementById("task4").innerHTML = a;

            let b = await processOrder();
            console.log(b);
            document.getElementById("task4").innerHTML += "<br>" + b;

            let c = await deliverOrder();
            console.log(c);
            document.getElementById("task4").innerHTML += "<br>" + c;
        }

        orderFood();


        // Task 5: Fetch Products

        function getProducts() {
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve(["Laptop", "Mobile", "Tablet"]);
                }, 2000);
            });
        }

        async function displayProducts() {
            document.getElementById("task5").innerHTML =
                "Loading products...";

            console.log("Loading products...");

            let products = await getProducts();

            console.log(products);
            document.getElementById("task5").innerHTML =
                products.join("<br>");
        }

        displayProducts();

    


