# Blogs App - Next.js Blog Application

A modern, responsive blog application built with Next.js 14, featuring AI CRM and Food blog categories with beautiful UI and navigation.

## Features

- **Home Page**: Hero section with featured blogs and call-to-action buttons
- **Blogs Page**: Filterable blog listing with three categories (All, AI CRM, Food)
- **Individual Blog Pages**: Detailed blog content with navigation between posts
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **Modern UI**: Clean, professional interface with smooth transitions
- **Navigation**: Breadcrumb navigation and previous/next post links

## Project Structure

```
src/
├── app/                     
│   ├── AiCrm/              # AI CRM blog category
│   │   ├── AICRM1/         # AI CRM Revolution
│   │   ├── AICRM2/         # Smart Analytics
│   │   ├── AICRM3/         # Automation in Customer Service
│   │   ├── AICRM4/         # Personalization at Scale
│   │   └── AICRM5/         # Predictive Analytics
│   ├── Food/               # Food blog category
│   │   ├── Food1/          # Culinary Adventures
│   │   ├── Food2/          # Farm to Table
│   │   ├── Food3/          # Seasonal Ingredients
│   │   ├── Food4/          # International Flavors
│   │   └── Food5/          # Modern Plating
│   ├── blogs/              # All blogs listing page
│   ├── layout.jsx          # Root layout with header/footer
│   └── page.jsx            # Home page
├── styles/
│   └── globals.css         # Global styles and Tailwind CSS
```

## Blog Categories

### AI CRM Blogs
- **AICRM1**: AI CRM Revolution: Transforming Customer Relationships
- **AICRM2**: Smart Analytics: Data-Driven Customer Insights
- **AICRM3**: Automation in Customer Service: The Future is Now
- **AICRM4**: Personalization at Scale: AI-Powered Customer Experiences
- **AICRM5**: Predictive Analytics: Forecasting Customer Needs

### Food Blogs
- **Food1**: Culinary Adventures: Exploring Global Cuisines
- **Food2**: Farm to Table: Sustainable Cooking Practices
- **Food3**: Seasonal Ingredients: Cooking with Nature's Calendar
- **Food4**: International Flavors: Spices and Herbs from Around the World
- **Food5**: Modern Plating: The Art of Food Presentation

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blogs-app
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: JavaScript (JSX)
- **Build Tool**: Next.js built-in bundler
- **Package Manager**: npm

## Key Features Implementation

### Filter System
The blogs page includes three filter buttons:
- **All Blogs**: Shows all 10 blogs
- **AI CRM**: Shows only AI CRM blogs (5 blogs)
- **Food**: Shows only Food blogs (5 blogs)

### Navigation
- **Breadcrumbs**: Each blog page shows navigation path
- **Previous/Next**: Navigation between related blog posts
- **Category Tags**: Visual indicators for blog categories

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly navigation
- Optimized for all screen sizes

## Customization

### Adding New Blogs
1. Create a new directory in the appropriate category folder
2. Add a `page.jsx` file with your blog content
3. Update the `allBlogs` array in `/blogs/page.jsx`
4. Ensure proper navigation links

### Styling
- Modify `src/styles/globals.css` for global styles
- Use Tailwind CSS classes for component styling
- Custom CSS variables and components are defined in the global CSS file

### Content
- Blog content is written in JSX with Tailwind CSS classes
- Images can be replaced with actual image files
- Meta descriptions and titles can be customized

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Other Platforms
- Netlify
- AWS Amplify
- Any platform supporting Node.js applications

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Happy Blogging! 🚀**
