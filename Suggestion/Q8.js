// Promise: Mom promises to buy phone

const phonePromise = new Promise((resolve, reject) => {
  let isMomHappy = true; // change to false to test rejection

  // Pending state: waiting for result

  if (isMomHappy) {
    resolve("Mom bought you a new phone 🎉"); // Fulfilled
  } else {
    reject("Mom did not buy the phone 😢"); // Rejected
  }
});

// Consuming the promise
phonePromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
