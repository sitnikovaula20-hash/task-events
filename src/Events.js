export function createButton() {
    const btn = document.createElement('button');
    btn.textContent = 'Удали меня';

    btn.addEventListener('click', () => {
        btn.remove();
    });

    document.body.appendChild(btn);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;

        li.addEventListener('mouseover', () => {
            li.title = item;
        });

        ul.appendChild(li);
    });

    document.body.appendChild(ul);
}

export function createLink() {
    const a = document.createElement('a');
    a.setAttribute('href', 'https://tensor.ru/');
    a.textContent = 'tensor';

    let isClicked = false;

    a.addEventListener('click', (e) => {
        if (!isClicked) {
            e.preventDefault();
            a.textContent += ' ' + a.getAttribute('href');
            isClicked = true;
        }
    });

    document.body.appendChild(a);
}

export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    li.textContent = 'Пункт';
    ul.appendChild(li);

    const btn = document.createElement('button');
    btn.textContent = 'Добавить пункт';

    ul.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.textContent += '!';
        }
    });

    btn.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.appendChild(newLi);
    });

    document.body.appendChild(ul);
    document.body.appendChild(btn);
}
