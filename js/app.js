const container = document.getElementById('users');
const loader = document.getElementById('loader');

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
        loader.style.display = 'none';

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'card';

            card.innerHTML = `
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Cidade:</strong> ${user.address.city}</p>
            `;

            container.appendChild(card);
        });
    })
    .catch(error => {
        loader.innerText = 'Erro ao carregar dados.';
        console.error('Erro:', error);
    });