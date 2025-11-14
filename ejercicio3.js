//3.1
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul_li = document.createElement('ul');
for (const country of countries) {
    const li = document.createElement('li');
    li.textContent = country;
    ul-li.appendChild(li);
}
document.body.appendChild(ul_li);

//3.2
const elementToRemove = document.querySelector('.fn-remove-me');
if (elementToRemove) { 
    elementToRemove.remove();
}

//3.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const ul_cars = document.createElement('ul.data-function="printHere"');
for (const car of cars) {
    const li = document.createElement('li');
    li.textContent = car;
    ul_cars.appendChild(li);
}
const printHere = document.querySelector('[data-function="printHere"]');
printHere.appendChild(ul_cars);


//3.4
const countries2 = [ 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
]; 

for (const country of countries2) {
    const countryDiv = document.createElement('div');
    const titleH4 = document.createElement('h4');
    titleH4.textContent = country.title;

    const countryImg = document.createElement('img');
    countryImg.src = country.imgUrl;
    countryImg.alt = country.title;

    countryDiv.appendChild(titleH4);
    countryDiv.appendChild(countryImg);

    document.body.appendChild(countryDiv);
}