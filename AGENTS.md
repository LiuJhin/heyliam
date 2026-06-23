<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This project runs on a future version of Next.js.

Before writing code:

- Read node_modules/next/dist/docs/
- Check existing project patterns
- Verify APIs against installed types
- Follow deprecation notices
- Never assume historical behavior

## Architecture Rules

- Use App Router
- Prefer Server Components
- Use Client Components only when necessary
- Keep page files minimal
- Extract logic into reusable components

## Performance Rules

- Avoid unnecessary client-side rendering
- Lazy load heavy components
- Lazy load Three.js scenes
- Minimize bundle size
- Optimize images and assets

## Animation Rules

- GSAP for timeline and scroll animations
- Lenis for smooth scrolling
- Framer Motion for component transitions
- Never mix multiple animation systems for the same effect

## Three.js Rules

- Use React Three Fiber
- Keep WebGL isolated in components/scenes
- Avoid putting Three.js logic inside pages
- Prefer reusable scene components

## Code Quality

- TypeScript strict mode
- No any
- No magic numbers
- No giant components
- Prefer composition over duplication

## Design Philosophy

Inspired by:

- Lusion
- Linear
- Apple
- Vercel

Avoid:

- Generic SaaS templates
- Cyberpunk aesthetics
- Excessive gradients
- Card-heavy layouts

Focus on:

- Motion
- Depth
- Storytelling
- Typography
- Premium interactions

The installed Next.js documentation is the source of truth.

<!-- END:nextjs-agent-rules -->
