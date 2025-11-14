const places = ["Gondor", "Mordor", "Rivendel", "La Comarca", "Nümenor"];

const targetDiv = document.querySelector('[data-function="printHere"]'); //

const listElement = document.createElement('ul');

for (const place of places) {
    const listItem = document.createElement('li');
    listItem.textContent = place;
    listElement.appendChild(listItem);
}
targetDiv.appendChild(listElement);