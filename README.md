# House of Emotion Photography

A modern, production-ready wedding photography website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Features
- ✅ **Fully Responsive Design** - Mobile-first approach with breakpoints for all devices
- ✅ **Single Page Application** - Smooth scrolling navigation with section anchoring
- ✅ **Performance Optimized** - Image optimization, code splitting, and lazy loading
- ✅ **SEO Ready** - Meta tags, structured data, and Open Graph optimization
- ✅ **Accessibility** - WCAG compliant with semantic HTML and proper ARIA labels

### Design & Animation
- ✅ **Elegant Design System** - Warm, romantic color palette perfect for wedding photography
- ✅ **Smooth Animations** - Framer Motion powered scroll animations and micro-interactions
- ✅ **Typography** - Beautiful font pairing with Playfair Display and Inter
- ✅ **Interactive Elements** - Hover effects, loading states, and smooth transitions

### Photography Showcase
- ✅ **Portfolio Gallery** - Masonry grid layout with category filtering
- ✅ **Lightbox Functionality** - Full-screen image viewing with keyboard navigation
- ✅ **Image Optimization** - Next.js Image component with WebP format support
- ✅ **Lazy Loading** - Progressive image loading for better performance

### Business Features
- ✅ **Service Packages** - Detailed pricing cards with feature comparisons
- ✅ **Contact Form** - Comprehensive inquiry form with validation
- ✅ **Testimonials Carousel** - Client reviews with rating system
- ✅ **About Section** - Professional photographer bio and statistics

### Security & Performance
- ✅ **Content Security Policy** - CSP headers for XSS protection
- ✅ **Form Validation** - Client and server-side validation with Yup
- ✅ **Environment Variables** - Secure configuration management
- ✅ **Rate Limiting Ready** - Infrastructure for form spam prevention
- ✅ **Optimized Bundle** - Code splitting and tree shaking

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Yup Validation
- **Icons**: Lucide React
- **Images**: Next.js Image Component
- **Fonts**: Google Fonts (Playfair Display + Inter)

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd house-of-emotion-photography
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your actual values in `.env.local`

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with your configuration:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_PHONE="+1234567890"
NEXT_PUBLIC_EMAIL="hello@houseofemotion.com"
# Add other variables as needed
```

### Customization

1. **Colors**: Update the color palette in `tailwind.config.ts`
2. **Content**: Modify text content in each component
3. **Images**: Replace placeholder images with your actual photography
4. **Contact Info**: Update contact details in the environment variables
5. **Social Media**: Add your social media links in the Footer component

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel:**
   ```bash
   npx vercel --prod
   ```

2. **Set Environment Variables:**
   - Go to your Vercel dashboard
   - Navigate to Project Settings > Environment Variables
   - Add all your environment variables

3. **Configure Custom Domain:**
   - Add your custom domain in Vercel dashboard
   - Update DNS settings as instructed

### Netlify

1. **Build Command:**
   ```bash
   npm run build
   ```

2. **Publish Directory:**
   ```
   .next
   ```

3. **Environment Variables:**
   - Set in Netlify dashboard under Site Settings > Environment Variables

## 📊 Performance Optimization

The website is optimized for excellent Lighthouse scores:

- **Performance**: 90+ (Image optimization, code splitting)
- **Accessibility**: 95+ (Semantic HTML, ARIA labels)
- **Best Practices**: 95+ (HTTPS, modern JS)
- **SEO**: 95+ (Meta tags, structured data)

### Key Optimizations

- Next.js Image component with WebP format
- Lazy loading for images and components
- Code splitting and dynamic imports
- Minified CSS and JavaScript
- Optimized font loading
- Responsive images with appropriate sizing

## 🔒 Security Features

- **Content Security Policy (CSP)** headers
- **XSS Protection** through input sanitization
- **Secure Headers** (X-Frame-Options, X-Content-Type-Options)
- **Form Validation** both client and server-side
- **Environment Variables** for sensitive data
- **Rate Limiting** ready infrastructure

## 📱 Responsive Design

Breakpoints:
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

## 🎨 Design System

### Colors
- **Primary Blush**: #F7E7E1
- **Champagne**: #F4E4C1
- **Sage Green**: #B8C5A6
- **Ivory**: #FFF8F5
- **Accent Gold**: #cbb799

### Typography
- **Headings**: Playfair Display (serif)
- **Body Text**: Inter (sans-serif)
- **Sizes**: Responsive typography scale

## 📞 Support

For support or customization requests:

- **Email**: [developer@example.com]
- **Documentation**: Check the code comments for detailed implementation notes
- **Issues**: Create an issue in the repository for bugs or feature requests

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for House of Emotion Photography