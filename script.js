// Task 1: Add Two Numbers
function Add(a,b){
    return (a+b)
}
console.log(Add(9 , 12));

// Task 2: Check Even or Odd
function EvenOdd(a){
    console.log((a%2==0 ? "even" : "odd"));
    
}
EvenOdd(4)
// Task 3: Celsius to Fahrenheit
function ToFahrenheight(a){
    return (a * 1.8 + 32)
}
console.log(ToFahrenheight(36));

// Task 4: Return Full Name
function FullName(firstName , lastName){
    return (firstName + " " + lastName)
}
console.log(FullName("Hello","world"));
// Task 5: Square a Number
function Square(n){
    return (n*n);
}
console.log(Square(9));

// Task 6: Count Vowels
function VovelCount(s){
    let vovelNumber = 0 ;
    let vovels = ["a" , "e" , "i" , "o" , "u"];
    for (letter of s){
        if (vovels.includes(letter)){
            vovelNumber++ ; 
        }
    }
    return vovelNumber;

}
console.log(VovelCount("Muhammad Hadeed"));
// Task 7: Find Maximum of Three Numbers
function maxNum(a,b,c){
    if(a>b){
        return (a>c) ? a : c ;
    }
    else{
        return (b>c) ? b : c ;
    }
}
console.log(maxNum(50,20,8));
// Task 8: Reverse a String
function ReverseStr(str){
    let reversedStr = "";
    for (i = (str.length-1) ; i>=0 ; i--){
        reversedStr += str[i];
    
}
return reversedStr ;
}
console.log(ReverseStr("Hello World"));

// Task 9: Palindrome Check
function IsPalindrome(str){
    return ReverseStr(str) == str ;
}
console.log(IsPalindrome("maam"));
// Task 10: Factorial
function Factorial(n){
    let factNum = 1;
    for (i = n ; i>0 ; i--){
        factNum *= i  ;
    }
    return factNum;
}
console.log(Factorial(10));
// Task 11: Largest Number in Array
function ArrayMaxNum(arr){
    let maxNum = arr[0];
    for (element of arr){
        maxNum = (element > maxNum) ? element : maxNum ;
    }
    return maxNum;
}
console.log(ArrayMaxNum([-3,-9,-4]));
// Task 12: Return Even Numbers Only
function ArrayEvenNums(arr){
    let evenNums = [];
    for (element of arr){
        if (element % 2 == 0) {
            evenNums.push(element)
        }
    }
    return evenNums;
}
console.log(ArrayEvenNums([5,6,7,3,42,2]));

// Task 13: Sum of Array Numbers
function AddArrayNums(arr){
    let sum = 0;
    for (element of arr){
        sum += element;
    }
    return sum;
}
console.log(AddArrayNums([5,8]));
// Task 14: Calculate Discount Price
function CalcDiscount(originalPrice , discountPercentage ){
    let afterDiscountPercentage = (100-discountPercentage);
    return ((originalPrice * afterDiscountPercentage) / 100) ;
}
console.log(CalcDiscount(500 , 66));
// Task 15: Generate 4-Digit OTP
function GenerateOTP(){
    let min = 1000;
    let max = 10000;
    return Math.floor(Math.random()* (max-min)) + min
}
console.log(GenerateOTP());
// Task 16: Count Words in a Sentence
function CountWords(sent){
    let trimmedSent = sent.trim()
    return trimmedSent.split(" ").length
}
console.log(CountWords(" hello world "));

// Task 17: Student Grade Calculator
function AssignGrade(marks){
    if (marks >= 90){
        return "A";
    } else if (marks >= 75){
    return "B";
   }else if(marks >= 50){
    return "C";
   }
   else{
    return "Fail";
}

}
console.log(AssignGrade(1));
// Task 18: Voting Eligibility
function IsEligible(age){
    return (age>=18) ? "Eligible" : "Not Eligible"
}

console.log(IsEligible(19));










