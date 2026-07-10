const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

// Configure marked to handle tables and lists correctly
marked.setOptions({
  gfm: true,
  breaks: true,
  headerIds: true,
  mangle: false
});

const folderPath = 'C:\\Users\\Lenovo v15\\.gemini\\antigravity\\scratch\\fia-study-guide';

const files = [
  { id: 'gk', name: 'General Knowledge & Current Affairs (30 MCQs)', file: 'section1_gk.md', icon: '🌍', color: 'blue' },
  { id: 'english', name: 'English Language & Grammar (20 MCQs)', file: 'section2_english.md', icon: '📝', color: 'green' },
  { id: 'math-pak-islam', name: 'Math, Pak Studies & Islamiat (45 MCQs)', file: 'section3_math_pak_islam.md', icon: '📐', color: 'purple' },
  { id: 'computer', name: 'Computer Knowledge (10 MCQs)', file: 'section4_computer.md', icon: '💻', color: 'orange' },
  { id: 'iq', name: 'Analytical Reasoning & IQ (15 MCQs)', file: 'section5_iq.md', icon: '🧠', color: 'teal' }
];

let htmlContent = '';

// Load each markdown file and convert to HTML
files.forEach((section) => {
  const filePath = path.join(folderPath, section.file);
  console.log(`Reading ${filePath}...`);
  if (fs.existsSync(filePath)) {
    const markdown = fs.readFileSync(filePath, 'utf-8');
    const html = marked.parse(markdown);
    htmlContent += `
      <section id="section-${section.id}" class="content-section" data-color="${section.color}">
        <div class="section-header-banner">
          <div class="section-icon">${section.icon}</div>
          <h2>${section.name}</h2>
        </div>
        <div class="section-body">
          ${html}
        </div>
      </section>
    `;
  } else {
    console.error(`File not found: ${filePath}`);
  }
});

