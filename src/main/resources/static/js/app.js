document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginMessage = document.getElementById('loginMessage');
    const shoeList = document.getElementById('shoeList');
    const userGreeting = document.getElementById('userGreeting');
    const logoutBtn = document.getElementById('logoutBtn');

    // Login logic
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('/shoegame/users/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ username, password }),
                });

                if (response.ok) {
                    const user = await response.json();
                    sessionStorage.setItem('userId', user.userId);
                    sessionStorage.setItem('username', user.username);
                    window.location.href = 'home.html';
                } else {
                    loginMessage.textContent = 'Invalid username or password.';
                }
            } catch (error) {
                console.error('Error during login:', error);
                loginMessage.textContent = 'An error occurred. Please try again.';
            }
        });
    }

    // Home page logic
    if (window.location.pathname.endsWith('home.html')) {
        const userId = sessionStorage.getItem('userId');
        const username = sessionStorage.getItem('username');

        if (!userId) {
            window.location.href = 'index.html';
            return;
        }

        if (userGreeting) {
            userGreeting.textContent = `Welcome, ${username}!`;
        }

        fetchShoes();
    }

    // Logout logic
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.clear();
            window.location.href = 'index.html';
        });
    }

    async function fetchShoes() {
        try {
            const response = await fetch('/shoegame/shoes');
            if (response.ok) {
                const shoes = await response.json();
                displayShoes(shoes);
            } else {
                console.error('Failed to fetch shoes');
            }
        } catch (error) {
            console.error('Error fetching shoes:', error);
        }
    }

    function displayShoes(shoes) {
        if (!shoeList) return;
        shoeList.innerHTML = '';

        if (shoes.length === 0) {
            const noShoes = document.createElement('div');
            noShoes.className = 'col-12';
            noShoes.innerHTML = '<p class="text-center">No shoes available.</p>';
            shoeList.appendChild(noShoes);
            return;
        }

        shoes.forEach(shoe => {
            const col = document.createElement('div');
            col.className = 'col-md-4 mb-4';

            const card = document.createElement('div');
            card.className = 'card h-100 shadow-sm';

            const cardBody = document.createElement('div');
            cardBody.className = 'card-body';

            const title = document.createElement('h5');
            title.className = 'card-title';
            title.textContent = `${shoe.brand} - ${shoe.name}`;

            const text = document.createElement('p');
            text.className = 'card-text';

            const colorStrong = document.createElement('strong');
            colorStrong.textContent = 'Color: ';
            text.appendChild(colorStrong);
            text.appendChild(document.createTextNode(shoe.color));
            text.appendChild(document.createElement('br'));

            const sizeStrong = document.createElement('strong');
            sizeStrong.textContent = 'Size: ';
            text.appendChild(sizeStrong);
            text.appendChild(document.createTextNode(shoe.size));
            text.appendChild(document.createElement('br'));

            const priceStrong = document.createElement('strong');
            priceStrong.textContent = 'Price: ';
            text.appendChild(priceStrong);
            text.appendChild(document.createTextNode(`$${shoe.price}`));

            cardBody.appendChild(title);
            cardBody.appendChild(text);
            card.appendChild(cardBody);
            col.appendChild(card);
            shoeList.appendChild(col);
        });
    }
});
