/* ¡Acierta o Abismo! (Showtime TV España) · Plató 3D fiel al vídeo oficial UAUdtEoX8sw
   - Pantalla gigante central azul cobalto con logo oficial ¡ACIERTA o ABISMO! (sin pantallas que la tapen).
   - Marquesina superior azul marino con 6 focos blancos puntuales + 2 vigas truss diagonales.
   - Columnas verticales laterales de luz azul hielo/cian (#3CC8FF) flanqueando la pantalla.
   - Paredes laterales curvas azul rey (#0838B0) con flechas chevron amarillo oro (#F5AF18) apuntando al centro + líneas LED cian arriba y abajo.
   - Barandilla curva gris metálica con 10 medallones circulares de huellas con aro cian luminoso.
   - Zócalo inferior curvo con franjas chevron azules y amarillas + barandillas metálicas negras.
   - Suelo gris plata reflectante, pasarela trasera reflectante, trampilla central con borde negro + aro interior LED cian + círculo y huellas naranja/amarillo.
   - 10 trampillas de oponentes en las posiciones exactas del juego con borde negro, aro rojo/dinámico y huellas amarillas.
   - Ligero y fluido para Redmi A2 (sin render pass extra, geometría limpia). */
(function () {
  'use strict';

  const HOLE_LAYOUT = [
    [0.00, 1.10,  0.00, 0.80],
    [-5.56, 1.10,  3.83, 0.58],
    [-6.66, 1.10,  1.12, 0.58],
    [-6.50, 1.10, -1.81, 0.58],
    [-5.12, 1.10, -4.39, 0.58],
    [-2.78, 1.10, -6.15, 0.58],
    [ 2.78, 1.10, -6.15, 0.58],
    [ 5.12, 1.10, -4.39, 0.58],
    [ 6.50, 1.10, -1.81, 0.58],
    [ 6.66, 1.10,  1.12, 0.58],
    [ 5.56, 1.10,  3.83, 0.58]
  ];

  function cv(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    draw(g, w, h);
    return c;
  }

  function makeTex(T, canvas, opts) {
    const t = new T.CanvasTexture(canvas);
    if (T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    if (opts && opts.repeat) {
      t.wrapS = T.RepeatWrapping;
      t.wrapT = T.RepeatWrapping;
      t.repeat.set(opts.repeat[0], opts.repeat[1]);
    }
    t.needsUpdate = true;
    return t;
  }

  function drawFootprints(g, cx, cy, scale, color) {
    g.save();
    g.translate(cx, cy);
    g.scale(scale, scale);
    g.fillStyle = color;
    for (const side of [-1, 1]) {
      g.save();
      g.translate(side * 24, 0);
      g.rotate(side * 0.08);
      // Forefoot
      g.beginPath();
      g.ellipse(0, -16, 13, 24, 0, 0, Math.PI * 2);
      g.fill();
      // Heel
      g.beginPath();
      g.ellipse(0, 22, 10, 13, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.restore();
  }

  // Texture: Central Trapdoor (exact match to 03_trampilla_central_logo.jpg)
  function makeCenterTrapTex(T) {
    const c = cv(256, 256, (g, w, h) => {
      const rg = g.createRadialGradient(w/2, h/2, 10, w/2, h/2, w/2);
      rg.addColorStop(0, '#222734');
      rg.addColorStop(0.75, '#131720');
      rg.addColorStop(1, '#0b0e14');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      // Subtle seam line down center
      g.strokeStyle = 'rgba(255,255,255,0.12)';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(w/2, 8); g.lineTo(w/2, h - 8); g.stroke();
      // Orange inner ring
      g.strokeStyle = '#f5821f';
      g.lineWidth = 9;
      g.beginPath(); g.arc(w/2, h/2, 96, 0, Math.PI * 2); g.stroke();
      // Outer orange glow
      g.strokeStyle = 'rgba(255, 160, 40, 0.35)';
      g.lineWidth = 18;
      g.beginPath(); g.arc(w/2, h/2, 96, 0, Math.PI * 2); g.stroke();
      // Orange-yellow footprints
      drawFootprints(g, w/2, h/2 + 4, 1.08, '#f59224');
    });
    return makeTex(T, c);
  }

  // Texture: Opponent Trapdoor (dark with yellow footprints & subtle orange ring)
  function makeOppTrapTex(T) {
    const c = cv(256, 256, (g, w, h) => {
      const rg = g.createRadialGradient(w/2, h/2, 8, w/2, h/2, w/2);
      rg.addColorStop(0, '#1f2533');
      rg.addColorStop(0.8, '#10141d');
      rg.addColorStop(1, '#090b10');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,0.12)';
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(w/2, 10); g.lineTo(w/2, h - 10); g.stroke();
      g.strokeStyle = '#ffbe1a';
      g.lineWidth = 7;
      g.beginPath(); g.arc(w/2, h/2, 94, 0, Math.PI * 2); g.stroke();
      drawFootprints(g, w/2, h/2 + 2, 1.0, '#ffd028');
    });
    return makeTex(T, c);
  }

  // Texture: Curved Side Wall with Giant Bold Golden-Yellow Chevron Arrows on Royal Cobalt Blue
  function makeChevronWallTex(T, dir) {
    // dir = 1 arrows point right (>), dir = -1 arrows point left (<)
    const c = cv(512, 256, (g, w, h) => {
      // Rich cobalt-blue gradient background
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#041f78');
      bg.addColorStop(0.2, '#083bc2');
      bg.addColorStop(0.5, '#0b4ee0');
      bg.addColorStop(0.8, '#083bc2');
      bg.addColorStop(1, '#041f78');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);

      // Bold golden-yellow chevrons
      const chevGrad = g.createLinearGradient(0, 0, 0, h);
      chevGrad.addColorStop(0, '#d8880a');
      chevGrad.addColorStop(0.35, '#f9b718');
      chevGrad.addColorStop(0.5, '#ffd038');
      chevGrad.addColorStop(0.65, '#f9b718');
      chevGrad.addColorStop(1, '#c97808');

      g.fillStyle = chevGrad;
      const step = 256;
      const armW = 112;
      const tipX = 72 * dir;
      for (let ox = -step; ox <= w + step; ox += step) {
        g.beginPath();
        g.moveTo(ox, 0);
        g.lineTo(ox + armW, 0);
        g.lineTo(ox + armW + tipX, h / 2);
        g.lineTo(ox + armW, h);
        g.lineTo(ox, h);
        g.lineTo(ox + tipX, h / 2);
        g.closePath();
        g.fill();

        // Crisp dark-blue bevel shadow on inner edge
        g.strokeStyle = 'rgba(0, 12, 55, 0.45)';
        g.lineWidth = 4;
        g.stroke();
      }

      // Top and bottom soft sheen
      const topShade = g.createLinearGradient(0, 0, 0, 26);
      topShade.addColorStop(0, 'rgba(0,8,35,0.55)');
      topShade.addColorStop(1, 'rgba(0,8,35,0)');
      g.fillStyle = topShade;
      g.fillRect(0, 0, w, 26);

      const botShade = g.createLinearGradient(0, h - 26, 0, h);
      botShade.addColorStop(0, 'rgba(0,8,35,0)');
      botShade.addColorStop(1, 'rgba(0,8,35,0.55)');
      g.fillStyle = botShade;
      g.fillRect(0, h - 26, w, 26);
    });
    return makeTex(T, c, { repeat: [2, 1] });
  }

  // Texture: Lower Skirt Blue + Yellow Chevrons (tighter repeat matching 02_plato_general_logo.jpg)
  function makeLowerSkirtTex(T) {
    const c = cv(512, 128, (g, w, h) => {
      g.fillStyle = '#062f9e';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#f5b218';
      const step = 128;
      for (let x = -step; x <= w + step; x += step) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x + 48, 0);
        g.lineTo(x + 80, h / 2);
        g.lineTo(x + 48, h);
        g.lineTo(x, h);
        g.lineTo(x + 32, h / 2);
        g.closePath();
        g.fill();
      }
      // Subtle top & bottom dark trim
      g.fillStyle = '#0a1430';
      g.fillRect(0, 0, w, 8);
      g.fillRect(0, h - 8, w, 8);
    });
    return makeTex(T, c, { repeat: [6, 1] });
  }

  // Texture: Flanking Glowing Ice-Blue Light Columns (diagonal frosted streaks from 02_plato_general_logo.jpg)
  function makeCyanColumnTex(T) {
    const c = cv(128, 512, (g, w, h) => {
      const bg = g.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#0a4ec9');
      bg.addColorStop(0.5, '#58dcff');
      bg.addColorStop(1, '#0a4ec9');
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      // Diagonal glowing light streaks
      g.strokeStyle = 'rgba(220, 250, 255, 0.45)';
      g.lineWidth = 10;
      for (let y = -128; y < h + 128; y += 54) {
        g.beginPath(); g.moveTo(-10, y); g.lineTo(w + 10, y + 64); g.stroke();
        g.beginPath(); g.moveTo(w + 10, y); g.lineTo(-10, y + 64); g.stroke();
      }
    });
    return makeTex(T, c);
  }

  // Texture: Circular Translucent-Grey Footprint Medallion with Cyan Ring (balustrade behind contestants)
  function makeMedallionTex(T) {
    const c = cv(192, 192, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      const cx = w/2, cy = h/2, r = 82;
      // Grey frosted disc
      const rg = g.createRadialGradient(cx, cy - 12, 8, cx, cy, r);
      rg.addColorStop(0, 'rgba(195, 204, 218, 0.90)');
      rg.addColorStop(0.8, 'rgba(145, 156, 174, 0.88)');
      rg.addColorStop(1, 'rgba(110, 122, 142, 0.92)');
      g.fillStyle = rg;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      // Subtle cyan glow ring
      g.strokeStyle = '#5ee8ff';
      g.lineWidth = 6;
      g.beginPath(); g.arc(cx, cy, r - 4, 0, Math.PI * 2); g.stroke();
      // Outer metallic bevel
      g.strokeStyle = 'rgba(255,255,255,0.65)';
      g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, r + 1, 0, Math.PI * 2); g.stroke();
      // Subtle light grey footprints
      drawFootprints(g, cx, cy + 2, 0.95, 'rgba(235, 240, 248, 0.85)');
    });
    return makeTex(T, c);
  }

  // Texture: Reflective Silver-Grey Studio Floor
  function makeSilverFloorTex(T) {
    const c = cv(512, 512, (g, w, h) => {
      const rg = g.createRadialGradient(w/2, h/2, 20, w/2, h/2, w/2);
      rg.addColorStop(0, '#9aa8c0');
      rg.addColorStop(0.45, '#7e8da8');
      rg.addColorStop(0.8, '#5f6f8c');
      rg.addColorStop(1, '#44526e');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
      // Subtle concentric studio reflection rings
      g.strokeStyle = 'rgba(255,255,255,0.18)';
      g.lineWidth = 3;
      for (const rr of [90, 155, 215]) {
        g.beginPath(); g.arc(w/2, h/2, rr, 0, Math.PI * 2); g.stroke();
      }
      // Subtle blue light bounce reflection
      const lg = g.createLinearGradient(0, 0, 0, h);
      lg.addColorStop(0, 'rgba(20, 110, 255, 0.22)');
      lg.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
      lg.addColorStop(1, 'rgba(10, 40, 120, 0.18)');
      g.fillStyle = lg;
      g.fillRect(0, 0, w, h);
    });
    return makeTex(T, c);
  }

  // Texture: Giant Central Screen with official logo_acierta_o_abismo.png
  function makeMainScreenTex(T) {
    const canvas = cv(1024, 576, (g, w, h) => {
      drawMainScreenBg(g, w, h, null);
    });
    const t = makeTex(T, canvas);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const g = canvas.getContext('2d');
      drawMainScreenBg(g, canvas.width, canvas.height, img);
      t.needsUpdate = true;
    };
    img.src = 'logo_acierta_o_abismo.png';
    return t;
  }

  function drawMainScreenBg(g, w, h, logoImg) {
    // Rich cobalt blue LED studio screen backdrop matching 02_plato_general_logo.jpg
    const rg = g.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.65);
    rg.addColorStop(0, '#1a72ff');
    rg.addColorStop(0.42, '#0c4bd4');
    rg.addColorStop(0.78, '#062c94');
    rg.addColorStop(1, '#041a60');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);

    // Subtle vertical studio light bands like the reference screen
    const band1 = g.createLinearGradient(0, 0, w, 0);
    band1.addColorStop(0, 'rgba(5,20,80,0.45)');
    band1.addColorStop(0.18, 'rgba(40,140,255,0.22)');
    band1.addColorStop(0.32, 'rgba(5,25,95,0.12)');
    band1.addColorStop(0.5, 'rgba(70,175,255,0.24)');
    band1.addColorStop(0.68, 'rgba(5,25,95,0.12)');
    band1.addColorStop(0.82, 'rgba(40,140,255,0.22)');
    band1.addColorStop(1, 'rgba(5,20,80,0.45)');
    g.fillStyle = band1;
    g.fillRect(0, 0, w, h);

    // Subtle dark vignette at very top and bottom edges
    const vig = g.createLinearGradient(0, 0, 0, h);
    vig.addColorStop(0, 'rgba(2,10,40,0.45)');
    vig.addColorStop(0.12, 'rgba(2,10,40,0)');
    vig.addColorStop(0.88, 'rgba(2,10,40,0)');
    vig.addColorStop(1, 'rgba(2,10,40,0.5)');
    g.fillStyle = vig;
    g.fillRect(0, 0, w, h);

    if (logoImg) {
      const targetH = h * 0.80;
      const ratio = (logoImg.naturalWidth || 512) / (logoImg.naturalHeight || 512);
      const targetW = targetH * ratio;
      // Soft blue halo behind logo
      const halo = g.createRadialGradient(w/2, h/2, 20, w/2, h/2, targetH * 0.6);
      halo.addColorStop(0, 'rgba(0, 12, 48, 0.55)');
      halo.addColorStop(1, 'rgba(0, 12, 48, 0)');
      g.fillStyle = halo;
      g.fillRect(0, 0, w, h);
      g.drawImage(logoImg, (w - targetW) / 2, (h - targetH) / 2, targetW, targetH);
    }
  }

  function makeOppLabelTex(T, num, name) {
    const c = cv(256, 72, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      // Showtime TV dark pill with cyan glowing border & yellow !
      const pad = 6, r = 28;
      g.fillStyle = 'rgba(6, 16, 44, 0.88)';
      g.strokeStyle = '#4ee0ff';
      g.lineWidth = 4;
      g.beginPath();
      g.roundRect(pad, pad, w - pad*2, h - pad*2, r);
      g.fill();
      g.stroke();

      // Number badge on left
      g.fillStyle = '#ffbe1a';
      g.beginPath(); g.arc(36, h/2, 18, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#081430';
      g.font = '900 22px Arial, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(num), 36, h/2 + 1);

      // Contestant name
      g.fillStyle = '#ffffff';
      g.font = '800 24px Arial, sans-serif';
      g.textAlign = 'left';
      g.fillText(String(name || ('Rival ' + num)).slice(0, 12), 64, h/2 + 1);
    });
    return makeTex(T, c);
  }

  function buildStudio(T, Pe) {
    const group = new T.Group();
    group.name = 'PlatoAciertaOAbismo3D';

    const basic = (color, extra) => new T.MeshBasicMaterial(Object.assign({ color }, extra || {}));
    const std = (color, extra) => new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.45, metalness: 0.25 }, extra || {}));
    const addM = (geo, mat, x, y, z, rx, ry, rz) => {
      const m = new T.Mesh(geo, mat);
      if (x || y || z) m.position.set(x || 0, y || 0, z || 0);
      if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
      group.add(m);
      return m;
    };

    const silverFloorTex = makeSilverFloorTex(T);
    const centerTrapTex = makeCenterTrapTex(T);
    const oppTrapTex = makeOppTrapTex(T);
    const chevLeftTex = makeChevronWallTex(T, 1);
    const chevRightTex = makeChevronWallTex(T, -1);
    const skirtTex = makeLowerSkirtTex(T);
    const cyanColTex = makeCyanColumnTex(T);
    const medallionTex = makeMedallionTex(T);
    const mainScreenTex = makeMainScreenTex(T);

    // 1. STUDIO FLOOR BASE (Deep reflective blue-navy pit below platforms)
    addM(new T.CylinderGeometry(16, 16, 0.2, 48), std(0x061028, { roughness: 0.3, metalness: 0.4 }), 0, -0.1, 0);

    // 2. CENTRAL RAISED PLATFORM (Reflective silver-grey circular stage at y=1.08)
    const platMat = basic(0xd6e0f0, { map: silverFloorTex });
    addM(new T.CylinderGeometry(3.35, 3.55, 1.08, 48), std(0x0c1b44, { roughness: 0.4, metalness: 0.5 }), 0, 0.54, 0);
    addM(new T.CircleGeometry(3.34, 48), platMat, 0, 1.088, 0, -Math.PI / 2, 0, 0);
    // Glowing cyan LED ring around central platform edge
    addM(new T.TorusGeometry(3.36, 0.055, 8, 64), basic(0x4ee0ff), 0, 1.06, 0, Math.PI / 2, 0, 0);
    addM(new T.TorusGeometry(3.48, 0.04, 8, 64), basic(0x1466f5), 0, 0.48, 0, Math.PI / 2, 0, 0);

    // 3. REFLECTIVE SILVER WALKWAY / CATWALK (leading from center to back screen + front stairs)
    addM(new T.BoxGeometry(2.5, 1.08, 7.6), std(0x0d1b3d, { roughness: 0.45 }), 0, 0.54, -6.6);
    addM(new T.PlaneGeometry(2.4, 7.6), platMat, 0, 1.086, -6.6, -Math.PI / 2, 0, 0);
    // Glowing cyan edge strips along walkway
    addM(new T.BoxGeometry(0.06, 0.05, 7.6), basic(0x4ee0ff), -1.24, 1.09, -6.6);
    addM(new T.BoxGeometry(0.06, 0.05, 7.6), basic(0x4ee0ff),  1.24, 1.09, -6.6);
    // Thin black tubular handrails flanking walkway (exact match to 02_plato_general_logo.jpg)
    const railMat = std(0x121620, { roughness: 0.35, metalness: 0.7 });
    for (const sx of [-1.32, 1.32]) {
      addM(new T.CylinderGeometry(0.025, 0.025, 7.2, 8), railMat, sx, 1.85, -6.6, Math.PI / 2, 0, 0);
      addM(new T.CylinderGeometry(0.02, 0.02, 7.2, 8), railMat, sx, 1.48, -6.6, Math.PI / 2, 0, 0);
      for (const pz of [-3.4, -5.8, -8.2, -10.0]) {
        addM(new T.CylinderGeometry(0.025, 0.025, 0.82, 8), railMat, sx, 1.48, pz);
      }
    }

    // 4. OUTER RING DECK (Reflective silver-grey horseshoe deck for the 10 opponents, y=1.08)
    // Open slightly at back (-Z) for walkway and front (+Z) for camera
    const deckGeo = new T.RingGeometry(5.35, 8.45, 56, 1, 0, Math.PI * 2);
    addM(deckGeo, platMat, 0, 1.06, 0, -Math.PI / 2, 0, 0);
    // Glowing cyan inner trim on outer deck
    addM(new T.TorusGeometry(5.36, 0.045, 8, 64), basic(0x4ee0ff), 0, 1.08, 0, Math.PI / 2, 0, 0);

    // 5. LOWER CURVED SKIRT WITH BLUE & YELLOW CHEVRONS (Zócalo inferior, exact match to 02_plato_general_logo.jpg)
    const skirtMat = basic(0xffffff, { map: skirtTex, side: T.DoubleSide });
    addM(new T.CylinderGeometry(5.34, 5.34, 1.06, 64, 1, true), skirtMat, 0, 0.53, 0);
    // Outer wall under deck
    addM(new T.CylinderGeometry(8.46, 8.46, 1.06, 64, 1, true), std(0x0a1c4c, { side: T.DoubleSide }), 0, 0.53, 0);

    // 6. CURVED METALLIC-GREY BALUSTRADE + 10 CIRCULAR FOOTPRINT MEDALLIONS (matching sheet_studio.jpg)
    const balMat = std(0xbac4d4, { roughness: 0.35, metalness: 0.45, side: T.DoubleSide });
    // Main curved balustrade (leaving gap at back screen angle)
    const balStart = -Math.PI * 0.84;
    const balLen = Math.PI * 1.68;
    addM(new T.CylinderGeometry(8.42, 8.42, 0.92, 64, 1, true, balStart, balLen), balMat, 0, 1.54, 0);
    // Dark navy horizontal groove stripe on balustrade
    addM(new T.CylinderGeometry(8.39, 8.39, 0.10, 64, 1, true, balStart, balLen), basic(0x0c1b3a, { side: T.DoubleSide }), 0, 1.48, 0);
    // Glowing ice-cyan top LED rail on balustrade
    addM(new T.TorusGeometry(8.42, 0.055, 8, 72), basic(0x52e2ff), 0, 2.02, 0, Math.PI / 2, 0, 0);

    // 10 Circular Translucent-Grey Footprint Medallions mounted on the balustrade behind opponents
    const medMat = basic(0xffffff, { map: medallionTex, transparent: true, side: T.DoubleSide });
    for (let i = 1; i <= 10; i++) {
      const [hx, , hz] = HOLE_LAYOUT[i];
      const ang = Math.atan2(hx, hz);
      const mr = 8.22;
      const mx = Math.sin(ang) * mr;
      const mz = Math.cos(ang) * mr;
      const med = addM(new T.PlaneGeometry(1.18, 1.18), medMat, mx, 1.98, mz);
      med.lookAt(0, 1.98, 0);
    }

    // 7. GIANT CENTRAL LED SCREEN (¡ACIERTA o ABISMO! official logo, ZERO overlapping screens!)
    const screenMat = basic(0xffffff, { map: mainScreenTex });
    const screenW = 9.4, screenH = 5.1;
    const screenZ = -11.15, screenY = 4.55;
    const mainScreen = addM(new T.PlaneGeometry(screenW, screenH), screenMat, 0, screenY, screenZ);
    mainScreen.name = 'PantallaCentralAciertaOAbismo';
    // Sleek dark navy metallic frame behind screen
    addM(new T.BoxGeometry(screenW + 0.45, screenH + 0.35, 0.35), std(0x071538, { roughness: 0.4, metalness: 0.6 }), 0, screenY, screenZ - 0.22);

    // 8. OVERHEAD NAVY PROSCENIUM CANOPY + 6 WHITE PINPOINT SPOTLIGHTS + 2 DIAGONAL TRUSS BEAMS
    addM(new T.BoxGeometry(10.6, 0.72, 1.4), std(0x061a4a, { roughness: 0.4, metalness: 0.5 }), 0, 7.35, screenZ + 0.35);
    addM(new T.BoxGeometry(10.6, 0.08, 0.12), basic(0x4ee0ff), 0, 7.00, screenZ + 1.02);
    // 6 crisp white pinpoint spotlights under canopy (exact match to 02_plato_general_logo.jpg)
    const spotLightsMat = basic(0xffffff);
    for (let s = 0; s < 6; s++) {
      const sx = -4.0 + s * 1.6;
      addM(new T.SphereGeometry(0.11, 10, 10), spotLightsMat, sx, 6.96, screenZ + 0.78);
    }
    // Diagonal metal truss above canopy
    const trussMat = std(0x1e3568, { roughness: 0.4, metalness: 0.6 });
    addM(new T.BoxGeometry(11.4, 0.22, 0.22), trussMat, 0, 8.15, screenZ + 0.45);
    for (let t = -4.5; t <= 4.5; t += 1.5) {
      addM(new T.BoxGeometry(0.10, 0.85, 0.10), trussMat, t, 7.75, screenZ + 0.45, 0, 0, 0.38);
      addM(new T.BoxGeometry(0.10, 0.85, 0.10), trussMat, t + 0.75, 7.75, screenZ + 0.45, 0, 0, -0.38);
    }

    // 9. FLANKING GLOWING ICE-BLUE FROSTED LIGHT COLUMNS (left & right of giant screen)
    const colMat = basic(0xffffff, { map: cyanColTex });
    for (const side of [-1, 1]) {
      const cx = side * 5.45;
      addM(new T.BoxGeometry(1.15, 5.5, 0.45), colMat, cx, 4.55, screenZ + 0.15, 0, -side * 0.22, 0);
      // Stepped navy architectural rib right outside column
      addM(new T.BoxGeometry(0.75, 6.4, 0.85), std(0x061b50, { roughness: 0.4, metalness: 0.4 }), side * 6.35, 4.6, screenZ + 0.45, 0, -side * 0.35, 0);
      // Bright cyan edge strip
      addM(new T.BoxGeometry(0.08, 5.5, 0.08), basic(0x70ecff), side * 4.92, 4.55, screenZ + 0.35);
    }

    // 10. CURVED SIDE WALLS WITH BOLD GOLDEN-YELLOW CHEVRON ARROWS ON COBALT BLUE
    const wallR = 10.75, wallH = 4.65, wallY = 4.45;
    // Left wall (arrows pointing right toward screen)
    const leftWallMat = basic(0xffffff, { map: chevLeftTex, side: T.BackSide });
    addM(new T.CylinderGeometry(wallR, wallR, wallH, 40, 1, true, Math.PI * 0.18, Math.PI * 0.74), leftWallMat, 0, wallY, 0);
    // Right wall (arrows pointing left toward screen)
    const rightWallMat = basic(0xffffff, { map: chevRightTex, side: T.BackSide });
    addM(new T.CylinderGeometry(wallR, wallR, wallH, 40, 1, true, -Math.PI * 0.92, Math.PI * 0.74), rightWallMat, 0, wallY, 0);
    // Glowing cyan LED strips framing top & bottom of curved chevron walls
    addM(new T.TorusGeometry(wallR - 0.12, 0.075, 8, 72), basic(0x52e2ff), 0, wallY + wallH/2 + 0.04, 0, Math.PI / 2, 0, 0);
    addM(new T.TorusGeometry(wallR - 0.12, 0.075, 8, 72), basic(0x52e2ff), 0, wallY - wallH/2 - 0.04, 0, Math.PI / 2, 0, 0);

    // 11. UPPER NAVY STUDIO SHELL & CEILING TRUSS RING + OVERHEAD SPOTLIGHTS
    addM(new T.CylinderGeometry(12.2, 12.2, 4.2, 48, 1, true), std(0x041236, { side: T.BackSide, roughness: 0.7 }), 0, 8.8, 0);
    addM(new T.TorusGeometry(9.6, 0.16, 8, 64), std(0x102860, { roughness: 0.4, metalness: 0.6 }), 0, 8.5, 0, Math.PI / 2, 0, 0);
    addM(new T.TorusGeometry(9.45, 0.06, 8, 64), basic(0x4ee0ff), 0, 8.35, 0, Math.PI / 2, 0, 0);
    addM(new T.TorusGeometry(5.2, 0.08, 8, 48), basic(0x1a72ff), 0, 8.8, 0, Math.PI / 2, 0, 0);

    // Overhead spotlights & lightweight volumetric cones (great look, fast on Redmi A2)
    const cones = [];
    const coneMat = basic(0x38b8ff, { transparent: true, opacity: 0.085, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending });
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const sx = Math.sin(a) * 9.3, sz = Math.cos(a) * 9.3;
      addM(new T.BoxGeometry(0.32, 0.22, 0.42), std(0x111828), sx, 8.3, sz, 0, -a, 0);
      addM(new T.SphereGeometry(0.11, 8, 8), basic(k % 2 === 0 ? 0xffffff : 0xffe49a), sx, 8.15, sz);
      if (k % 2 === 0) {
        const cone = addM(new T.ConeGeometry(2.1, 7.6, 12, 1, true), coneMat, sx * 0.62, 4.6, sz * 0.62);
        cone.lookAt(0, 1.0, 0);
        cone.rotateX(Math.PI / 2);
        cones.push({ mesh: cone, baseAngle: a });
      }
    }

    // 12. STUDIO LIGHTING (crisp, vivid, never washed out)
    const amb = new T.AmbientLight(0xd4e6ff, 0.85);
    group.add(amb);
    const keyLight = new T.DirectionalLight(0xffffff, 0.72);
    keyLight.position.set(3, 12, 9);
    group.add(keyLight);
    const blueRim = new T.PointLight(0x2888ff, 1.6, 26);
    blueRim.position.set(0, 6.5, -8.5);
    group.add(blueRim);
    const goldFill = new T.PointLight(0xffbe30, 0.9, 24);
    goldFill.position.set(0, 5.0, 6.0);
    group.add(goldFill);

    // 13. 11 TRAPDOORS (EXACT positions from HOLE_LAYOUT, faithful to 02 & 03 reference frames)
    const holes = [];
    for (let i = 0; i < HOLE_LAYOUT.length; i++) {
      const [x, yTop, z, trapR] = HOLE_LAYOUT[i];
      const isCenter = (i === 0);
      const wrap = new T.Group();
      wrap.position.set(x, 0, z);

      // Deep dark abyss shaft underneath
      const wellD = isCenter ? 1.1 : 0.95;
      const shaft = new T.Mesh(
        new T.CylinderGeometry(trapR * 0.95, trapR * 0.85, wellD, 28, 1, true),
        basic(0x04060c, { side: T.DoubleSide })
      );
      shaft.position.set(0, yTop - wellD / 2 - 0.02, 0);
      wrap.add(shaft);

      // Glowing inner ring wall right inside trapdoor (ICE-CYAN for center like 03_trampilla_central_logo, RED for outer ring like 02_plato_general_logo!)
      const innerGlowHex = isCenter ? 0x52e6ff : 0xe8241c;
      const innerRingMat = basic(innerGlowHex, { side: T.DoubleSide });
      const innerWall = new T.Mesh(
        new T.CylinderGeometry(trapR * 0.99, trapR * 0.99, 0.14, 32, 1, true),
        innerRingMat
      );
      innerWall.position.set(0, yTop - 0.03, 0);
      wrap.add(innerWall);

      // Hinged doors (doorA & doorB)
      const doorTex = isCenter ? centerTrapTex : oppTrapTex;
      const activeMat = basic(0xffffff, { map: doorTex });
      const doorA = new T.Mesh(new T.CircleGeometry(trapR * 0.94, 24, 0, Math.PI), activeMat);
      doorA.position.set(0, yTop + 0.005, 0);
      doorA.rotation.x = -Math.PI / 2;
      const doorB = new T.Mesh(new T.CircleGeometry(trapR * 0.94, 24, Math.PI, Math.PI), activeMat);
      doorB.position.set(0, yTop + 0.005, 0);
      doorB.rotation.x = -Math.PI / 2;
      wrap.add(doorA, doorB);

      // Thick glossy black outer torus rim (matching 03_trampilla_central_logo.jpg!)
      const outerRim = new T.Mesh(
        new T.TorusGeometry(trapR + 0.06, isCenter ? 0.085 : 0.065, 10, 36),
        std(0x10131a, { roughness: 0.2, metalness: 0.65 })
      );
      outerRim.position.set(0, yTop + 0.015, 0);
      outerRim.rotation.x = Math.PI / 2;
      wrap.add(outerRim);

      // Dynamic halo ring for selection / duel highlight
      const haloMat = basic(innerGlowHex, { transparent: true, opacity: 0.85, blending: T.AdditiveBlending, depthWrite: false });
      const halo = new T.Mesh(new T.TorusGeometry(trapR + 0.13, 0.032, 8, 32), haloMat);
      halo.position.set(0, yTop + 0.02, 0);
      halo.rotation.x = Math.PI / 2;
      wrap.add(halo);

      // Opponent name pill floating above
      let label = null;
      if (!isCenter) {
        const name = (Pe && Pe.rival) ? Pe.rival(i) : ('Rival ' + i);
        label = new T.Mesh(
          new T.PlaneGeometry(1.55, 0.42),
          basic(0xffffff, { map: makeOppLabelTex(T, i, name), transparent: true })
        );
        label.position.set(0, yTop + 1.65, 0);
        wrap.add(label);
      }

      group.add(wrap);
      holes.push({
        pos: new T.Vector3(x, yTop, z),
        r: trapR,
        doorA,
        doorB,
        ring: innerWall,
        halo,
        label,
        open: 0,
        target: 0,
        activeMat,
        wrap
      });
    }

    let clock = 0;
    return {
      group,
      holes,
      screenMats: [screenMat],
      screenFocus: new T.Vector3(0, 4.55, -11.15),
      fog: { color: 0x040d28, density: 0.015 },
      heightAt: function () { return 1.08; },
      refreshNames: function (curPe) {
        const P = curPe || Pe;
        for (let i = 1; i < holes.length; i++) {
          const h = holes[i];
          if (h && h.label && h.label.material) {
            const nm = (P && P.rival) ? P.rival(i) : ('Rival ' + i);
            if (h.label.material.map) h.label.material.map.dispose();
            h.label.material.map = makeOppLabelTex(T, i, nm);
            h.label.material.needsUpdate = true;
          }
        }
      },
      setHoleColor: function (i, hex) {
        const h = holes[i];
        if (!h) return;
        const c = (hex != null) ? hex : (i === 0 ? 0x52e6ff : 0xe8241c);
        if (h.ring && h.ring.material && h.ring.material.color) h.ring.material.color.setHex(c);
        if (h.halo && h.halo.material && h.halo.material.color) h.halo.material.color.setHex(c);
      },
      update: function (dt) {
        clock += Math.min(dt || 0.016, 0.05);
        // Gentle light breathing on cones
        coneMat.opacity = 0.07 + Math.sin(clock * 1.4) * 0.025;
        // Keep opponent labels facing camera roughly toward center/front
        for (let i = 1; i < holes.length; i++) {
          const h = holes[i];
          // Animate trapdoor open/close smoothly if target changed
          if (h && typeof h.open === 'number' && typeof h.target === 'number') {
            h.open += (h.target - h.open) * Math.min(1, (dt || 0.016) * 8);
            const ang = h.open * Math.PI * 0.48;
            if (h.doorA) h.doorA.rotation.y = -ang;
            if (h.doorB) h.doorB.rotation.y = ang;
          }
        }
        // Center trapdoor open/close animation too
        const h0 = holes[0];
        if (h0 && typeof h0.open === 'number' && typeof h0.target === 'number') {
          h0.open += (h0.target - h0.open) * Math.min(1, (dt || 0.016) * 8);
          const ang = h0.open * Math.PI * 0.48;
          if (h0.doorA) h0.doorA.rotation.y = -ang;
          if (h0.doorB) h0.doorB.rotation.y = ang;
        }
      },
      dispose: function () {
        group.traverse(o => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            if (o.material.map) o.material.map.dispose();
            o.material.dispose();
          }
        });
      }
    };
  }

  function applyAciertaOAbismoStudio() {
    const X = window.__ac159 && window.__ac159();
    if (!X || !X.Oe || !X.Oe.studio || !X.T) return false;
    const st = X.Oe.studio;
    if (st.__aoaBuilt && st.__aoaBuilt.group && st.__aoaBuilt.group.parent) return true;

    const studioRoot = st.root || st.group;
    const built = buildStudio(X.T, X.Pe);
    st.__aoaBuilt = built;

    // Hide all original studio meshes cleanly
    if (studioRoot) {
      for (const c of studioRoot.children) {
        if (c !== built.group && c.name !== 'PlatoAciertaOAbismo3D') c.visible = false;
      }
      studioRoot.add(built.group);
    } else if (X.Oe.scene) {
      X.Oe.scene.add(built.group);
    }

    // Hide legacy Antena 3 overlays (#AhoraCaigo hanging banner, pink pit ring, white stands)
    function hideLegacyExtras() {
      if (studioRoot) {
        for (const c of studioRoot.children) {
          if (c !== built.group && c.name !== 'PlatoAciertaOAbismo3D') c.visible = false;
        }
      }
      const sc = X.Oe.scene;
      if (!sc) return;
      const keep = new Set([studioRoot, built.group, X.Oe.host && X.Oe.host.root, X.Oe.player && X.Oe.player.root]);
      if (Array.isArray(X.Oe.opps)) X.Oe.opps.forEach(o => { if (o && o.root) keep.add(o.root); });
      for (const ch of sc.children) {
        if (keep.has(ch) || ch.isLight || ch.name === 'studio-added') continue;
        // Hide hanging #AhoraCaigo sign mesh (y ~ 6.6) anywhere in scene or CoreografiaLuces
        if (ch.type === 'Mesh' && ch.position && ch.position.y > 5.0) {
          ch.visible = false;
        }
        if (ch.name === 'CoreografiaLuces') {
          ch.traverse(o => {
            if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.position && o.position.y > 5.0) {
              o.visible = false;
            }
          });
        }
        // Hide unnamed 52-child Antena 3 overlay group (pink pit rings, blue doors, etc.)
        if (ch.type === 'Group' && !ch.name && ch.children && ch.children.length > 15) {
          ch.visible = false;
        }
        // Hide #AhoraCaigo floating placards in audience
        if (ch.name === 'publico') {
          ch.traverse(o => {
            if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.position && o.position.y > 1.7) {
              o.visible = false;
            }
          });
        }
      }
    }
    hideLegacyExtras();
    setTimeout(hideLegacyExtras, 800);
    setTimeout(hideLegacyExtras, 2200);
    setInterval(hideLegacyExtras, 2500);

    const sc = X.Oe.scene;
    if (sc && sc.isScene) {
      sc.fog = new X.T.FogExp2(built.fog.color, built.fog.density);
      if (sc.background && sc.background.isColor) sc.background.setHex(built.fog.color);
      else sc.background = new X.T.Color(built.fog.color);
    }

    if (st.holes) { st.holes.length = 0; st.holes.push(...built.holes); }
    if (st.screenMats) { st.screenMats.length = 0; st.screenMats.push(...built.screenMats); }
    if (st.screenFocus && built.screenFocus) st.screenFocus.copy(built.screenFocus);
    st.heightAt = built.heightAt;
    st.refreshNames = () => built.refreshNames(X.Pe);
    st.setHoleColor = built.setHoleColor;

    const origUp = st.__aoaOrigUp || st.update;
    st.__aoaOrigUp = origUp;
    st.update = function (dt) {
      if (origUp) { try { origUp.call(st, dt); } catch (e) {} }
      try { built.update(dt); } catch (e) {}
    };

    if (!X.Oe.__aoaHooked && typeof X.Oe.setTheme === 'function') {
      const origTheme = X.Oe.setTheme.bind(X.Oe);
      X.Oe.setTheme = function () {
        const r = origTheme.apply(this, arguments);
        setTimeout(() => {
          hideLegacyExtras();
          if (sc && built.fog) {
            sc.fog = new X.T.FogExp2(built.fog.color, built.fog.density);
            if (sc.background && sc.background.isColor) sc.background.setHex(built.fog.color);
          }
        }, 0);
        return r;
      };
      X.Oe.__aoaHooked = true;
    }

    try { X.Oe.resetPositions && X.Oe.resetPositions(); } catch (e) {}
    window.__aoaStudio = built;
    return true;
  }

  const iv = setInterval(() => {
    try {
      if (applyAciertaOAbismoStudio()) clearInterval(iv);
    } catch (e) {
      console.error('AOAStudio error:', e);
    }
  }, 150);

  window.AOAStudio = { apply: applyAciertaOAbismoStudio };
})();
