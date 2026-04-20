`use strict` 

// DOM lesson

// old way

// const box = document.getElementById('box')
// console.log(box);


// const buttons = document.getElementsByTagName('button')
// console.log(buttons);

// const circles = document.getElementsByClassName('circle');
// console.log(circles);


// new way

// const heart = document.querySelector('.circle');
// console.log(heart);
// const hearts = document.querySelectorAll('.circle');
// console.log(hearts);

// hearts.forEach((item)=>{
//     console.log(item)
// // })

// const box = document.querySelector('#box');
// const button = document.querySelectorAll('button')
// const hearts = document.querySelectorAll('.heart')
// const circleWrapper = document.querySelector('.circle__wrapper')

// box.style.backgroundColor = 'red';
// box.style.height = '100px'
// box.style.width = '100px'

// button[1].style.width = '100px'

// // for (let i = 0;  i <button.length;
// //     i++){
// //         button[i].style.backgroundColor = 'green'
// //     }

// hearts.forEach((item)=>{
//     item.style.backgroundColor = 'grey'
// })

// const mycircle = document.createElement('div')
// // mycircle.classList.add('circle')
// // circleWrapper.append(mycircle)

// const box = document.querySelector('#box')
// const buttons = document.querySelectorAll('button')
// const circles = document.querySelectorAll('circle')
// const hearts = document.querySelectorAll('.heart')
// const circlewrapper = document.querySelector('.circle__wrapper')

// box.style.backgroundColor = 'red'
// buttons[0].style.width = '200px'

// box.style.cssText = 'background-color:blue;width:100px'
// // for(let i = 0; i<hearts.length; i++) {
//     hearts[i].style.backgroundColor = 'green'
// }


// hearts.forEach((item)=>{
//     item.style.backgroundColor = 'gray'
// })

// // const  btn = document.createElement('button')

// // document.body.append('btn')

// const mycircle = document.createElement('div')
// mycircle.classList.add('circle')
// circlewrapper.append(mycircle)
// mycircle.innerHTML = 'E'
// circlewrapper.insertAdjacentHTML('beforebegin')