// Construct the full HTML template
const template = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FIA Assistant Test - 100% Score Study Guide</title>
  
  <!-- Inter & Outfit Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
  
  <style>
    /* DESIGN SYSTEM */
    :root {
      --font-main: 'Inter', sans-serif;
      --font-heading: 'Outfit', sans-serif;
      
      /* Dark Theme Colors */
      --bg-main: #0b0f19;
      --bg-card: #151d30;
      --bg-sidebar: #0f1424;
      --border-color: #1e2942;
      --text-main: #e2e8f0;
      --text-muted: #94a3b8;
      
      /* Subject Accent Colors */
      --color-blue: #38bdf8;
      --color-green: #34d399;
      --color-purple: #a78bfa;
      --color-orange: #fb923c;
      --color-teal: #2dd4bf;
      
      --accent: var(--color-blue);
      --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    body.light-mode {
      --bg-main: #f8fafc;
      --bg-card: #ffffff;
      --bg-sidebar: #f1f5f9;
      --border-color: #e2e8f0;
      --text-main: #0f172a;
      --text-muted: #64748b;
    }
    
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    
    body {
      font-family: var(--font-main);
      background-color: var(--bg-main);
      color: var(--text-main);
      line-height: 1.6;
      display: flex;
      height: 100vh;
      overflow: hidden;
      transition: background-color 0.3s ease, color 0.3s ease;
    }
    
    /* SIDEBAR NAVIGATION */
    aside {
      width: 320px;
      background-color: var(--bg-sidebar);
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      height: 100%;
      flex-shrink: 0;
      z-index: 10;
      transition: var(--transition);
    }
    
    .sidebar-header {
      padding: 24px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .logo-container {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .logo-badge {
      background: linear-gradient(135deg, #38bdf8, #a78bfa);
      color: #0b0f19;
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.2rem;
      padding: 6px 12px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(56, 189, 248, 0.2);
    }
    
    .logo-text {
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 1.25rem;
      background: linear-gradient(to right, #38bdf8, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .logo-subtitle {
      font-size: 0.85rem;
      color: var(--text-muted);
      font-weight: 500;
    }
    
    .sidebar-nav {
      flex: 1;
      overflow-y: auto;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 8px;
      cursor: pointer;
      text-decoration: none;
      color: var(--text-muted);
      font-weight: 500;
      font-size: 0.9rem;
      border: 1px solid transparent;
      transition: var(--transition);
    }
    
    .nav-item:hover {
      background-color: rgba(255, 255, 255, 0.03);
      color: var(--text-main);
    }
    
    body.light-mode .nav-item:hover {
      background-color: rgba(0, 0, 0, 0.02);
    }
    
    .nav-item.active {
      color: var(--text-main);
      background-color: var(--bg-card);
      border-color: var(--border-color);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .nav-icon {
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      background-color: rgba(255, 255, 255, 0.05);
    }
    
    body.light-mode .nav-icon {
      background-color: rgba(0, 0, 0, 0.05);
    }
    
    .nav-item.active[data-color="blue"] { border-left: 4px solid var(--color-blue); }
    .nav-item.active[data-color="green"] { border-left: 4px solid var(--color-green); }
    .nav-item.active[data-color="purple"] { border-left: 4px solid var(--color-purple); }
    .nav-item.active[data-color="orange"] { border-left: 4px solid var(--color-orange); }
    .nav-item.active[data-color="teal"] { border-left: 4px solid var(--color-teal); }
    
    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    /* APP CONTROLS */
    .controls {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 8px;
      font-family: var(--font-main);
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--border-color);
      background-color: var(--bg-card);
      color: var(--text-main);
      transition: var(--transition);
      width: 100%;
    }
    
    .btn:hover {
      background-color: rgba(255, 255, 255, 0.05);
      border-color: var(--text-muted);
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #38bdf8, #a78bfa);
      color: #0b0f19;
      border: none;
    }
    
    .btn-primary:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
    
    /* MAIN CONTENT WRAPPER */
    main {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
      position: relative;
    }
    
    header {
      height: 70px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      background-color: rgba(15, 20, 36, 0.4);
      backdrop-filter: blur(12px);
      z-index: 5;
    }
    
    body.light-mode header {
      background-color: rgba(255, 255, 255, 0.7);
    }
    
    .header-title {
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .header-actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .mode-badge {
      background-color: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border-color);
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .toggle-switch {
      position: relative;
      display: inline-block;
      width: 50px;
      height: 24px;
    }
    
    .toggle-switch input {
      opacity: 0;
      width: 0;
      height: 0;
    }
    
    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #334155;
      transition: .4s;
      border-radius: 24px;
    }
    
    .slider:before {
      position: absolute;
      content: "";
      height: 18px;
      width: 18px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: .4s;
      border-radius: 50%;
    }
    
    input:checked + .slider {
      background-color: #38bdf8;
    }
    
    input:checked + .slider:before {
      transform: translateX(26px);
    }
    
    /* CONTENT WINDOW */
    .content-window {
      flex: 1;
      overflow-y: auto;
      padding: 40px;
      scroll-behavior: smooth;
    }
    
    .content-section {
      position: absolute;
      visibility: hidden;
      opacity: 0;
      height: 0;
      overflow: hidden;
    }
    
    .content-section.active {
      position: relative;
      visibility: visible;
      opacity: 1;
      height: auto;
      overflow: visible;
      animation: fadeIn 0.4s ease-in-out;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .section-header-banner {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 32px;
      padding: 24px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.00) 100%);
      border: 1px solid var(--border-color);
    }
    
    .section-icon {
      font-size: 2rem;
      width: 60px;
      height: 60px;
      border-radius: 12px;
      background-color: rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
    }
    
    .section-header-banner h2 {
      font-family: var(--font-heading);
      font-size: 1.8rem;
      font-weight: 700;
    }
    
    /* MARKDOWN STYLING */
    .section-body {
      max-width: 900px;
      margin: 0 auto;
      font-size: 1.05rem;
      color: var(--text-main);
    }
    
    .section-body h1 {
      font-family: var(--font-heading);
      font-size: 1.8rem;
      margin-top: 40px;
      margin-bottom: 20px;
      padding-bottom: 8px;
      border-bottom: 2px solid var(--border-color);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .section-body h2 {
      font-family: var(--font-heading);
      font-size: 1.4rem;
      margin-top: 30px;
      margin-bottom: 16px;
      color: var(--accent);
    }
    
    .section-body h3 {
      font-family: var(--font-heading);
      font-size: 1.15rem;
      margin-top: 24px;
      margin-bottom: 12px;
      color: var(--text-main);
    }
    
    .section-body p {
      margin-bottom: 16px;
      color: var(--text-main);
    }
    
    .section-body ul, .section-body ol {
      margin-bottom: 20px;
      padding-left: 24px;
    }
    
    .section-body li {
      margin-bottom: 8px;
    }
    
    .section-body strong {
      color: #fff;
    }
    
    body.light-mode .section-body strong {
      color: #000;
    }
    
    /* TABLES STYLING */
    .section-body table {
      width: 100%;
      border-collapse: collapse;
      margin: 24px 0;
      font-size: 0.95rem;
      background-color: rgba(255, 255, 255, 0.01);
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--border-color);
    }
    
    .section-body th, .section-body td {
      padding: 12px 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }
    
    .section-body th {
      background-color: rgba(255, 255, 255, 0.03);
      font-family: var(--font-heading);
      font-weight: 600;
      color: var(--accent);
    }
    
    body.light-mode .section-body th {
      background-color: rgba(0, 0, 0, 0.03);
    }
    
    .section-body tr:hover {
      background-color: rgba(255, 255, 255, 0.015);
    }
    
    body.light-mode .section-body tr:hover {
      background-color: rgba(0, 0, 0, 0.01);
    }
    
    /* BLOCKQUOTES & ALERTS */
    .section-body blockquote {
      padding: 16px 20px;
      margin: 24px 0;
      background-color: rgba(56, 189, 248, 0.05);
      border-left: 4px solid var(--color-blue);
      border-radius: 0 8px 8px 0;
      color: var(--text-main);
    }
    
    /* CODE BLOCKS */
    .section-body pre {
      background-color: #060913;
      padding: 18px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 20px 0;
      border: 1px solid var(--border-color);
    }
    
    .section-body code {
      font-family: 'Courier New', Courier, monospace;
      font-size: 0.9rem;
      background-color: rgba(255, 255, 255, 0.05);
      padding: 2px 6px;
      border-radius: 4px;
    }
    
    .section-body pre code {
      background-color: transparent;
      padding: 0;
      border-radius: 0;
      color: #38bdf8;
    }
    
    /* INTERACTIVE QUIZ CARDS */
    .quiz-card {
      background-color: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 24px;
      margin: 24px 0;
      transition: var(--transition);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      position: relative;
    }
    
    .quiz-card:hover {
      border-color: rgba(255, 255, 255, 0.1);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }
    
    .quiz-question {
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 16px;
      display: flex;
      gap: 10px;
    }
    
    .quiz-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 16px;
    }
    
    .quiz-option {
      background-color: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-color);
      padding: 12px 18px;
      border-radius: 8px;
      cursor: pointer;
      transition: var(--transition);
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    body.light-mode .quiz-option {
      background-color: rgba(0, 0, 0, 0.01);
    }
    
    .quiz-option:hover {
      background-color: rgba(255, 255, 255, 0.04);
      border-color: var(--text-muted);
    }
    
    body.light-mode .quiz-option:hover {
      background-color: rgba(0, 0, 0, 0.03);
    }
    
    .quiz-option.correct {
      background-color: rgba(52, 211, 153, 0.1) !important;
      border-color: var(--color-green) !important;
      color: var(--color-green);
      font-weight: 600;
    }
    
    .quiz-option.incorrect {
      background-color: rgba(239, 68, 68, 0.1) !important;
      border-color: #ef4444 !important;
      color: #ef4444;
    }
    
    .quiz-option-letter {
      font-weight: 700;
      font-family: var(--font-heading);
      width: 24px;
      height: 24px;
      background-color: rgba(255, 255, 255, 0.05);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
    }
    
    body.light-mode .quiz-option-letter {
      background-color: rgba(0, 0, 0, 0.05);
    }
    
    .quiz-card .answer-block {
      display: none;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px dashed var(--border-color);
      animation: fadeIn 0.3s ease-in-out;
    }
    
    .quiz-card .answer-block.visible {
      display: block;
    }
    
    .correct-answer-text {
      color: var(--color-green);
      font-weight: 700;
      font-family: var(--font-heading);
      margin-bottom: 8px;
    }
    
    .explanation-text {
      color: var(--text-muted);
      font-size: 0.95rem;
    }
    
    .show-answer-btn {
      background-color: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-color);
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      cursor: pointer;
      color: var(--text-muted);
      font-weight: 500;
      align-self: flex-start;
      margin-top: 8px;
      transition: var(--transition);
    }
    
    .show-answer-btn:hover {
      color: var(--text-main);
      background-color: rgba(255, 255, 255, 0.08);
    }
    
    /* STUDY MODE vs QUIZ MODE styles */
    .study-mode-enabled .quiz-card .answer-block {
      display: block !important;
    }
    .study-mode-enabled .show-answer-btn {
      display: none !important;
    }
    .study-mode-enabled .quiz-option.correct-option {
      background-color: rgba(52, 211, 153, 0.05);
      border-color: rgba(52, 211, 153, 0.3);
    }
    
    /* PRINT VIEW OVERRIDES */
    @media print {
      :root {
        --bg-main: #fff !important;
        --bg-card: #fff !important;
        --bg-sidebar: #fff !important;
        --border-color: #333 !important;
        --text-main: #000 !important;
        --text-muted: #333 !important;
        --color-blue: #000 !important;
        --color-green: #000 !important;
        --color-purple: #000 !important;
        --color-orange: #000 !important;
        --color-teal: #000 !important;
        --accent: #000 !important;
      }
      
      body {
        background-color: #fff !important;
        background: #fff !important;
        color: #000 !important;
        height: auto !important;
        overflow: visible !important;
        font-size: 11pt !important;
        display: block !important;
      }
      
      *, *:before, *:after {
        background-color: transparent !important;
        color: #000 !important;
        box-shadow: none !important;
        text-shadow: none !important;
      }
      
      aside, header, .sidebar-footer, .controls, .show-answer-btn, .mode-badge, .toggle-switch, .logo-badge {
        display: none !important;
      }
      
      main {
        overflow: visible !important;
        height: auto !important;
        display: block !important;
        width: 100% !important;
      }
      
      .content-window {
        overflow: visible !important;
        padding: 0 !important;
        height: auto !important;
        display: block !important;
        width: 100% !important;
      }
      
      .content-section {
        display: block !important;
        position: relative !important;
        visibility: visible !important;
        opacity: 1 !important;
        page-break-before: always !important;
        height: auto !important;
        overflow: visible !important;
      }
      
      .content-section:first-of-type {
        page-break-before: avoid !important;
      }
      
      .section-header-banner {
        border: none !important;
        background: none !important;
        padding: 0 !important;
        margin-bottom: 20px !important;
        page-break-after: avoid !important;
      }
      
      .section-icon {
        display: none !important;
      }
      
      .section-header-banner h2 {
        font-size: 24pt !important;
        color: #000 !important;
        font-weight: bold !important;
      }
      
      .section-body {
        max-width: 100% !important;
        color: #000 !important;
      }
      
      .section-body h1, .section-body h2, .section-body h3, .section-body p, .section-body li, .section-body td, .section-body th, .section-body code, .section-body pre, .section-body blockquote, .section-body strong {
        color: #000 !important;
        background-color: transparent !important;
      }
      
      .quiz-card {
        page-break-inside: avoid !important;
        background: #fff !important;
        border: 1px solid #333 !important;
        box-shadow: none !important;
        padding: 15px !important;
        margin: 15px 0 !important;
        color: #000 !important;
      }
      
      .quiz-option {
        background: #fff !important;
        border: 1px solid #333 !important;
        color: #000 !important;
        padding: 8px 12px !important;
      }
      
      .quiz-option.correct-option {
        background-color: #f0fdf4 !important;
        border-color: #000 !important;
        font-weight: bold !important;
        color: #000 !important;
      }
      
      .answer-block {
        display: block !important;
        border-top: 1px dashed #000 !important;
        margin-top: 10px !important;
        padding-top: 10px !important;
        color: #000 !important;
      }
      
      .correct-answer-text {
        color: #000 !important;
        font-weight: bold !important;
      }
      
      .explanation-text {
        color: #333 !important;
      }
      
      table {
        page-break-inside: auto !important;
        border: 1px solid #333 !important;
      }
      
      th, td {
        border: 1px solid #333 !important;
        color: #000 !important;
      }
      
      tr {
        page-break-inside: avoid !important;
        page-break-after: auto !important;
      }
      
      pre {
        background-color: #fff !important;
        border: 1px solid #333 !important;
        color: #000 !important;
        page-break-inside: avoid !important;
      }
      
      code {
        background-color: #fff !important;
        color: #000 !important;
      }
    }
  </style>
</head>
<body class="study-mode-enabled">

  <!-- SIDEBAR -->
  <aside>
    <div class="sidebar-header">
      <div class="logo-container">
        <div class="logo-badge">FIA</div>
        <div class="logo-text">Assistant Prep</div>
      </div>
      <div class="logo-subtitle">100% Score Ultimate Study Guide</div>
    </div>
    
    <nav class="sidebar-nav">
      <a href="#" class="nav-item active" data-target="gk" data-color="blue">
        <div class="nav-icon">🌍</div>
        <span>General Knowledge (45%)</span>
      </a>
      <a href="#" class="nav-item" data-target="english" data-color="green">
        <div class="nav-icon">📝</div>
        <span>English Language (30%)</span>
      </a>
      <a href="#" class="nav-item" data-target="math-pak-islam" data-color="purple">
        <div class="nav-icon">📐</div>
        <span>Math, Pak Studies & Islam</span>
      </a>
      <a href="#" class="nav-item" data-target="computer" data-color="orange">
        <div class="nav-icon">💻</div>
        <span>Computer Knowledge (10%)</span>
      </a>
      <a href="#" class="nav-item" data-target="iq" data-color="teal">
        <div class="nav-icon">🧠</div>
        <span>IQ & Reasoning (15%)</span>
      </a>
    </nav>
    
    <div class="sidebar-footer">
      <div class="controls">
        <button class="btn btn-primary" onclick="window.print()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/></svg>
          Print to PDF / Save
        </button>
        <button class="btn" id="theme-toggle">
          <span id="theme-icon">☀️</span>
          <span id="theme-text">Light Mode</span>
        </button>
      </div>
    </div>
  </aside>

  <!-- MAIN WINDOW -->
  <main>
    <header>
      <div class="header-title">
        <span id="section-title-icon">🌍</span>
        <span id="section-title-text">General Knowledge & Current Affairs (30 MCQs)</span>
      </div>
      
      <div class="header-actions">
        <div class="mode-badge">
          <span>📚 Study Mode</span>
          <label class="toggle-switch">
            <input type="checkbox" id="mode-toggle" checked>
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </header>
    
    <div class="content-window" id="content-container">
      ${htmlContent}
    </div>
  </main>

  <script>
    // SIDEBAR NAVIGATION LOGIC
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const headerTitleIcon = document.getElementById('section-title-icon');
    const headerTitleText = document.getElementById('section-title-text');
    const root = document.documentElement;

    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        
        // Hide all sections
        sections.forEach(sec => sec.classList.remove('active'));
        
        // Show target section
        const targetId = 'section-' + item.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        targetSection.classList.add('active');
        
        // Update header details
        headerTitleIcon.textContent = item.querySelector('.nav-icon').textContent;
        headerTitleText.textContent = item.querySelector('span').textContent;
        
        // Set dynamic theme color
        const colorName = item.getAttribute('data-color');
        root.style.setProperty('--accent', \`var(--color-\${colorName})\`);
        
        // Scroll content window to top
        document.getElementById('content-container').scrollTop = 0;
      });
    });

    // Make first section active on load
    document.querySelector('.content-section').classList.add('active');

    // STUDY MODE VS QUIZ MODE LOGIC
    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;

    modeToggle.addEventListener('change', () => {
      if (modeToggle.checked) {
        body.classList.add('study-mode-enabled');
      } else {
        body.classList.remove('study-mode-enabled');
      }
    });

    // THEME TOGGLE LOGIC
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');

    themeToggle.addEventListener('click', () => {
      body.classList.toggle('light-mode');
      if (body.classList.contains('light-mode')) {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark Mode';
      } else {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light Mode';
      }
    });

    // AUTO-CONVERT MCQS TO INTERACTIVE CARDS IN THE DOM
    function convertMCQsToInteractive() {
      // Find all heading or paragraphs that contain MCQ questions
      const elements = document.querySelectorAll('.section-body p, .section-body li');
      
      let currentCard = null;
      let optionsFound = false;
      let answerFound = false;
      
      // We will parse the DOM and build structure
      // To keep it simple, we scan the document for Q patterns
      const sections = document.querySelectorAll('.section-body');
      
      sections.forEach(section => {
        const children = Array.from(section.children);
        
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          const text = child.textContent.trim();
          
          // Match Question
          const qMatch = text.match(/^(Q\\d+|\\*\\*Q\\d+\\*\\*)\\.\\s+(.+)/i);
          if (qMatch) {
            // Create a quiz card
            const qNum = child.innerHTML.match(/^(Q\\d+|\\*\\*Q\\d+\\*\\*)/i)[0];
            const qText = text.substring(qNum.length + 1).trim();
            
            const card = document.createElement('div');
            card.className = 'quiz-card';
            
            const qElement = document.createElement('div');
            qElement.className = 'quiz-question';
            qElement.innerHTML = \`<span class="quiz-qnum">\${qNum}.</span><span class="quiz-qtext">\${qText}</span>\`;
            card.appendChild(qElement);
            
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'quiz-options';
            card.appendChild(optionsContainer);
            
            const answerBlock = document.createElement('div');
            answerBlock.className = 'answer-block';
            card.appendChild(answerBlock);
            
            // Replace original question with card
            child.parentNode.replaceChild(card, child);
            currentCard = card;
            optionsFound = false;
            answerFound = false;
            continue;
          }
          
          if (currentCard) {
            // Match Options (e.g. "a) X  b) Y  c) Z  d) W")
            const hasOptions = text.match(/^[a-d]\\)\\s+/i);
            
            if (hasOptions && !optionsFound) {
              const optionsContainer = currentCard.querySelector('.quiz-options');
              
              // Extract separate options
              const matches = text.match(/[a-d]\\)\\s+[^a-d]+/gi) || [text];
              
              matches.forEach(optText => {
                const parts = optText.trim().match(/^([a-d])\\)\\s+(.+)/i);
                if (parts) {
                  const letter = parts[1].toLowerCase();
                  const content = parts[2].trim();
                  
                  const optDiv = document.createElement('div');
                  optDiv.className = 'quiz-option';
                  optDiv.setAttribute('data-letter', letter);
                  optDiv.innerHTML = \`<span class="quiz-option-letter">\${letter.toUpperCase()}</span><span class="quiz-option-text">\${content}</span>\`;
                  
                  optDiv.addEventListener('click', () => handleOptionClick(optDiv, currentCard));
                  optionsContainer.appendChild(optDiv);
                }
              });
              
              child.parentNode.removeChild(child);
              i--; // Adjust index after removal
              optionsFound = true;
              continue;
            }
            
            // Match Answer (e.g., "**Answer: b) Sahara**" or "Answer: b)")
            const answerMatch = text.match(/^(Answer|\\*\\*Answer\\*\\*):\\s*([a-d])(\\)|\\s|$)/i);
            if (answerMatch) {
              const correctLetter = answerMatch[2].toLowerCase();
              currentCard.setAttribute('data-correct', correctLetter);
              
              // Mark the correct option class for Study Mode
              const options = currentCard.querySelectorAll('.quiz-option');
              options.forEach(opt => {
                if (opt.getAttribute('data-letter') === correctLetter) {
                  opt.classList.add('correct-option');
                }
              });
              
              const ansBlock = currentCard.querySelector('.answer-block');
              
              const ansTitle = document.createElement('div');
              ansTitle.className = 'correct-answer-text';
              ansTitle.textContent = \`Correct Answer: \${correctLetter.toUpperCase()}\`;
              ansBlock.appendChild(ansTitle);
              
              // See if there is explanation text in this answer line
              const explanationStart = text.indexOf(answerMatch[0]) + answerMatch[0].length;
              const remainingText = text.substring(explanationStart).trim();
              
              const expDiv = document.createElement('div');
              expDiv.className = 'explanation-text';
              expDiv.innerHTML = remainingText ? remainingText.replace(/^\\*\\*|\\*\\*$/g, '') : 'No explanation provided.';
              ansBlock.appendChild(expDiv);
              
              const showBtn = document.createElement('button');
              showBtn.className = 'show-answer-btn';
              showBtn.textContent = 'Show Answer & Explanation';
              showBtn.addEventListener('click', () => {
                ansBlock.classList.toggle('visible');
                showBtn.textContent = ansBlock.classList.contains('visible') ? 'Hide Answer' : 'Show Answer & Explanation';
              });
              currentCard.appendChild(showBtn);
              
              child.parentNode.removeChild(child);
              i--;
              answerFound = true;
              continue;
            }
            
            // Match Solution / Explanation if it's in the next block (for Math, Computer, IQ)
            const solutionMatch = text.match(/^(Solution|Explanation):\\s*(.+)/i);
            if (solutionMatch && answerFound) {
              const expDiv = currentCard.querySelector('.explanation-text');
              expDiv.innerHTML = solutionMatch[2].trim();
              
              child.parentNode.removeChild(child);
              i--;
              currentCard = null; // Card is complete!
              continue;
            }
            
            // If it's a completely unrelated block, break card context
            if (text !== '' && !hasOptions && !answerMatch) {
              currentCard = null;
            }
          }
        }
      });
    }

    function handleOptionClick(selectedOption, card) {
      if (document.body.classList.contains('study-mode-enabled')) return;
      
      const correctLetter = card.getAttribute('data-correct');
      const selectedLetter = selectedOption.getAttribute('data-letter');
      const allOptions = card.querySelectorAll('.quiz-option');
      
      // Clear previous styles
      allOptions.forEach(opt => opt.classList.remove('correct', 'incorrect'));
      
      if (selectedLetter === correctLetter) {
        selectedOption.classList.add('correct');
      } else {
        selectedOption.classList.add('incorrect');
        // Show the correct one as well
        allOptions.forEach(opt => {
          if (opt.getAttribute('data-letter') === correctLetter) {
            opt.classList.add('correct');
          }
        });
      }
      
      // Show explanation block
      card.querySelector('.answer-block').classList.add('visible');
      const showBtn = card.querySelector('.show-answer-btn');
      if (showBtn) showBtn.textContent = 'Hide Answer';
    }

    // Run converter on load
    window.addEventListener('DOMContentLoaded', () => {
      convertMCQsToInteractive();
    });
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(folderPath, 'index.html'), template, 'utf-8');
console.log('Successfully compiled index.html study guide!');
