document.addEventListener('DOMContentLoaded', () => {
    const walletAddressInput = document.getElementById('walletAddressInput');
    const findFateButton = document.getElementById('findFateButton');
    const container = document.querySelector('.container');
    const explosionContainer = document.getElementById('explosionContainer');
    const explosionMessage = explosionContainer.querySelector('.explosion-message');
    const closeButton = explosionContainer.querySelector('.close-button');
    const projectTitle = document.querySelector('.project-title');

    findFateButton.addEventListener('click', () => {
        const walletAddress = walletAddressInput.value.trim();
        if (walletAddress) {
            container.classList.add('hidden');
            projectTitle.classList.add('hidden'); // Hide project title
            explosionContainer.classList.remove('hidden');
            explosionContainer.classList.add('visible');
            explosionMessage.style.opacity = 1; // Trigger text-pop-up animation

            // You can add more complex explosion effects here, e.g., particle animations

        } else {
            alert('Please enter a wallet address.');
        }
    });

    closeButton.addEventListener('click', () => {
        explosionContainer.classList.add('hidden');
        explosionContainer.classList.remove('visible');
        container.classList.remove('hidden');
        projectTitle.classList.remove('hidden'); // Show project title
    });
});
