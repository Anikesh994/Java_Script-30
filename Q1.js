
// QUESTION-1

// Write a function createHelloWorld. It should return a new function that always returns "Hello World".

// _________________________________________

// SOLUTION

// /**
//  * @return {Function}
//  */
var createHelloWorld = function() {
    
    return function(...args) {
        return "Hello World"
    }
};

// /**
//  * const f = createHelloWorld();
//  * f(); // "Hello World"
//  */