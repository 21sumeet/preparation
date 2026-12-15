// // 20. Valid Parentheses - java code - 20
//     public static boolean isValid(String s) {
//         Stack<Character> stack = new Stack<>();
//         for(char ch: s.toCharArray()){
//             if (ch == '(' || ch == '{' || ch == '['){
//                 stack.push(ch);
//             }else{
//                 if(ch == ')'){
//                  if(stack.isEmpty() || stack.pop()!='('){
//                     return false;
//                  }
//                 }
//                 if(ch == '}'){
//                  if(stack.isEmpty() || stack.pop()!='{'){
//                     return false;
//                  }
//                 }
//                 if(ch == ']'){
//                  if(stack.isEmpty() || stack.pop()!='['){
//                     return false;
//                  }
//                 }
//             }
//         }
//         return stack.isEmpty();
//     }
var isValid = function(s) {
    let stack = []; 
    for(let ch of s) {
        if(ch === '(' || ch === '{' || ch === '[') {
            stack.push(ch);
        } else {
            if(ch === ')') {
                if(stack.length === 0 || stack.pop() !== '(') {
                    return false;
                }
            }
            if(ch === '}') {
                if(stack.length === 0 || stack.pop() !== '{') {
                    return false;
                }
            }
            if(ch === ']') {
                if(stack.length === 0 || stack.pop() !== '[') {
                    return false;
                }
            }
        }
    }
    
    return stack.length === 0;
};

// // 232. Implement Queue using Stacks - java - 232
// class MyQueue {
//     private Stack<Integer> first=new Stack<Integer>();
//     private Stack<Integer> second=new Stack<Integer>();
//     //private int  front;
//     public MyQueue() {  }
//     public void push(int x) {
//         first.push(x);
//     }
//     public int pop() {
//         while(!first.isEmpty()){
//             second.push(first.pop());
//         }
//         int removed=second.pop();
//         while(!second.isEmpty()){
//             first.push(second.pop());
//         }
//         return removed;
//     }
//     public int peek() {
//         while(!first.isEmpty()){
//             second.push(first.pop());
//         }
//         int removed=second.peek();
//         while(!second.isEmpty()){
//             first.push(second.pop());
//         }
//         return removed;
//     }
//     public boolean empty() {
//         return first.isEmpty();
//     }
// }
class MyQueue {
    constructor() {
        this.first = [];   // Stack 1
        this.second = [];  // Stack 2
    }
    
    push(x) {
        this.first.push(x);
    }
    
    pop() {
        while(this.first.length > 0) {
            this.second.push(this.first.pop());
        }
        let removed = this.second.pop();
        while(this.second.length > 0) {
            this.first.push(this.second.pop());
        }
        return removed;
    }
    
    peek() {
        while(this.first.length > 0) {
            this.second.push(this.first.pop());
        }
        let removed = this.second[this.second.length - 1];  // peek
        while(this.second.length > 0) {
            this.first.push(this.second.pop());
        }
        return removed;
    }
    
    empty() {
        return this.first.length === 0;
    }
}


// // 1047. Remove All Adjacent Duplicates In String
// public String removeDuplicates(String s) {
//         Stack<Character> stack = new Stack<>();
//         for(char ch : s.toCharArray()){
//             if(!stack.isEmpty() && stack.peek() ==ch){
//                 stack.pop();
//             }else{
//                 stack.push(ch);
//             }
//         }
//         StringBuilder result = new StringBuilder();
//         for(char ch : stack){
//             result.append(ch);
//         }
//         return  result.toString();
//     }
var removeDuplicates = function(s) {
    let stack = [];
    for(let ch of s) {
        if(stack.length > 0 && stack[stack.length - 1] === ch) {
            stack.pop();  // adjacent duplicate → remove
        } else {
            stack.push(ch);
        }
    }
    return stack.join('');
};


// //  496. Next Greater Element I- java - 496
// public int[] nextGreaterElement(int[] nums1, int[] nums2) {
//         HashMap <Integer , Integer > map = new HashMap<>();
//         Stack <Integer> stack = new Stack<>();
//         for( int num : nums2){
//             while(!stack.isEmpty() && num>stack.peek()){
//                 map.put( stack.pop(), num);
//             }
//             stack.push(num);
//         }
//         int[] res = new int [nums1.length];
//         for( int i =0 ; i<nums1.length ; i++){
//             res[i] = map.getOrDefault(nums1[i] , -1);
//         }
//         return res ;
//     }
var nextGreaterElement = function(nums1, nums2) {
    const map = new Map();
    const stack = [];
    // Build map: for each num in nums2, find its next greater element
    for(let num of nums2) {
        while(stack.length > 0 && num > stack[stack.length - 1]) {
            map.set(stack.pop(), num);
        }
        stack.push(num);
    }
    // For each num in nums1, get its next greater or -1
    const res = [];
    for(let i = 0; i < nums1.length; i++) {
        res[i] = map.has(nums1[i]) ? map.get(nums1[i]) : -1;
    }
    return res;
};


