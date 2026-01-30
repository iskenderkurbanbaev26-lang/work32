// const title = document.getElementsByTagName('h1');
// const text = document.getElementById('text');
// const div = document.getElementsByClassName('block');
// const text2 = document.querySelector('#text');
// const divList= document.querySelectorAll('.block');
// const inpbtn = document.getElementById('inbtn');
// const btn = document.getElementById('btn');
// const input = document.getElementById('input');
// const block = document.getElementById('block');
// const item = document.getElementById('item');
  

// const item2 = document.createElement('p');
//  item2.textContent = 'Hello Geeks!';
// //  block.appendChild(item2)
// // item.innerHTML = '<b>Hello World!</b>';




// // divList.forEach((item)=>{
// // item.style.background = 'red'
// // item.style.margin = '15px'
// // item.style.width = '100px'
// // item.style.height = '100px'

// // // item.style.cssText = `
// // // background:yellow;
// // // `;
// // });
// // btn.setAttribute('disabled', true);
// // btn.removeAttribute('disabled');
// // btn.addEventListener('click',() =>{
// //     alert("Hello World!")
// // })
// // input.addEventListener('keydown',(e)=>{
// //     console.log(e);
    
// // })
// const input = document.getElementById('color');
// const block = document.querySelector('.block');

// input.addEventListener ('input',()=>{
//     block.style.backgroundColor = input.value;
// });


let password = prompt("Введите пароль");

if (password.length >= 5) {
  alert("Пароль принят ,Молодец");
} else {
  alert("Пароль короткий");
}
