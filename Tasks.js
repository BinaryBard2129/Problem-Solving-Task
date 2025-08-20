// Problem 1 solution : 
function reversestring (str) {
    return str.split("").reverse().join("");
}
console.log(reversestring("hello"))

// Problem 2 solution : 
function countVowels(str){
    let vowels = "aeiouAEIOU";
    let count = 0;
    for( let i=0; i<str.length; i++){
        if(vowels.includes(str[i])){
            count++
        }
    }
    return count;
}
console.log(countVowels("programming")) 

// Problem 3  solution : 
function isPalindrome(str){
    let reversed = str.split("").reverse().join("");
    return str === reversed;
}
console.log(isPalindrome("madam"))
console.log(isPalindrome("hello"))

// Problem 4  solution : 
function largestNumber(arr){
    let max = arr[0];
    for(let i=1; i< arr.length; i++ ){
        if(arr[i]>max){
            max = arr[i];
        }
    }
 return max
}
console.log(largestNumber([5, 1, 9, 3]))

// Problem five  solution : 
function deleteDuplicateNumbers(arr){
    let uniquearr = [];
    for(let i=0; i<arr.length; i++){
        if(!uniquearr.includes(arr[i])){
            uniquearr.push(arr[i]);
        }
    }
    return uniquearr;
}
console.log(deleteDuplicateNumbers([1, 2, 2, 3, 4, 4]))

// Problem  six solution : 
function totalNumber(arr){
   let sum = 0;
   for(let i=0; i<arr.length; i++){
    sum = sum+ arr[i];
   }
   return sum;
}
console.log(totalNumber([1, 2, 3, 4]))

// Problem  7 solution : 
function findEvenNumbers(arr){
   let even = [];
   for(let i=0;i<arr.length;i++){
    if(arr[i] % 2 === 0){
        even.push(arr[i])
    }
   }
   return even
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]))

// Problem  8 solution : 
function capitalizeWords(str){
   let words = str.split(" ")
   for(let i=0;i<words.length;i++){
    let word = words[i];
    if(word.length>0){
        words[i] = word[0].toUpperCase()+word.slice(1);
    }
   }
   return words.join(" ")
}
console.log(capitalizeWords("hello world"))

// Problem  9 solution : 
function factorial(n){
    let result = 1;
    for(let i=1;i<=n;i++){
        result = result*i;
    }
    return result
}
console.log(factorial(5))

// Problem  10 solution : 
function pingPong(){
    for(let i=1; i<= 20; i++){
        if(i%3===0 && 1%5===0){
            console.log("PingPong")
        }
        else if(i%3===0){
            console.log("Ping")
        }
        else if(i%5===0){
            console.log("Pong")
        }
        else{
            console.log(i)
        }
    }
}
pingPong()