// //503. Next Greater Element II - java - 503
// class Solution {
//     public int[] nextGreaterElements(int[] nums) {
//         int n = nums.length;
//         int[] result = new int[n];
//         Arrays.fill(result, -1);
//         Stack<Integer> stack = new Stack<>();  // stores indices    
//         for(int i = 0; i < 2 * n; i++) {
//             int idx = i % n;
//             while(!stack.isEmpty() && nums[idx] > nums[stack.peek()]) {
//                 int popIdx = stack.pop();
//                 result[popIdx] = nums[idx];
//             }
//             if(i < n) {
//                 stack.push(idx);
//             }
//         }
//         return result;
//     }
// }
var nextGreaterElements = function(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = [];  // stores indices
    
    // Traverse 2*n elements to simulate circular array
    for(let i = 0; i < 2 * n; i++) {
        const idx = i % n;  // wrap around to valid index
        
        // While current number is greater than top of stack
        while(stack.length > 0 && nums[idx] > nums[stack[stack.length - 1]]) {
            const popIdx = stack.pop();
            result[popIdx] = nums[idx];  // found next greater
        }
        
        // Only push in first pass (avoid duplicate indices)
        if(i < n) {
            stack.push(idx);
        }
    }
    
    return result;
};

// //921. Minimum Add to Make Parentheses Valid - java - 921
// public int minAddToMakeValid(String s) {
//         Stack<Character> stack = new Stack<>();
//         for(char ch: s.toCharArray()){
//             if (ch ==')'){
//             if(!stack.isEmpty() && stack.peek() =='('){
//                 stack.pop();
//             }else{
//                 stack.push(ch);
//             }
//             }else{
//                 stack.push(ch);
//             }
//         } 
//         return stack.size();
//     }
var minAddToMakeValid = function(s) {
    const stack = [];
    for(let ch of s) {
        if(ch === ')') {
            if(stack.length > 0 && stack[stack.length - 1] === '(') {
                stack.pop();  
            } else {
                stack.push(ch); 
            }
        } else {
            stack.push(ch); 
        }
    }
    return stack.length;
};

// // 155. Min Stack - java - 155
// class MinStack {
//     Stack<Integer> MinStack ;
//     Stack <Integer> Stack ;

//     public MinStack() {
//         Stack = new Stack<>();
//         MinStack= new Stack<>();
//     }
//     public void push(int val) {
//         Stack.push(val);
//         if (MinStack.isEmpty()) {
//             MinStack.push(val);
//         } else {
//             MinStack.push(Math.min(val, MinStack.peek()));
//         }
//     }
//     public void pop() {
//         MinStack.pop();
//         Stack.pop();

//     }
//     public int top() {
//         return Stack.peek();
//     }
//     public int getMin() {
//         return MinStack.peek();
//     }
// }
class MinStack {
    constructor() {
        this.stack = [];     // main stack
        this.minStack = [];  // tracks minimum
    }
    
    push(val) {
        this.stack.push(val);
        
        if(this.minStack.length === 0) {
            this.minStack.push(val);
        } else {
            this.minStack.push(Math.min(val, this.minStack[this.minStack.length - 1]));
        }
    }
    
    pop() {
        this.minStack.pop();
        this.stack.pop();
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}


// // 402. Remove k digit - java - 402
// public String removeKdigits(String num, int k) {
//     Stack<Character> stack = new Stack<>(); 

//     // Traverse the digits one by one
//     for(char digit : num.toCharArray()){
//         while(!stack.isEmpty() && k > 0 && stack.peek() > digit){
//             stack.pop();
//             k--;
//         }
//         stack.push(digit);
//     }

//     // Handle remaining k (e.g., if digits were already increasing like "1234")
//     while (k > 0 && !stack.isEmpty()) {
//         stack.pop();
//         k--;
//     }

//     StringBuilder sb = new StringBuilder();
//     while (!stack.isEmpty()) {
//         sb.append(stack.pop());
//     }
//     sb.reverse();

//     // Remove leading zeros
//     while (sb.length() > 0 && sb.charAt(0) == '0') {
//         sb.deleteCharAt(0);
//     }

//     // Return "0" if nothing is left
//     return sb.length() == 0 ? "0" : sb.toString();
// }
var removeKdigits = function(num, k) {
    const stack = [];
    // 1. Traverse the digits one by one
    for (const digit of num) {
        // Pop larger previous digits while k > 0
        while (stack.length > 0 && k > 0 && stack[stack.length - 1] > digit) {
            stack.pop();
            k--;
        }
        stack.push(digit);
    }
    // 2. Remove remaining digits from the end if k > 0
    while (k > 0 && stack.length > 0) {
        stack.pop();
        k--;
    }
    // 3. Join into a string and strip leading zeros
    const result = stack.join('').replace(/^0+/, '');
    // 4. Return "0" if the string is empty
    return result.length === 0 ? "0" : result;
};
