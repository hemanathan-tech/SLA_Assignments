
// ==========================================
// DAY 13 - JAVASCRIPT LOOPS ASSIGNMENT
// FOR LOOP, WHILE LOOP, DO WHILE LOOP
// ==========================================


// TASK 1: Print numbers from 1 to 20

console.log("\nTASK 1: Numbers 1 to 20");

// FOR LOOP
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// WHILE LOOP
let i1 = 1;
while (i1 <= 20) {
    console.log(i1);
    i1++;
}

// DO WHILE LOOP
let i2 = 1;
do {
    console.log(i2);
    i2++;
} while (i2 <= 20);


// ==========================================
// TASK 2: Print odd numbers from 1 to 20
// ==========================================

console.log("\nTASK 2: Odd Numbers");

// FOR LOOP
for (let i = 1; i <= 20; i += 2) {
    console.log(i);
}

// WHILE LOOP
let i3 = 1;
while (i3 <= 20) {
    console.log(i3);
    i3 += 2;
}

// DO WHILE LOOP
let i4 = 1;
do {
    console.log(i4);
    i4 += 2;
} while (i4 <= 20);


// ==========================================
// TASK 3: Print even numbers from 0 to 20
// ==========================================

console.log("\nTASK 3: Even Numbers");

// FOR LOOP
for (let i = 0; i <= 20; i += 2) {
    console.log(i);
}

// WHILE LOOP
let i5 = 0;
while (i5 <= 20) {
    console.log(i5);
    i5 += 2;
}

// DO WHILE LOOP
let i6 = 0;
do {
    console.log(i6);
    i6 += 2;
} while (i6 <= 20);


// ==========================================
// TASK 4: Multiples of 5 from 0 to 25
// ==========================================

console.log("\nTASK 4: Multiples of 5");

// FOR LOOP
for (let i = 0; i <= 25; i += 5) {
    console.log(i);
}

// WHILE LOOP
let i7 = 0;
while (i7 <= 25) {
    console.log(i7);
    i7 += 5;
}

// DO WHILE LOOP
let i8 = 0;
do {
    console.log(i8);
    i8 += 5;
} while (i8 <= 25);


// ==========================================
// TASK 5: Sum of numbers from 1 to 20
// ==========================================

console.log("\nTASK 5: Sum of Numbers");

// FOR LOOP
let sum1 = 0;
for (let i = 1; i <= 20; i++) {
    sum1 += i;
}
console.log(sum1);

// WHILE LOOP
let sum2 = 0;
let i9 = 1;
while (i9 <= 20) {
    sum2 += i9;
    i9++;
}
console.log(sum2);

// DO WHILE LOOP
let sum3 = 0;
let i10 = 1;
do {
    sum3 += i10;
    i10++;
} while (i10 <= 20);
console.log(sum3);


// ==========================================
// TASK 6: Sum of even numbers from 0 to 20
// ==========================================

console.log("\nTASK 6: Sum of Even Numbers");

// FOR LOOP
let sum4 = 0;
for (let i = 0; i <= 20; i += 2) {
    sum4 += i;
}
console.log(sum4);

// WHILE LOOP
let sum5 = 0;
let i11 = 0;
while (i11 <= 20) {
    sum5 += i11;
    i11 += 2;
}
console.log(sum5);

// DO WHILE LOOP
let sum6 = 0;
let i12 = 0;
do {
    sum6 += i12;
    i12 += 2;
} while (i12 <= 20);
console.log(sum6);


// ==========================================
// TASK 7: Sum of odd numbers from 1 to 20
// ==========================================

console.log("\nTASK 7: Sum of Odd Numbers");

// FOR LOOP
let sum7 = 0;
for (let i = 1; i <= 20; i += 2) {
    sum7 += i;
}
console.log(sum7);

// WHILE LOOP
let sum8 = 0;
let i13 = 1;
while (i13 <= 20) {
    sum8 += i13;
    i13 += 2;
}
console.log(sum8);

