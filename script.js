/**
 * API Playground - Core Logic
 * Modular functions for handling different API integrations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all cards
    initDogCard();
    initJokeCard();
    initUserCard();
    initPostCard();
});

/**
 * Common Helper: Fetch and handle UI states
 */
async function apiFetcher(url, containerId, renderFn) {
    const container = document.getElementById(containerId);
    container.innerHTML = '<div class="loader">Loading...</div>';

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('API request failed');
        const data = await response.json();
        container.innerHTML = '';
        renderFn(data, container);
    } catch (error) {
        console.error(`Error fetching from ${url}:`, error);
        container.innerHTML = '<div class="error-msg">Failed to load data</div>';
    }
}

/**
 * Dog Finder API Integration
 */
function initDogCard() {
    const fetchDog = () => apiFetcher(
        'https://dog.ceo/api/breeds/image/random',
        'dog-content',
        (data, container) => {
            const imageUrl = data.message;
            // Parse breed from URL: https://images.dog.ceo/breeds/hound-english/n02089973_1132.jpg
            const parts = imageUrl.split('/');
            const breedRaw = parts[parts.length - 2];
            const breed = breedRaw.replace('-', ' ');

            container.innerHTML = `
                <img src="${imageUrl}" class="dog-img" alt="${breed}">
                <p class="breed-name">${breed}</p>
            `;

            // Save for copy functionality
            container.dataset.currentLogoUrl = imageUrl;
        }
    );

    document.getElementById('refresh-dog').addEventListener('click', fetchDog);
    document.getElementById('copy-dog-url').addEventListener('click', () => {
        const url = document.getElementById('dog-content').dataset.currentLogoUrl;
        if (url) {
            navigator.clipboard.writeText(url).then(() => {
                const btn = document.getElementById('copy-dog-url');
                const originalText = btn.innerText;
                btn.innerText = 'Copied!';
                btn.style.color = 'var(--success)';
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.color = '';
                }, 2000);
            });
        }
    });

    fetchDog();
}

/**
 * Joke Generator API Integration
 */
function initJokeCard() {
    const fetchJoke = () => apiFetcher(
        'https://official-joke-api.appspot.com/random_joke',
        'joke-content',
        (data, container) => {
            container.innerHTML = `
                <div class="joke-container">
                    <p class="joke-setup">${data.setup}</p>
                    <p class="joke-punchline">${data.punchline}</p>
                </div>
            `;
        }
    );

    document.getElementById('next-joke').addEventListener('click', fetchJoke);
    fetchJoke();
}

/**
 * Random User API Integration
 */
function initUserCard() {
    const fetchUser = () => apiFetcher(
        'https://randomuser.me/api/',
        'user-content',
        (data, container) => {
            const user = data.results[0];
            container.innerHTML = `
                <div class="user-profile">
                    <img src="${user.picture.large}" class="user-img" alt="User Profile">
                    <p class="user-name">${user.name.first} ${user.name.last}</p>
                    <p class="user-detail">${user.email}</p>
                    <p class="user-detail">${user.location.country} • ${user.dob.age} years</p>
                </div>
            `;
        }
    );

    document.getElementById('refresh-user').addEventListener('click', fetchUser);
    fetchUser();
}

/**
 * Post Explorer API Integration
 */
function initPostCard() {
    const fetchPost = () => {
        // DummyJSON has 150 posts and they are in English.
        const randomId = Math.floor(Math.random() * 150) + 1;
        apiFetcher(
            `https://dummyjson.com/posts/${randomId}`,
            'post-content',
            (data, container) => {
                container.innerHTML = `
                    <div class="post-container">
                        <p class="post-title">${data.title}</p>
                        <p class="post-body">${data.body.substring(0, 150)}...</p>
                    </div>
                `;
            }
        );
    };

    document.getElementById('random-post').addEventListener('click', fetchPost);
    fetchPost();
}
