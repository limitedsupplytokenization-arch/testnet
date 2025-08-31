// Rate limiting for TXN generation
let txnGenerationCount = parseInt(localStorage.getItem('txnGenerationCount')) || 0;
let lastTxnTime = parseInt(localStorage.getItem('lastTxnTime')) || 0;
const MAX_TXN_PER_HOUR = 3; // Saatte maksimum 3 TXN
const HOUR_IN_MS = 60 * 60 * 1000; // 1 saat

// Card Carousel Management
class CardCarousel {
    constructor() {
        this.cards = document.querySelectorAll('.card');
        this.currentIndex = 0;
        this.isAnimating = false;
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.init();
    }
    
    init() {
        // Set initial state
        this.updateCardPositions();
        
        // Add event listeners
        this.prevBtn.addEventListener('click', () => this.previous());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Auto-rotate cards on hover
        this.addAutoRotation();
    }
    
    updateCardPositions() {
        this.cards.forEach((card, index) => {
            // Remove all classes first
            card.classList.remove('active', 'prev', 'next', 'hidden', 'hidden-left');
            
            if (index === this.currentIndex) {
                card.classList.add('active');
            } else if (index === this.currentIndex - 1 || (this.currentIndex === 0 && index === this.cards.length - 1)) {
                card.classList.add('prev');
            } else if (index === this.currentIndex + 1 || (this.currentIndex === this.cards.length - 1 && index === 0)) {
                card.classList.add('next');
            } else if (index > this.currentIndex + 1 || (this.currentIndex === this.cards.length - 1 && index < this.cards.length - 1)) {
                card.classList.add('hidden');
            } else {
                card.classList.add('hidden-left');
            }
        });
        
        // Update arrow visibility based on current card
        this.updateArrowVisibility();
    }
    
    updateArrowVisibility() {
        const swapSuccessOverlay = document.querySelector('.swap-card .success-overlay');
        const stakeSuccessOverlay = document.querySelector('.stake-card .success-overlay');
        
        // Hide left arrow when on first card (Swap)
        if (this.currentIndex === 0) {
            this.prevBtn.style.display = 'none';
        } else {
            this.prevBtn.style.display = 'flex';
        }
        
        // Control right arrow on swap card based on swap success
        if (this.currentIndex === 0) {
            // Check if swap was successful
            if (swapSuccessOverlay && swapSuccessOverlay.classList.contains('show')) {
                this.nextBtn.style.display = 'flex';
            } else {
                this.nextBtn.style.display = 'none';
            }
        }
        // Control right arrow on stake card based on stake success
        else if (this.currentIndex === 1) {
            // Check if stake was successful
            if (stakeSuccessOverlay && stakeSuccessOverlay.classList.contains('show')) {
                this.nextBtn.style.display = 'flex';
            } else {
                this.nextBtn.style.display = 'none';
            }
        }
        // Hide right arrow when on last card (Results)
        else if (this.currentIndex === this.cards.length - 1) {
            this.nextBtn.style.display = 'none';
        } else {
            this.nextBtn.style.display = 'flex';
        }
    }
    
    next() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        
        // Add transition class for smooth animation
        this.cards.forEach(card => {
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        this.updateCardPositions();
        
        // Remove transition class after animation
        setTimeout(() => {
            this.cards.forEach(card => {
                card.style.transition = '';
            });
            this.isAnimating = false;
        }, 800);
    }
    
    previous() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.currentIndex = this.currentIndex === 0 ? this.cards.length - 1 : this.currentIndex - 1;
        
        // Add transition class for smooth animation
        this.cards.forEach(card => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        this.updateCardPositions();
        
        // Remove transition class after animation
        setTimeout(() => {
            this.cards.forEach(card => {
                card.style.transition = '';
            });
            this.isAnimating = false;
        }, 600);
    }
    
    addAutoRotation() {
        this.cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const iconCircle = card.querySelector('.icon-circle');
                if (iconCircle) {
                    iconCircle.style.animation = 'rotate 2s linear infinite';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const iconCircle = card.querySelector('.icon-circle');
                if (iconCircle) {
                    iconCircle.style.animation = '';
                }
            });
        });
    }
}

