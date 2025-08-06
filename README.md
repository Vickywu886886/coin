# Coin Collection Website

A modern, responsive website for showcasing and selling rare coins online. Built with HTML, CSS, and JavaScript.

## Features

### 🏠 Homepage
- **Hero Section**: Eye-catching introduction with animated coin showcase
- **Featured Coins**: Highlighted collection of premium coins
- **Category Browsing**: Easy navigation by coin types (Gold, Silver, Ancient, Rare)
- **Responsive Design**: Works perfectly on all devices

### 🖼️ Gallery Page
- **Advanced Filtering**: Filter by coin type (Gold, Silver, Ancient, Rare)
- **Search Functionality**: Search coins by name, description, or year
- **Sorting Options**: Sort by name, price (low to high/high to low), or year
- **Quick View**: Detailed coin information in modal popup
- **Shopping Cart Integration**: Add coins directly to cart

### 🛒 Shopping Cart
- **Persistent Storage**: Cart items saved in browser localStorage
- **Quantity Management**: Increase/decrease item quantities
- **Real-time Total**: Automatic price calculation
- **Checkout Process**: Simulated payment flow
- **Notifications**: Success messages for user actions

### 📞 Contact Page
- **Contact Form**: Professional inquiry form with validation
- **FAQ Section**: Expandable accordion with common questions
- **Business Information**: Complete contact details and hours
- **Social Media Links**: Connect with customers

### ℹ️ About Page
- **Company Story**: Engaging narrative about the business
- **Mission & Values**: Clear business objectives and principles
- **Team Section**: Meet the experts behind the collection
- **Expertise Areas**: Specialized coin categories

## File Structure

```
coin-website/
├── index.html          # Homepage
├── gallery.html        # Coin gallery with filtering
├── about.html          # About us page
├── contact.html        # Contact and FAQ page
├── styles.css          # Main stylesheet
├── script.js           # Main JavaScript functionality
├── gallery.js          # Gallery-specific functionality
├── contact.js          # Contact form handling
└── README.md           # This file
```

## Getting Started

1. **Open the Website**: Simply open `index.html` in your web browser
2. **Navigate**: Use the navigation menu to explore different pages
3. **Browse Coins**: Visit the Gallery page to see all available coins
4. **Add to Cart**: Click "Add to Cart" on any coin to purchase
5. **Contact Us**: Use the contact form for inquiries

## Key Features Explained

### Shopping Cart System
- **Add Items**: Click "Add to Cart" on any coin
- **View Cart**: Click the cart icon in the navigation
- **Manage Quantities**: Use +/- buttons in cart
- **Remove Items**: Click "Remove" button
- **Checkout**: Complete purchase process

### Gallery Filtering
- **Search**: Type in the search box to find specific coins
- **Filter**: Click category buttons (All, Gold, Silver, Ancient, Rare)
- **Sort**: Use dropdown to sort by different criteria
- **Quick View**: Click "Quick View" for detailed information

### Contact Form
- **Validation**: Form validates all required fields
- **Error Handling**: Clear error messages for invalid inputs
- **Success Feedback**: Confirmation message after submission
- **Newsletter Signup**: Optional newsletter subscription

## Customization Guide

### Adding Your Own Coins

1. **Edit `gallery.js`**: Find the `coinsData` array
2. **Add New Coin**: Follow the existing format:
```javascript
{
    id: 13,
    name: "Your Coin Name",
    description: "Description of the coin",
    price: "$1,000",
    image: "path/to/your/image.jpg",
    category: "gold", // or "silver", "ancient", "rare"
    year: "2024",
    condition: "Excellent",
    material: "Gold",
    origin: "Country"
}
```

### Changing Images

1. **Replace URLs**: Update image URLs in the HTML files
2. **Use Your Photos**: Replace placeholder images with your actual coin photos
3. **Optimize Images**: Ensure images are web-optimized (recommended size: 400x400px)

### Updating Business Information

1. **Contact Details**: Edit contact information in `contact.html`
2. **About Content**: Update company story in `about.html`
3. **Pricing**: Modify coin prices in `gallery.js`

### Styling Customization

1. **Colors**: Edit CSS variables in `styles.css`
2. **Fonts**: Change Google Fonts import in HTML files
3. **Layout**: Modify grid layouts and spacing

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Performance Features

- **Responsive Images**: Optimized for different screen sizes
- **Lazy Loading**: Images load as needed
- **Smooth Animations**: CSS transitions for better UX
- **Local Storage**: Cart persists between sessions

## Security Considerations

- **Form Validation**: Client-side validation for user inputs
- **XSS Prevention**: Sanitized user inputs
- **Secure Cart**: Local storage for cart data

## Future Enhancements

- **Payment Integration**: Connect to real payment processors
- **User Accounts**: Customer registration and login
- **Wishlist**: Save favorite coins
- **Reviews**: Customer reviews and ratings
- **Advanced Search**: More detailed search filters
- **Email Integration**: Contact form email functionality
- **Admin Panel**: Backend management system

## Support

For questions or customization help:
- Email: info@coincollection.com
- Phone: (555) 123-4567

## License

This project is created for educational and commercial use. Feel free to customize for your coin business needs.

---

**Ready to showcase your coin collection?** Open `index.html` and start exploring your new coin selling website! 