// DO WHILE LOOP
let sum9 = 0;
let i14 = 1;
do {
    sum9 += i14;
    i14 += 2;
} while (i14 <= 20);
console.log(sum9);


// ==========================================
// TASK 8: Sum of multiples of 5 from 0 to 25
// ==========================================

console.log("\nTASK 8: Sum of Multiples of 5");

// FOR LOOP
let sum10 = 0;
for (let i = 0; i <= 25; i += 5) {
    sum10 += i;
}
console.log(sum10);

// WHILE LOOP
let sum11 = 0;
let i15 = 0;
while (i15 <= 25) {
    sum11 += i15;
    i15 += 5;
}
console.log(sum11);

// DO WHILE LOOP
let sum12 = 0;
let i16 = 0;
do {
    sum12 += i16;
    i16 += 5;
} while (i16 <= 25);
console.log(sum12);


// ==========================================
// TASK 9: 1/1! + 2/2! + 3/3! + 4/4! + 5/5!
// ==========================================

console.log("\nTASK 9: Factorial Series");

// FOR LOOP
let sum13 = 0;
let fact1 = 1;
for (let i = 1; i <= 5; i++) {
    fact1 *= i;
    sum13 += i / fact1;
}
console.log(sum13);

// WHILE LOOP
let sum14 = 0;
let fact2 = 1;
let i17 = 1;
while (i17 <= 5) {
    fact2 *= i17;
    sum14 += i17 / fact2;
    i17++;
}
console.log(sum14);

// DO WHILE LOOP
let sum15 = 0;
let fact3 = 1;
let i18 = 1;
do {
    fact3 *= i18;
    sum15 += i18 / fact3;
    i18++;
} while (i18 <= 5);
console.log(sum15);


// ==========================================
// TASK 10: 0 + 2/2! + 4/4! + 6/6!
// ==========================================

console.log("\nTASK 10: Even Factorial Series");

// FOR LOOP
let sum16 = 0;
let fact4 = 1;
for (let i = 1; i <= 6; i++) {
    fact4 *= i;
    if (i % 2 === 0) {
        sum16 += i / fact4;
    }
}
console.log(sum16);

// WHILE LOOP
let sum17 = 0;
let fact5 = 1;
let i19 = 1;
while (i19 <= 6) {
    fact5 *= i19;
    if (i19 % 2 === 0) {
        sum17 += i19 / fact5;
    }
    i19++;
}
console.log(sum17);

// DO WHILE LOOP
let sum18 = 0;
let fact6 = 1;
let i20 = 1;
do {
    fact6 *= i20;
    if (i20 % 2 === 0) {
        sum18 += i20 / fact6;
    }
    i20++;
} while (i20 <= 6);
console.log(sum18);


// ==========================================
// TASK 11: 1/1! + 3/3! + 5/5! + 7/7! + 9/9!
// ==========================================

console.log("\nTASK 11: Odd Factorial Series");

// FOR LOOP
let sum19 = 0;
let fact7 = 1;
for (let i = 1; i <= 9; i++) {
    fact7 *= i;
    if (i % 2 !== 0) {
        sum19 += i / fact7;
    }
}
console.log(sum19);

// WHILE LOOP
let sum20 = 0;
let fact8 = 1;
let i21 = 1;
while (i21 <= 9) {
    fact8 *= i21;
    if (i21 % 2 !== 0) {
        sum20 += i21 / fact8;
    }
    i21++;
}
console.log(sum20);

// DO WHILE LOOP
let sum21 = 0;
let fact9 = 1;
let i22 = 1;
do {
    fact9 *= i22;
    if (i22 % 2 !== 0) {
        sum21 += i22 / fact9;
    }
    i22++;
} while (i22 <= 9);
console.log(sum21);


// ==========================================
// TASK 12: Factorial of a given number (5!)
// ==========================================

console.log("\nTASK 12: Factorial");

// FOR LOOP
let num1 = 5;
let fact10 = 1;
for (let i = 1; i <= num1; i++) {
    fact10 *= i;
}
console.log(fact10);

