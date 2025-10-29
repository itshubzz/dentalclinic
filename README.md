# Dr. Fuati Dental Clinic Website

A modern, multilingual website for Dr. Fuati Dental Clinic in Kumanovo, North Macedonia. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Multilingual Support**: Albanian, English, Italian, and German
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Modern UI/UX**: Clean, professional design inspired by top dental websites
- **SEO Optimized**: Built-in SEO features and meta tags
- **Fast Performance**: Static generation with Next.js
- **Contact Form**: Mailto-based contact form with beautiful design
- **Interactive Gallery**: Before/after photos with filtering
- **Dental Tourism Focus**: Dedicated pages for international patients

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dentalclinic
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
dentalclinic/
├── app/
│   ├── [locale]/           # Internationalized routes
│   │   ├── about/          # About page
│   │   ├── services/       # Services page
│   │   ├── dental-tourism/ # Dental tourism page
│   │   ├── biography/      # Doctor biography page
│   │   ├── gallery/        # Gallery page
│   │   ├── contact/        # Contact page
│   │   └── page.tsx        # Home page
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/              # Reusable components
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Homepage hero section
│   ├── Services.tsx        # Services showcase
│   ├── ContactForm.tsx     # Contact form
│   └── ...                 # Other components
├── messages/               # Translation files
│   ├── sq.json            # Albanian translations
│   ├── en.json            # English translations
│   ├── it.json            # Italian translations
│   └── de.json            # German translations
├── public/
│   └── images/            # Static images
│       └── staff/         # Staff photos
└── ...                    # Configuration files
```

## 🌐 Languages

The website supports 4 languages:
- **Albanian (sq)** - Default language
- **English (en)**
- **Italian (it)**
- **German (de)**

Language switching is handled by next-intl with automatic URL routing.

## 🎨 Customization

### Adding New Content

1. **Text Content**: Edit the JSON files in `/messages/` directory
2. **Images**: Add images to `/public/images/` directory
3. **Staff Photos**: Place staff photos in `/public/images/staff/` with naming convention: `Position_Name.jpg`

### Styling

- **Colors**: Modify `tailwind.config.js` for color schemes
- **Fonts**: Update font imports in `app/globals.css`
- **Components**: Edit individual component files in `/components/`

### Adding New Pages

1. Create new page in `app/[locale]/new-page/page.tsx`
2. Add translations to all language files in `/messages/`
3. Update navigation in `components/Header.tsx`

## 📱 Pages

- **Home**: Hero section, services overview, testimonials
- **About Us**: Clinic information, team, values
- **Services**: Detailed service descriptions
- **Dental Tourism**: Special packages for international patients
- **Biography**: Dr. Fuat Bislimi's professional background
- **Gallery**: Before/after photos and treatment showcases
- **Contact**: Contact form, map, clinic information

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **next-intl** - Internationalization
- **Lucide React** - Icon library

## 📞 Contact Information

- **Clinic**: Dr. Fuati Dental Clinic
- **Doctor**: Prof.Ass.Dr. Fuat Bislimi
- **Address**: Boris Kidric 49, Kumanovo 1300, North Macedonia
- **Phone**: +389(0)71208708
- **Email**: info@drfuati.com

## 🚀 Deployment

The website is designed to be deployed as a static site:

1. Build the project:
```bash
npm run build
```

2. Deploy the `out` folder to any static hosting service:
   - Vercel (recommended)
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

## 📝 License

This project is created for Dr. Fuati Dental Clinic. All rights reserved.

## 🤝 Support

For technical support or questions about the website, please contact the development team.

---

**Dr. Fuati Dental Clinic** - Your smile is our passion! 🦷
