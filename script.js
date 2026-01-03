// let a = prompt("enter your name here");
// console.log(typeof a);
// a = Number.parseInt(a);  //converting string to number
// console.log(typeof a);
// alert("hello " + a);

// let b = prompt ("enter your age");
// if (b>0)
// {
//     alert("its a valid age");
// }

// let c = prompt("enter your age again");
// if (c >0 )
// {
//     alert("its a valid age");
// }
// else
// {
//     alert("its not a valid age");
// }

// let age = prompt("enter your age for driving");
// if (age < 0)
// {
//     alert("its not a valid age");
// }
// else if (age < 9)
// {
//     alert("you are a kid, you cannot drive");
// }
// else if (age < 18)
// {
//     alert("you are a teenager, you cannot drive");
// }
// else
// {
//     alert("you can drive");
// }

// grade = prompt("enter your grade");
// console.log("your grade is " ,( grade >=80 ? "eligible for award" : "not eligible for award"));

// switch case statement
// let day = prompt("enter a day for your activity");
// switch (day)
// {
//     case "monday":
//         console.log("its monday so you have to practice coding");
//      break;
//     case "tuesday":
//         console.log("its tuesday so you have to do reading practice");
//      break;         
//     case "wednesday":
//         console.log("its wednesday so you have to go for a walk");
//     case "thursday":
//         console.log("its thursday so you have to watch a movie");
//         break;
//         default:
//             console.log("its a fun day");

// }

//Practice set
//Q1
let Age_person = prompt("enter your age");
if (Age_person > 10 && Age_person < 20)
{
    alert("your age  is between 10 and 20");
}

let number = prompt("enter any number");
if (number % 2 == 0 && number % 3 == 0)
{
    alert("the number is divisible by 2 and 3");
}

let num = prompt("enter a number to check");
if (num % 2 == 0)
{
    alert("the number is divisible by 2");
} 
else if (num % 3 == 0)  
    {
        alert("the number is divisible by 3");
    }    

let drive_age = prompt("enter your age to check driving eligibility");
console.log(drive_age > 18 ? "you are eliguble to drive" : "You aren't eligble to drive");