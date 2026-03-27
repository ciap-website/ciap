# Creaegis Investment Advisers Pvt Ltd

A React-based website for Creaegis Investment Advisers Pvt Ltd, a SEBI-registered Investment Advisory Services company.

## Features

- **Responsive Design**: Mobile-first approach with Bootstrap grid system
- **SEBI Compliance**: All mandatory disclosures and regulatory information
- **Document Repository**: Easy access to policy documents and investor charters
- **Contact Information**: Complete company and regulatory contact details
- **Grievance Redressal**: Integrated complaint submission and resolution mechanisms

## Technology Stack

- **React 18**: Modern React with hooks
- **CSS3**: Custom styling with responsive design
- **Bootstrap Grid**: Responsive layout system
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Poppins font family

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

To create a production build:

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Company header and contact info
│   ├── CompanyInfo.js     # Policy links and external services
│   ├── PolicyLinks.js     # SEBI office addresses
│   ├── OfficeAddress.js   # Registration details
│   └── Footer.js          # Copyright and footer
├── App.js                 # Main application component
├── App.css               # App-specific styles
├── index.js              # Application entry point
└── index.css             # Global styles and responsive design

public/
├── assets/               # PDF documents and images
├── fonts/                 # Custom fonts
├── index.html           # HTML template
└── manifest.json        # PWA manifest
```

## Key Components

### Header Component
- Company name and branding
- Contact information
- Principal officer details

### CompanyInfo Component
- Policy document links (PDFs)
- External service links (SCORES, ODR)
- Grievance submission

### PolicyLinks Component
- SEBI office addresses
- Regional and head office information

### OfficeAddress Component
- SEBI registration details
- BASL membership information

### Footer Component
- Copyright information
- Dynamic year display

## Responsive Design

The website is fully responsive with breakpoints for:
- Mobile devices (max-width: 767px)
- Tablets (768px - 1023px)
- Desktop (1024px+)

## SEBI Compliance

This website fulfills all mandatory SEBI requirements for Investment Advisory Services:
- Investor charter display
- Grievance redressal mechanism
- Contact information disclosure
- Policy document accessibility
- Regulatory registration details

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Creaegis Investment Advisers Pvt Ltd. All rights reserved.
