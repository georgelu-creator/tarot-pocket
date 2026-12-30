  window.tpIcon = name => {
    const shapes = {
      home:'<path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/>',
      cards:'<rect x="7" y="2.5" width="13" height="16.5" rx="2.2"/><path d="M3.5 6v13.5a2 2 0 0 0 2 2H16M13.5 6.7c.6 2.6 1.3 3.4 3.7 4.1-2.4.8-3.1 1.5-3.7 4.1-.6-2.6-1.3-3.3-3.7-4.1 2.4-.7 3.1-1.5 3.7-4.1Z"/>',
      atlas:'<g stroke-width="1.25"><path d="M2 6.8q5.8-1.2 10 2.2 4.2-3.4 10-2.2v12.1q-5.7-1-10 2-4.3-3-10-2ZM12 9v11.9"/><path d="M5 10.5q2.8 0 4.2 1.1M5 14q2.8 0 4.2 1.1M17 9.8q.5 2.8 2.6 3.2-2.1.4-2.6 3.2-.5-2.8-2.6-3.2 2.1-.4 2.6-3.2ZM9.5 4 8 2.5m6.5 1.5L16 2.5M12 3.4v-2"/></g>',
      share:'<path d="M12 15V2M7.5 6.5 12 2l4.5 4.5M6 10H4v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9h-2"/>',
      practice:'<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Z"/>',
      me:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-3a7 7 0 0 1 14 0v3"/>',
      arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
      back:'<path d="m14 5-7 7 7 7"/>',
      close:'<path d="m6 6 12 12M6 18 18 6"/>',
      check:'<path d="m5 12 4 4L19 6"/>',
      cloud:'<path d="M6 18a4 4 0 0 1-1-7.9 7 7 0 0 1 13.5-1A4.5 4.5 0 0 1 18 18M8 18l3 3 5-6"/>',
      zoom:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>',
      repeat:'<path d="M4 10a8 8 0 0 1 14-5l2 2M20 3v4h-4M20 14A8 8 0 0 1 6 19l-2-2m0 4v-4h4"/>',
      save:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
      leaf:'<path d="M5 19C-1 6 12 3 21 3c0 12-3 18-13 15M5 21 16 9"/>'
    };
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes[name] || shapes.practice}</svg>`;
  };
