// Thème commun aux outils de gharel.github.io : système, clair, sombre (clé skazy-outils:theme).
(function () {
  var CLE = 'skazy-outils:theme';
  var racine = document.documentElement;
  var bouton = document.getElementById('bouton-theme');
  var NOMS = {
    systeme: 'Thème : celui du système. Changer de thème',
    light: 'Thème : clair. Changer de thème',
    dark: 'Thème : sombre. Changer de thème'
  };
  var ICONES = { systeme: '#i-systeme', light: '#i-soleil', dark: '#i-lune' };
  var metas = document.querySelectorAll('meta[name="theme-color"]');
  function lire() {
    try { var t = JSON.parse(localStorage.getItem(CLE)); return t === 'light' || t === 'dark' ? t : null; }
    catch (e) { return null; }
  }
  var theme = lire();
  function appliquer(t) {
    theme = t;
    if (t) racine.dataset.theme = t; else delete racine.dataset.theme;
    var etat = t || 'systeme';
    bouton.setAttribute('aria-label', NOMS[etat]);
    bouton.title = NOMS[etat];
    bouton.querySelector('use').setAttribute('href', ICONES[etat]);
    var fond = getComputedStyle(racine).getPropertyValue('--theme-color').trim();
    metas.forEach(function (m, i) { m.content = t ? fond : (i === 0 ? '#ffffff' : '#0a0a0a'); });
  }
  bouton.addEventListener('click', function () {
    var suivant = theme === null ? 'light' : theme === 'light' ? 'dark' : null;
    try { if (suivant) localStorage.setItem(CLE, JSON.stringify(suivant)); else localStorage.removeItem(CLE); }
    catch (e) { /* stockage interdit : le thème vaut pour cette visite */ }
    appliquer(suivant);
  });
  addEventListener('storage', function (e) { if (e.key === CLE || e.key === null) appliquer(lire()); });
  addEventListener('pageshow', function (e) { if (e.persisted) appliquer(lire()); });
  appliquer(theme);
})();
