// Edit this file to personalise the portfolio. All copy and links live here.
export const profile = {
  name: 'Elias Marlowe', role: 'Creative Frontend Developer',
  headline: ['Interfaces', 'worth the', 'ride.'],
  intro: 'I build cinematic, fast and accessible web experiences with React, GSAP and Three.js — where motion serves the story.',
  email: 'hello@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'CodePen', href: 'https://codepen.io/' },
  ],
}
export const chapters = [
  { n: 'I', title: 'The Trailhead', text: 'Started with View Source and a stubborn curiosity about how pages come alive.' },
  { n: 'II', title: 'The Craft', text: 'Years of shipping production React taught me that polish is a feature, not a finish.' },
  { n: 'III', title: 'The Horizon', text: 'Today I merge motion design and engineering: WebGL, scroll narratives, and performance budgets.' },
]
export const philosophy = ['Motion explains, never decorates.', 'Accessibility is the baseline.', 'Performance is part of the design.']
export const skills = [
  ['React', 'Rx', 'Component architecture, hooks, concurrent UI'], ['TypeScript', 'TS', 'Typed, maintainable front ends'],
  ['JavaScript', 'JS', 'Modern ES, tooling and the platform'], ['HTML', 'H5', 'Semantic, accessible markup'],
  ['CSS', 'C3', 'Grid, tokens, fluid layouts'], ['GSAP', 'Gs', 'Timelines, ScrollTrigger, choreography'],
  ['Three.js', '3D', 'WebGL scenes with R3F'], ['Next.js', 'Nx', 'SSR, routing, edge delivery'],
].map(([name, glyph, note]) => ({ name, glyph, note }))
export const projects = [
  { image: 'rider', title: 'Dustline', tag: 'Interactive Map', year: '2025', desc: 'A scroll-driven storytelling atlas with animated routes and WebGL terrain.', tech: ['React', 'GSAP', 'Three.js'], demo: 'https://example.com/', repo: 'https://github.com/' },
  { image: 'arthurTown', title: 'Saloon', tag: 'Design System', year: '2024', desc: 'A themeable component library with motion tokens and full keyboard support.', tech: ['TypeScript', 'Storybook', 'CSS'], demo: 'https://example.com/', repo: 'https://github.com/' },
  { image: 'noir', title: 'Ledger & Co.', tag: 'Dashboard', year: '2024', desc: 'A real-time analytics dashboard with virtualised tables and live charts.', tech: ['Next.js', 'D3', 'TypeScript'], demo: 'https://example.com/', repo: 'https://github.com/' },
  { image: 'poncho', title: 'Lantern', tag: 'Creative Site', year: '2023', desc: 'An award-style launch site with pinned sequences and custom shaders.', tech: ['GSAP', 'GLSL', 'Vite'], demo: 'https://example.com/', repo: 'https://github.com/' },
]
export const featured = { title: 'Dustline', line: 'Follow the trail from first sketch to shipped story.', stats: [['+62', 'Lighthouse perf score gain'], ['4.2s→1.1s', 'Time to interactive'], ['AA', 'WCAG conformance']] }
export const timeline = [
  { year: '2025', title: 'Senior Frontend Developer', place: 'Frontier Studio', text: 'Lead interactive builds and the in-house motion system.' },
  { year: '2022', title: 'Frontend Developer', place: 'Cartograph Labs', text: 'Shipped data-rich React products used by 200k people.' },
  { year: '2021', title: 'Awwwards Honorable Mention', place: 'Site of the Day nominee', text: 'Recognised for a scroll-driven launch experience.' },
  { year: '2019', title: 'B.Sc. Computer Science', place: 'State University', text: 'Graduated with focus on graphics and HCI.' },
]
