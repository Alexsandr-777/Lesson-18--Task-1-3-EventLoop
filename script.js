
// =============== Event Loop Task # 1 ==============
// setTimeout(() => {
//   console.log('setTimeout');
// }, 0);
// const promise = new Promise((resolve) => {
//   console.log('Promise');
//   resolve();
// });
// promise.then(() => {
//   console.log('Promise resolve');
// });
// console.log('End');

// 1 - ''Promise'
// 2 - 'End
// 3 - 'Promise resolve'
// 4 - 'setTimeout'

//============ Task 2 ============

// function runCode() {
//   console.log('before promise');
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log('Zero Promise');
//       resolve();
//     }, 0);
//   });
// }
// setTimeout(() => {
//   console.log('Zero');
// }, 0);
// runCode().then(() => console.log('Zero Promise Invoked'));
// console.log('One');

//  - console.log('before promise');
//  - console.log('One');
//  - console.log('Zero');
//  - console.log('Zero Promise');
//  - console.log('Zero Promise Invoked'))

//=========== Task 3 ==============

const getData = (callback) => {
  fetch('https://jsonplaceholder.typicode.com/users/1')
    .then((response) => response.json())
    .then((user) => {
      console.log('Success');
      callback(user);
    })
    .catch((error) => {
      console.log(error);
    });
}
getData(() => {
  console.log('user received');
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve('promise resolved');
    }, 500);
    console.log('in promise');
    setTimeout(() => {
      console.log('last set timeout');
    }, 400);
 });
 promise.then((result) => {
   console.log(result);
  });
});
console.log('End')

// - console.log('End')
// -  console.log('Success');
// -   console.log('user received');
// -  console.log('in promise');
// - console.log('last set timeout');
// -  resolve('promise resolved')

