# Grand Via Luxe — Luxury Chauffeur Service Website

**Live Demo:** [grandvialuxe.com](https://grandvialuxe.com) (after deployment)

A fully premium, multi-page luxury chauffeur service website for Grand Via Luxe — New York's finest ground transportation company. Built with advanced animations, SPA-style instant navigation, and SEO-optimized content.

---

## 🌟 Features

- **Single-page application (SPA)** — loads once, navigates instantly between all pages
- **Multi-page structure** — Home, Services, Fleet, Pricing, Book Now, Contact (each as distinct sections)
- **Imperial Green + Champagne Gold + Ivory** color palette
- **Cormorant Garamond + Montserrat** typography pairing for premium feel
- **Hero particle animation system**
- **Scroll-triggered fade animations** (fade-up, fade-left, fade-right)
- **Animated number counters**
- **Responsive mobile navigation** with hamburger menu
- **Live chat button** (configurable URL)
- **Full booking form** with all required fields
- **SEO-optimized** meta tags, Open Graph, structured data (JSON-LD)
- **Marquee ticker bar**
- **Google Maps embed** on Contact page
- **5 vehicle classes:** Sedan, SUV, Sprinter, 28-Passenger Bus, 55-Passenger Party Bus
- **Highlighted gold borders** on all interactive buttons
- **Futuristic corner accents** on cards

---

## 📁 File Structure

```
grandvialuxe/
├── index.html          ← Main SPA file (all pages inside)
├── css/
│   └── style.css       ← Complete stylesheet
├── js/
│   └── main.js         ← Navigation, animations, forms
├── images/
│   └── logo.png        ← Your Grand Via Luxe logo
└── README.md
```

---

## 🚀 Deployment to GitHub Pages (Step-by-Step)

### Step 1: Create a GitHub Account
1. Go to [github.com](https://github.com)
2. Click **Sign up** and create your account
3. Verify your email

### Step 2: Create a New Repository
1. Click the **+** icon (top right) → **New repository**
2. Repository name: `grandvialuxe` (or `grandvialuxe.github.io`)
3. Set to **Public**
4. Do NOT initialize with README (we'll upload files)
5. Click **Create repository**

### Step 3: Upload Your Files
**Option A — Using GitHub Web Interface (Easiest):**
1. On your new empty repository page, click **uploading an existing file**
2. Drag and drop ALL files and folders:
   - `index.html`
   - `css/` folder (with `style.css`)
   - `js/` folder (with `main.js`)
   - `images/` folder (with `logo.png`)
3. Scroll down, add commit message: `Initial website launch`
4. Click **Commit changes**

**Option B — Using Git (Command Line):**
```bash
# Install Git from git-scm.com if not installed
git init
git add .
git commit -m "Initial Grand Via Luxe website launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/grandvialuxe.git
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. In your repository, click **Settings** tab
2. Scroll to **Pages** section (left sidebar)
3. Under **Source**: select **Deploy from a branch**
4. Branch: **main** | Folder: **/ (root)**
5. Click **Save**
6. Wait 2–5 minutes
7. Your site will be live at: `https://YOUR_USERNAME.github.io/grandvialuxe/`

---

## 🌐 Custom Domain Setup (Optional - e.g., grandvialuxe.com)

### Step 1: Buy Your Domain
Purchase `grandvialuxe.com` from Namecheap, GoDaddy, or Google Domains.

### Step 2: Add DNS Records
In your domain registrar's DNS settings, add these records:

| Type | Name | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR_USERNAME.github.io |

### Step 3: Configure GitHub Pages
1. Go to repository **Settings → Pages**
2. Under **Custom domain**, type: `grandvialuxe.com`
3. Click **Save**
4. Check **Enforce HTTPS** (after DNS propagates, ~24 hours)

---

## 🔧 Customization Guide

### Update Live Chat URL
Open `js/main.js` and find line 14:
```javascript
liveChatUrl: '#', // Replace with your actual live chat URL
```
Change `'#'` to your chat provider URL, e.g.:
```javascript
liveChatUrl: 'https://tawk.to/chat/YOUR_ID', // Tawk.to (free)
liveChatUrl: 'https://wa.me/+18005558595',     // WhatsApp
liveChatUrl: 'https://tidio.co/YOUR_ID',       // Tidio
```

### Update Phone Number
Search and replace `+18005558595` in `index.html` with your real phone number.

### Update Email Address
Search and replace `reservations@grandvialuxe.com` with your real email.

### Update Google Maps
In `index.html`, find the `<iframe>` in the Contact page and replace the `src` URL with your own Google Maps embed code.

### Update Pricing
Search for `pricing-price` sections in `index.html` and update the price amounts.

---

## 🎨 Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Imperial Green | `#062C1E` | Primary background, text |
| Champagne Gold | `#E6C79C` | Accents, borders, highlights |
| Ivory Cream | `#FFFDF9` | Light backgrounds, text on dark |

---

## 📱 Browser Support

Chrome ✅ | Firefox ✅ | Safari ✅ | Edge ✅ | Mobile ✅

---

## 📞 Support

For customization help, contact your web developer or open a GitHub Issue.

---

*Grand Via Luxe — Where Every Journey is a Destination*
