/* ¡Acierta o Abismo! · Showtime TV España · Identidad visual y branding oficial
   - Mantiene el mismo menú y las mismas pruebas de ¡Ahora Caigo!
   - Logo oficial ¡ACIERTA o ABISMO! en portada y menú principal
   - Mosca oficial de Showtime TV España abajo a la derecha (logo_showtime_tv.jpg)
   - Hashtag oficial #ACIERTAOABISMO arriba a la izquierda
   - Presentador 3D del juego vestido como Adrián Vega (camisa blanca, pantalón oscuro, tirantes) */
(function () {
  'use strict';

  const css = document.createElement('style');
  css.id = 'aoa-theme-css';
  css.textContent = `
    #mosca162, #ac179-mosca, #emi170 .mo, #emi170 .ht, #emi170 .tag, #emi170, #cm174t, #aps-btn, .aps-btn, #v183-chat-btn, #hashtag {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
    #aoa-hashtag {
      position: fixed;
      top: 10px;
      left: 14px;
      z-index: 45;
      font: 800 13px/1 'Arial Black', Arial, sans-serif;
      letter-spacing: 1.2px;
      color: rgba(235, 246, 255, 0.90);
      text-shadow: 0 1px 4px rgba(0, 10, 40, 0.95), 0 0 8px rgba(78, 224, 255, 0.45);
      pointer-events: none;
      user-select: none;
    }
    #aoa-mosca {
      position: fixed;
      right: 12px;
      bottom: 10px;
      z-index: 45;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid rgba(255, 190, 40, 0.9);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.6), 0 0 10px rgba(78, 224, 255, 0.35);
      opacity: 0.94;
      pointer-events: none;
      user-select: none;
      background: #062880;
    }
    #aoa-mosca img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .aoa-logo-img {
      display: block;
      object-fit: contain;
      filter: drop-shadow(0 6px 18px rgba(0, 15, 60, 0.85));
      pointer-events: none;
      user-select: none;
    }
    .mver {
      color: #4ee0ff !important;
      font-weight: 800 !important;
    }
  `;
  document.head.appendChild(css);

  function ensureOverlays() {
    if (!document.getElementById('aoa-hashtag')) {
      const h = document.createElement('div');
      h.id = 'aoa-hashtag';
      h.textContent = '#ACIERTAOABISMO';
      document.body.appendChild(h);
    }
    if (!document.getElementById('aoa-mosca')) {
      const m = document.createElement('div');
      m.id = 'aoa-mosca';
      const img = document.createElement('img');
      img.src = 'logo_showtime_tv.jpg';
      img.alt = 'Showtime TV España';
      m.appendChild(img);
      document.body.appendChild(m);
    }
  }

  function swapCanvasLogo(selector, maxW, maxH) {
    document.querySelectorAll(selector).forEach(cvEl => {
      if (cvEl.dataset.aoaSwapped) return;
      cvEl.dataset.aoaSwapped = '1';
      const img = document.createElement('img');
      img.src = 'logo_acierta_o_abismo.png';
      img.alt = '¡Acierta o Abismo!';
      img.className = cvEl.className + ' aoa-logo-img';
      img.style.maxWidth = maxW;
      img.style.maxHeight = maxH;
      img.style.width = 'auto';
      img.style.height = 'auto';
      cvEl.style.display = 'none';
      cvEl.parentNode.insertBefore(img, cvEl);
    });
  }

  function cleanUI() {
    ensureOverlays();

    // Swap splash & main menu canvas logos with official ¡ACIERTA o ABISMO! PNG
    swapCanvasLogo('canvas.tlogo', '66vw', '56vh');
    swapCanvasLogo('canvas.mlogo, #menu .col.logo canvas, #menu canvas', '36vw', '54vh');

    // Auto-dismiss first-launch Antena 3 audio zip nag modal
    const aviso = document.getElementById('avisoMusicas');
    if (aviso) {
      const btn = aviso.querySelector('button');
      if (btn) btn.click();
      aviso.style.display = 'none';
    }

    // Hide legacy AntenaPlayStation / Chat / Antena 3 buttons
    for (const b of document.querySelectorAll('button')) {
      const txt = (b.textContent || '').trim();
      if (/AntenaPlayStation|Chats*·s*Foto|AHORA CAIGO ARGENTINA|Promos de Arturo|Cámara oculta/i.test(txt)) {
        b.style.setProperty('display', 'none', 'important');
      } else if (/Lo mejor de ¡Ahora Caigo!/i.test(txt)) {
        b.innerHTML = b.innerHTML.replace(/¡Ahora Caigo!/gi, '¡Acierta o Abismo!');
      }
    }

    // Host speech bubble -> Adrián Vega (presentador oficial de ¡Acierta o Abismo!)
    const bubB = document.querySelector('#bubble b');
    if (bubB && /Arturo/i.test(bubB.textContent || '')) {
      bubB.textContent = 'ADRIÁN VEGA';
    }

    // Version badge -> v1.0 · Showtime TV
    document.querySelectorAll('.mver').forEach(e => {
      if (e.textContent !== 'v1.0 · Showtime TV') e.textContent = 'v1.0 · Showtime TV';
    });
    // Also catch bottom-left version text node if outside .mver
    document.querySelectorAll('span, div, small').forEach(e => {
      if (e.children.length === 0 && /^v1.d+/.test((e.textContent || '').trim())) {
        e.textContent = 'v1.0 · Showtime TV';
      }
    });

    // Hide any duplicate top-right #AhoraCaigo badge & replace any remaining #AhoraCaigo text with #ACIERTAOABISMO
    document.querySelectorAll('div, span, p').forEach(el => {
      if (el.id === 'aoa-hashtag') return;
      if (el.children.length === 0 && /^#AhoraCaigo/i.test((el.textContent || '').trim())) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cleanUI);
  } else {
    cleanUI();
  }
  setInterval(cleanUI, 250);
})();
