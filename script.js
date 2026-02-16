const container = document.querySelector('#container');
const redP = document.createElement('p');
  redP.textContent = 'Hey I am red';
  redP.style.color = 'red';
container.appendChild(redP);


const blueH3 = document.createElement('h3');
  blueH3.textContent = 'I am a blue h3!';
  blueH3.style.color = 'blue';
container.appendChild(blueH3);

const newDiv = document.createElement('div');
const divH1 = document.createElement('h1');
const divP = document.createElement('p');

newDiv.style.border = '1px solid black';
newDiv.style.backgroundColor = 'pink';
divH1.textContent = 'I am in a div';
divP.textContent = 'ME TOO!';
  newDiv.appendChild(divH1);
  newDiv.appendChild(divP);
container.appendChild(newDiv);


