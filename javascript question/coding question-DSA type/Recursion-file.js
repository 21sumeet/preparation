// simple recursion - print permutation of string abc = []
//java code 
// public static void printPermutations(String remaining, String answer){
//     // 1. BASE CASE: If no characters are left, we have a complete permutation!
//     if (remaining.length() == 0) {
//         System.out.println(answer);
//         return;
//     }

//     // 2. RECURSIVE STEP: Try picking each character one by one
//     for(int i =0 ; i< remaining.length(); i++){
//         // Pick the character at index i
//         char pickedChar = remaining.charAt(i);

//         // Get all OTHER characters except the one we just picked
//         String left = remaining.substring(0,i);
//         String right = remaining.substring(i+1);
//         String restOfString = left + right ;

//         // Call the same function with the remaining letters and updated answer
//         printPermutations(restOfString, answer + pickedChar);
//     }
// }
function printPermutations(remaining, answer = "") {
    // 1. BASE CASE: If no characters are left, we have a complete permutation!
    if (remaining.length === 0) {
        console.log(answer);
        return;
    }
    // 2. RECURSIVE STEP: Try picking each character one by one
    for (let i = 0; i < remaining.length; i++) {
        // Pick the character at index i
        const pickedChar = remaining.charAt(i);

        // Get all OTHER characters except the one we just picked
        const left = remaining.substring(0, i);
        const right = remaining.substring(i + 1);
        const restOfString = left + right;

        // Call the same function with the remaining letters and updated answer
        printPermutations(restOfString, answer + pickedChar);
    }
}
// Run the function
printPermutations("abc");

------------------------------------------------------------------------------------------------------------------
// //reverse simple string using recursion 
// //java
// public static void reverse(String str, String ans){
//     if(str.length()==0){
//         System.out.println(ans);
//         return;
//     }
//     char lastchar = str.charAt(str.length() - 1);
//     String newans = ans + lastchar;
//     reverse(str.substring(0,str.length() - 1), newans);
// }
function reverse(str, ans) {
    if (str.length === 0) {
        console.log(ans);
        return;
    }
    let lastchar = str[str.length - 1];
    let newans = ans + lastchar;
    reverse(str.slice(0, str.length - 1), newans);
}
reverse("abcd", "");

---------------------------------------------------------------------------------------------------------------------
// //Reverse Number using Recursion
// //java
// public static int reverse_number(int num, int rev){
//     //base condition
//     if(num == 0){
//         return rev;
//     }

//     //get remainder 
//     int remainder = num % 10;
//     rev = rev * 10 + remainder;

//     // Recursive call with the remaining digits
//     return reverse_number(num / 10, rev);
// } 
function reverseNumber(num, rev = 0) {
  if (num === 0) {
    return rev;
  }
  const remainder = num % 10;
  rev = rev * 10 + remainder;
  return reverseNumber(Math.trunc(num / 10), rev);
}
console.log(reverseNumber(12345)); // 54321

---------------------------------------------------------------------------------------------------------------------
// // Print binary string : n=3, output : 000, 001 ,010, 100, 101 
// // java
// class Main {
//     public static void binary(int n, String current, char lastChar) {
//     if (current.length() == n) {
//         System.out.println(current);
//         return;
//     }
//     binary(n, current + "0", '0');           // always can add 0
//     if (lastChar != '1') {
//         binary(n, current + "1", '1');       // add 1 only if last wasn't 1
//     }
// }
//     public static void main(String[] args) {
//         binary(3, "", ' ');
//     }
// }
function binary(n, current, lastChar) {
    // BASE CASE: built a string of length n
    if (current.length === n) {
        console.log(current);
        return;
    }
    // Always can add '0'
    binary(n, current + "0", '0');

    // Can add '1' only if last char was NOT '1'
    if (lastChar !== '1') {
        binary(n, current + "1", '1');
    }
}
binary(3, "", ' ');   // start with empty string, sentinel lastChar
