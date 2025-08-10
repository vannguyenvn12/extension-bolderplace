import React from 'react';
import ReactDOM from 'react-dom/client';
import Widget from './content';

// Create a shadow-root to isolate Tailwind styles from the page
const host = document.createElement('div');
host.style.position = 'fixed';
host.style.bottom = '16px';
host.style.right = '16px';
host.style.zIndex = '2147483647';
document.documentElement.appendChild(host);
const shadow = host.attachShadow({ mode: 'open' });

// Mount point
const rootDiv = document.createElement('div');
rootDiv.id = 'bolderplace-root';
shadow.appendChild(rootDiv);

// Attach compiled CSS into shadow DOM
const linkEl = document.createElement('link');
linkEl.rel = 'stylesheet';
linkEl.href = chrome.runtime.getURL('src/content/content.css');
shadow.appendChild(linkEl);

ReactDOM.createRoot(rootDiv).render(<Widget />);
