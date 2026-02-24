// let sum=(a,b)=>{
//     return a+b;
// };
// // sum(1,2);
// // //hof
// let handleSum=(callBack)=>{
//     console.log(callback(1,2));
// };
// handleSum((a,b)=>{
//     return a+b;
// });
// forEach();
let listNumber=[10,20,30,100,-20];

// // for(let i=0;i<listNumber.length;i++){
// //     console.log(listNumber[i]);
    
// // }

// listNumber.forEach((item, index, array) => {
//     console.log(`${index}:${item}`);
//     console.log(array);
    
    
// });

// map(): tạo ra mảng mới 
let newArray=listNumber.map((number, index)=>{
    let newNumber=number*2;
    return newNumber;
});
console.log(newArray);


// filter: tương tự
// reduce()
let newListNumber=[1,2,3,4];
let sumListnumber=newListNumber.reduce((acc,cur,index,array)=>{
    return (acc+=cur);
},0);
console.log(sumListnumber);
