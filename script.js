const container = document.querySelector('.container');

function createGrid(size = 16) {
    for (let i =0; i < size*size; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        let width = 480/size;
        square.style.width = `${width}px`;
        square.style.height = `${width}px`;
        container.appendChild(square);

        square.dataset.r = Math.floor(Math.random() * 256);
        square.dataset.g = Math.floor(Math.random() * 256);
        square.dataset.b = Math.floor(Math.random() * 256);
        square.dataset.darkSteps = "0";

        square.addEventListener('mouseover', () => {
            let steps = Number(square.dataset.darkSteps);
            if(steps < 10) steps += 1;
            square.dataset.darkSteps = String(steps);

            const alpha = 1 - (steps / 10);
            const r = Math.round(Number(square.dataset.r) * alpha);
            const g = Math.round(Number(square.dataset.g) * alpha);
            const b = Math.round(Number(square.dataset.b) * alpha);

            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            
        })
    }
}

const button = document.querySelector('button');

button.addEventListener('click', () => {
    let size = prompt('Enter a number between 1 and 100');
    container.innerHTML = '';
    createGrid(size);
})

createGrid();
