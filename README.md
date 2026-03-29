# Portfolio Website

A dynamic, modern portfolio website built with **React**, **TypeScript**, and **Vite**.

## Features

✨ **Modern Design** - Clean and professional UI with smooth animations
🌙 **Dark Mode** - Toggle between light and dark themes
📱 **Responsive** - Works perfectly on desktop, tablet, and mobile devices
⚡ **Fast** - Built with Vite for lightning-fast development and builds
🎨 **Customizable** - Easy to personalize with your own content

## Sections

- **Hero** - Eye-catching introduction section
- **About** - Showcase your skills and experience
- **Projects** - Display your best work
- **Contact** - Get in touch form for visitors
- **Navigation** - Sticky navigation with theme toggle

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Protfolio\ Website
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx    # Navigation bar with theme toggle
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About and skills section
│   ├── Projects.tsx     # Projects showcase
│   ├── Contact.tsx      # Contact form
│   └── styles.css       # Component styles
├── App.tsx              # Root component
├── App.css              # App styles
├── index.css            # Global styles
└── main.tsx             # Entry point
```

## Customization

### Update Personal Information
Edit the components in `src/components/` to add your:
- Name and title
- Skills and experience
- Project details and links
- Contact information

### Styling
- Global styles are in `src/index.css`
- Component styles are in `src/components/styles.css`
- CSS variables are used for easy theme customization

### Add More Sections
1. Create a new component file in `src/components/`
2. Import and add it to `src/App.tsx`
3. Add styling to `src/components/styles.css`

## Deployment

Build the project:
```bash
npm run build
```

The `dist` folder is ready to be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation build tool
- **CSS3** - Modern styling with variables
- **ESLint** - Code quality

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue in the repository.

---

**Happy coding!** 🚀