// WHILE LOOP
let num2 = 5;
let fact11 = 1;
let i23 = 1;
while (i23 <= num2) {
    fact11 *= i23;
    i23++;
}
console.log(fact11);

// DO WHILE LOOP
let num3 = 5;
let fact12 = 1;
let i24 = 1;
do {
    fact12 *= i24;
    i24++;
} while (i24 <= num3);
console.log(fact12);


// ==========================================
// TASK 13: Check whether a number is prime
// ==========================================

console.log("\nTASK 13: Prime Number");

// FOR LOOP
let num4 = 7;
let count1 = 0;
for (let i = 1; i <= num4; i++) {
    if (num4 % i === 0) {
        count1++;
    }
}
if (count1 === 2) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}

// WHILE LOOP
let num5 = 7;
let count2 = 0;
let i25 = 1;
while (i25 <= num5) {
    if (num5 % i25 === 0) {
        count2++;
    }
    i25++;
}
if (count2 === 2) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}

// DO WHILE LOOP
let num6 = 7;
let count3 = 0;
let i26 = 1;
do {
    if (num6 % i26 === 0) {
        count3++;
    }
    i26++;
} while (i26 <= num6);

if (count3 === 2) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}


// ==========================================
// TASK 14: Print prime numbers from 1 to 100
// ==========================================

console.log("\nTASK 14: Prime Number Series");

// FOR LOOP
for (let num = 2; num <= 100; num++) {
    let count = 0;
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            count++;
        }
    }
    if (count === 2) {
        console.log(num);
    }
}

// WHILE LOOP
let num7 = 2;
while (num7 <= 100) {
    let count = 0;
    let i27 = 1;
    while (i27 <= num7) {
        if (num7 % i27 === 0) {
            count++;
        }
        i27++;
    }
    if (count === 2) {
        console.log(num7);
    }
    num7++;
}

// DO WHILE LOOP
let num8 = 2;
do {
    let count = 0;
    let i28 = 1;
    do {
        if (num8 % i28 === 0) {
            count++;
        }
        i28++;
    } while (i28 <= num8);

    if (count === 2) {
        console.log(num8);
    }
    num8++;
} while (num8 <= 100);


// ==========================================
// TASK 15: Check Armstrong number (153)
// ==========================================

console.log("\nTASK 15: Armstrong Number");

// FOR LOOP
let num9 = 153;
let temp1 = num9;
let digits1 = num9.toString().length;
let sum22 = 0;

for (; temp1 > 0; temp1 = Math.floor(temp1 / 10)) {
    let digit = temp1 % 10;
    sum22 += digit ** digits1;
}

if (sum22 === num9) {
    console.log("Armstrong Number");
} else {
    console.log("Not an Armstrong Number");
}

// WHILE LOOP
let num10 = 153;
let temp2 = num10;
let digits2 = num10.toString().length;
let sum23 = 0;

while (temp2 > 0) {
    let digit = temp2 % 10;
    sum23 += digit ** digits2;
    temp2 = Math.floor(temp2 / 10);
}

if (sum23 === num10) {
    console.log("Armstrong Number");
} else {
    console.log("Not an Armstrong Number");
}

// DO WHILE LOOP
let num11 = 153;
let temp3 = num11;
let digits3 = num11.toString().length;
let sum24 = 0;

do {
    let digit = temp3 % 10;
    sum24 += digit ** digits3;
    temp3 = Math.floor(temp3 / 10);
} while (temp3 > 0);

if (sum24 === num11) {
    console.log("Armstrong Number");
} else {
    console.log("Not an Armstrong Number");
}


// ==========================================
// TASK 16: Armstrong numbers from 1 to 1000
// ==========================================

console.log("\nTASK 16: Armstrong Number Series");

// FOR LOOP
for (let num = 1; num <= 1000; num++) {
    let temp = num;
    let digits = num.toString().length;
    let sum = 0;

    for (; temp > 0; temp = Math.floor(temp / 10)) {
        let digit = temp % 10;
        sum += digit ** digits;
    }

    if (sum === num) {
        console.log(num);
    }
}