// Add CSS animation for rotation
const style = document.createElement('style');
style.textContent = `
    @keyframes rotate {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Global carousel instance
let carousel;

// Function to restore success states from localStorage
function restoreSuccessStates() {
    // Restore swap success
    if (localStorage.getItem('swapCompleted') === 'true') {
        const swapButton = document.querySelector('.swap-button');
        const swapSuccessOverlay = document.querySelector('.swap-card .success-overlay');
        
        if (swapButton && swapSuccessOverlay) {
            swapSuccessOverlay.classList.add('show');
            swapButton.disabled = true;
            swapButton.style.opacity = '0.5';
            swapButton.style.cursor = 'not-allowed';
        }
    }
    
    // Restore stake success
    if (localStorage.getItem('stakeCompleted') === 'true') {
        const stakeButton = document.querySelector('.stake-button');
        const stakeSuccessOverlay = document.querySelector('.stake-card .success-overlay');
        
        if (stakeButton && stakeSuccessOverlay) {
            stakeSuccessOverlay.classList.add('show');
            stakeButton.disabled = true;
            stakeButton.style.opacity = '0.5';
            stakeButton.style.cursor = 'not-allowed';
        }
    }
    
    // Restore results success
    if (localStorage.getItem('resultsCompleted') === 'true') {
        const doneButton = document.querySelector('.done-button');
        const resultsSuccessOverlay = document.querySelector('.result-card .success-overlay');
        
        if (doneButton && resultsSuccessOverlay) {
            resultsSuccessOverlay.classList.add('show');
            doneButton.disabled = true;
            doneButton.style.opacity = '0.5';
            doneButton.style.cursor = 'not-allowed';
        }
    }
    
    // Restore TXN generation
    if (localStorage.getItem('txnGenerated') === 'true') {
        const walletInputGroup = document.querySelector('.wallet-input-group');
        const txnResult = document.querySelector('.txn-result');
        
        if (walletInputGroup && txnResult) {
            walletInputGroup.style.display = 'none';
            txnResult.style.display = 'flex';
        }
    }
    
    // Update arrow visibility after restoring states
    setTimeout(() => {
        if (carousel) {
            carousel.updateArrowVisibility();
        }
    }, 100);
}

// Initialize the carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    carousel = new CardCarousel();
    
    // Restore success states from localStorage
    restoreSuccessStates();
    
    // Add some interactive effects
    const cards = document.querySelectorAll('.card');
    
    // Add parallax effect to background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('body::before');
        if (parallax) {
            const speed = scrolled * 0.5;
            document.body.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Add smooth reveal animation on page load
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    }, 100);
});

// Add loading animation
document.body.style.opacity = '0';
document.body.style.transform = 'translateY(20px)';
document.body.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

// Add particle effect background (optional enhancement)
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
}

// Initialize particles
setTimeout(createParticles, 1000);

// Live swap calculation
document.addEventListener('DOMContentLoaded', () => {
    const ethInput = document.querySelector('.swap-input[value="0.1"]');
    const lstInput = document.querySelector('.swap-input[value="2256.45"]');
    const swapButton = document.querySelector('.swap-button');
    const successOverlay = document.querySelector('.success-overlay');
    
    // Get stake balance element
    const stakeBalance = document.querySelector('.stake-card .balance-info');
    
    // Initial LST balance from swap
    let currentLSTBalance = 2256.45;
    
    if (ethInput && lstInput) {
        ethInput.addEventListener('input', function() {
            const ethValue = parseFloat(this.value) || 0;
            
            // Limit to maximum 2.45 ETH
            if (ethValue > 2.45) {
                this.value = 2.45;
            }
            
            // Calculate LST (1 ETH = 22564.5 LST)
            const lstValue = ethValue * 22564.5;
            lstInput.value = lstValue.toFixed(2);
            
            // Update stake balance
            currentLSTBalance = lstValue;
            if (stakeBalance) {
                stakeBalance.textContent = `Balance: ${lstValue.toFixed(2)} LST`;
            }
            
            // Update stake input max value and adjust if needed
            if (stakeInput) {
                const currentStakeAmount = parseFloat(stakeInput.value) || 0;
                if (currentStakeAmount > lstValue) {
                    stakeInput.value = lstValue.toFixed(2);
                    // Trigger input event to recalculate rewards
                    stakeInput.dispatchEvent(new Event('input'));
                }
            }
        });
    }
    
    // Swap button click handler
    if (swapButton && successOverlay) {
        swapButton.addEventListener('click', function() {
            // Show success overlay permanently
            successOverlay.classList.add('show');
            
            // Disable the swap button after successful swap
            this.disabled = true;
            this.style.opacity = '0.5';
            this.style.cursor = 'not-allowed';
            
            // Save success state to localStorage
            localStorage.setItem('swapCompleted', 'true');
            
            // Update arrow visibility to enable right arrow
            carousel.updateArrowVisibility();
        });
    }
    
    // Stake button click handler
    const stakeButton = document.querySelector('.stake-button');
    const stakeSuccessOverlay = document.querySelector('.stake-card .success-overlay');
    
    if (stakeButton && stakeSuccessOverlay) {
        stakeButton.addEventListener('click', function() {
            // Show success overlay permanently
            stakeSuccessOverlay.classList.add('show');
            
            // Disable the stake button after successful stake
            this.disabled = true;
            this.style.opacity = '0.5';
            this.style.cursor = 'not-allowed';
            
            // Save success state to localStorage
            localStorage.setItem('stakeCompleted', 'true');
            
            // Update arrow visibility to enable right arrow
            carousel.updateArrowVisibility();
        });
    }
    
    // Live stake calculation
    const stakeInput = document.querySelector('.stake-input');
    const rewardsAmount = document.querySelector('.rewards-amount');
    const stakingPeriod = document.querySelector('.staking-period');
    const rewardRate = document.querySelector('.reward-rate');
    const stakingOptions = document.querySelectorAll('.staking-option');
    
    let currentRate = 3; // Default 3 months rate
    
    if (stakeInput && rewardsAmount) {
        const calculateRewards = () => {
            const stakeValue = parseFloat(stakeInput.value) || 0;
            const rewards = (stakeValue * currentRate) / 100;
            rewardsAmount.textContent = rewards.toFixed(2) + ' LST';
        };
        
        stakeInput.addEventListener('input', function() {
            const stakeValue = parseFloat(this.value) || 0;
            
            // Limit to maximum current LST balance
            if (stakeValue > currentLSTBalance) {
                this.value = currentLSTBalance.toFixed(2);
            }
            
            calculateRewards();
        });
        
        // Staking options click handler
        stakingOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all options
                stakingOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                this.classList.add('active');
                
                // Update current rate and period
                currentRate = parseInt(this.dataset.rate);
                const period = this.dataset.period;
                
                // Update display
                stakingPeriod.textContent = period + ' Months';
                rewardRate.textContent = currentRate + '%';
                
                // Recalculate rewards
                calculateRewards();
            });
        });
    }
    
    // Results card functionality
    const walletInput = document.querySelector('.wallet-input');
    const nextButton = document.querySelector('.next-button');
    const loadingContainer = document.querySelector('.loading-container');
    const txnResult = document.querySelector('.txn-result');
    const txnAddress = document.querySelector('.txn-address');
    const copyButton = document.querySelector('.copy-button');
    const doneButton = document.querySelector('.done-button');
    const resultsSuccessOverlay = document.querySelector('.result-card .success-overlay');
    
    if (walletInput && nextButton && loadingContainer && txnResult && txnAddress) {
        // Validate wallet address format
        walletInput.addEventListener('input', function() {
            const address = this.value.trim();
            const isValidAddress = address.startsWith('0x') && address.length === 42;
            
            if (isValidAddress) {
                nextButton.disabled = false;
                nextButton.style.opacity = '1';
            } else {
                nextButton.disabled = true;
                nextButton.style.opacity = '0.5';
            }
        });
        
        // Next button click handler with rate limiting
        nextButton.addEventListener('click', function() {
            const address = walletInput.value.trim();
            
            if (address.startsWith('0x') && address.length === 42) {
                // Check rate limiting
                const currentTime = Date.now();
                if (currentTime - lastTxnTime < HOUR_IN_MS) {
                    txnGenerationCount++;
                } else {
                    // Reset counter if more than 1 hour passed
                    txnGenerationCount = 1;
                    lastTxnTime = currentTime;
                }
                
                // Save rate limiting data to localStorage
                localStorage.setItem('txnGenerationCount', txnGenerationCount.toString());
                localStorage.setItem('lastTxnTime', lastTxnTime.toString());
                
                if (txnGenerationCount > MAX_TXN_PER_HOUR) {
                    alert('Rate limit exceeded. You can only generate 3 TXN addresses per hour. Please try again later.');
                    return;
                }
                
                // Hide wallet input and show loading
                document.querySelector('.wallet-input-group').style.display = 'none';
                loadingContainer.style.display = 'flex';
                
                // Simulate loading for 2 seconds
                setTimeout(() => {
                    // Hide loading and show result
                    loadingContainer.style.display = 'none';
                    txnResult.style.display = 'flex';
                    
                    // Generate TXN address with unique number
                    const randomNumber = Math.floor(Math.random() * 10000000000) + 1; // 1 to 10 digits
                    const txnAddressText = `lst${address}-${randomNumber}`;
                    txnAddress.textContent = txnAddressText;
                    
                    // Update mail link with TXN address
                    const mailLink = document.querySelector('.mail-link');
                    if (mailLink) {
                        const encodedBody = encodeURIComponent(`My LST Beta TXN Address: ${txnAddressText}`);
                        mailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=lstbetatestnet@gmail.com&su=LST Beta TXN Address&body=${encodedBody}`;
                    }
                }, 2000);
            }
        });
        
        // Copy button click handler
        if (copyButton) {
            copyButton.addEventListener('click', function() {
                const txnText = txnAddress.textContent;
                navigator.clipboard.writeText(txnText).then(() => {
                    // Show copy feedback
                    const originalText = this.textContent;
                    this.textContent = 'Copied!';
                    this.style.background = 'rgba(0, 255, 136, 0.2)';
                    this.style.borderColor = '#00ff88';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.background = 'rgba(255, 255, 255, 0.1)';
                        this.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    }, 1500);
                });
            });
        }
        
        // Done button click handler
        if (doneButton && resultsSuccessOverlay) {
            doneButton.addEventListener('click', function() {
                // Show success overlay permanently
                resultsSuccessOverlay.classList.add('show');
                
                // Disable the done button after successful completion
                this.disabled = true;
                this.style.opacity = '0.5';
                this.style.cursor = 'not-allowed';
                
                // Save success state to localStorage
                localStorage.setItem('resultsCompleted', 'true');
                localStorage.setItem('txnGenerated', 'true');
            });
        }
    }
});
