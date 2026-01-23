# Required Image Assets

The following image files are referenced in the codebase but need to be created:

## 1. og-image.png
- **Location**: `/public/og-image.png`
- **Dimensions**: 1200x630 pixels
- **Purpose**: Open Graph image for social media sharing (Twitter, Facebook, LinkedIn)
- **Usage**: Referenced in `src/app/layout.tsx` for OpenGraph and Twitter metadata
- **Recommendation**: Create an image with your name, tagline, and branding that represents your portfolio

## 2. apple-touch-icon.png
- **Location**: `/public/apple-touch-icon.png`
- **Dimensions**: 180x180 pixels (or 192x192 for better compatibility)
- **Purpose**: Apple touch icon for iOS devices when users add your site to their home screen
- **Usage**: Referenced in `src/app/layout.tsx` in the icons metadata
- **Recommendation**: Create a square icon with your logo or avatar, optimized for iOS

## How to Create

You can:
1. Use design tools like Figma, Canva, or Photoshop
2. Use online generators for og-image (e.g., og-image.vercel.app)
3. Export your existing favicon/logo and resize it for apple-touch-icon

Once created, place both files in the `/public` directory.
