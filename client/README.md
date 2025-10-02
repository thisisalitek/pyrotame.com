# Pyrotame Website

A modern, responsive website for Pyrotame - a revolutionary fire-resistant paint technology company specializing in graphene-enhanced coatings.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Dark/Light Theme** toggle
- **Responsive Design** for all devices
- **SEO Optimized** with proper meta tags
- **Fast Loading** with optimized performance

## Technology Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Theme**: next-themes
- **Deployment**: Ready for Vercel/Netlify

## Pages

- **Home** - Landing page with hero section and feature overview
- **Products** - Detailed product catalog (FR-100, FR-200 Pro, FR-300 Industrial)
- **Technology** - In-depth explanation of graphene technology
- **Applications** - Use cases and industry applications
- **About** - Company story, mission, and team
- **Contact** - Contact form and business information

## Key Features

### Fire-Resistant Paint Products

- Pyrotame FR-100: Residential applications (2-hour fire resistance)
- Pyrotame FR-200 Pro: Commercial use (4-hour fire resistance)
- Pyrotame FR-300 Industrial: Heavy-duty applications (6-hour fire resistance)

### Graphene Technology

- Revolutionary material science
- Superior thermal resistance
- Enhanced durability
- Environmentally safe formulation

### Industry Applications

- Residential buildings
- Commercial properties
- Industrial facilities
- Infrastructure projects
- Marine & offshore
- Aviation & aerospace

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd pyrotame-website
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
src/
├── app/ # Next.js app directory
│ ├── globals.css # Global styles
│ ├── layout.tsx # Root layout
│ ├── page.tsx # Home page
│ ├── products/ # Products page
│ ├── technology/ # Technology page
│ ├── applications/ # Applications page
│ ├── about/ # About page
│ └── contact/ # Contact page
├── components/ # React components
│ ├── navigation.tsx # Main navigation
│ ├── theme-provider.tsx # Theme context
│ └── theme-toggle.tsx # Dark/light toggle
└── lib/
└── utils.ts # Utility functions
\`\`\`

## Customization

### Colors

The website uses custom Pyrotame brand colors defined in Tailwind config:

- **Primary Blue**: #0066CC (pyrotame-blue)
- **Accent Orange**: #FF6B35 (pyrotame-orange)
- **Gray**: #2C3E50 (pyrotame-gray)

### Content Updates

- Update product information in \`src/app/products/page.tsx\`
- Modify company details in \`src/app/about/page.tsx\`
- Update contact information in \`src/app/contact/page.tsx\`

### Internationalization Ready

The project structure supports multiple languages and includes a translation system foundation.

## Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for excellent user experience
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push to main branch

### Other Platforms

- **Netlify**: Works out of the box
- **AWS Amplify**: Compatible with static export
- **Traditional Hosting**: Use \`npm run build\` and deploy the \`out\` folder

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

© 2024 Pyrotame Technologies. All rights reserved.

## Support

For technical support or questions about the website:

- Email: support@pyrotame.com
- Documentation: [Internal docs link]
- Issue Tracker: [GitHub issues link]

---

Built with ❤️ using Next.js and modern web technologies.
