# PrimeProperties - Real Estate Frontend

A modern, responsive real estate website built with React, Vite, TailwindCSS, and Framer Motion.

## 🌟 Features

- **Dynamic Property Listings** - Load properties from JSON file
- **Hidden Admin Panel** - Secure admin access with double-click unlock
- **Property Management** - Add, edit, and generate property listings
- **Animated UI** - Typewriter effects, counters, and smooth transitions
- **Responsive Design** - Mobile-first, works on all devices
- **SEO Optimized** - Semantic HTML and meta tags

## 🔐 Admin Access

### How to Access Admin Panel

1. **Double-click the logo** in the navigation bar
2. A popup will appear asking for admin key
3. Enter the admin key: **4598**
4. You'll be redirected to the admin panel

### Changing Admin Key

To change the admin key, edit line 18 in `src/components/AdminPopup.tsx`:

```tsx
if (adminKey === '4598') {  // Change '4598' to your new key
```

## ⚙️ Admin Panel Features

The admin panel allows you to:

- **Add Properties** - Fill in property details (title, description, price, location, type, image)
- **Preview Properties** - See all added properties in real-time
- **Delete Properties** - Remove unwanted listings
- **Generate JSON** - Download `listings.json` file with all properties

### Using the Admin Panel

1. Fill in all property fields
2. Click "Add Property"
3. Property appears in the preview list
4. Click "Generate JSON" to download the file
5. Replace `src/data/listings.json` with the downloaded file

## 🎨 Customizing Text Animations

### Hero Typewriter Text

Edit the typewriter messages in `src/pages/Home.tsx` (line 11):

```tsx
const typewriterText = useTypewriter([
  'Find Your Dream Home',      // Message 1
  'Premium Plots & Houses',    // Message 2
  'Trusted Real Estate Services', // Message 3
]);
```

Add or modify messages as needed.

## 📸 Adding Images

### Where to Place Images

Place property images in the `public/images/` folder:

```
public/
  images/
    villa-1.jpg
    plot-1.jpg
    land-1.jpg
```

### Using Images in Listings

In the admin panel, enter just the filename in the "Image Filename" field:
- ✅ Correct: `villa-1.jpg`
- ❌ Wrong: `/images/villa-1.jpg`

The system automatically looks in the `public/images/` folder.

## 🚀 Development

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Server runs on `http://localhost:8080`

### Build for Production

```bash
npm run build
```

## 📦 Deployment

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your Git repository for automatic deployments

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Important Deployment Settings

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Framework**: Vite

## 📝 JSON Schema

Properties must follow this structure:

```json
[
  {
    "id": 1,
    "title": "Property Title",
    "description": "Detailed description...",
    "price": "12500000",
    "location": "Sector 48, Gurgaon",
    "type": "House",
    "image": "villa-1.jpg"
  }
]
```

**Valid Types**: `House`, `Land`, `Plot`, `Commercial`

## 🎯 Key Routes

- `/` - Home page with hero section
- `/listings` - All property listings
- `/listing/:id` - Property details page
- `/contact` - Contact form
- `/admin` - Admin panel (protected)

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Routing
- **React CountUp** - Number animations
- **TypeScript** - Type safety

## 🎨 Design System

The design uses semantic tokens defined in `src/index.css`:

- **Primary**: Deep navy blue (trust)
- **Accent**: Gold (luxury)
- **Gradients**: Custom gradients for text and backgrounds
- **Shadows**: Soft, medium, and strong shadows

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance

- Lazy loading for images
- Optimized animations with GPU acceleration
- Tree-shaking for minimal bundle size
- Reduced motion support for accessibility

## 🔒 Security Note

This is a **frontend-only** application. The admin key is stored in sessionStorage and provides basic protection. For production use, implement proper backend authentication.

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using React + Vite + TailwindCSS
