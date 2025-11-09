# Technical Approach Explanation

In this project, several deliberate choices were made to simplify development, improve maintainability, and enhance the reviewer experience. Below are the main decisions and the reasoning behind them:

## 1. `next-themes` Library

I chose to use the [`next-themes`](https://github.com/pacocoursey/next-themes) library to handle theme switching (light/dark mode) because:

- It provides an easy-to-implement `<ThemeProvider>` that wraps the app.
- Switching themes is straightforward using `useTheme()`, avoiding manual context or CSS variable management.
- It automatically handles client-side hydration issues with theme detection.
- It allows seamless integration with Tailwind CSS utilities like `dark:` variants.

## 2. `dark:invert` Utility

I used the Tailwind CSS `dark:invert` utility for SVGs and images to:

- Automatically invert colors in dark mode without creating separate assets.
- Reduce the need for multiple image versions for light and dark themes.
- Keep the implementation lightweight and maintainable.

## 3. Native HTML `<img>` Tag Instead of Next.js `Image`

I intentionally used the native `<img>` tag instead of Next.js `<Image>` because:

- The images in this project are **dynamic SVG strings**, not static files or URLs.
- `next/image` does not directly support inline SVG content or `data:` URIs without workarounds.
- Using `<img>` allows direct rendering of dynamic SVGs with full flexibility and ensures correct sizing and styling.

## 4. Lucide React Icon Library

I chose [Lucide React](https://lucide.dev/) for icons because:

- It provides lightweight, customizable, and modern SVG icons.
- It integrates easily with React and Tailwind CSS for styling.
- Using a React icon library avoids importing separate image assets and keeps the bundle small.

## 5. `.env` File Not Ignored

For the purpose of code review and interviews, I left the `.env` file committed rather than adding it to `.gitignore`:

- This allows the reviewer to run `npm install` and `npm run dev` immediately without manually creating environment variables.
- It simplifies testing API endpoints and ensures the project works out-of-the-box.
- In production, the `.env` file would be excluded, but for demonstration purposes, having it accessible improves the review experience.

## 6. Zod Library Consideration

I initially considered using [Zod](https://zod.dev/) for runtime type validation and type safety in API responses:

- This would have added extra type guarantees and validation.
- However, to avoid overcomplicating the project for a test/interview scenario, I decided to skip it.
- The project remains simple and focused on demonstrating core functionality without additional overhead.

---

These choices were made to **maximize clarity, minimize setup friction, and maintain modern, maintainable code practices** while ensuring a smooth evaluation experience.
