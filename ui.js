(function () {
  const style = document.createElement('style');
  style.textContent = `
    body.light-theme { background: #f0f2f5 !important; color: #1a1a1a !important; }
    body.light-theme .sidebar, body.light-theme .card { background: #ffffff !important; border-color: #d0d7de !important; color: #1a1a1a !important; }
    body.light-theme .box-editor, body.light-theme .preview-item, body.light-theme .status { background: #f6f8fa !important; border-color: #d0d7de !important; color: #1a1a1a !important; }
    body.light-theme #workspace { background: #e1e4e8 !important; }
    body.light-theme input, body.light-theme select, body.light-theme .search-box { background: #ffffff !important; color: #1a1a1a !important; border-color: #bcc3ce !important; }
    body.light-theme label, body.light-theme .card-meta { color: #57606a !important; }
    body.light-theme button.secondary { background: #e6ebf1 !important; color: #1a1a1a !important; border: 1px solid #d0d7de !important; }
    body.light-theme button.secondary:hover { background: #dce2e9 !important; }
    body.light-theme .res-badge { background: #eaeef2 !important; color: #57606a !important; border-color: #d0d7de !important; }
    body.light-theme .res-badge.ok { background: #dafbe1 !important; color: #116329 !important; border-color: #2da44e !important; }
    body.light-theme a[style*="background:#2a2a2a"] { background: #e6ebf1 !important; color: #24292f !important; }
    body.light-theme .card-title { color: #1a1a1a !important; }
    body.light-theme .no-thumb { background: #eaeef2 !important; color: #6e7781 !important; }
    body.light-theme .cta-box { background: #ddf4ff !important; border-color: #54aeff !important; color: #0969da !important; }
    .ui-toolbar { display: flex; gap: 6px; margin-bottom: 10px; }
    .ui-toolbar button { padding: 5px 8px !important; font-size: 0.76rem !important; flex: 1; }
  `;
  document.head.appendChild(style);

  const DICT = {
    "Editor": "Editor",
    "Mesclar": "Merge",
    "Galeria": "Gallery",
    "Linkboy Skin Studio": "Linkboy Skin Studio",
    "1. Abrir Skin Pronta (.LBSKIN / .ZIP)": "1. Open Existing Skin (.LBSKIN / .ZIP)",
    "Layout dentro do arquivo:": "Layout inside file:",
    "Nome da Skin": "Skin Name",
    "Autor": "Author",
    "Resolução de Saída": "Output Resolution",
    "Fundo da Skin (Sem Distorção)": "Skin Background (No Distortion)",
    "Imagem de Fundo": "Background Image",
    "Ajuste": "Fit Mode",
    "Cobrir (Proporcional)": "Cover (Proportional)",
    "Conter (Inteira)": "Contain (Full Image)",
    "Esticar (Livre)": "Stretch (Free)",
    "Zoom Fundo (%)": "BG Zoom (%)",
    "Zoom(%)": "Zoom (%)",
    "Fundo X": "BG X",
    "Fundo Y": "BG Y",
    "Eixo X": "X Axis",
    "Eixo Y": "Y Axis",
    "Centro Fundo X": "Center BG X",
    "Centro Fundo Y": "Center BG Y",
    "Alinh. Horizontal": "Align Horizontal",
    "Alinh. Vertical": "Align Vertical",
    "Mover Fundo no Canvas: OFF": "Pan BG on Canvas: OFF",
    "Mover Fundo no Canvas: ON": "Pan BG on Canvas: ON",
    "Mover Livremente: OFF": "Free Pan BG: OFF",
    "Mover Livremente: ON": "Free Pan BG: ON",
    "Controles & Tela": "Controls & Screen",
    "↩ Desfazer": "↩ Undo",
    "🗑️ Resetar": "🗑️ Reset",
    "Recorte Transparente da Tela": "Transparent Screen Cutout",
    "Recortar União (GBA + GBC)": "Cut Union (GBA + GBC)",
    "Recortar Apenas GBA (3:2)": "Cut GBA Only (3:2)",
    "Recortar Apenas GBC (10:9)": "Cut GBC Only (10:9)",
    "Não Recortar (Fundo já tem furo)": "No Cutout (BG already transparent)",
    "Simular Jogo na Tela": "Simulate Game Screen",
    "Ativar Preview": "Enable Preview",
    "Ocultar": "Hide Preview",
    "Ativar": "Enable",
    "Carregar Print": "Load Screenshot",
    "Print": "Screenshot",
    "Zoom da Área (": "Area Zoom (",
    "Ajustar": "Fit",
    "Elemento Selecionado": "Selected Element",
    "Adicionar Controle Faltante": "Add Missing Control",
    "Adicionar Controle": "Add Control",
    "+ Adicionar": "+ Add",
    "Todos adicionados": "All added",
    "Largura (W)": "Width (W)",
    "Altura (H)": "Height (H)",
    "Centro Horiz. (X)": "Center Horiz. (X)",
    "Centro Vert. (Y)": "Center Vert. (Y)",
    "Alinh. Horizontal (X)": "Align Horizontal (X)",
    "Alinh. Vertical (Y)": "Align Vertical (Y)",
    "Remover": "Remove",
    "🖼️ Imagem Botão": "🖼️ Button Image",
    "Limpar Imagem": "Clear Image",
    "Alinhar Topo (Y)": "Align Top (Y)",
    "Alinhar Centro (Y)": "Align Center (Y)",
    "Distribuir Igual": "Distribute Evenly",
    "Espaço Fixo (px)": "Fixed Gap (px)",
    "Centralizar Grupo": "Center Group",
    "Telas & Frame (1 por vez)": "Screens & Frame (1 at a time)",
    "Tela Prioritária (Principal)": "Priority Screen (Main)",
    "GBA Principal (GBC encaixa dentro)": "GBA Primary (GBC fits inside)",
    "GBC Principal (GBA encaixa dentro)": "GBC Primary (GBA fits inside)",
    "Livre (Telas Independentes)": "Free (Independent Screens)",
    "Frame da Moldura": "Bezel Frame",
    "Frame Customizado": "Custom Frame",
    "🖼️ Abrir PNG": "🖼️ Open PNG",
    "GBA Preto (3:2)": "GBA Black (3:2)",
    "GBA Cinza (3:2)": "GBA Gray (3:2)",
    "GBC Preto (10:9)": "GBC Black (10:9)",
    "GBC Cinza (10:9)": "GBC Gray (10:9)",
    "Frame da Tela (1 por vez)": "Screen Frame (1 at a time)",
    "Modelo": "Model",
    "Sem Frame": "No Frame",
    "GBA Preto": "GBA Black",
    "GBA Cinza": "GBA Gray",
    "GBC Preto": "GBC Black",
    "GBC Cinza": "GBC Gray",
    "Aplicar na Tela": "Apply to Screen",
    "🖼️ Carregar Frame PNG": "🖼️ Load Frame PNG",
    "Exportar Skin (.LBSKIN)": "Export Skin (.LBSKIN)",
    "Tela GBA": "GBA Screen",
    "Tela GBC": "GBC Screen",
    "Botão A": "A Button",
    "Botão B": "B Button",
    "Botão L": "L Button",
    "Botão R": "R Button",
    "Mesclador Multi-Tela": "Multi-Screen Merger",
    "Una pacotes individuais (.lbskin) em um único arquivo universal.": "Merge individual (.lbskin) packages into one universal file.",
    "1. Selecionar Pacotes (.LBSKIN / .ZIP)": "1. Select Packages (.LBSKIN / .ZIP)",
    "2. Metadados do Pacote Final": "2. Final Package Metadata",
    "Nome Final da Skin": "Final Skin Name",
    "Baixar Referência 16:9 (.PNG)": "Download 16:9 Reference (.PNG)",
    "Juntar e Baixar (.LBSKIN)": "Merge & Download (.LBSKIN)",
    "Nenhum pacote selecionado": "No package selected",
    "Selecione 2 ou mais arquivos .lbskin na barra esquerda para visualizar os layouts lado a lado.": "Select 2 or more .lbskin files on the left sidebar to preview layouts side by side.",
    "Cobertura & Status": "Coverage & Status",
    "Aguardando arquivos...": "Waiting for files...",
    "Nenhum layout carregado": "No layout loaded",
    "Log de Processamento": "Processing Log",
    "Pronto para mesclar.": "Ready to merge.",
    "Galeria de Skins da Comunidade": "Community Skins Gallery",
    "Baixe pacotes prontos (.lbskin) criados pelos colaboradores do projeto.": "Download ready-to-use (.lbskin) packages created by project contributors.",
    "Baixar .LBSKIN": "Download .LBSKIN",
    "Carregando skins do repositório...": "Loading skins from repository...",
    "Quer publicar sua skin aqui?": "Want to publish your skin here?",
    "Crie uma pasta em": "Create a folder in",
    "no GitHub com o arquivo": "on GitHub with the",
    "e a": "file and the",
    "Imagem de Referência 16:9": "16:9 Reference Image",
    ", e abra um Pull Request!": ", and open a Pull Request!",
    "Filtrar Skins": "Filter Skins",
    "Setas = 1px (Shift = 10px) • Espaço+Arrastar ou Botão Direito = Mover Fundo • Ctrl+Scroll = Zoom": "Arrows = 1px (Shift = 10px) • Space+Drag or Right-Click = Pan BG • Ctrl+Scroll = Zoom"
  };

  function translateText(str) {
    if (DICT[str]) return DICT[str];
    let out = str;
    if (out.startsWith("Editando: ")) {
      const item = out.replace("Editando: ", "");
      out = "Editing: " + (DICT[item] || item.replace("Botão ", "Button "));
    } else if (out.startsWith("Botão ")) {
      out = out.replace("Botão ", "Button ");
    }
    out = out
      .replace("Falta Paisagem!", "Missing Landscape!")
      .replace("Falta Retrato!", "Missing Portrait!")
      .replace("resolução(ões) pronta(s)", "resolution(s) ready")
      .replace("Retrato", "Portrait")
      .replace("Paisagem", "Landscape").replace("Autor: ", "Author: ").replace("Arquivo: ", "File: ");
    return out;
  }

  let currentLang = localStorage.getItem('lbs_lang') || 'pt';
  let currentTheme = localStorage.getItem('lbs_theme') || 'dark';
  let isTranslating = false;

  function applyTheme() {
    document.body.classList.toggle('light-theme', currentTheme === 'light');
    const btn = document.getElementById('btnThemeToggle');
    if (btn) btn.textContent = currentTheme === 'light' ? '🌙 Dark' : '☀️ Light';
  }

  function translateNode(root) {
    if (isTranslating) return;
    isTranslating = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && ['SCRIPT', 'STYLE'].includes(node.parentElement.tagName)) continue;
        const raw = node.nodeValue.trim();
        if (!raw) continue;
        if (!node._ptOriginal) node._ptOriginal = raw;
        if (currentLang === 'en') {
          const translated = translateText(node._ptOriginal);
          if (raw !== translated) node.nodeValue = node.nodeValue.replace(raw, translated);
        } else {
          if (raw !== node._ptOriginal) node.nodeValue = node.nodeValue.replace(raw, node._ptOriginal);
        }
      }
      const search = document.getElementById('searchInput');
      if (search) search.placeholder = currentLang === 'en' ? 'Search skin...' : 'Buscar skin...';
    } finally {
      isTranslating = false;
    }
  }

  function applyLang() {
    translateNode(document.body);
    const btn = document.getElementById('btnLangToggle');
    if (btn) btn.textContent = currentLang === 'en' ? '🇧🇷 Português' : '🇺🇸 English';
  }

  window.toggleTheme = function () {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('lbs_theme', currentTheme);
    applyTheme();
  };

  window.toggleLang = function () {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('lbs_lang', currentLang);
    applyLang();
    initResponsiveDrawers();
  };

  window.addEventListener('DOMContentLoaded', () => {
    const target = document.getElementById('leftSidebar') || document.querySelector('.container');
    if (target) {
      const bar = document.createElement('div');
      bar.className = 'ui-toolbar';
      bar.innerHTML = `
        <button type="button" id="btnThemeToggle" class="secondary" onclick="toggleTheme()"></button>
        <button type="button" id="btnLangToggle" class="secondary" onclick="toggleLang()"></button>
      `;
      target.insertBefore(bar, target.firstChild);
    }

    applyTheme();
    applyLang();

    const observer = new MutationObserver(() => {
      if (currentLang === 'en') translateNode(document.body);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();


// --- DRAWERS RETRATEIS STANDALONE ---
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .sidebar { transition: transform 0.25s ease, width 0.25s ease, padding 0.25s ease; z-index: 40; }
    .drawer-toggle-btn {
      position: fixed; top: 12px; z-index: 9999;
      width: 34px !important; height: 34px !important; padding: 0 !important;
      background: #1e1e1e !important; color: #4da6ff !important;
      border: 1px solid #444 !important; font-size: 0.95rem !important;
      display: flex !important; align-items: center; justify-content: center;
      box-shadow: 0 2px 10px rgba(0,0,0,0.65); cursor: pointer;
    }
    #toggleLeftBtn { border-left: none !important; border-radius: 0 8px 8px 0 !important; transition: left 0.25s ease; }
    #toggleRightBtn { border-right: none !important; border-radius: 8px 0 0 8px !important; transition: right 0.25s ease; }

    body.left-collapsed #leftSidebar { width: 0 !important; padding: 0 !important; overflow: hidden !important; border: none !important; }
    body.right-collapsed #rightSidebar { width: 0 !important; padding: 0 !important; overflow: hidden !important; border: none !important; }

    body.light-theme .drawer-toggle-btn { background: #ffffff !important; color: #0066cc !important; border-color: #cbd5e1 !important; }

    @media (max-width: 1024px) {
      body { flex-direction: row !important; height: 100vh !important; overflow: hidden !important; }
      .sidebar {
        position: fixed !important; top: 0; bottom: 0; width: 300px !important; max-width: 82vw;
        box-shadow: 0 0 25px rgba(0,0,0,0.85); z-index: 9990;
      }
      #leftSidebar { left: 0; transform: translateX(0); }
      #rightSidebar { right: 0; transform: translateX(0); }

      body.left-collapsed #leftSidebar { transform: translateX(-105%); width: 300px !important; padding: 14px !important; }
      body.right-collapsed #rightSidebar { transform: translateX(105%); width: 300px !important; padding: 14px !important; }
      #workspace { width: 100vw !important; height: 100vh !important; padding: 48px 10px 10px 10px !important; }
    }
  `;
  document.head.appendChild(style);

  function setupDrawers() {
    const left = document.getElementById('leftSidebar');
    const right = document.getElementById('rightSidebar');
    if (!left && !right) return;

    const isMobile = () => window.innerWidth <= 1024;
    if (isMobile()) {
      if (left) document.body.classList.add('left-collapsed');
      if (right) document.body.classList.add('right-collapsed');
    }

    const syncPositions = () => {
      const bL = document.getElementById('toggleLeftBtn');
      const bR = document.getElementById('toggleRightBtn');
      const lClosed = document.body.classList.contains('left-collapsed');
      const rClosed = document.body.classList.contains('right-collapsed');

      if (bL && left) {
        bL.textContent = lClosed ? '▶' : '◀';
        bL.style.left = lClosed ? '0px' : (left.offsetWidth + 'px');
      }
      if (bR && right) {
        bR.textContent = rClosed ? '◀' : '▶';
        bR.style.right = rClosed ? '0px' : (right.offsetWidth + 'px');
      }
    };

    const updateAll = () => {
      syncPositions();
      setTimeout(syncPositions, 260);
      if (typeof window.fitZoom === 'function') setTimeout(window.fitZoom, 270);
    };

    if (left && !document.getElementById('toggleLeftBtn')) {
      const btnL = document.createElement('button');
      btnL.id = 'toggleLeftBtn';
      btnL.type = 'button';
      btnL.className = 'drawer-toggle-btn';
      btnL.title = 'Painel Esquerdo';
      btnL.onclick = () => {
        const opening = document.body.classList.contains('left-collapsed');
        document.body.classList.toggle('left-collapsed');
        if (opening && isMobile() && right) document.body.classList.add('right-collapsed');
        updateAll();
      };
      document.body.appendChild(btnL);
    }

    if (right && !document.getElementById('toggleRightBtn')) {
      const btnR = document.createElement('button');
      btnR.id = 'toggleRightBtn';
      btnR.type = 'button';
      btnR.className = 'drawer-toggle-btn';
      btnR.title = 'Painel Direito';
      btnR.onclick = () => {
        const opening = document.body.classList.contains('right-collapsed');
        document.body.classList.toggle('right-collapsed');
        if (opening && isMobile() && left) document.body.classList.add('left-collapsed');
        updateAll();
      };
      document.body.appendChild(btnR);
    }

    window.addEventListener('resize', syncPositions);
    updateAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupDrawers);
  } else {
    setupDrawers();
  }
})();

// --- TUTORIAL INTERATIVO ---
(function() {
  const style = document.createElement('style');
  style.textContent = `
    #lbsTourBackdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.72); z-index: 99990;
      display: none; transition: opacity 0.25s;
    }
    .lbs-tour-highlight {
      position: relative !important; z-index: 99995 !important;
      box-shadow: 0 0 0 4px #4da6ff, 0 0 25px rgba(77, 166, 255, 0.85) !important;
      border-radius: 8px;
    }
    #lbsTourCard {
      position: fixed; z-index: 99999; width: 320px; max-width: 90vw;
      background: #1e242b; color: #f0f6fc; border: 1px solid #4da6ff;
      border-radius: 10px; padding: 16px; box-shadow: 0 12px 35px rgba(0,0,0,0.85);
      font-family: system-ui, sans-serif; display: none;
    }
    body.light-theme #lbsTourCard { background: #ffffff; color: #1e293b; border-color: #0066cc; }
    #lbsTourTitle { margin: 0 0 6px 0; font-size: 1rem; color: #4da6ff; font-weight: bold; }
    body.light-theme #lbsTourTitle { color: #0066cc; }
    #lbsTourText { margin: 0 0 14px 0; font-size: 0.86rem; line-height: 1.45; }
    .lbs-tour-footer { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .lbs-tour-step { font-size: 0.78rem; color: #8b949e; font-weight: bold; }
    .lbs-tour-btns { display: flex; gap: 6px; }
    .lbs-tour-btns button { width: auto !important; padding: 6px 12px !important; font-size: 0.8rem !important; border-radius: 6px; cursor: pointer; }
    #lbsHelpFloatingBtn {
      position: fixed; bottom: 14px; right: 14px; z-index: 9990;
      width: auto !important; padding: 7px 12px !important; border-radius: 20px !important;
      background: #1e1e1e !important; color: #4da6ff !important; border: 1px solid #444 !important;
      font-size: 0.8rem !important; box-shadow: 0 3px 12px rgba(0,0,0,0.6); cursor: pointer;
    }
    body.light-theme #lbsHelpFloatingBtn { background: #ffffff !important; color: #0066cc !important; border-color: #cbd5e1 !important; }
  `;
  document.head.appendChild(style);

  const getPageKey = () => {
    const p = location.pathname.toLowerCase();
    if (p.includes('mesclador')) return 'mesclador';
    if (p.includes('galeria')) return 'galeria';
    return 'editor';
  };

  const STEPS = {
    editor: [
      {
        sel: '#resolution', side: 'left',
        pt: ['1. Resolução & Orientação', 'Escolha a proporção da tela do seu celular (Retrato ou Paisagem).'],
        en: ['1. Resolution & Orientation', 'Choose your phone screen aspect ratio (Portrait or Landscape).']
      },
      {
        sel: '#frameBox', side: 'left',
        pt: ['2. Telas & Molduras', 'Defina qual tela é principal (GBA ou GBC) e aplique uma moldura pronta ou PNG próprio.'],
        en: ['2. Screens & Frames', 'Set the main screen (GBA or GBC) and apply a built-in bezel or custom PNG.']
      },
      {
        sel: '#bgInput', side: 'left',
        pt: ['3. Fundo & Recorte', 'Carregue a imagem de fundo. A área da tela é recortada com transparência automaticamente na exportação.'],
        en: ['3. Background & Cutout', 'Upload your background image. The screen area is automatically cut out transparently on export.']
      },
      {
        sel: '#workspace', side: 'none',
        pt: ['4. Área de Edição', 'Arraste botões, use Setas para 1px, ou segure Shift+Clique em vários botões para alinhar espaçamento.'],
        en: ['4. Canvas Workspace', 'Drag buttons, use Arrow keys for 1px nudges, or Shift+Click multiple buttons to align spacing.']
      },
      {
        sel: '#inspector', side: 'right',
        pt: ['5. Ajustes & Arte do Botão', 'Ajuste coordenadas exatas ou carregue um PNG transparente individual para cada botão, depois clique em Exportar.'],
        en: ['5. Inspector & Button Art', 'Fine-tune coordinates or load individual transparent PNGs per button, then click Export.']
      }
    ],
    mesclador: [
      {
        sel: '#leftSidebar', side: 'left',
        pt: ['1. Adicionar Layouts', 'Carregue 2 ou mais arquivos .lbskin (ex: Retrato + Paisagem) para unir em um único pacote universal.'],
        en: ['1. Add Layouts', 'Load 2 or more .lbskin files (e.g., Portrait + Landscape) to merge into one universal package.']
      },
      {
        sel: '#workspace', side: 'none',
        pt: ['2. Cobertura & Prévia', 'Confira quais proporções já estão cobertas e baixe a imagem 16:9 de referência para a Galeria.'],
        en: ['2. Coverage & Preview', 'Check which aspect ratios are covered and download the 16:9 reference sheet for the Gallery.']
      }
    ],
    galeria: [
      {
        sel: '#leftSidebar', side: 'left',
        pt: ['1. Buscar & Enviar Skins', 'Filtre skins por nome ou autor e veja como enviar suas próprias criações para a comunidade.'],
        en: ['1. Search & Submit Skins', 'Filter skins by name or author and learn how to submit your creations to the community.']
      },
      {
        sel: '#workspace', side: 'none',
        pt: ['2. Visualizar & Baixar', 'Clique na capa de qualquer skin para ampliar em tela cheia e baixe o pacote .lbskin pronto para usar.'],
        en: ['2. Preview & Download', 'Click any skin cover to zoom in full screen and download the ready-to-use .lbskin package.']
      }
    ]
  };

  let curIdx = 0;
  let activeEl = null;

  function clearHighlight() {
    if (activeEl) {
      activeEl.classList.remove('lbs-tour-highlight');
      activeEl = null;
    }
  }

  function closeTour() {
    clearHighlight();
    document.getElementById('lbsTourBackdrop').style.display = 'none';
    document.getElementById('lbsTourCard').style.display = 'none';
    localStorage.setItem('lbs_tour_done_' + getPageKey(), '1');
  }

  function showStep(idx) {
    const list = STEPS[getPageKey()];
    if (idx < 0 || idx >= list.length) return closeTour();
    curIdx = idx;
    const step = list[idx];
    const isEn = (localStorage.getItem('lbs_lang') || 'pt') === 'en';
    const [title, text] = isEn ? step.en : step.pt;

    // Abre a barra lateral correspondente caso esteja recolhida
    if (step.side === 'left' && document.body.classList.contains('left-collapsed')) {
      document.getElementById('toggleLeftBtn')?.click();
    } else if (step.side === 'right' && document.body.classList.contains('right-collapsed')) {
      document.getElementById('toggleRightBtn')?.click();
    }

    clearHighlight();
    const target = document.querySelector(step.sel);
    const card = document.getElementById('lbsTourCard');
    document.getElementById('lbsTourBackdrop').style.display = 'block';
    card.style.display = 'block';

    document.getElementById('lbsTourTitle').textContent = title;
    document.getElementById('lbsTourText').textContent = text;
    document.getElementById('lbsTourStep').textContent = `${idx + 1} / ${list.length}`;
    document.getElementById('lbsTourPrev').style.display = idx === 0 ? 'none' : 'inline-block';
    document.getElementById('lbsTourPrev').textContent = isEn ? 'Back' : 'Anterior';
    document.getElementById('lbsTourNext').textContent = idx === list.length - 1 ? (isEn ? 'Finish' : 'Concluir') : (isEn ? 'Next' : 'Próximo');
    document.getElementById('lbsTourSkip').textContent = isEn ? 'Skip' : 'Pular';

    if (target) {
      activeEl = target;
      target.classList.add('lbs-tour-highlight');
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const rect = target.getBoundingClientRect();
      let top = Math.min(window.innerHeight - 210, Math.max(16, rect.top + 12));
      let left = rect.right + 16;
      if (left + 330 > window.innerWidth) left = Math.max(16, rect.left - 336);
      if (step.sel === '#workspace' || window.innerWidth <= 768) {
        left = Math.max(16, Math.round((window.innerWidth - 320) / 2));
        top = Math.max(56, Math.round(window.innerHeight * 0.25));
      }
      card.style.top = top + 'px';
      card.style.left = left + 'px';
    }
  }

  function startTour() {
    showStep(0);
  }

  function initTourUI() {
    const bd = document.createElement('div');
    bd.id = 'lbsTourBackdrop';
    bd.onclick = closeTour;

    const card = document.createElement('div');
    card.id = 'lbsTourCard';
    card.innerHTML = `
      <h4 id="lbsTourTitle"></h4>
      <p id="lbsTourText"></p>
      <div class="lbs-tour-footer">
        <span class="lbs-tour-step" id="lbsTourStep"></span>
        <div class="lbs-tour-btns">
          <button type="button" class="secondary" id="lbsTourSkip">Pular</button>
          <button type="button" class="secondary" id="lbsTourPrev">Anterior</button>
          <button type="button" id="lbsTourNext">Próximo</button>
        </div>
      </div>
    `;

    const helpBtn = document.createElement('button');
    helpBtn.id = 'lbsHelpFloatingBtn';
    helpBtn.type = 'button';
    helpBtn.textContent = '❓ Tutorial';
    helpBtn.onclick = startTour;

    document.body.appendChild(bd);
    document.body.appendChild(card);
    document.body.appendChild(helpBtn);

    document.getElementById('lbsTourSkip').onclick = closeTour;
    document.getElementById('lbsTourPrev').onclick = () => showStep(curIdx - 1);
    document.getElementById('lbsTourNext').onclick = () => showStep(curIdx + 1);

    if (!localStorage.getItem('lbs_tour_done_' + getPageKey())) {
      setTimeout(startTour, 600);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTourUI);
  } else {
    initTourUI();
  }
})();

// --- PWA INSTALL ---
(function() {
  if (!document.querySelector('link[rel="manifest"]')) {
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.json';
    document.head.appendChild(link);
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#1e1e1e';
    document.head.appendChild(meta);
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const left = document.getElementById('leftSidebar');
    if (left && !document.getElementById('btnInstallPWA')) {
      const btn = document.createElement('button');
      btn.id = 'btnInstallPWA';
      btn.type = 'button';
      btn.style.cssText = 'background:#2e7d32; color:#fff; margin-top:4px;';
      btn.textContent = (localStorage.getItem('lbs_lang') === 'en') ? '📲 Install App' : '📲 Instalar App';
      btn.onclick = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') btn.remove();
        deferredPrompt = null;
      };
      left.insertBefore(btn, left.children[2] || null);
    }
  });
})();
