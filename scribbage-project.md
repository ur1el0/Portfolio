# Scribbage - Real-Time Multiplayer Word Solver

**Tech Stack:** React, TypeScript, Tailwind CSS, Python, Django Channels, WebSockets

## Highlights
* Engineered a real-time multiplayer Boggle-style web application used by students to practice for a university-wide English Festival tournament.
* Implemented an optimized Depth-First Search (DFS) algorithm and a Trie data structure to instantly evaluate 16-cube matrices against a 170,000-word dictionary.
* Architected an event-driven WebSocket backend using Django Channels to synchronize live game states, timers, and leaderboards across multiple clients with near-zero latency.
* Designed a fully responsive, mobile-first UI using Tailwind CSS and deployed a continuous integration pipeline via Vercel (Frontend) and Render (Backend).
