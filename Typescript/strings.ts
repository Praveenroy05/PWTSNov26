// string - Sequence of character - text, word, string

    // 1. Single Quote ('') - String Literal
    // 2. Double Quote("") - String Literal
    // 3. Backtick(``) - Template Literal

    let singleQuote1 = 'This is a single quote string'
    let doubleQuote1 = "This is a double quote string"

    // There are 2 main purpose of defining the string by using backtick

    // 1. Multi-line string

    let multiline1 = `This is 
    a multi-line
    string`

    // 2. For string parameterisation - Call a variable inside a string
    // ${variableName}
    // Data driven testing in PW

    let age1 = 30

    let message1  = `Your age is ${age1}`
    console.log(message1)
    
    let char1 = 'c'


console.log("*******************************************")

let str1 = "Welcome to Typescript"

// 1. length - Return the number of characters in a string

// Syntax:
// string.length

console.log(str1.length)

// 2. charAt(index) - Return the character available at the specified index

console.log(str1.charAt(10))

// Assignment - 2:
// "abcdabcd" - a2b2c2d2

// 3. concat(str1, str2,.....) - merges all the string together and return 
// a NEW string

// stringName.contact(str2, str3,...)

let str2 = " and Javascript"

let str3 = " also Playwright"

let str4 = str1.concat(str2)
console.log(str4);


console.log(str1)

// 4. includes(substring, startIndex?)
// 5. indexOf(sarchValue, startIndex?)
// 6. lastindexOf(searchValue, startIndex?)

// What is difference between slice() and substring() in string?

// 7. slice(startIndex?, endIndex?) - Return the portion of a string

console.log(str1.slice())
console.log(str1.slice(2,9))
console.log(str1.slice(9,2))

// 8. substring(startIndex, endIndex?) - Return a portion of the string

console.log(str1.substring(2,9))
console.log(str1.substring(9,2))


// 9. startsWith(string) - It checks if the string is starting with the specified string
// or character and return us the boolean value

console.log(str1.startsWith("p"))
console.log(str1.startsWith("Welcome"))


// let str1 = "Welcome to Typescript"

// 10. endsWith(string) - It checks if the string is ending with the specified string
// or character and return us the boolean value


// 11. toUpperCase() - It converts the string to upper case leter ad return us 
// a new string

let str0 = "This is a Typescript"

console.log(str0)
console.log(str0.toUpperCase())

// 12. toLowerCase() - It converts the string to lower case leter ad return us 
// a new string

console.log(str0.toLowerCase())

let str5 = "   This is an element   "

console.log(str5.trim() == "This is an element");


// 13. trim() - It removes the leading and trailing whitespace from a string
// and return a new string

console.log(str5.length)
console.log(str5.trim().length)

// 14. trimStart() - It removes the leading whitespace from a string
// and return a new string

console.log(str5.trimStart().length);


// 15. trimEnd() - It removes the trailing whitespace from a string
// and return a new string
console.log(str5.trimEnd().length);

// 16. split(separator) - Splits the string into an array of substring based 
// on the specified separator

let str6 = "Apple Banana Mango Orange"
console.log(str6.split(" "));

let email = "praveen@qamitra.com"

console.log(email.split("@")[1].split(".")[0]);

// Objects - 
// Class/Inheritance 

// Playwright - npm init playwright












