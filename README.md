# LST Testnet Website

A modern, interactive testnet website for the Limited Supply Tokenization (LST) network.

## Features

- **3D Card Carousel**: Interactive card navigation with smooth animations
- **Swap Interface**: ETH to LST token swapping with live calculations
- **Staking Interface**: Multiple staking periods with dynamic reward calculations
- **Results Interface**: Wallet address input and TXN generation
- **Rate Limiting**: Prevents abuse with hourly TXN generation limits
- **Persistent State**: localStorage integration for session persistence
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- HTML5
- CSS3 (with advanced animations and 3D transforms)
- JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Inter)

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/limitedsupplytokenization-arch/testnet.git
```

2. Open `index.html` in your browser or serve with a local server:
```bash
python -m http.server 8000
```

3. Visit `http://localhost:8000` in your browser

## Project Structure

```
testnet/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles and animations
├── script.js           # JavaScript functionality
├── background.jpg      # Background image
└── README.md           # This file
```

## Features Breakdown

### Swap Card
- ETH to LST conversion (1 ETH = 22564.5 LST)
- Maximum 2.45 ETH limit
- Live calculation updates
- Success animation with green checkmark

### Stake Card
- Multiple staking periods (3, 6, 12 months)
- Dynamic reward rates (3%, 7%, 16%)
- Live reward calculations
- Success animation with green checkmark

### Results Card
- Wallet address validation
- TXN address generation with unique numbers
- Copy to clipboard functionality
- Gmail integration for easy submission
- Success animation with green checkmark

### Security Features
- Rate limiting (3 TXN per hour)
- Persistent state management
- Input validation
- Sequential card progression requirement

## Deployment

This project can be deployed on any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the folder
- **GitHub Pages**: Enable in repository settings
- **Firebase Hosting**: Use Firebase CLI

## License

This project is part of the Limited Supply Tokenization (LST) network.

## Contact

For questions or support, contact: lstbetatestnet@gmail.com
