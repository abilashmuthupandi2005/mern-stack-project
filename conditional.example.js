// var age = 18;
// if(age>=18){
//     console.log("You are eligible to vote.");
// }
// else{
//     console.log("You are not eligible to vote.");
// }

// var light="red";
// if(light=="red"){
//     console.log("Stop");
// }
// else if(light=="yellow"){
//     console.log("Get Ready");
// }
// else{
//     console.log("Go");
// }

// var num =7;
// if(num%2==0){
//     console.log("It is even");
// }
// else{
//     console.log("Odd");
// }

// var n = -5;
// if(n>0){
//     console.log("Positive");
// }
// else{
//     console.log("Negative");
// }

// var marks=70;
// if(marks>=90){
//     console.log("Grade A");
// }
// else if(marks >80&& marks<90){
//     console.log("Grade B");
// }
// else{
//     console.log("Grade C");
// }

// var n=15;
// var m=10;
// var o=5;
// if(n==15 || m==15 || m+o==15){
//     console.log("Success");
// }
// else{
//     console.log("Fail");
// }

// var day = 3;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("tuesday");
//         break;
//     case 3:
//         console.log("Wedensday");
//         break;
//     case 4:
//         console,log("Thursday");
//         break;
// default:
//     console.log("Invalid");
//     }

// var mark = 85;
// switch(true){
//     case mark==90:
//         console.log("Grade A");
//         break;
//     case mark>=80 && mark<90:
//             console.log("Grade B");
//             break;
//     case mark >=70 && mark<80:
//                 console.log("Grade C");
//                 break;
//     default:
//                 console.log("Invalid");
// }

// var year = 2005;
// if(year%4==0){
//     console.log("This is leap year");
// }
// else{
//     console.log("This is not leap year");
// }

// var value = "e";
// if(value=="a" || value=="e" || value == "i" || value=="o" || value=="u"){
//     console.log("This is vowel");
// }
// else{
//     console.log("This is consonant");
// }

// var num=25;
// if(num%5==0 && num%11==0){
//     console.log("It is divisible by 5 and 11");
// }
// else{
//     console.log("It is not");
// }

// var password = "ABCDEF";
// if(password.length>=8){
//     console.log("Strong password");
// }
// else{
//     console.log("Weak password");
// }

// var day=4;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");            
// }

// var a=10;
// var b=20;
// var operation="+";
// switch(operation){
//     case "+":
//         console.log(a+b);
//         break;
//     case "-":
//         console.log(a-b);
//         break;
//     case "*":
//         console.log(a*b);
//         break;
//     case "/":
//         console.log(a/b);
//         break;
//     default:
//         console.log("Invalid operation");
// }

// var orderId=3;
// switch(orderId){
//     case 1:
//         console.log("Pizza");
//         break;
//     case 2:
//         console.log("Burgur");
//         break;
//     case 3:
//         console.log("Sambar");
//         break;
//     default:
//         console.log("Invalid");
// }

var choice = 2;
var amount = 1000;
var balance = 3000;
switch(choice){
    case 1:
        console.log("Balance:"+balance);
        break;
    case 2:
        if(amount<=balance){
            console.log("withdraw success");
        }  
        else{
            console.log("Insufficient balance");
        }
        break;
    // case 3:
    //     console.log("Success");
    //     break;
    default:
        console.log("Invalid");
}