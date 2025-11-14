// 1.1
const divVacio = document.createElement('div');
document.body.appendChild(divVacio);

// 1.2
const divConP = document.createElement('div');
const pDentro = document.createElement('p');
divConP.appendChild(pDentro);
document.body.appendChild(divConP);

// 1.3
const divLoop = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const pLoop = document.createElement('p');
    divLoop.appendChild(pLoop);
}
document.body.appendChild(divLoop);

// 1.4
const pDinamico = document.createElement('p');
pDinamico.textContent = 'Soy dinámico!';
document.body.appendChild(pDinamico);

// 1.5
const h2 = document.querySelector('.fn-insert-here'); //
h2.textContent = 'Wubba Lubba dub dub';

// 1.6
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter']; //

const listaApps = document.createElement('ul');
for (const app of apps) {
    const liApp = document.createElement('li');
    liApp.textContent = app;
    listaApps.appendChild(liApp);
}
document.body.appendChild(listaApps);

// 1.7
const elementosAEliminar = document.querySelectorAll('.fn-remove-me'); //
for (const elemento of elementosAEliminar) {
    elemento.remove();
}

// 1.8
const pEnMedio = document.createElement('p');
pEnMedio.textContent = 'Voy en medio!';

const allDivsInsert = document.querySelectorAll('div.fn-insert-here'); //

allDivsInsert[1].insertAdjacentElement('beforebegin', pEnMedio);