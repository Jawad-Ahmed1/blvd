import { useState, useEffect, useRef } from "react";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#E8C96A";
const GOLD_DARK = "#8B6914";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  button {
    -webkit-appearance: none;
    appearance: none;
    font-family: inherit;
  }

  input, textarea, select {
    -webkit-appearance: none;
    appearance: none;
    font-family: inherit;
  }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C96A;
    --gold-dark: #8B6914;
    --black: #080808;
    --black-soft: #0E0E0E;
    --surface: #121212;
    --surface2: #1A1A1A;
    --surface3: #232323;
    --text: #F0EDE6;
    --text-muted: #9A9080;
    --border: rgba(201,168,76,0.18);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--black);
    color: var(--text);
    font-family: 'Montserrat', sans-serif;
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
    -moz-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  .serif { font-family: 'Playfair Display', serif; }
  .cormorant { font-family: 'Cormorant Garamond', serif; }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 3rem;
    height: 72px;
    transition: background 0.4s, backdrop-filter 0.4s, border-bottom 0.4s;
  }
  .nav.scrolled {
    background: rgba(8,8,8,0.96);
    backdrop-filter: blur(20px);
    border-bottom: 0.5px solid var(--border);
  }
  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.6rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    color: var(--gold);
    text-decoration: none;
  }
  .nav-links {
    display: flex; gap: 2.5rem; list-style: none;
  }
  .nav-links a {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--gold); }
  .nav-cta {
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--black);
    background: var(--gold);
    border: none;
    padding: 10px 24px;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
  }
  .nav-cta:hover { background: var(--gold-light); transform: translateY(-1px); }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center; justify-content: center;
    position: relative;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 80% 70% at 50% 60%, #1a1000 0%, #080808 70%);
  }
  .hero-grain {
    position: absolute; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
    opacity: 0.5;
    pointer-events: none;
  }
  .hero-lines {
    position: absolute; inset: 0; pointer-events: none;
    background:
      repeating-linear-gradient(90deg, transparent, transparent 119px, rgba(201,168,76,0.035) 120px),
      repeating-linear-gradient(0deg, transparent, transparent 119px, rgba(201,168,76,0.035) 120px);
  }
  .hero-glow {
    position: absolute;
    width: 700px; height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .hero-content {
    position: relative; z-index: 2;
    text-align: center;
    padding: 2rem;
    max-width: 900px;
  }
  .hero-eyebrow {
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.5rem;
    opacity: 0;
    animation: fadeUp 0.8s 0.2s forwards;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(4.5rem, 12vw, 9rem);
    font-weight: 700;
    line-height: 0.92;
    letter-spacing: -0.02em;
    color: var(--text);
    opacity: 0;
    animation: fadeUp 0.9s 0.4s forwards;
  }
  .hero-title em {
    font-style: italic;
    color: var(--gold);
  }
  .hero-subtitle {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.35rem;
    font-weight: 300;
    letter-spacing: 0.08em;
    color: var(--text-muted);
    margin-top: 1.5rem;
    opacity: 0;
    animation: fadeUp 0.8s 0.6s forwards;
  }
  .hero-divider {
    width: 60px; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    margin: 2rem auto;
    opacity: 0;
    animation: fadeUp 0.8s 0.75s forwards;
  }
  .hero-meta {
    display: flex; gap: 3rem; justify-content: center; align-items: center;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--text-muted);
    opacity: 0;
    animation: fadeUp 0.8s 0.9s forwards;
  }
  .hero-meta span { color: var(--gold); }
  .hero-actions {
    display: flex; gap: 1rem; justify-content: center;
    margin-top: 2.5rem;
    opacity: 0;
    animation: fadeUp 0.8s 1.1s forwards;
    flex-wrap: wrap;
  }
  .btn-primary {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    background: var(--gold);
    color: var(--black);
    border: none;
    padding: 16px 36px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-flex; align-items: center; gap: 8px;
    min-height: 44px;
    min-width: 44px;
    justify-content: center;
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); }
  .btn-outline {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    background: transparent;
    color: var(--gold);
    border: 1px solid var(--gold);
    padding: 16px 36px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    display: inline-flex; align-items: center; gap: 8px;
    min-height: 44px;
    min-width: 44px;
    justify-content: center;
  }
  .btn-outline:hover { background: rgba(201,168,76,0.08); transform: translateY(-2px); }

  .hero-scroll {
    position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 8px;
    font-size: 0.6rem; letter-spacing: 0.25em; text-transform: uppercase;
    color: var(--text-muted);
    opacity: 0; animation: fadeUp 1s 1.5s forwards;
  }
  .scroll-line {
    width: 1px; height: 40px;
    background: linear-gradient(180deg, var(--gold), transparent);
    animation: scrollPulse 2s infinite;
  }

  /* SECTIONS */
  section { padding: 7rem 0; }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 3rem; }
  .section-label {
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1rem;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.2rem, 4vw, 3.2rem);
    font-weight: 700;
    line-height: 1.15;
    color: var(--text);
    margin-bottom: 1.5rem;
  }
  .section-title em { font-style: italic; color: var(--gold); }
  .gold-line {
    width: 50px; height: 1px;
    background: linear-gradient(90deg, var(--gold), transparent);
    margin-bottom: 2rem;
  }

  /* ABOUT STRIP */
  .about-strip {
    background: var(--surface);
    border-top: 0.5px solid var(--border);
    border-bottom: 0.5px solid var(--border);
  }
  .about-strip .container {
    display: grid; grid-template-columns: 1fr 1px 1fr 1px 1fr;
    gap: 0; padding: 0 3rem;
  }
  .about-item {
    padding: 3rem 2.5rem;
    text-align: center;
  }
  .about-item-num {
    font-family: 'Playfair Display', serif;
    font-size: 2.8rem;
    font-weight: 700;
    color: var(--gold);
    line-height: 1;
    margin-bottom: 0.5rem;
  }
  .about-item-label {
    font-size: 0.65rem; font-weight: 600; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--text-muted);
  }
  .about-divider { background: var(--border); width: 1px; }

  /* MENU */
  .menu-section { background: var(--black-soft); }
  .menu-tabs {
    display: flex; gap: 0; margin-bottom: 3rem;
    border-bottom: 0.5px solid var(--border);
  }
  .menu-tab {
    font-size: 0.65rem; font-weight: 600; letter-spacing: 0.2em;
    text-transform: uppercase;
    background: none; border: none; cursor: pointer;
    color: var(--text-muted);
    padding: 1rem 2rem;
    position: relative;
    transition: color 0.2s;
    min-height: 44px;
    display: flex;
    align-items: center;
  }
  .menu-tab.active { color: var(--gold); }
  .menu-tab.active::after {
    content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
    height: 1px; background: var(--gold);
  }
  .menu-tab:hover:not(.active) { color: var(--text); }
  .menu-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 0;
  }
  .menu-item {
    display: flex; justify-content: space-between; align-items: baseline;
    padding: 1.2rem 0;
    border-bottom: 0.5px solid rgba(201,168,76,0.1);
    gap: 1rem;
  }
  .menu-item:last-child { border-bottom: none; }
  .menu-item-info { flex: 1; }
  .menu-item-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem; font-weight: 600;
    color: var(--text);
    margin-bottom: 0.2rem;
  }
  .menu-item-desc {
    font-size: 0.7rem; color: var(--text-muted);
    font-weight: 400; letter-spacing: 0.03em;
  }
  .menu-item-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem; font-weight: 600;
    color: var(--gold);
    white-space: nowrap;
    flex-shrink: 0;
  }
  .menu-badge {
    font-size: 0.55rem; font-weight: 700; letter-spacing: 0.15em;
    text-transform: uppercase;
    background: rgba(201,168,76,0.12);
    color: var(--gold);
    border: 0.5px solid rgba(201,168,76,0.3);
    padding: 3px 8px;
    margin-left: 8px;
    vertical-align: middle;
  }
  .menu-col { padding: 0 2rem; }
  .menu-col:first-child { border-right: 0.5px solid var(--border); }

  /* HAPPY HOUR */
  .happy-section { background: var(--surface); }
  .happy-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center;
  }
  .happy-card {
    background: var(--surface2);
    border: 0.5px solid var(--border);
    padding: 2.5rem;
    position: relative;
    overflow: hidden;
  }
  .happy-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }
  .happy-time {
    font-family: 'Playfair Display', serif;
    font-size: 2.5rem; font-weight: 700;
    color: var(--gold);
    margin-bottom: 0.5rem;
  }
  .happy-desc {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.2rem; color: var(--text-muted);
    font-weight: 300; letter-spacing: 0.04em;
  }
  .cocktail-list {
    list-style: none; margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem;
  }
  .cocktail-item {
    display: flex; justify-content: space-between; align-items: center;
    border-bottom: 0.5px solid rgba(201,168,76,0.12);
    padding-bottom: 1rem;
  }
  .cocktail-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.05rem; font-weight: 600; color: var(--text);
  }
  .cocktail-price { font-size: 0.85rem; color: var(--gold); font-weight: 600; }

  /* HOURS */
  .hours-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start;
  }
  .hours-table { width: 100%; }
  .hours-row {
    display: flex; justify-content: space-between;
    padding: 0.9rem 0;
    border-bottom: 0.5px solid rgba(201,168,76,0.1);
    font-size: 0.85rem;
  }
  .hours-day { color: var(--text-muted); font-weight: 500; letter-spacing: 0.04em; }
  .hours-time { color: var(--text); font-weight: 600; }
  .hours-time.closed { color: var(--text-muted); font-style: italic; }
  .hours-time.late { color: var(--gold); }
  .map-frame {
    width: 100%; height: 340px;
    border: 0.5px solid var(--border);
    filter: grayscale(100%) brightness(0.5) sepia(0.3);
    transition: filter 0.3s;
  }
  .map-frame:hover { filter: grayscale(80%) brightness(0.6) sepia(0.2); }
  .contact-info { margin-top: 2rem; display: flex; flex-direction: column; gap: 0.8rem; }
  .contact-row {
    display: flex; align-items: center; gap: 1rem;
    font-size: 0.8rem; color: var(--text-muted);
  }
  .contact-icon { color: var(--gold); font-size: 1rem; width: 18px; }

  /* REVIEWS */
  .reviews-section { background: var(--black-soft); }
  .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .review-card {
    background: var(--surface2);
    border: 0.5px solid var(--border);
    padding: 2rem;
    position: relative;
    transition: transform 0.2s, border-color 0.2s;
  }
  .review-card:hover { transform: translateY(-4px); border-color: rgba(201,168,76,0.4); }
  .review-stars { color: var(--gold); font-size: 0.8rem; margin-bottom: 1rem; letter-spacing: 0.1em; }
  .review-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.05rem; font-weight: 400; line-height: 1.7;
    color: var(--text-muted); font-style: italic;
    margin-bottom: 1.5rem;
  }
  .review-author { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); }
  .review-source { font-size: 0.65rem; color: var(--text-muted); margin-top: 2px; }
  .review-quote {
    position: absolute; top: 1.5rem; right: 1.5rem;
    font-family: 'Playfair Display', serif;
    font-size: 4rem; line-height: 1;
    color: rgba(201,168,76,0.1);
    font-weight: 700;
  }

  /* FOOTER */
  footer {
    background: var(--surface);
    border-top: 0.5px solid var(--border);
    padding: 3rem 0;
  }
  .footer-inner {
    display: flex; justify-content: space-between; align-items: center;
  }
  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem; font-weight: 700; letter-spacing: 0.12em;
    color: var(--gold);
  }
  .footer-sub {
    font-size: 0.65rem; color: var(--text-muted);
    letter-spacing: 0.1em; margin-top: 4px;
  }
  .footer-copy { font-size: 0.65rem; color: var(--text-muted); letter-spacing: 0.08em; }

  /* FLOATING CALL */
  .float-call {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 200;
    background: var(--gold);
    color: var(--black);
    border: none;
    width: 56px; height: 56px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.3rem;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 24px rgba(201,168,76,0.35);
    transition: all 0.2s;
    text-decoration: none;
    -webkit-appearance: none;
    appearance: none;
    padding: 0;
    min-height: 56px;
    min-width: 56px;
  }
  .float-call:hover { transform: scale(1.1); background: var(--gold-light); }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }

  /* TABLET & SMALL DESKTOP */
  @media (max-width: 1024px) {
    section { padding: 4rem 0; }
    .nav { padding: 0 2rem; height: 64px; }
    .nav-links { gap: 1.5rem; }
    .container { padding: 0 2rem; }
    .hero-content { padding: 1.5rem; max-width: 800px; }
    .hero-title { font-size: clamp(3rem, 8vw, 6rem); }
    .hero-meta { flex-wrap: wrap; gap: 1.5rem; }
    .about-strip .container { grid-template-columns: 1fr 1px 1fr 1px 1fr; }
    .menu-grid { grid-template-columns: 1fr 1fr; }
    .happy-grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .hours-grid { grid-template-columns: 1fr 1fr; gap: 3rem; }
    .reviews-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
    .hero-glow { width: 500px; height: 500px; }
  }

  /* MOBILE - TABLET */
  @media (max-width: 768px) {
    :root { font-size: 16px; }
    section { padding: 3rem 0; }
    
    .nav { 
      padding: 0 1.5rem; 
      height: 60px;
    }
    .nav-logo { font-size: 1.3rem; letter-spacing: 0.1em; }
    .nav-links { display: none; }
    .nav-cta { padding: 8px 16px; font-size: 0.6rem; }
    
    .container { padding: 0 1.5rem; }
    .hero { min-height: 90vh; }
    .hero-content { padding: 1rem; }
    .hero-eyebrow { font-size: 0.6rem; margin-bottom: 1rem; }
    .hero-title { 
      font-size: clamp(2.5rem, 7vw, 4rem);
      line-height: 0.95;
    }
    .hero-subtitle { font-size: 1rem; margin-top: 1rem; }
    .hero-divider { width: 50px; margin: 1.5rem auto; }
    .hero-meta { 
      gap: 1.5rem; 
      font-size: 0.6rem;
      flex-direction: column;
    }
    .hero-actions { gap: 0.75rem; margin-top: 1.5rem; }
    .btn-primary, .btn-outline { 
      padding: 12px 24px; 
      font-size: 0.6rem;
    }
    .hero-scroll { 
      bottom: 1.5rem; 
      font-size: 0.55rem;
    }
    .scroll-line { height: 30px; }
    
    .section-title { font-size: clamp(1.8rem, 5vw, 2.5rem); }
    .section-label { font-size: 0.55rem; }
    .gold-line { margin-bottom: 1.5rem; }
    
    .about-strip .container { 
      grid-template-columns: 1fr; 
      padding: 0 1.5rem;
      gap: 0.5rem;
    }
    .about-divider { display: none; }
    .about-item { padding: 2rem 1.5rem; }
    .about-item-num { font-size: 2rem; }
    .about-item-label { font-size: 0.6rem; }
    
    .menu-tabs { gap: 0; margin-bottom: 1.5rem; }
    .menu-tab { padding: 0.8rem 1rem; font-size: 0.6rem; }
    .menu-grid { grid-template-columns: 1fr; gap: 0; }
    .menu-col { padding: 0 1rem; }
    .menu-col:first-child { border-right: none; border-bottom: 0.5px solid var(--border); }
    .menu-item { padding: 1rem 0; gap: 0.75rem; }
    .menu-item-name { font-size: 1rem; }
    .menu-item-desc { font-size: 0.65rem; }
    .menu-item-price { font-size: 0.95rem; }
    .menu-badge { font-size: 0.5rem; padding: 2px 6px; }
    
    .happy-grid { grid-template-columns: 1fr; gap: 1.5rem; }
    .happy-card { padding: 2rem; }
    .happy-time { font-size: 2rem; }
    .happy-desc { font-size: 1rem; }
    .cocktail-item { padding-bottom: 0.8rem; }
    .cocktail-name { font-size: 1rem; }
    .cocktail-price { font-size: 0.8rem; }
    
    .hours-grid { grid-template-columns: 1fr; gap: 2rem; }
    .hours-row { padding: 0.7rem 0; font-size: 0.8rem; }
    .hours-day { font-size: 0.8rem; }
    .map-frame { height: 280px; }
    .contact-info { margin-top: 1.5rem; gap: 0.6rem; }
    .contact-row { font-size: 0.75rem; gap: 0.8rem; }
    .contact-icon { font-size: 0.9rem; width: 16px; }
    
    .reviews-grid { grid-template-columns: 1fr; gap: 1rem; }
    .review-card { padding: 1.5rem; }
    .review-stars { font-size: 0.75rem; margin-bottom: 0.8rem; }
    .review-text { font-size: 0.95rem; margin-bottom: 1rem; line-height: 1.6; }
    .review-author { font-size: 0.65rem; }
    .review-source { font-size: 0.6rem; }
    .review-quote { font-size: 3rem; top: 1rem; right: 1rem; }
    
    .footer-inner { 
      flex-direction: column; 
      gap: 1rem; 
      text-align: center;
      padding: 0 1.5rem;
    }
    .footer-logo { font-size: 1.2rem; }
    .footer-copy { font-size: 0.6rem; }
    
    .float-call { 
      bottom: 1.5rem; 
      right: 1.5rem; 
      width: 52px; 
      height: 52px;
      font-size: 1.2rem;
    }
    
    .hero-glow { 
      width: 400px; 
      height: 400px;
    }
  }

  /* MOBILE - SMALL PHONE */
  @media (max-width: 480px) {
    :root { font-size: 14px; }
    section { padding: 2rem 0; }
    
    .nav { 
      padding: 0 1rem; 
      height: 56px;
    }
    .nav-logo { font-size: 1.1rem; letter-spacing: 0.08em; }
    .nav-cta { 
      padding: 6px 12px; 
      font-size: 0.55rem;
      white-space: nowrap;
    }
    
    .container { padding: 0 1rem; }
    .hero { min-height: 85vh; }
    .hero-content { padding: 0.75rem; }
    .hero-eyebrow { font-size: 0.55rem; margin-bottom: 0.8rem; }
    .hero-title { 
      font-size: clamp(1.8rem, 6vw, 3rem);
      line-height: 1;
      margin-bottom: 0.5rem;
    }
    .hero-subtitle { 
      font-size: 0.85rem; 
      margin-top: 0.8rem;
      letter-spacing: 0.05em;
    }
    .hero-divider { width: 40px; margin: 1rem auto; }
    .hero-meta { 
      gap: 1rem; 
      font-size: 0.55rem;
      flex-direction: column;
    }
    .hero-actions { 
      gap: 0.5rem; 
      margin-top: 1rem;
      flex-wrap: wrap;
      justify-content: center;
    }
    .btn-primary, .btn-outline { 
      padding: 10px 16px; 
      font-size: 0.55rem;
      flex: 0 1 auto;
    }
    .hero-scroll { 
      bottom: 1rem; 
      font-size: 0.5rem;
      gap: 4px;
    }
    .scroll-line { height: 24px; }
    
    .section-title { 
      font-size: clamp(1.4rem, 5vw, 2rem);
      margin-bottom: 1rem;
    }
    .section-label { font-size: 0.5rem; margin-bottom: 0.8rem; }
    .gold-line { width: 40px; margin-bottom: 1rem; }
    
    .about-strip .container { 
      padding: 0 1rem;
    }
    .about-item { padding: 1.5rem 1rem; }
    .about-item-num { font-size: 1.6rem; margin-bottom: 0.3rem; }
    .about-item-label { font-size: 0.55rem; }
    
    .menu-tabs { margin-bottom: 1rem; }
    .menu-tab { 
      padding: 0.6rem 0.8rem; 
      font-size: 0.55rem;
    }
    .menu-col { padding: 0 0.8rem; }
    .menu-item { padding: 0.8rem 0; }
    .menu-item-name { font-size: 0.9rem; margin-bottom: 0.15rem; }
    .menu-item-desc { font-size: 0.6rem; }
    .menu-item-price { font-size: 0.85rem; }
    .menu-badge { font-size: 0.48rem; padding: 2px 4px; }
    
    .happy-grid { gap: 1rem; }
    .happy-card { 
      padding: 1.5rem; 
      border-radius: 4px;
    }
    .happy-time { 
      font-size: 1.6rem;
      margin-bottom: 0.3rem;
    }
    .happy-desc { font-size: 0.9rem; }
    .cocktail-list { margin-top: 1rem; gap: 0.8rem; }
    .cocktail-item { padding-bottom: 0.6rem; }
    .cocktail-name { font-size: 0.9rem; }
    .cocktail-price { font-size: 0.75rem; }
    
    .hours-grid { gap: 1.5rem; }
    .hours-row { 
      padding: 0.6rem 0; 
      font-size: 0.75rem;
    }
    .hours-table { width: 100%; }
    .map-frame { height: 240px; }
    .contact-info { margin-top: 1rem; gap: 0.5rem; }
    .contact-row { 
      font-size: 0.7rem; 
      gap: 0.6rem;
    }
    .contact-icon { width: 14px; }
    
    .reviews-grid { gap: 0.8rem; }
    .review-card { 
      padding: 1.2rem; 
      position: relative;
    }
    .review-stars { font-size: 0.7rem; margin-bottom: 0.6rem; }
    .review-text { 
      font-size: 0.85rem; 
      margin-bottom: 0.8rem; 
      line-height: 1.5;
    }
    .review-author { font-size: 0.6rem; }
    .review-source { font-size: 0.55rem; }
    .review-quote { 
      font-size: 2.5rem; 
      top: 0.75rem; 
      right: 0.75rem;
    }
    
    .footer-inner { 
      gap: 0.8rem;
      padding: 0 1rem;
    }
    .footer-logo { font-size: 1rem; }
    .footer-sub { font-size: 0.55rem; }
    .footer-copy { font-size: 0.55rem; }
    
    .float-call { 
      bottom: 1rem; 
      right: 1rem; 
      width: 48px; 
      height: 48px;
      font-size: 1.1rem;
      box-shadow: 0 2px 12px rgba(201,168,76,0.35);
    }
    
    .hero-glow { 
      width: 300px; 
      height: 300px;
    }
  }

  /* MOBILE - EXTRA SMALL PHONE */
  @media (max-width: 360px) {
    :root { font-size: 13px; }
    
    .nav { 
      padding: 0 0.75rem; 
      height: 52px;
    }
    .nav-logo { font-size: 1rem; }
    .nav-cta { 
      padding: 5px 10px; 
      font-size: 0.5rem;
    }
    
    .container { padding: 0 0.75rem; }
    .hero-title { 
      font-size: clamp(1.6rem, 5vw, 2.5rem);
    }
    .hero-subtitle { font-size: 0.8rem; }
    
    .section-title { font-size: clamp(1.2rem, 5vw, 1.8rem); }
    
    .about-item { padding: 1.2rem 0.8rem; }
    .about-item-num { font-size: 1.4rem; }
    
    .menu-tab { padding: 0.5rem 0.6rem; font-size: 0.5rem; }
    .menu-item-name { font-size: 0.85rem; }
    .menu-item-price { font-size: 0.8rem; }
    
    .happy-time { font-size: 1.4rem; }
    .cocktail-name { font-size: 0.85rem; }
    
    .map-frame { height: 200px; }
    
    .review-card { padding: 1rem; }
    .review-quote { font-size: 2rem; }
    
    .float-call { 
      width: 44px; 
      height: 44px;
      font-size: 1rem;
      bottom: 0.75rem;
      right: 0.75rem;
    }
    
    .hero-glow { 
      width: 250px; 
      height: 250px;
    }
  }
