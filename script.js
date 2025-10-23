document.addEventListener('DOMContentLoaded', () => {
    const walletAddressInput = document.getElementById('walletAddressInput');
    const findFateButton = document.getElementById('findFateButton');
    const container = document.querySelector('.container');
    const loadingContainer = document.getElementById('loadingContainer');
    const loadingMessage = document.getElementById('loadingMessage');
    const loadingPeriod = document.getElementById('loadingPeriod');
    const progressBar = document.getElementById('progressBar');
    const progressPercentage = document.getElementById('progressPercentage');
    const explosionContainer = document.getElementById('explosionContainer');
    const predictionMessage = document.getElementById('predictionMessage');
    const closeButton = explosionContainer.querySelector('.close-button');
    const projectTitle = document.querySelector('.project-title');
    const periodButtons = document.querySelectorAll('.period-button');
    
    // Prediction messages for different time periods
    const predictionMessages = {
        1: "still no profit but keep pushing",
        3: "nigga wtf, you are broke",
        6: "your debt is 2,931,445$",
        12: "you are wanted by the FBI<br>GOOD LUCK FAM"
    };
    
    // Track selected prediction period
    let selectedPeriod = 1; // Default: 1 month

    // Loading messages to simulate AI thinking
    const loadingMessages = [
        "AI is analyzing your wallet...",
        "Checking transaction history...",
        "Analyzing token distribution...",
        "Comparing with similar wallets...",
        "Calculating risk factors...",
        "Running prediction models...",
        "Finalizing your destiny prediction...",
        "Your prediction is almost ready..."
    ];
    
    findFateButton.addEventListener('click', () => {
        const walletAddress = walletAddressInput.value.trim();
        if (walletAddress) {
            // Include selected period in the prediction
            console.log(`Predicting fate for wallet: ${walletAddress} for ${selectedPeriod} ${selectedPeriod === 1 ? 'month' : 'months'}`);
            
            // Update period text in loading screen
            const periodText = selectedPeriod === 1 ? '1 month' : `${selectedPeriod} months`;
            loadingPeriod.textContent = periodText;
            
            // Hide container and show loading screen
            container.classList.add('hidden');
            projectTitle.classList.add('hidden');
            loadingContainer.classList.remove('hidden');
            loadingContainer.classList.add('visible');
            
            // Set the appropriate message based on selected period
            predictionMessage.innerHTML = predictionMessages[selectedPeriod];
            
            // Simulate AI thinking with changing messages
            let messageIndex = 0;
            const messageInterval = setInterval(() => {
                loadingMessage.textContent = loadingMessages[messageIndex];
                messageIndex = (messageIndex + 1) % loadingMessages.length;
            }, 1500);
            
            // Animate progress bar
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += 2;
                if (progress <= 100) {
                    progressBar.style.width = `${progress}%`;
                    progressPercentage.textContent = `${progress}%`;
                }
                if (progress >= 100) {
                    clearInterval(progressInterval);
                }
            }, 125);
            
            // After a delay, show the prediction result directly
            setTimeout(() => {
                clearInterval(messageInterval);
                clearInterval(progressInterval);
                progressBar.style.width = '100%';
                progressPercentage.textContent = '100%';
                
                loadingContainer.classList.add('hidden');
                loadingContainer.classList.remove('visible');
                
                // Show the prediction result directly
                explosionContainer.classList.remove('hidden');
                explosionContainer.classList.add('visible');
                predictionMessage.style.opacity = 1;
            }, 6500); // Show result after 6.5 seconds

        } else {
            alert('Please enter a wallet address.');
        }
    });

    closeButton.addEventListener('click', () => {
        // Reset all containers
        loadingContainer.classList.add('hidden');
        loadingContainer.classList.remove('visible');
        explosionContainer.classList.add('hidden');
        explosionContainer.classList.remove('visible');
        
        // Show main container and title
        container.classList.remove('hidden');
        projectTitle.classList.remove('hidden');
    });
    
    // Handle period button clicks
    periodButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            periodButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Update selected period
            selectedPeriod = parseInt(button.getAttribute('data-period'));
            console.log(`Selected prediction period: ${selectedPeriod} ${selectedPeriod === 1 ? 'month' : 'months'}`);
        });
    });
});
