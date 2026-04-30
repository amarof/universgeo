/* =================================================================
   CADASTR — App logic
   - Routeur d'écrans (goToScreen)
   - Topbar dynamique selon l'écran
   - États 1-4 de l'écran de constitution
   ================================================================= */

(function () {
  'use strict';

  // ---- Helpers ---------------------------------------------------
  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'html') node.innerHTML = v;
        else if (k === 'text') node.textContent = v;
        else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function svgUse(id, w, h) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('width', w || 16);
    s.setAttribute('height', h || 16);
    s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS(ns, 'use');
    u.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#' + id);
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  }

  // =================================================================
  // ROUTEUR D'ÉCRANS
  // =================================================================
  var currentScreen = 'list';

  function goToScreen(name, opts) {
    currentScreen = name;
    $$('.screen').forEach(function (s) { s.classList.remove('active'); });
    var target = $('#screen-' + name);
    if (target) target.classList.add('active');
    // Demo bar visible uniquement sur Constitution & Analyse
    var demoBar = $('#demo-bar');
    if (demoBar) {
      demoBar.style.display = (name === 'constitution' || name === 'analyse') ? '' : 'none';
    }
    renderTopbar();
    if (name === 'list') {
      renderList();
    } else if (name === 'constitution') {
      renderConstitution();
    } else if (name === 'analyse') {
      renderAnalyse();
    }
    window.scrollTo && window.scrollTo(0, 0);
  }
  window.goToScreen = goToScreen;
  window.goToScreen = goToScreen;

  // =================================================================
  // TOPBAR DYNAMIQUE
  // =================================================================
  function renderTopbar() {
    var bar = $('#topbar');
    bar.innerHTML = '';

    if (currentScreen === 'list') {
      // ----- Liste des dossiers -----
      var leftL = el('div', { class: 'topbar__left' }, [
        el('span', { class: 'topbar__brand', text: 'CADASTR' }),
        (function () {
          var nav = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
          nav.appendChild(el('span', { class: 'crumbs__current', text: 'Dossiers' }));
          return nav;
        })()
      ]);
      var centerL = el('div', { class: 'topbar__center' }, [
        (function () {
          var chip = el('span', { class: 'progress-chip', 'aria-label': 'Total dossiers' });
          chip.appendChild(el('span', { class: 'progress-chip__count', text: '12' }));
          chip.appendChild(el('span', { text: 'dossiers' }));
          chip.appendChild(el('span', { class: 'crumbs__sep', text: '·' }));
          chip.appendChild(el('span', { class: 'progress-chip__count', text: '3' }));
          chip.appendChild(el('span', { text: 'en cours' }));
          return chip;
        })()
      ]);
      var newBtn = el('button', { class: 'btn-primary', type: 'button',
        onclick: function () { goToScreen('id'); }
      });
      newBtn.appendChild(document.createTextNode('+ Nouveau dossier'));
      var gearL = el('button', { class: 'topbar__icon-btn', type: 'button', 'aria-label': 'Paramètres' });
      var nsL = 'http://www.w3.org/2000/svg';
      var sgL = document.createElementNS(nsL, 'svg');
      sgL.setAttribute('width', 14); sgL.setAttribute('height', 14);
      sgL.setAttribute('viewBox', '0 0 16 16'); sgL.setAttribute('fill', 'none');
      var pgL = document.createElementNS(nsL, 'circle');
      pgL.setAttribute('cx', 8); pgL.setAttribute('cy', 8); pgL.setAttribute('r', 2.2);
      pgL.setAttribute('stroke', 'currentColor'); pgL.setAttribute('stroke-width', 1.4);
      sgL.appendChild(pgL);
      var pgL2 = document.createElementNS(nsL, 'path');
      pgL2.setAttribute('d', 'M8 1.5v2.2M8 12.3v2.2M14.5 8h-2.2M3.7 8H1.5M12.6 3.4l-1.5 1.5M4.9 11.1l-1.5 1.5M12.6 12.6l-1.5-1.5M4.9 4.9L3.4 3.4');
      pgL2.setAttribute('stroke', 'currentColor'); pgL2.setAttribute('stroke-width', 1.4); pgL2.setAttribute('stroke-linecap', 'round');
      sgL.appendChild(pgL2);
      gearL.appendChild(sgL);
      var rightL = el('div', { class: 'topbar__right' }, [newBtn, gearL]);
      bar.appendChild(leftL); bar.appendChild(centerL); bar.appendChild(rightL);

    } else if (currentScreen === 'id') {
      // ----- Identification -----
      var backId = el('button', {
        class: 'topbar__back', type: 'button', 'aria-label': 'Retour aux dossiers',
        onclick: function () { goToScreen('list'); }
      });
      backId.appendChild(svgUse('i-arrow-l', 14, 14));
      backId.appendChild(el('span', { text: 'Dossiers' }));

      var left = el('div', { class: 'topbar__left' }, [
        backId,
        el('span', { class: 'topbar__brand', text: 'CADASTR' }),
        (function () {
          var nav = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
          nav.appendChild(el('span', { text: 'Dossiers' }));
          nav.appendChild(el('span', { class: 'crumbs__sep', text: '/' }));
          nav.appendChild(el('span', { class: 'crumbs__current', text: 'Nouveau dossier' }));
          return nav;
        })()
      ]);
      var center = el('div', { class: 'topbar__center' }, [
        (function () {
          var chip = el('span', { class: 'progress-chip', 'aria-label': 'Progression' });
          chip.appendChild(el('span', { class: 'status-dot status-dot--gray' }));
          chip.appendChild(el('span', { text: 'Étape' }));
          chip.appendChild(el('span', { class: 'progress-chip__count', text: '1 / 4' }));
          return chip;
        })()
      ]);
      var right = el('div', { class: 'topbar__right' }, [
        el('button', { class: 'btn-secondary', type: 'button', text: 'Annuler',
          onclick: function () { goToScreen('list'); }
        })
      ]);
      bar.appendChild(left); bar.appendChild(center); bar.appendChild(right);

    } else if (currentScreen === 'constitution') {
      // ----- Constitution -----
      var backBtn = el('button', {
        class: 'topbar__back', type: 'button', 'aria-label': 'Retour',
        onclick: function () { goToScreen('id'); }
      });
      backBtn.appendChild(svgUse('i-arrow-l', 14, 14));
      backBtn.appendChild(el('span', { text: 'Retour' }));

      var crumbs = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
      crumbs.appendChild(el('span', { text: 'Nouveau dossier' }));
      crumbs.appendChild(el('span', { class: 'crumbs__sep', text: '—' }));
      crumbs.appendChild(el('span', { class: 'crumbs__current', text: '5 Place de la 14e rue, Laval' }));
      crumbs.appendChild(el('span', { class: 'crumbs__sep', text: '·' }));
      crumbs.appendChild(el('span', { class: 'crumbs__lot', text: '1 640 687' }));

      var leftC = el('div', { class: 'topbar__left' }, [backBtn, crumbs]);

      // Indicateur "X / Y documents fournis"
      var totals = computeTotals(state.demoState);
      var chip = el('span', { class: 'progress-chip', 'aria-label': 'Progression' });
      chip.appendChild(el('span', {
        class: 'status-dot ' + (totals.filled > 0 ? 'status-dot--blue' : 'status-dot--gray')
      }));
      chip.appendChild(el('span', { class: 'progress-chip__count', text: totals.filled + ' / ' + totals.total }));
      chip.appendChild(el('span', { text: 'documents fournis' }));
      var centerC = el('div', { class: 'topbar__center' }, [chip]);

      var openBtn = el('button', { class: 'btn-primary', type: 'button',
        onclick: function () { if (!openBtn.hasAttribute('disabled')) goToScreen('analyse'); }
      });
      openBtn.appendChild(document.createTextNode('Ouvrir le dossier d\'analyse'));
      openBtn.appendChild((function(){
        var ns='http://www.w3.org/2000/svg';
        var s=document.createElementNS(ns,'svg');
        s.setAttribute('width',14);s.setAttribute('height',14);
        s.setAttribute('viewBox','0 0 16 16');s.setAttribute('fill','none');
        var p=document.createElementNS(ns,'path');
        p.setAttribute('d','M3.5 8h9M8.5 4l4 4-4 4');
        p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.6');
        p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');
        s.appendChild(p); return s;
      })());
      if (totals.filled === 0) openBtn.setAttribute('disabled', '');
      var rightC = el('div', { class: 'topbar__right' }, [openBtn]);

      bar.appendChild(leftC); bar.appendChild(centerC); bar.appendChild(rightC);

    } else if (currentScreen === 'rapport') {
      // ----- Rapport validé -----
      var backR = el('button', {
        class: 'topbar__back', type: 'button', 'aria-label': 'Retour aux dossiers',
        onclick: function () { goToScreen('list'); }
      });
      backR.appendChild(svgUse('i-arrow-l', 14, 14));
      backR.appendChild(el('span', { text: 'Retour aux dossiers' }));

      var crumbsR = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
      crumbsR.appendChild(el('span', { text: 'Dossiers' }));
      crumbsR.appendChild(el('span', { class: 'crumbs__sep', text: '/' }));
      crumbsR.appendChild(el('span', { text: 'Rapport' }));
      crumbsR.appendChild(el('span', { class: 'crumbs__sep', text: '·' }));
      crumbsR.appendChild(el('span', { class: 'crumbs__lot', text: '5 123 456' }));
      crumbsR.appendChild(el('span', { class: 'crumbs__sep', text: '—' }));
      crumbsR.appendChild(el('span', { class: 'crumbs__current', text: '234 chemin du Tour-du-Lac, Sainte-Adèle' }));

      var leftR = el('div', { class: 'topbar__left' }, [backR, crumbsR]);

      // Bouton "Modifier le dossier" (icône crayon)
      var editBtn = el('button', { class: 'btn-secondary', type: 'button',
        onclick: function () { goToScreen('analyse'); }
      });
      var nsR = 'http://www.w3.org/2000/svg';
      var pen = document.createElementNS(nsR, 'svg');
      pen.setAttribute('width', 13); pen.setAttribute('height', 13);
      pen.setAttribute('viewBox', '0 0 16 16'); pen.setAttribute('fill', 'none');
      var penP = document.createElementNS(nsR, 'path');
      penP.setAttribute('d', 'M11.5 2.5l2 2-8 8H3.5v-2l8-8z');
      penP.setAttribute('stroke', 'currentColor'); penP.setAttribute('stroke-width', '1.4');
      penP.setAttribute('stroke-linejoin', 'round');
      pen.appendChild(penP);
      editBtn.appendChild(pen);
      editBtn.appendChild(document.createTextNode('Modifier le dossier'));

      // Bouton "Imprimer"
      var printBtn = el('button', { class: 'btn-secondary', type: 'button',
        onclick: function () { try { window.print(); } catch (e) {} }
      });
      var printSvg = document.createElementNS(nsR, 'svg');
      printSvg.setAttribute('width', 13); printSvg.setAttribute('height', 13);
      printSvg.setAttribute('viewBox', '0 0 16 16'); printSvg.setAttribute('fill', 'none');
      var pp1 = document.createElementNS(nsR, 'path');
      pp1.setAttribute('d', 'M4 6V2.5h8V6');
      pp1.setAttribute('stroke', 'currentColor'); pp1.setAttribute('stroke-width', '1.3'); pp1.setAttribute('stroke-linejoin', 'round');
      printSvg.appendChild(pp1);
      var pp2 = document.createElementNS(nsR, 'rect');
      pp2.setAttribute('x', 2); pp2.setAttribute('y', 6); pp2.setAttribute('width', 12); pp2.setAttribute('height', 6);
      pp2.setAttribute('rx', 1); pp2.setAttribute('stroke', 'currentColor'); pp2.setAttribute('stroke-width', '1.3'); pp2.setAttribute('fill', 'none');
      printSvg.appendChild(pp2);
      var pp3 = document.createElementNS(nsR, 'rect');
      pp3.setAttribute('x', 4); pp3.setAttribute('y', 10); pp3.setAttribute('width', 8); pp3.setAttribute('height', 4);
      pp3.setAttribute('stroke', 'currentColor'); pp3.setAttribute('stroke-width', '1.3'); pp3.setAttribute('fill', 'none');
      printSvg.appendChild(pp3);
      printBtn.appendChild(printSvg);
      printBtn.appendChild(document.createTextNode('Imprimer'));

      // Bouton primaire "Télécharger PDF"
      var pdfBtn = el('button', { class: 'btn-primary', type: 'button',
        onclick: function () { showToast && showToast('Génération du PDF…', 'info'); }
      });
      var dl = document.createElementNS(nsR, 'svg');
      dl.setAttribute('width', 13); dl.setAttribute('height', 13);
      dl.setAttribute('viewBox', '0 0 16 16'); dl.setAttribute('fill', 'none');
      var dlP = document.createElementNS(nsR, 'path');
      dlP.setAttribute('d', 'M8 2.5v8M5 7.5l3 3 3-3M3 13h10');
      dlP.setAttribute('stroke', 'currentColor'); dlP.setAttribute('stroke-width', '1.5'); dlP.setAttribute('stroke-linecap', 'round'); dlP.setAttribute('stroke-linejoin', 'round');
      dl.appendChild(dlP);
      pdfBtn.appendChild(dl);
      pdfBtn.appendChild(document.createTextNode('Télécharger PDF'));

      var rightR = el('div', { class: 'topbar__right' }, [editBtn, printBtn, pdfBtn]);
      bar.appendChild(leftR);
      bar.appendChild(el('div', { class: 'topbar__center' }));
      bar.appendChild(rightR);

    } else if (currentScreen === 'analyse') {
      // ----- Analyse -----
      var backA = el('button', {
        class: 'topbar__back', type: 'button', 'aria-label': 'Retour',
        onclick: function () { goToScreen('constitution'); }
      });
      backA.appendChild(svgUse('i-arrow-l', 14, 14));
      backA.appendChild(el('span', { text: 'Retour à la constitution' }));

      var crumbsA = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
      crumbsA.appendChild(el('span', { text: 'Dossier' }));
      crumbsA.appendChild(el('span', { class: 'crumbs__lot', text: '1 640 687' }));
      crumbsA.appendChild(el('span', { class: 'crumbs__sep', text: '—' }));
      crumbsA.appendChild(el('span', { class: 'crumbs__current', text: '5 Place de la 14e rue, Laval' }));

      var leftA = el('div', { class: 'topbar__left' }, [backA, crumbsA]);

      var chipA = el('span', { class: 'progress-chip', 'aria-label': 'Progression' });
      chipA.appendChild(el('span', { class: 'status-dot status-dot--blue' }));
      chipA.appendChild(el('span', { class: 'progress-chip__count', text: '62 / 87' }));
      chipA.appendChild(el('span', { text: 'entités validées' }));
      var centerA = el('div', { class: 'topbar__center' }, [chipA]);

      var genBtn = el('button', { class: 'btn-primary', type: 'button' });
      var docIcon = svgUse('i-doc', 14, 14);
      genBtn.appendChild(docIcon);
      genBtn.appendChild(document.createTextNode('Générer rapport préliminaire'));

      var gear = el('button', { class: 'topbar__icon-btn', type: 'button', 'aria-label': 'Paramètres' });
      var ns2 = 'http://www.w3.org/2000/svg';
      var sg = document.createElementNS(ns2, 'svg');
      sg.setAttribute('width', 14); sg.setAttribute('height', 14);
      sg.setAttribute('viewBox', '0 0 16 16'); sg.setAttribute('fill', 'none');
      var pg = document.createElementNS(ns2, 'circle');
      pg.setAttribute('cx', 8); pg.setAttribute('cy', 8); pg.setAttribute('r', 2.2);
      pg.setAttribute('stroke', 'currentColor'); pg.setAttribute('stroke-width', 1.4);
      sg.appendChild(pg);
      var pg2 = document.createElementNS(ns2, 'path');
      pg2.setAttribute('d', 'M8 1.5v2.2M8 12.3v2.2M14.5 8h-2.2M3.7 8H1.5M12.6 3.4l-1.5 1.5M4.9 11.1l-1.5 1.5M12.6 12.6l-1.5-1.5M4.9 4.9L3.4 3.4');
      pg2.setAttribute('stroke', 'currentColor'); pg2.setAttribute('stroke-width', 1.4); pg2.setAttribute('stroke-linecap', 'round');
      sg.appendChild(pg2);
      gear.appendChild(sg);

      var rightA = el('div', { class: 'topbar__right' }, [genBtn, gear]);

      bar.appendChild(leftA); bar.appendChild(centerA); bar.appendChild(rightA);
    }
  }

  // =================================================================
  // ÉTAT — modèle de données
  // =================================================================
  var DOC_TYPES = {
    fiche:     { label: 'Fiche cadastrale',   icon: 'i-doc' },
    index:     { label: 'Index informatisé',  icon: 'i-doc-list' },
    plan:      { label: 'Plan / Extrait',      icon: 'i-map' },
    indexMs:   { label: 'Index manuscrit',    icon: 'i-script' },
    livre:     { label: 'Livre de renvoi',    icon: 'i-book' },
  };

  // Définitions des 4 états (chaîne cadastrale + slots)
  var STATES = {
    1: {
      lots: [
        {
          id: 'L1', num: '1 640 687', meta: 'Cadastre du Québec, 2000', ancien: false,
          slots: [
            { type: 'fiche', filled: false },
            { type: 'index', filled: false },
            { type: 'plan',  filled: false },
          ]
        }
      ],
      showActes: false,
      newLot: null
    },
    2: {
      lots: [
        {
          id: 'L1', num: '1 640 687', meta: 'Cadastre du Québec, 2000', ancien: false,
          slots: [
            { type: 'fiche', filled: true, file: '1_640_687_Fiche.pdf', size: '142 Ko' },
            { type: 'index', filled: false },
            { type: 'plan',  filled: false },
          ]
        },
        {
          id: 'L2', num: '275-414', meta: 'Paroisse de Saint-Martin, 1962', ancien: false,
          slots: [
            { type: 'fiche', filled: false },
            { type: 'index', filled: false },
            { type: 'plan',  filled: false },
          ]
        }
      ],
      showActes: false,
      newLot: 'L2'
    },
    3: {
      lots: [
        {
          id: 'L1', num: '1 640 687', meta: 'Cadastre du Québec, 2000', ancien: false,
          slots: [
            { type: 'fiche', filled: true, file: '1_640_687_Fiche.pdf', size: '142 Ko' },
            { type: 'index', filled: false },
            { type: 'plan',  filled: false },
          ]
        },
        {
          id: 'L2', num: '275-414', meta: 'Paroisse de Saint-Martin, 1962', ancien: false,
          slots: [
            { type: 'fiche', filled: true, file: '275414_Fiche.pdf', size: '128 Ko' },
            { type: 'index', filled: false },
            { type: 'plan',  filled: false },
          ]
        },
        {
          id: 'L3', num: '275', meta: 'Paroisse de Saint-Martin, 1877', ancien: true,
          slots: [
            { type: 'indexMs', filled: false },
            { type: 'livre',   filled: false },
            { type: 'plan',    filled: false },
          ]
        }
      ],
      showActes: false,
      newLot: 'L3'
    },
    4: {
      lots: [
        {
          id: 'L1', num: '1 640 687', meta: 'Cadastre du Québec, 2000', ancien: false,
          slots: [
            { type: 'fiche', filled: true, file: '1_640_687_Fiche.pdf', size: '142 Ko' },
            { type: 'index', filled: true, file: '1_640_687_1_1_pdf.pdf', size: '67 Ko' },
            { type: 'plan',  filled: true, file: 'Extrait_1_640_687.pdf', size: '512 Ko' },
          ]
        },
        {
          id: 'L2', num: '275-414', meta: 'Paroisse de Saint-Martin, 1962', ancien: false,
          slots: [
            { type: 'fiche', filled: true, file: '275414_Fiche.pdf', size: '128 Ko' },
            { type: 'index', filled: true, file: '275414_1_2_pdf.pdf', size: '94 Ko' },
            { type: 'plan',  filled: false },
          ]
        },
        {
          id: 'L3', num: '275', meta: 'Paroisse de Saint-Martin, 1877', ancien: true,
          slots: [
            { type: 'indexMs', filled: true, file: '275_1_44_pdf.pdf', size: '2.1 Mo', warn: true },
            { type: 'livre',   filled: true, file: '275414_LRE_7021.pdf', size: '480 Ko' },
            { type: 'plan',    filled: false },
          ]
        }
      ],
      showActes: true,
      newLot: null
    }
  };

  var state = {
    demoState: 1,
    prevDemoState: null
  };

  function getStateData() { return STATES[state.demoState]; }

  function computeTotals(stateNum) {
    var data = STATES[stateNum];
    var filled = 0, total = 0, manual = 0;
    data.lots.forEach(function (lot) {
      lot.slots.forEach(function (slot) {
        total += 1;
        if (slot.filled) filled += 1;
        if (slot.filled && slot.warn) manual += 1;
      });
    });
    return { filled: filled, total: total, missing: total - filled, manual: manual };
  }

  // =================================================================
  // RENDU — Constitution
  // =================================================================
  function renderConstitution() {
    var data = getStateData();
    var host = $('#lot-cards');
    host.innerHTML = '';
    data.lots.forEach(function (lot) {
      host.appendChild(renderLotCard(lot));
    });

    // Section Actes
    var actesHost = $('#actes-section');
    actesHost.innerHTML = '';
    if (data.showActes) actesHost.appendChild(renderActes());

    // Footer recap
    renderFooter();
    // Topbar (chip dépend de l'état)
    if (currentScreen === 'constitution') renderTopbar();

    // Active button on demo bar
    $$('.demo-btn').forEach(function (b) {
      b.classList.toggle('active', String(state.demoState) === b.getAttribute('data-state'));
    });
  }

  function renderLotCard(lot) {
    var card = el('div', { class: 'lot-card' + (lot.ancien ? ' lot-card--ancien' : '') });

    var head = el('div', { class: 'lot-card__head' });

    var headLeft = el('div', { class: 'lot-card__head-left' });
    headLeft.appendChild(el('span', { class: 'lot-card__kicker', text: 'LOT' }));
    headLeft.appendChild(el('span', { class: 'lot-card__num', text: lot.num }));
    headLeft.appendChild(el('span', { class: 'lot-card__meta', text: lot.meta }));

    var headRight = el('div', { class: 'lot-card__head-right' });
    if (lot.ancien) {
      var ancienTag = el('span', { class: 'lot-tag-ancien' });
      ancienTag.appendChild(svgUse('i-warn', 12, 12));
      ancienTag.appendChild(el('span', { text: 'Lot ancien — pré-1980' }));
      headRight.appendChild(ancienTag);
    }
    var filled = lot.slots.filter(function (s) { return s.filled; }).length;
    var total = lot.slots.length;
    var complete = filled === total;
    var prog = el('span', { class: 'lot-progress' + (complete ? ' lot-progress--complete' : '') });
    prog.appendChild(el('span', { text: filled + ' / ' + total }));
    if (complete) {
      var ck = svgUse('i-check', 11, 11);
      ck.style.color = '#15803D';
      prog.appendChild(ck);
    }
    headRight.appendChild(prog);

    head.appendChild(headLeft);
    head.appendChild(headRight);
    card.appendChild(head);

    var slotsGrid = el('div', { class: 'lot-card__slots' });
    lot.slots.forEach(function (slot) {
      slotsGrid.appendChild(renderSlot(slot));
    });
    card.appendChild(slotsGrid);

    return card;
  }

  function renderSlot(slot) {
    var t = DOC_TYPES[slot.type];
    if (!slot.filled) {
      var empty = el('div', { class: 'slot slot--empty', tabindex: '0' });
      var icon = svgUse(t.icon, 28, 28);
      icon.classList.add('slot__icon');
      empty.appendChild(icon);
      empty.appendChild(el('span', { class: 'slot__type', text: t.label }));
      empty.appendChild(el('span', { class: 'slot__hint', text: 'Déposer le PDF' }));
      return empty;
    }

    var box = el('div', { class: 'slot slot--filled' });
    var top = el('div', { class: 'slot__top' });

    var typeLine = el('span', { class: 'slot__type-line' });
    typeLine.appendChild(svgUse('i-check', 11, 11));
    typeLine.appendChild(el('span', { text: t.label }));
    top.appendChild(typeLine);

    var rm = el('button', { class: 'slot__remove', type: 'button', 'aria-label': 'Retirer' });
    rm.appendChild(svgUse('i-x', 12, 12));
    top.appendChild(rm);

    box.appendChild(top);
    box.appendChild(el('span', { class: 'slot__filename', text: slot.file, title: slot.file }));
    box.appendChild(el('span', { class: 'slot__filesize', text: slot.size }));

    if (slot.warn) {
      var warn = el('span', { class: 'slot__warning' });
      warn.appendChild(svgUse('i-warn', 11, 11));
      warn.appendChild(el('span', { text: 'Analyse manuelle requise' }));
      box.appendChild(warn);
    }
    return box;
  }

  // ----- Section Actes (état 4) ----------------------------------
  var ACTES = [
    {
      status: 'missing',
      num: '472 325',
      tag: { text: 'Servitude PASSAGE', cls: 'tag--orange' },
      meta: 'Lot 275 · 1980-09-23 · LAURENTIEN ETABLISSEMENT / CAISSE POP. PONTMAIN',
      tooltip: "Apparaît à la ligne 4 de l'index informatisé du lot 275"
    },
    {
      status: 'missing',
      num: '692 784',
      tag: { text: 'Servitude', cls: 'tag--orange' },
      meta: 'Lot 275-414 · 1988-11-01 · FOURNIER, ANTONIO / DESMARCHAIS, CAROLE',
      tooltip: "Apparaît à la ligne 12 de l'index informatisé du lot 275-414"
    },
    {
      status: 'ok',
      num: '193 562',
      tag: { text: 'Contrat (acquisition)', cls: 'tag--blue' },
      meta: 'AL_64_193_562_pdf.pdf · 89 Ko',
      tooltip: "Acte d'acquisition"
    }
  ];

  function renderActes() {
    var section = el('section', { class: 'actes' });
    var head = el('div', { class: 'actes__head' });
    head.appendChild(el('h2', { class: 'actes__title', text: 'Actes légaux référencés' }));
    head.appendChild(el('span', { class: 'actes__count', text: '2 manquants' }));
    section.appendChild(head);

    var list = el('div', { class: 'actes__list' });
    ACTES.forEach(function (a) {
      var row = el('div', { class: 'acte-row' + (a.status === 'ok' ? ' acte-row--ok' : '') });

      var iconBox = el('div', { class: 'acte-row__icon' });
      iconBox.appendChild(a.status === 'ok' ? svgUse('i-check', 16, 16) : svgUse('i-doc', 18, 18));
      row.appendChild(iconBox);

      var body = el('div', {});
      var title = el('div', { class: 'acte-row__title' });
      title.appendChild(el('span', { class: 'acte-row__num', text: 'Acte ' + a.num }));
      title.appendChild(el('span', { class: 'tag ' + a.tag.cls, text: a.tag.text }));
      body.appendChild(title);
      body.appendChild(el('div', { class: 'acte-row__meta', text: a.meta }));
      row.appendChild(body);

      // Action col (dépose ou statut)
      if (a.status === 'missing') {
        var btn = el('button', { class: 'acte-row__action', type: 'button' });
        btn.appendChild(svgUse('i-plus', 12, 12));
        btn.appendChild(el('span', { text: 'Déposer le PDF' }));
        row.appendChild(btn);
      } else {
        var ok = el('span', { class: 'acte-row__ok' });
        ok.appendChild(svgUse('i-check', 13, 13));
        ok.appendChild(el('span', { text: 'Fourni' }));
        row.appendChild(ok);
      }

      // Info icon w/ tooltip
      var info = el('span', { class: 'info-icon', 'data-tooltip': a.tooltip, tabindex: '0' });
      info.appendChild(svgUse('i-info', 16, 16));
      row.appendChild(info);

      list.appendChild(row);
    });
    section.appendChild(list);
    return section;
  }

  // ----- Footer recap --------------------------------------------
  function renderFooter() {
    var t = computeTotals(state.demoState);
    var recap = $('#recap');
    recap.innerHTML = '';

    var line1 = el('div', { class: 'recap__line1' });
    var fillTxt = t.filled === 1 ? '1 document fourni' : t.filled + ' documents fourni' + (t.filled > 1 ? 's' : '');
    if (t.filled === 0) fillTxt = '0 documents fournis';
    line1.appendChild(el('strong', { text: fillTxt.split(' ')[0] }));
    line1.appendChild(document.createTextNode(' ' + fillTxt.split(' ').slice(1).join(' ')));
    line1.appendChild(document.createTextNode(' · '));

    var miss = el('span', { class: 'recap__missing' });
    miss.appendChild(el('strong', { text: t.missing }));
    miss.appendChild(document.createTextNode(' manquant' + (t.missing > 1 ? 's' : '')));
    line1.appendChild(miss);

    if (t.manual > 0) {
      line1.appendChild(document.createTextNode(' · '));
      var man = el('span', { class: 'recap__manual', text: t.manual + ' nécessite analyse manuelle' });
      line1.appendChild(man);
    }

    var line2 = el('div', { class: 'recap__line2', text:
      'Tu peux ouvrir le dossier d\'analyse maintenant et compléter les documents manquants plus tard.' });

    recap.appendChild(line1);
    recap.appendChild(line2);

    // Bouton primaire : désactivé seulement à l'état 1
    var btn = $('#open-dossier');
    if (state.demoState === 1) btn.setAttribute('disabled', ''); else btn.removeAttribute('disabled');
  }

  // =================================================================
  // TOAST
  // =================================================================
  function showToast(msg) {
    var host = $('#toast-container');
    var t = el('div', { class: 'toast', role: 'status' });
    t.appendChild(svgUse('i-info', 14, 14));
    t.appendChild(el('span', { text: msg }));
    host.appendChild(t);
    setTimeout(function () {
      t.classList.add('leaving');
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 240);
    }, 4000);
  }

  // =================================================================
  // DEMO BAR
  // =================================================================
  function setDemoState(n) {
    state.prevDemoState = state.demoState;
    state.demoState = n;
    renderConstitution();
    // Toasts sur transitions vers 2 et 3 (nouveau lot détecté)
    if (n === 2 && state.prevDemoState !== 2) {
      showToast('Antécédent détecté : lot 275-414. Une nouvelle carte a été ajoutée.');
    } else if (n === 3 && state.prevDemoState !== 3) {
      showToast('Antécédent détecté : lot 275. Carte ajoutée. (Lot ancien — pré-1980)');
    }
  }

  function bindDemoBar() {
    $$('.demo-btn[data-state]').forEach(function (b) {
      b.addEventListener('click', function () {
        setDemoState(parseInt(b.getAttribute('data-state'), 10));
      });
    });
    $('#demo-next').addEventListener('click', function () {
      var next = state.demoState >= 4 ? 1 : state.demoState + 1;
      setDemoState(next);
    });
  }

  // =================================================================
  // ANALYSE — données + rendu
  // =================================================================
  var DOCS_LIST = [
    { lot: '1 640 687', items: [
      { id: 'd1', name: '1_640_687_Fiche.pdf', type: 'Fiche cadastrale', icon: 'i-doc', ok: true },
      { id: 'd2', name: '1_640_687_1_1_pdf.pdf', type: 'Index informatisé', icon: 'i-doc-list', ok: true, active: true },
      { id: 'd3', name: 'Extrait_1_640_687.pdf', type: 'Plan', icon: 'i-map', ok: true },
      { id: 'd4', name: '1_640_687_DJC-Dossier_701570.pdf', type: 'DJC', icon: 'i-doc', ok: true }
    ]},
    { lot: '275-414', items: [
      { id: 'd5', name: '275414_1_2_pdf.pdf', type: 'Index informatisé', icon: 'i-doc-list', ok: true },
      { id: 'd6', name: '275414_LRE_7021.pdf', type: 'Livre de renvoi 1962', icon: 'i-book', ok: false, warn: true },
      { id: 'd7', name: '275414_PP1_7005.pdf', type: 'Plan', icon: 'i-map', ok: true },
      { id: 'd8', name: 'AL_64_193_562_pdf.pdf', type: 'Acte légal', icon: 'i-doc', ok: true }
    ]},
    { lot: '275', items: [
      { id: 'd9', name: '275_1_44_pdf.pdf', type: 'Index manuscrit', icon: 'i-script', ok: false, warn: true }
    ]}
  ];

  var MISSING_LIST = [
    { num: '472 325', meta: 'Servitude PASSAGE · 1980-09-23' },
    { num: '692 784', meta: 'Servitude · 1988-11-01' },
    { num: '858 922', meta: 'Annulation servitude · 1994-07-28' }
  ];

  var analyseInited = false;

  function renderAnalyse() {
    if (analyseInited) return;
    analyseInited = true;

    // ---- Documents
    var dHost = $('#docs-body');
    dHost.innerHTML = '';
    DOCS_LIST.forEach(function (group) {
      var g = el('div', { class: 'doc-group' });
      g.appendChild(el('span', { class: 'doc-group__label', text: 'Lot ' + group.lot }));
      group.items.forEach(function (it) {
        var item = el('div', { class: 'doc-item' + (it.active ? ' active' : ''), 'data-doc': it.id });
        var ic = svgUse(it.icon, 14, 14);
        ic.classList.add('doc-item__icon');
        item.appendChild(ic);
        var body = el('div', { class: 'doc-item__body' });
        body.appendChild(el('span', { class: 'doc-item__name', text: it.name }));
        body.appendChild(el('span', { class: 'doc-item__type', text: it.type }));
        if (it.warn) {
          var w = el('span', { class: 'doc-item__warn' });
          w.appendChild(svgUse('i-warn', 10, 10));
          w.appendChild(el('span', { text: 'Analyse manuelle requise' }));
          body.appendChild(w);
        }
        item.appendChild(body);
        if (it.ok) {
          var ck = svgUse('i-check', 12, 12);
          ck.classList.add('doc-item__check');
          item.appendChild(ck);
        }
        item.addEventListener('click', function () {
          $$('.doc-item').forEach(function (n) { n.classList.remove('active'); });
          item.classList.add('active');
          var nameEl = $('#pdf-doc-name');
          if (nameEl) nameEl.textContent = it.name;
        });
        g.appendChild(item);
      });
      dHost.appendChild(g);
    });

    // ---- Missing
    var mHost = $('#missing-body');
    mHost.innerHTML = '';
    MISSING_LIST.forEach(function (m) {
      var row = el('div', { class: 'missing-doc', tabindex: '0' });
      var t = el('div', { class: 'missing-doc__title' });
      t.appendChild(el('span', { class: 'status-dot status-dot--orange' }));
      t.appendChild(el('span', { text: 'Acte ' + m.num }));
      row.appendChild(t);
      row.appendChild(el('div', { class: 'missing-doc__meta', text: m.meta }));
      var act = el('div', { class: 'missing-doc__action' });
      act.appendChild(svgUse('i-plus', 11, 11));
      act.appendChild(el('span', { text: 'Déposer le PDF de l\'acte' }));
      row.appendChild(act);
      mHost.appendChild(row);
    });

    // ---- Section toggle (collapse)
    $$('.nav-col .section__header').forEach(function (h) {
      h.addEventListener('click', function () {
        h.parentNode.classList.toggle('collapsed');
      });
    });

    // ---- Tree active
    $$('.tree-node').forEach(function (n) {
      n.addEventListener('click', function () {
        $$('.tree-node').forEach(function (x) { x.classList.remove('active'); });
        n.classList.add('active');
      });
    });

    // ---- Surlignages toggle
    var hl = $('#pdf-toggle-hl');
    if (hl) {
      hl.addEventListener('click', function () {
        var on = hl.classList.toggle('pdf-tb-btn--active');
        var page = $('#pdf-page');
        if (page) page.classList.toggle('hl-off', !on);
      });
    }

    // ---- Module selector (dropdown above tabs)
    var modulePick = $('#module-pick');
    var moduleMenu = $('#module-menu');
    if (modulePick && moduleMenu) {
      modulePick.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = moduleMenu.classList.toggle('open');
        modulePick.classList.toggle('open', open);
        modulePick.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      // Click outside closes the menu
      document.addEventListener('click', function (e) {
        if (!moduleMenu.classList.contains('open')) return;
        if (moduleMenu.contains(e.target) || modulePick.contains(e.target)) return;
        moduleMenu.classList.remove('open');
        modulePick.classList.remove('open');
        modulePick.setAttribute('aria-expanded', 'false');
      });
      // Escape closes
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && moduleMenu.classList.contains('open')) {
          moduleMenu.classList.remove('open');
          modulePick.classList.remove('open');
          modulePick.setAttribute('aria-expanded', 'false');
          modulePick.focus();
        }
      });
      // "Bientôt" items: no action
      $$('#module-menu .module-item--soon').forEach(function (it) {
        it.addEventListener('click', function (e) { e.stopPropagation(); });
      });
    }

    // ---- Right panel : tabs
    $$('.ap-tab').forEach(function (t) {
      t.addEventListener('click', function () { setTab(t.getAttribute('data-tab')); });
    });

    // ---- Why card collapse
    var why = $('#why-card');
    var whyHead = $('#why-head');
    if (whyHead) whyHead.addEventListener('click', function () { why.classList.toggle('open'); });

    // ---- Field rows
    renderFields();
    renderTimeline();
    renderServitudes();
  }

  function setTab(name) {
    $$('.ap-tab').forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-tab') === name); });
    $$('.ap-panel').forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-panel') === name); });
  }

  // ---- Fields data
  var FIELDS = [
    { label: 'Date',         dot: 'green',  value: '1980-09-23', mono: true },
    { label: 'Nature',       dot: 'green',  value: 'Servitude — Passage' },
    { label: '1ère partie',  dot: 'green',  value: 'LAURENTIEN ETABLISSEMENT', mono: true },
    { label: '2ième partie', dot: 'green',  value: 'CAISSE POPULAIRE PONTMAIN (LA)', mono: true },
    { label: 'Lot grevé',    dot: 'green',  value: '275', mono: true, soft: '(au moment de l\'inscription)' },
    { label: 'Lot dominant', dot: 'orange', value: 'à déterminer', todoOrange: true },
    { label: 'Assiette',     dot: 'empty',  value: '⚠ Texte de l\'acte requis pour l\'analyse', todo: true },
    { label: 'Durée',        dot: 'empty',  value: '⚠ Texte de l\'acte requis pour l\'analyse', todo: true }
  ];
  var DOT_CYCLE = ['orange', 'blue', 'green', 'red'];

  function renderFields() {
    var host = $('#fields-list');
    host.innerHTML = '';
    FIELDS.forEach(function (f) {
      var row = el('div', { class: 'field-row', tabindex: '0' });
      var dot = el('span', { class: 'field-row__dot', 'data-state': f.dot, 'aria-label': 'État: ' + f.dot });
      dot.addEventListener('click', function (e) {
        e.stopPropagation();
        var s = dot.getAttribute('data-state');
        if (s === 'empty') { dot.setAttribute('data-state', 'orange'); return; }
        var i = DOT_CYCLE.indexOf(s);
        var next = DOT_CYCLE[(i + 1) % DOT_CYCLE.length];
        dot.setAttribute('data-state', next);
      });
      row.appendChild(dot);
      row.appendChild(el('span', { class: 'field-row__label', text: f.label }));
      var valClasses = ['field-row__value'];
      if (f.mono) valClasses.push('mono');
      if (f.todo) valClasses.push('todo');
      if (f.todoOrange) valClasses.push('todo-orange');
      var val = el('span', { class: valClasses.join(' ') });
      val.appendChild(document.createTextNode(f.value));
      if (f.soft) val.appendChild(el('span', { class: 'meta-soft', text: f.soft }));
      row.appendChild(val);

      row.addEventListener('click', function () {
        $$('.field-row').forEach(function (r) { r.classList.remove('linked-active'); });
        row.classList.add('linked-active');
        scrollPdfToHighlight();
      });
      host.appendChild(row);
    });
  }

  function scrollPdfToHighlight() {
    var vp = $('.pdf-viewport');
    var hl = $('.pdf-table tr.highlight');
    if (!vp || !hl) return;
    var vpRect = vp.getBoundingClientRect();
    var hlRect = hl.getBoundingClientRect();
    var target = vp.scrollTop + (hlRect.top - vpRect.top) - (vp.clientHeight / 2) + (hlRect.height / 2);
    vp.scrollTo({ top: target, behavior: 'smooth' });
  }

  // ---- Timeline data
  var TIMELINE = [
    { date: '1980-09-15', tag: { cls: 'tag-hypo', text: 'Hypothèque' }, num: '471 792', parties: 'CRÉDIT FONCIER → LAURENTIEN ETABLISSEMENT' },
    { date: '1980-09-23', tag: { cls: 'tag-servitude', text: 'Servitude' }, num: '472 325', detail: '— PASSAGE', parties: 'LAURENTIEN ETABLISSEMENT / CAISSE POP. PONTMAIN', active: true },
    { date: '1985-01-03', tag: { cls: 'tag-vente', text: 'Vente' }, num: '568 877', parties: 'LAURENTIEN ETABL. → PLACEMENTS MISH ET GOS · 755 000 $' },
    { date: '1986-02-27', tag: { cls: 'tag-hypo', text: 'Hypothèque' }, num: '597 833', parties: 'CAISSE POP. ST-EUGÈNE → PARÉ, MICHEL · 70 000 $' },
    { date: '1988-11-01', tag: { cls: 'tag-servitude', text: 'Servitude' }, num: '692 784', parties: 'FOURNIER, ANTONIO / DESMARCHAIS, CAROLE' },
    { date: '1994-07-28', tag: { cls: 'tag-radiation', text: 'Annulée' }, num: '858 922', detail: '— Servitude annulée', parties: 'PLACEMENTS MISH ET GOS / CAISSE POP. PONTMAIN', radiated: true },
    { date: '2000-10-03', renov: true, label: 'RÉNOVATION : Remplacement du lot 275 → 1 640 687' }
  ];

  function renderTimeline() {
    var host = $('#timeline');
    host.innerHTML = '';
    TIMELINE.forEach(function (t) {
      var classes = ['timeline-item'];
      if (t.active) classes.push('active');
      if (t.radiated) classes.push('is-radiated');
      if (t.renov) classes.push('is-renov');
      var item = el('div', { class: classes.join(' ') });
      item.appendChild(el('span', { class: 'ti-date', text: t.date }));
      var body = el('div', { class: 'ti-body' });
      if (t.renov) {
        body.appendChild(el('div', { class: 'ti-line2', text: t.label }));
      } else {
        var line1 = el('div', { class: 'ti-line1' });
        line1.appendChild(el('span', { class: 'tag ' + t.tag.cls, text: t.tag.text }));
        line1.appendChild(el('span', { text: t.num }));
        if (t.detail) line1.appendChild(el('span', { class: 'ti-detail', text: t.detail }));
        body.appendChild(line1);
        body.appendChild(el('div', { class: 'ti-line2', text: t.parties }));
      }
      item.appendChild(body);
      item.addEventListener('click', function () {
        $$('.timeline-item').forEach(function (n) { n.classList.remove('active'); });
        item.classList.add('active');
        setTab('detail');
      });
      host.appendChild(item);
    });
  }

  // ---- Servitudes data
  var SERVITUDES = [
    { active: true, date: '1980-09-23', num: '472 325', parties: 'PASSAGE — LAURENTIEN ETABLISSEMENT / CAISSE POP. PONTMAIN', warn: 'Acte non fourni — assiette et durée à déterminer' },
    { date: '1988-11-01', num: '692 784', parties: 'FOURNIER, ANTONIO / DESMARCHAIS, CAROLE', warn: 'Acte non fourni — nature et assiette à déterminer' }
  ];

  function renderServitudes() {
    var host = $('#serv-list');
    host.innerHTML = '';
    SERVITUDES.forEach(function (s) {
      var item = el('div', { class: 'serv-item' + (s.active ? ' active' : '') });
      var top = el('div', { class: 'serv-item__top' });
      var left = el('div', { class: 'serv-item__left' });
      left.appendChild(el('span', { class: 'serv-item__date', text: s.date }));
      left.appendChild(el('span', { class: 'tag tag-servitude', text: 'Servitude' }));
      left.appendChild(el('span', { text: s.num }));
      top.appendChild(left);
      top.appendChild(el('span', { class: 'serv-active-pill', text: 'ACTIVE' }));
      item.appendChild(top);
      item.appendChild(el('div', { class: 'serv-item__parties', text: s.parties }));
      var w = el('div', { class: 'serv-item__warn' });
      w.appendChild(svgUse('i-warn', 12, 12));
      w.appendChild(el('span', { text: s.warn }));
      item.appendChild(w);
      host.appendChild(item);
    });
  }

  // =================================================================
  // RENDU — Liste des dossiers
  // =================================================================
  var DOSSIERS = [
    { id: 'd1',  status: 'encours',    lot: '1 640 687', addr: '5 Place de la 14e rue, Laval',           client: 'Belafi, Stefan',                   serv: 2,  date: 'Aujourd\u2019hui 14:32', ts: 100 },
    { id: 'd2',  status: 'encours',    lot: '2 845 213', addr: '142 rue Saint-Antoine, Montréal',        client: 'Constructions Lefort inc.',        serv: 1,  date: 'Aujourd\u2019hui 11:08', ts: 99  },
    { id: 'd3',  status: 'encours',    lot: '3 472 891', addr: '8745 boul. Henri-Bourassa Est, Montréal', client: 'Tremblay, Marie-Claude',           serv: 0,  date: 'Hier 16:45',             ts: 90  },
    { id: 'd4',  status: 'valide',     lot: '5 123 456', addr: '234 chemin du Tour-du-Lac, Sainte-Adèle', client: 'Notaire Pierre Gagnon',            serv: 3,  date: '28 avr. 2026',           ts: 80  },
    { id: 'd5',  status: 'valide',     lot: '1 998 432', addr: '67 av. Wiseman, Outremont',              client: 'Succession Lalonde',               serv: 0,  date: '27 avr. 2026',           ts: 79  },
    { id: 'd6',  status: 'valide',     lot: '4 567 023', addr: '1855 rue Sherbrooke Ouest, Montréal',    client: 'Immobilière Sherbrooke',           serv: 5,  date: '24 avr. 2026',           ts: 75  },
    { id: 'd7',  status: 'valide',     lot: '2 109 887', addr: '412 rue Bélanger, Saint-Jérôme',         client: 'Caisse Desjardins',                serv: 1,  date: '19 avr. 2026',           ts: 70  },
    { id: 'd8',  status: 'brouillon',  lot: '6 234 119', addr: '78 rue Principale, Saint-Sauveur',       client: 'Lapointe & Associés',              serv: 0,  date: '16 avr. 2026',           ts: 68  },
    { id: 'd9',  status: 'valide',     lot: '3 998 776', addr: '2240 boul. Lévesque Est, Laval',         client: 'Ville de Laval',                   serv: 4,  date: '12 avr. 2026',           ts: 60  },
    { id: 'd10', status: 'valide',     lot: '1 776 549', addr: '56 av. du Parc-Lafontaine, Montréal',    client: 'Fiducie familiale Côté',           serv: 2,  date: '8 avr. 2026',            ts: 55  },
    { id: 'd11', status: 'valide',     lot: '4 882 100', addr: '1290 rue de la Visitation, Montréal',    client: 'Notaire Pierre Gagnon',            serv: 0,  date: '3 avr. 2026',            ts: 50  },
    { id: 'd12', status: 'valide',     lot: '5 339 211', addr: '87 rue Saint-Charles, Saint-Lambert',    client: 'Métro Plus inc.',                  serv: 6,  date: '28 mar. 2026',           ts: 40  }
  ];

  var STATUS_LABEL = { encours: 'En cours', valide: 'Validé', brouillon: 'Brouillon' };

  var listState = { filter: 'tous', search: '' };
  var listInited = false;

  function renderList() {
    if (!listInited) {
      listInited = true;
      // Filter pills
      $$('#filter-group .filter-pill').forEach(function (b) {
        b.addEventListener('click', function () {
          $$('#filter-group .filter-pill').forEach(function (x) { x.classList.remove('active'); });
          b.classList.add('active');
          listState.filter = b.getAttribute('data-filter');
          renderDossierRows();
        });
      });
      // Search
      var search = $('#dossier-search');
      if (search) {
        search.addEventListener('input', function () {
          listState.search = search.value;
          renderDossierRows();
        });
      }
      // Clear search link
      var clear = $('#clear-search');
      if (clear) {
        clear.addEventListener('click', function () {
          listState.search = '';
          if (search) search.value = '';
          renderDossierRows();
        });
      }
    }
    renderDossierRows();
  }

  function renderDossierRows() {
    var tbody = $('#dossier-tbody');
    var table = $('#dossier-table');
    var empty = $('#empty-state');
    var footer = $('#list-footer');
    if (!tbody) return;
    tbody.innerHTML = '';

    var q = (listState.search || '').trim().toLowerCase();
    var rows = DOSSIERS.filter(function (d) {
      if (listState.filter !== 'tous' && d.status !== listState.filter) return false;
      if (q) {
        var hay = (d.lot + ' ' + d.addr + ' ' + d.client).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (rows.length === 0 && q) {
      table.style.display = 'none';
      empty.style.display = '';
      var et = $('#empty-term'); if (et) et.textContent = listState.search;
      footer.style.display = 'none';
      return;
    }
    table.style.display = '';
    empty.style.display = 'none';
    footer.style.display = '';
    footer.textContent = rows.length + ' dossier' + (rows.length > 1 ? 's' : '') + ' · Données stockées localement';

    rows.forEach(function (d) {
      var tr = el('tr', {
        'data-id': d.id,
        onclick: function (e) {
          // Ne pas naviguer si clic sur bouton d'action
          var t = e.target;
          while (t && t !== tr) {
            if (t.tagName === 'BUTTON' || t.classList.contains('row-action') || t.classList.contains('row-menu-btn')) return;
            t = t.parentNode;
          }
          openDossier(d);
        }
      });

      // Statut
      var tdStatus = el('td', {});
      var badge = el('span', { class: 'status-badge status-badge--' + d.status });
      var dotCls = d.status === 'valide' ? 'status-dot--green'
                 : d.status === 'encours' ? 'status-dot--blue'
                 : 'status-dot--gray';
      badge.appendChild(el('span', { class: 'status-dot ' + dotCls }));
      badge.appendChild(document.createTextNode(STATUS_LABEL[d.status]));
      tdStatus.appendChild(badge);
      tr.appendChild(tdStatus);

      // Lot
      tr.appendChild(el('td', {}, [el('span', { class: 'lot-num', text: d.lot })]));

      // Adresse
      tr.appendChild(el('td', { class: 'addr-cell', title: d.addr, text: d.addr }));

      // Client
      tr.appendChild(el('td', { class: 'client-cell', text: d.client }));

      // Servitudes
      var servCls = d.serv > 0 ? 'serv-cell has-serv' : 'serv-cell no-serv';
      var servText = d.serv > 0 ? (d.serv + (d.serv > 1 ? ' actives' : ' active')) : '—';
      tr.appendChild(el('td', { class: servCls, text: servText }));

      // Date
      tr.appendChild(el('td', { class: 'date-cell', text: d.date }));

      // Actions
      var tdAct = el('td', { class: 'col-actions' });
      var actWrap = el('div', { class: 'actions-cell' });
      var actLabel = d.status === 'valide' ? 'Voir le rapport'
                  : d.status === 'encours' ? 'Continuer'
                  : 'Reprendre';
      var actCls = 'row-action' + (d.status === 'valide' ? ' row-action--report' : '');
      var actBtn = el('button', {
        class: actCls, type: 'button', text: actLabel,
        onclick: function (e) {
          e.stopPropagation();
          openDossier(d);
        }
      });
      var menuBtn = el('button', {
        class: 'row-menu-btn', type: 'button', 'aria-label': 'Plus d\'actions',
        onclick: function (e) { e.stopPropagation(); }
      });
      menuBtn.appendChild(document.createTextNode('⋮'));
      actWrap.appendChild(actBtn);
      actWrap.appendChild(menuBtn);
      tdAct.appendChild(actWrap);
      tr.appendChild(tdAct);

      tbody.appendChild(tr);
    });
  }

  function openDossier(d) {
    // Statut « Validé » → rapport ; « En cours » ou « Brouillon » → analyse
    if (d.status === 'valide') {
      goToScreen('rapport');
    } else {
      goToScreen('analyse');
    }
  }

  // =================================================================
  // BOOT
  // =================================================================
  document.addEventListener('DOMContentLoaded', function () {
    // Form submit (écran 1) -> écran 2
    var form = $('#id-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        goToScreen('constitution');
      });
    }

    // Open dossier -> écran d'analyse
    var openBtnLink = $('#open-dossier');
    if (openBtnLink) {
      openBtnLink.addEventListener('click', function () {
        if (!openBtnLink.hasAttribute('disabled')) goToScreen('analyse');
      });
    }

    bindDemoBar();

    // Event delegation : "Ouvrir le dossier d'analyse" peu importe où il est rendu
    document.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== document) {
        if (t.nodeType === 1 && t.tagName === 'BUTTON' && /Ouvrir le dossier d'analyse/.test(t.textContent || '')) {
          if (!t.hasAttribute('disabled') && !t.disabled) {
            goToScreen('analyse');
          }
          return;
        }
        t = t.parentNode;
      }
    });

    goToScreen('list');
  });
})();
