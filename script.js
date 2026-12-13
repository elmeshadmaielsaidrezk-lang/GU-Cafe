

const themeBtn = document.getElementById('theme');

themeBtn.addEventListener('click', () => {

    const dark = document.body.classList.toggle('dark');

    if (dark) {
        themeBtn.textContent = 'Light mode';
    } else {
        themeBtn.textContent = 'Dark mode';
    }

});



const menu = document.getElementById('menu');
const badge = document.getElementById('badge');

let count = 0;

menu.addEventListener('click', (e) => {

    if (e.target.classList.contains('add')) {

        count++;

        badge.textContent = `Order: ${count}`;

    }

});



const search = document.getElementById('search');

search.addEventListener('input', () => {

    const term = search.value.toLowerCase();

    document.querySelectorAll('.item').forEach(item => {

        const name = item.dataset.name.toLowerCase();

        item.hidden = !name.includes(term);

    });

});



const form = document.getElementById('order-form');
const msg = document.getElementById('msg');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    const data = new FormData(form);

    const name = data.get('name').trim();
    const time = data.get('time');

    if (name === '') {

        msg.textContent = 'Please type your name';
        msg.className = 'error';

    } else {

        msg.textContent = `Thanks, ${name}! Pick up at ${time}`;
        msg.className = 'ok';

    }

});
