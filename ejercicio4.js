//4.1
const btnToClick = document.createElement('button');
btnToClick.id = 'btnToClick';
const handleClick = (event) => {
    console.log(event);
};
button.addEventListener('click', handleClick);

//4.2
const focusInput = document.querySelector('.focus');

focusInput.addEventListener('focus', (event) => {
    console.log(event.target.value);
});

//4.3
const valueInput = document.querySelector('.value');

valueInput.addEventListener('input', (event) => {
    console.log(event.target.value);
});