/* ════════════════════════════════════════════════
   FAVORITES SYSTEM
   – Adds ★ buttons to advice items
   – Stores favorites in Firestore per user
   – Used by favoris.html for display
════════════════════════════════════════════════ */
(function() {
  'use strict';

  var favoritesCache = [];
  var favReady = false;
  var currentPage = location.pathname.split('/').pop() || 'index.html';

  // ─── Helpers ───
  function _db() {
    return (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length > 0)
      ? firebase.firestore() : null;
  }

  function _uid() {
    var db = _db();
    if (!db) return null;
    var u = firebase.auth().currentUser;
    return u ? u.uid : null;
  }

  function _lsKey(uid) { return 'uniaccess_favorites_' + uid; }

  function loadFavorites(uid, cb) {
    // 1. Instant load from localStorage
    try {
      var stored = localStorage.getItem(_lsKey(uid));
      if (stored) {
        favoritesCache = JSON.parse(stored);
        favReady = true;
      }
    } catch(e) {}

    // 2. Then try Firestore for cross-device sync
    var db = _db();
    if (!db || !uid) { cb(favoritesCache); return; }
    db.collection('favorites').doc(uid).get().then(function(doc) {
      var items = (doc.exists && doc.data().items) ? doc.data().items : [];
      // Merge: keep whichever source has more items (simple conflict resolution)
      if (items.length >= favoritesCache.length) {
        favoritesCache = items;
      }
      favReady = true;
      try { localStorage.setItem(_lsKey(uid), JSON.stringify(favoritesCache)); } catch(e) {}
      cb(favoritesCache);
    }).catch(function() {
      // Firestore unavailable — localStorage data is already loaded
      favReady = true;
      cb(favoritesCache);
    });
  }

  function saveFavorites(uid) {
    // Always save to localStorage (instant, reliable)
    try { localStorage.setItem(_lsKey(uid), JSON.stringify(favoritesCache)); } catch(e) {}

    // Sync to Firestore when possible
    var db = _db();
    if (!db || !uid) return;
    db.collection('favorites').doc(uid).set({ items: favoritesCache }, { merge: true })
      .catch(function() {});
  }

  function isFavorited(itemId) {
    return favoritesCache.some(function(f) { return f.id === itemId; });
  }

  function buildFavId(adviceId) {
    return currentPage + '#' + adviceId;
  }

  // ─── Get display info for a favorite ───
  function getItemInfo(adviceId) {
    // Try to get the i18n name from the button matching this adviceId
    var btns = document.querySelectorAll('.advice-btn');
    for (var i = 0; i < btns.length; i++) {
      var onclick = btns[i].getAttribute('onclick') || '';
      if (onclick.indexOf("'" + adviceId + "'") !== -1 || onclick.indexOf('"' + adviceId + '"') !== -1) {
        return {
          name: btns[i].textContent.trim().replace(/^\d+\.\s*/, ''),
          i18nKey: btns[i].getAttribute('data-i18n') || ''
        };
      }
    }
    // Fallback: try the advice-item title (static pages)
    var item = document.getElementById('advice-' + adviceId);
    if (item) {
      var h3 = item.querySelector('h3');
      if (h3) return { name: h3.textContent.trim(), i18nKey: h3.getAttribute('data-i18n') || '' };
    }
    // Fallback: try any visible advice-item's h3 (dynamic pages)
    var visibleItems = document.querySelectorAll('.advice-item');
    for (var j = 0; j < visibleItems.length; j++) {
      var fBtn = visibleItems[j].querySelector('.fav-btn[data-advice-id="' + adviceId + '"]');
      if (fBtn) {
        var h = visibleItems[j].querySelector('h3');
        if (h) return { name: h.textContent.trim(), i18nKey: h.getAttribute('data-i18n') || '' };
      }
    }
    return { name: adviceId, i18nKey: '' };
  }

  function getCategoryForPage() {
    if (currentPage === 'pedagogie.html') return 'pedagogy';
    if (currentPage === 'engagement.html') return 'engagement';
    if (currentPage === 'applications-numeriques.html') return 'digital_apps';
    if (currentPage === 'ia.html') return 'ia';
    if (currentPage === 'index.html') return 'home';
    return 'other';
  }

  // ─── Toggle favorite ───
  window.toggleFavorite = function(event, adviceId) {
    var uid = _uid();
    if (!uid) return;

    var favId = buildFavId(adviceId);
    var idx = -1;
    for (var i = 0; i < favoritesCache.length; i++) {
      if (favoritesCache[i].id === favId) { idx = i; break; }
    }

    if (idx >= 0) {
      favoritesCache.splice(idx, 1);
    } else {
      var info = getItemInfo(adviceId);
      favoritesCache.push({
        id: favId,
        page: currentPage,
        adviceId: adviceId,
        category: getCategoryForPage(),
        name: info.name,
        i18nKey: info.i18nKey,
        addedAt: new Date().toISOString()
      });
    }
    saveFavorites(uid);
    updateFavButtons();
  };

  // ─── Inject fav buttons into advice items ───
  function injectFavButtons() {
    var adviceItems = document.querySelectorAll('.advice-item');
    adviceItems.forEach(function(item) {
      if (item.querySelector('.fav-btn')) return; // already injected
      var id = item.id; // e.g. "advice-points"
      var adviceId = '';
      if (id && id.indexOf('advice-') === 0) {
        adviceId = id.replace('advice-', '');
      }
      // For dynamically generated items without id, find the parent container's active button
      if (!adviceId) {
        var container = item.closest('.advice-container');
        if (container) {
          var activeBtn = container.querySelector('.advice-btn.active');
          if (activeBtn) {
            var onclick = activeBtn.getAttribute('onclick') || '';
            var match = onclick.match(/selectAdvice(?:App|IA)?\(\s*['"]([^'"]+)['"]/);
            if (match) adviceId = match[1];
          }
        }
      }
      if (!adviceId) return;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fav-btn';
      btn.setAttribute('aria-label', 'Ajouter aux favoris');
      btn.setAttribute('data-advice-id', adviceId);
      btn.innerHTML = '<svg class="fav-icon" viewBox="0 0 24 24" width="22" height="22"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      (function(aid) {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          e.preventDefault();
          window.toggleFavorite(e, aid);
        });
      })(adviceId);
      if (_uid()) btn.style.display = 'flex';

      // Insert at top-right of the advice illustration
      var illustration = item.querySelector('.advice-illustration');
      if (illustration) {
        illustration.appendChild(btn);
      } else {
        item.style.position = 'relative';
        item.insertBefore(btn, item.firstChild);
      }
    });
    if (favReady) updateFavButtons();
  }

  // Watch for dynamically added advice-item elements (apps, IA pages)
  function observeAdviceItems() {
    var containers = document.querySelectorAll('.advice-content');
    if (!containers.length) return;
    var observer = new MutationObserver(function() {
      if (_uid()) {
        injectFavButtons();
      }
    });
    containers.forEach(function(c) {
      observer.observe(c, { childList: true, subtree: true });
    });
  }

  function updateFavButtons() {
    document.querySelectorAll('.fav-btn').forEach(function(btn) {
      var adviceId = btn.getAttribute('data-advice-id');
      var favId = buildFavId(adviceId);
      if (isFavorited(favId)) {
        btn.classList.add('active');
        btn.setAttribute('aria-label', 'Retirer des favoris');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-label', 'Ajouter aux favoris');
      }
    });
  }

  function showFavButtons() {
    document.querySelectorAll('.fav-btn').forEach(function(b) { b.style.display = 'flex'; });
  }

  function hideFavButtons() {
    document.querySelectorAll('.fav-btn').forEach(function(b) { b.style.display = 'none'; });
  }

  // ─── Init ───
  function initFavorites() {
    injectFavButtons();
    observeAdviceItems();

    function onAuth(user) {
      if (user) {
        loadFavorites(user.uid, function() {
          showFavButtons();
          updateFavButtons();
        });
      } else {
        hideFavButtons();
      }
    }

    if (_db()) {
      firebase.auth().onAuthStateChanged(onAuth);
    } else {
      document.addEventListener('firebaseReady', function() {
        firebase.auth().onAuthStateChanged(onAuth);
      });
    }
  }

  // Run after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFavorites);
  } else {
    initFavorites();
  }

  // Expose for favoris.html
  window.FavoritesAPI = {
    load: loadFavorites,
    remove: function(favId) {
      var uid = _uid();
      if (!uid) return;
      favoritesCache = favoritesCache.filter(function(f) { return f.id !== favId; });
      saveFavorites(uid);
    },
    getAll: function() { return favoritesCache; }
  };
})();
