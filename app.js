
        document.querySelector("button").onclick = function() {
         alert("Welcome to my website!");
             alert("Error! Please enter a valid password.");
            alert("Welcome to JS Land...\nHappy Coding!");
             alert("Welcome to JS Land...");
    alert("Happy Coding!");
        console.log("Hello... I can run JS through my web browser's console");
            alert("This is my project alert!");
        };
        document.querySelectorAll("button")[1].onclick = function() {
document.write("<h2>Q1: Addition</h2>");
var num1 = 5;
var num2 = 3;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

document.write("<h2>Q2: All Arithmetic Operations</h2>");
document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2) + "<br><br>");


document.write("<h2>Q3: Variable Manipulations</h2>");

var a;
document.write("Value after variable declaration is: " + a + "<br>");

a = 5;
document.write("Initial value: " + a + "<br>");

a++;
document.write("Value after increment is: " + a + "<br>");

a = a + 7;
document.write("Value after addition is: " + a + "<br>");

a--;
document.write("Value after decrement is: " + a + "<br>");

document.write("The remainder is : " + (a % 3) + "<br><br>");



document.write("<h2>Q4: Movie Tickets</h2>");
var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br><br>");



document.write("<h2>Q5: Multiplication Table</h2>");
var t = 7;
document.write("Table of " + t + "<br>");
for (var i = 1; i <= 10; i++) {
    document.write(t + " x " + i + " = " + (t * i) + "<br>");
}
document.write("<br>");


document.write("<h2>Q6: Temperature Converter</h2>");

var C = 25;
var F = (C * 9/5) + 32;
document.write(C + "°C is " + F + "°F<br>");

var F2 = 70;
var C2 = (F2 - 32) * 5/9;
document.write(F2 + "°F is " + C2 + "°C<br><br>");


document.write("<h2>Q7: Shopping Cart</h2>");

var price1 = 650;
var price2 = 100;
var qty1 = 3;
var qty2 = 7;
var shipping = 100;

var total = (price1 * qty1) + (price2 * qty2) + shipping;

document.write("Total cost of your order is " + total + " PKR<br><br>");



document.write("<h2>Q8: Percentage</h2>");

var totalMarks = 980;
var marksObt = 804;
var percentage = (marksObt / totalMarks) * 100;

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObt + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");


document.write("<h2>Q9: Currency Conversion</h2>");

var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total currency in PKR: " + totalPKR + "<br><br>");

document.write("<h2>Q10: Arithmetic Sequence in One Expression</h2>");

var number = 10;
var result = ((number + 5) * 10) / 2;

document.write("Result is: " + result + "<br><br>");



document.write("<h2>Q11: Age Calculator</h2>");

var currentYear = 2025;
var birthYear = 2007;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("They are either " + age1 + " or " + age2 + " years old.<br><br>");

document.write("<h2>Q12: Geometrizer</h2>");

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius = " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br><br>");


document.write("<h2>Q13: Lifetime Supply Calculator</h2>");

var snack = "Chocolate";
var currentAge = 18;
var maxAge = 70;
var perDay = 3;

var totalNeeded = (maxAge - currentAge) * 365 * perDay;

document.write("You will need " + totalNeeded + " " + snack +
               " to last you until the ripe old age of " + maxAge + ".");
        };

document.querySelectorAll("button")[2].onclick = function() {

var age = 16;  
alert("I am " + age + " years old");



var visitCount = 14;
document.write("You have visited this site " + visitCount + " times.<br><br>");


var birthYear = 2008;

document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is number<br><br>");


var visitorName = "John Doe";
var productTitle = "T-shirt(s)";
var quantity = 5;

document.write(visitorName + " ordered " + quantity + " " + productTitle +
               " on XYZ Clothing store.");

        };
    document.querySelectorAll("button")[3].onclick = function() {     
// ---------------- Q1 ----------------
var name1, name2, name3;


// ---------------- Q2 ----------------
document.write("<h2>Q2: Legal & Illegal Variable Names</h2>");

document.write("<b>5 Legal Variable Names:</b><br>");
document.write("myName<br>");
document.write("user_age<br>");
document.write("$price<br>");
document.write("_index<br>");
document.write("totalAmount<br><br>");

document.write("<b>5 Illegal Variable Names:</b><br>");
document.write("1name (cannot start with number)<br>");
document.write("user-name (hyphen not allowed)<br>");
document.write("var (reserved word)<br>");
document.write("my name (space not allowed)<br>");
document.write("alert (JS keyword)<br><br>");


// ---------------- Q3 ----------------
document.write("<h1>Rules for naming JS variables</h1>");

document.write("Variable names can only contain letters, numbers, $ and _. ");
document.write("For example: <b>$my_1stVariable</b><br><br>");

document.write("Variables must begin with a letter, $ or _. ");
document.write("For example: <b>$name</b>, <b>_name</b>, <b>name</b><br><br>");

document.write("Variable names are case <b>sensitive</b>.<br><br>");

document.write("Variable names should not be JS <b>keywords</b>.");
    };
document.querySelectorAll("button")[4].onclick = function() {
    // ---------------- Q1 ----------------
var username;


// ---------------- Q2 ----------------
var myName = "Your Full Name Here";   // replace with your real name


// ---------------- Q3 ----------------
var message;
message = "Hello World";
alert(message);


// ---------------- Q4 ----------------
// Student Bio Data
var studentName = "loki"; 
var studentAge = "16 years old";
var studentCourse = "Web & App Development";

alert(studentName);
alert(studentAge);
alert(studentCourse);


// ---------------- Q5 ----------------
var displayText = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(displayText);


// ---------------- Q6 ----------------
var email = "example@example.com";
alert("My email address is " + email);


// ---------------- Q7 ----------------
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);


// ---------------- Q8 ----------------
document.write("Yah! I can write HTML content through JavaScript<br><br>");


// ---------------- Q9 ----------------
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.write(design);
};