// WHILE LOOP
let num12 = 1;
while (num12 <= 1000) {
    let temp = num12;
    let digits = num12.toString().length;
    let sum = 0;

    while (temp > 0) {
        let digit = temp % 10;
        sum += digit ** digits;
        temp = Math.floor(temp / 10);
    }

    if (sum === num12) {
        console.log(num12);
    }
    num12++;
}

// DO WHILE LOOP
let num13 = 1;
do {
    let temp = num13;
    let digits = num13.toString().length;
    let sum = 0;

    do {
        let digit = temp % 10;
        sum += digit ** digits;
        temp = Math.floor(temp / 10);
    } while (temp > 0);

    if (sum === num13) {
        console.log(num13);
    }
    num13++;
} while (num13 <= 1000);


// ==========================================
// TASK 17: Fibonacci Series
// ==========================================

console.log("\nTASK 17: Fibonacci Series");

// FOR LOOP
let a1 = 0;
let b1 = 1;
for (let i = 1; i <= 10; i++) {
    console.log(a1);
    let next = a1 + b1;
    a1 = b1;
    b1 = next;
}

// WHILE LOOP
let a2 = 0;
let b2 = 1;
let i29 = 1;
while (i29 <= 10) {
    console.log(a2);
    let next = a2 + b2;
    a2 = b2;
    b2 = next;
    i29++;
}

// DO WHILE LOOP
let a3 = 0;
let b3 = 1;
let i30 = 1;
do {
    console.log(a3);
    let next = a3 + b3;
    a3 = b3;
    b3 = next;
    i30++;
} while (i30 <= 10);


// ==========================================
// TASK 18: Multiplication table of 5
// ==========================================

console.log("\nTASK 18: 5 Multiplication Table");

// FOR LOOP
for (let i = 1; i <= 10; i++) {
    console.log(i + " * 5 = " + (i * 5));
}

// WHILE LOOP
let i31 = 1;
while (i31 <= 10) {
    console.log(i31 + " * 5 = " + (i31 * 5));
    i31++;
}

// DO WHILE LOOP
let i32 = 1;
do {
    console.log(i32 + " * 5 = " + (i32 * 5));
    i32++;
} while (i32 <= 10);


// ==========================================
// TASK 19: Sum of digits of a number
// ==========================================

console.log("\nTASK 19: Sum of Digits");

// FOR LOOP
let num14 = 1234;
let sum25 = 0;

for (; num14 > 0; num14 = Math.floor(num14 / 10)) {
    sum25 += num14 % 10;
}
console.log(sum25);

// WHILE LOOP
let num15 = 1234;
let sum26 = 0;

while (num15 > 0) {
    sum26 += num15 % 10;
    num15 = Math.floor(num15 / 10);
}
console.log(sum26);

// DO WHILE LOOP
let num16 = 1234;
let sum27 = 0;

do {
    sum27 += num16 % 10;
    num16 = Math.floor(num16 / 10);
} while (num16 > 0);

console.log(sum27);


// ==========================================
// TASK 20: Check Palindrome word
// ==========================================

console.log("\nTASK 20: Palindrome");

// FOR LOOP
let str1 = "MALAYALAM";
let reverse1 = "";

for (let i = str1.length - 1; i >= 0; i--) {
    reverse1 += str1[i];
}

if (str1 === reverse1) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}

// WHILE LOOP
let str2 = "MALAYALAM";
let reverse2 = "";
let i33 = str2.length - 1;

while (i33 >= 0) {
    reverse2 += str2[i33];
    i33--;
}

if (str2 === reverse2) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}

// DO WHILE LOOP
let str3 = "MALAYALAM";
let reverse3 = "";
let i34 = str3.length - 1;

do {
    reverse3 += str3[i34];
    i34--;
} while (i34 >= 0);

if (str3 === reverse3) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}


// ==========================================
// END OF DAY 13 ASSIGNMENT
// ==========================================

console.log("\nALL 20 TASKS COMPLETED!");