`;

const menuData = {
  appetizers: [
    { name: "Loaded Nachos", desc: "Beef or Chicken", price: "$15.45", badge: "Fan Favorite" },
    { name: "Fried Calamari", desc: "Crispy, golden brown", price: "$15.95" },
    { name: "Mac N' Cheese Bites", desc: "Fried, creamy center", price: "$12.95" },
    { name: "Appetizer Sampler", desc: "Wings, mozz sticks, tostones, cheese bites", price: "$25.00", badge: "Best Value" },
    { name: "Tostones Sliders", desc: "Latin twist on a classic", price: "Market" },
  ],
  mains: [
    { name: "Penne Vodka", desc: "Classic Italian comfort", price: "$16.95", badge: "Chef's Pick" },
    { name: "Fettuccine Alfredo", desc: "Rich, creamy house sauce", price: "$16.95" },
    { name: "Chicken Parmigiano", desc: "House-made marinara, melted mozzarella", price: "$19.95" },
    { name: "Steak of the Day", desc: "Ask your server", price: "$28.95" },
    { name: "Atlantic Salmon", desc: "Pan-seared, daily preparation", price: "$25.95" },
    { name: "Classic Cheeseburger", desc: "Half-pound, served with fries", price: "$19.95" },
  ],
  sides: [
    { name: "French Fries", price: "$5.95" },
    { name: "Rice and Beans", desc: "Latin-style preparation", price: "$9.95" },
    { name: "Chocolate Lava Cake", price: "$9.00" },
    { name: "New York Cheesecake", price: "$9.00" },
    { name: "Churros", desc: "Cinnamon sugar, dipping sauce", price: "$9.00" },
  ],
  drinks: [
    { name: "Spicy Margarita", desc: "Signature cocktail", price: "Ask bar", badge: "House Specialty" },
    { name: "Frozen Margarita", desc: "Tropical blend", price: "$14.00" },
    { name: "Wine by the Glass", desc: "Red, white & rosé selection", price: "Varies" },
    { name: "Local Craft Beers", desc: "Rotating selection on tap", price: "Varies" },
  ],
};

const tabs = [
  { key: "appetizers", label: "Starters" },
  { key: "mains", label: "Entrées" },
  { key: "sides", label: "Sides & Desserts" },
  { key: "drinks", label: "Drinks" },
];

const reviews = [
  {
    text: "Hidden gem in the Bronx. The Penne Vodka is incredible and Denise behind the bar makes every visit feel like home. The DJ keeps the energy perfect all night.",
    author: "Marcus T.",
    source: "Google Reviews ★★★★★",
  },
  {
    text: "The vibe here is unmatched. It's classy but not pretentious — real Bronx energy. Those loaded nachos are a must-order. Happy hour is absolutely worth it.",
    author: "Jasmine R.",
    source: "Yelp ★★★★★",
  },
  {
    text: "Best kept secret on Bruckner. The Italian-Latin fusion menu is surprisingly good and the cocktails are on point. Feels like your favorite neighborhood spot the moment you walk in.",
    author: "David M.",
    source: "Google Reviews ★★★★★",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("mains");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = menuData[activeTab] || [];
  const half = Math.ceil(items.length / 2);
  const col1 = items.slice(0, half);
  const col2 = items.slice(half);

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#hero" className="nav-logo">THE BLVD</a>
        <ul className="nav-links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#happy-hour">Happy Hour</a></li>
          <li><a href="#hours">Hours</a></li>
          <li><a href="#reviews">Reviews</a></li>
        </ul>
        <a href="tel:+13472936161" className="nav-cta">Reserve a Table</a>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-bg" />
        <div className="hero-grain" />
        <div className="hero-lines" />
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="hero-eyebrow">Schuylerville, The Bronx · Est. 2024</p>
          <h1 className="hero-title serif">The<br /><em>BLVD</em></h1>
          <p className="hero-subtitle cormorant">Bar & Grill · Italian-Latin Fusion · Live DJ Nightly</p>
          <div className="hero-divider" />
          <div className="hero-meta">
            <div>2918 Bruckner Blvd<span> · </span>Bronx, NY</div>
            <div><span>$20–$30</span> per person</div>
            <div>Open <span>Wed – Sun</span></div>
          </div>
          <div className="hero-actions">
            <a href="tel:+13472936161" className="btn-primary">
              📞 Call Now
            </a>
            <a href="#menu" className="btn-outline">
              View Menu
            </a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line" />
          scroll
        </div>
      </section>

      {/* ABOUT STRIP */}
      <div className="about-strip">
        <div className="container">
          <div className="about-item">
            <div className="about-item-num serif">7+</div>
            <div className="about-item-label">Years Serving The Bronx</div>
          </div>
          <div className="about-divider" />
          <div className="about-item">
            <div className="about-item-num serif">4.5★</div>
            <div className="about-item-label">Google Rating</div>
          </div>
          <div className="about-divider" />
          <div className="about-item">
            <div className="about-item-num serif">DJ</div>
            <div className="about-item-label">Live Sets Every Night</div>
          </div>
        </div>
      </div>

      {/* MENU */}
      <section id="menu" className="menu-section">
        <div className="container">
          <p className="section-label">Curated Selection</p>
          <h2 className="section-title serif">Our <em>Menu</em></h2>
          <div className="gold-line" />
          <div className="menu-tabs">
            {tabs.map(t => (
              <button
                key={t.key}
                className={`menu-tab ${activeTab === t.key ? "active" : ""}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            <div className="menu-col">
              {col1.map((item, i) => (
                <div key={i} className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name cormorant">
                      {item.name}
                      {item.badge && <span className="menu-badge">{item.badge}</span>}
                    </div>
                    {item.desc && <div className="menu-item-desc">{item.desc}</div>}
                  </div>
                  <div className="menu-item-price cormorant">{item.price}</div>
                </div>
              ))}
            </div>
            <div className="menu-col">
              {col2.map((item, i) => (
                <div key={i} className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name cormorant">
                      {item.name}
                      {item.badge && <span className="menu-badge">{item.badge}</span>}
                    </div>
                    {item.desc && <div className="menu-item-desc">{item.desc}</div>}
                  </div>
                  <div className="menu-item-price cormorant">{item.price}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a
              href="tel:+13472936161"
              className="btn-primary"
              style={{ display: "inline-flex" }}
            >
              Order Now · Pickup &amp; Delivery
            </a>
          </div>
        </div>
      </section>

      {/* HAPPY HOUR */}
      <section id="happy-hour" className="happy-section">
        <div className="container">
          <div className="happy-grid">
            <div>
              <p className="section-label">Daily Special</p>
              <h2 className="section-title serif">Happy <em>Hour</em></h2>
              <div className="gold-line" />
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", maxWidth: "420px" }}>
                Every day from open until 7 PM, join us for discounted drinks, great music, and the best atmosphere in the Bronx. The perfect way to start your evening.
              </p>
            </div>
            <div>
              <div className="happy-card">
                <div className="happy-time serif">5:00 – 7:00 PM</div>
                <div className="happy-desc cormorant">Daily Happy Hour · All Week</div>
                <ul className="cocktail-list">
                  <li className="cocktail-item">
                    <span className="cocktail-name cormorant">Spicy Margarita <span style={{ fontSize: "0.7rem", color: "var(--gold)", marginLeft: 6 }}>SIGNATURE</span></span>
                    <span className="cocktail-price">Discounted</span>
                  </li>
                  <li className="cocktail-item">
                    <span className="cocktail-name cormorant">Frozen Margarita</span>
                    <span className="cocktail-price">$14.00</span>
                  </li>
                  <li className="cocktail-item">
                    <span className="cocktail-name cormorant">Wine by the Glass</span>
                    <span className="cocktail-price">Happy Hour Price</span>
                  </li>
                  <li className="cocktail-item" style={{ borderBottom: "none" }}>
                    <span className="cocktail-name cormorant">Local Draft Beer</span>
                    <span className="cocktail-price">Happy Hour Price</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOURS & LOCATION */}
      <section id="hours">
        <div className="container">
          <p className="section-label">Find Us</p>
          <h2 className="section-title serif">Hours &amp; <em>Location</em></h2>
          <div className="gold-line" />
          <div className="hours-grid">
            <div>
              <div className="hours-table">
                {[
                  ["Monday", "Closed", "closed"],
                  ["Tuesday", "Closed", "closed"],
                  ["Wednesday", "12:00 PM – 11:00 PM", ""],
                  ["Thursday", "5:00 PM – 2:00 AM", "late"],
                  ["Friday", "5:00 PM – 3:00 AM", "late"],
                  ["Saturday", "5:00 PM – 3:00 AM", "late"],
                  ["Sunday", "1:00 PM – 12:00 AM", ""],
                ].map(([day, time, cls]) => (
                  <div key={day} className="hours-row">
                    <span className="hours-day">{day}</span>
                    <span className={`hours-time ${cls}`}>{time}</span>
                  </div>
                ))}
              </div>
              <div className="contact-info">
                <div className="contact-row">
                  <span className="contact-icon">📍</span>
                  <span>2918 Bruckner Blvd, Bronx, NY 10465</span>
                </div>
                <div className="contact-row">
                  <span className="contact-icon">📞</span>
                  <a href="tel:+13472936161" style={{ color: "var(--gold)", textDecoration: "none", fontWeight: 600 }}>
                    (347) 293-6161
                  </a>
                </div>
                <div className="contact-row">
                  <span className="contact-icon">🛵</span>
                  <span>Dine-in · Curbside Pickup · No-contact Delivery</span>
                </div>
              </div>
              <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
                <a href="tel:+13472936161" className="btn-primary" style={{ display: "inline-flex", fontSize: "0.6rem" }}>
                  Call Now
                </a>
                <a
                  href="https://www.google.com/maps/place/2918+Bruckner+Blvd,+Bronx,+NY+10465"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ display: "inline-flex", fontSize: "0.6rem" }}
                >
                  Get Directions
                </a>
              </div>
            </div>
            <div>
              <iframe
                className="map-frame"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3015.4873099148746!2d-73.82774102401026!3d40.82965997136568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f5b0e9a8c2c7%3A0x1234567890abcdef!2s2918%20Bruckner%20Blvd%2C%20Bronx%2C%20NY%2010465!5e0!3m2!1sen!2sus!4v1716000000000!5m2!1sen!2sus"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The BLVD Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="reviews-section">
        <div className="container">
          <p className="section-label">What They're Saying</p>
          <h2 className="section-title serif">Guest <em>Reviews</em></h2>
          <div className="gold-line" />
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-quote serif">"</div>
                <div className="review-stars">★★★★★</div>
                <p className="review-text cormorant">"{r.text}"</p>
                <div className="review-author">{r.author}</div>
                <div className="review-source">{r.source}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "var(--text-muted)", fontStyle: "italic", marginBottom: "1.5rem" }}>
              Come experience it for yourself.
            </p>
            <a href="tel:+13472936161" className="btn-primary" style={{ display: "inline-flex" }}>
              Make a Reservation
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div>
              <div className="footer-logo serif">THE BLVD</div>
              <div className="footer-sub">2918 Bruckner Blvd · Bronx, NY 10465</div>
            </div>
            <div className="footer-copy">
              © {new Date().getFullYear()} The BLVD. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING CALL BUTTON */}
      <a href="tel:+13472936161" className="float-call" title="Call The BLVD">
        📞
      </a>
    </>
  );
}
