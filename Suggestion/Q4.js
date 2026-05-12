/*
Promise: A promise in node js is an object that represents the result of any asynchronous operation. It can either succeed(return a value) or fail(return an error).

Syntax:

const myPromise = new Promise((resolve, reject) => {

})

Function of:
    i) resolve(value) = called when the operation is succeeded. Changes from pending to fulfilled. Passes the result to .then()

    ii) reject(error) = called when the operation is failed. Changes state to rejected. Passes error to .catch()

They(resolve and reject) are callback functions given by the JS Engine.


A Promise has 3 states:

Pending (initial state)
    Operation not completed yet
    Result = undefined

Fulfilled
    resolve() is called
    Result = success value

Rejected
    reject() is called
    Result = error

These are the methods used to handle the result:

1. .then()
Runs when promise is fulfilled
2. .catch()
Runs when promise is rejected
3. .finally()
Runs always (success or failure)

*/

const myPromise = new Promise((resolve, reject) => {
  let dataFetched = true;

  if (dataFetched) {
    resolve("Data received");
  } else {
    reject("Failed to fetch data");
  }
});

myPromise
  .then((result) => {
    console.log(result); // success
  })
  .catch((error) => {
    console.log(error); // error
  })
  .finally(() => {
    console.log("Operation completed");
  });
