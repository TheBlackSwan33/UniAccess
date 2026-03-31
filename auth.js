/* ════════════════════════════════════════════════
   AUTH MODULE - Login & Registration
   Uses Firebase Authentication + Firestore
════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ─── Firebase Config (replace with your own) ───
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAy6EAO9dFT09dJIaogXbAfUXd5-8pBZmc",
  authDomain: "uniaccess-a1e70.firebaseapp.com",
  projectId: "uniaccess-a1e70",
  storageBucket: "uniaccess-a1e70.firebasestorage.app",
  messagingSenderId: "950310972831",
  appId: "1:950310972831:web:984b36d813c411c52261aa",
  measurementId: "G-XC2QE538BQ"
};

  let auth = null;
  let db = null;
  let firebaseReady = false;

  // ─── Initialize Firebase if SDK loaded ───
  function initFirebase() {
    if (typeof firebase !== 'undefined' && !firebaseReady) {
      firebase.initializeApp(firebaseConfig);
      auth = firebase.auth();
      db = firebase.firestore();
      firebaseReady = true;

      auth.onAuthStateChanged(function(user) {
        if (user) {
          updateAuthUI(user);
        } else {
          // Short delay to let Firebase restore cached session before showing login
          setTimeout(function() {
            if (!auth.currentUser) {
              updateAuthUI(null);
            }
          }, 300);
        }
      });

      // Set language to match site
      auth.languageCode = currentLanguage || 'fr';

      // Notify other scripts that Firebase is ready
      document.dispatchEvent(new Event('firebaseReady'));
    }
  }

  // ─── Auth UI State ───
  function updateAuthUI(user) {
    const loginBtn = document.getElementById('authLoginBtn');
    const userMenu = document.getElementById('authUserMenu');
    if (!loginBtn || !userMenu) return;

    if (user) {
      loginBtn.style.display = 'none';
      userMenu.style.display = 'flex';
      const nameEl = userMenu.querySelector('.auth-user-name');
      if (nameEl) {
        nameEl.textContent = user.displayName || user.email.split('@')[0];
      }
      const avatarEl = userMenu.querySelector('.auth-user-avatar');
      if (avatarEl) {
        const initials = (user.displayName || user.email.charAt(0)).charAt(0).toUpperCase();
        avatarEl.textContent = initials;
      }
    } else {
      loginBtn.style.display = 'flex';
      userMenu.style.display = 'none';
    }
  }

  // ─── Modal management (exposed globally for onclick attributes) ───
  window.openModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Focus first input
      setTimeout(() => {
        const firstInput = modal.querySelector('input');
        if (firstInput) firstInput.focus();
      }, 100);
    }
  };

  window.closeModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      clearErrors(modalId);
    }
  };

  function clearErrors(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.querySelectorAll('.auth-error').forEach(el => { el.textContent = ''; el.style.display = 'none'; });
    modal.querySelectorAll('.auth-input').forEach(el => el.classList.remove('error'));
  }

  function showError(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) {
      el.textContent = message;
      el.style.display = 'block';
    }
  }

  // ─── Login ───
  window.authLogin = function() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorEl = 'loginError';

    clearErrors('authLoginModal');

    if (!email) { showError(errorEl, 'Veuillez entrer votre adresse email.'); return; }
    if (!password) { showError(errorEl, 'Veuillez entrer votre mot de passe.'); return; }

    const submitBtn = document.getElementById('loginSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Connexion...';

    if (!firebaseReady) {
      showError(errorEl, 'Service non disponible. Veuillez configurer Firebase (voir README).');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Se connecter';
      return;
    }

    auth.signInWithEmailAndPassword(email, password)
      .then(function() {
        closeModal('authLoginModal');
      })
      .catch(function(error) {
        let msg = 'Erreur de connexion.';
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
          msg = 'Email ou mot de passe incorrect.';
        } else if (error.code === 'auth/too-many-requests') {
          msg = 'Trop de tentatives. Veuillez réessayer plus tard.';
        } else if (error.code === 'auth/invalid-email') {
          msg = 'Adresse email invalide.';
        }
        showError(errorEl, msg);
      })
      .finally(function() {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Se connecter';
      });
  };

  // ─── Registration ───
  window.authRegister = function() {
    const firstName = document.getElementById('registerFirstName').value.trim();
    const lastName = document.getElementById('registerLastName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const birthdate = document.getElementById('registerBirthdate').value;
    const errorEl = 'registerError';

    clearErrors('authRegisterModal');

    if (!firstName) { showError(errorEl, 'Veuillez entrer votre prénom.'); return; }
    if (!lastName) { showError(errorEl, 'Veuillez entrer votre nom.'); return; }
    if (!email) { showError(errorEl, 'Veuillez entrer votre adresse email.'); return; }
    if (!password) { showError(errorEl, 'Veuillez entrer un mot de passe.'); return; }
    if (password.length < 8) { showError(errorEl, 'Le mot de passe doit contenir au moins 8 caractères.'); return; }
    if (!birthdate) { showError(errorEl, 'Veuillez entrer votre date de naissance.'); return; }

    const submitBtn = document.getElementById('registerSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Création...';

    if (!firebaseReady) {
      showError(errorEl, 'Service non disponible. Veuillez configurer Firebase (voir README).');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Créer mon compte';
      return;
    }

    auth.createUserWithEmailAndPassword(email, password)
      .then(function(userCredential) {
        // Update display name
        return userCredential.user.updateProfile({
          displayName: firstName + ' ' + lastName
        }).then(function() {
          // Store additional data in Firestore
          return db.collection('users').doc(userCredential.user.uid).set({
            firstName: firstName,
            lastName: lastName,
            email: email,
            birthdate: birthdate,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        });
      })
      .then(function() {
        closeModal('authRegisterModal');
      })
      .catch(function(error) {
        let msg = 'Erreur lors de la création du compte.';
        if (error.code === 'auth/email-already-in-use') {
          msg = 'Cette adresse email est déjà utilisée.';
        } else if (error.code === 'auth/invalid-email') {
          msg = 'Adresse email invalide.';
        } else if (error.code === 'auth/weak-password') {
          msg = 'Le mot de passe est trop faible. Utilisez au moins 8 caractères avec des lettres et des chiffres.';
        }
        showError(errorEl, msg);
      })
      .finally(function() {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Créer mon compte';
      });
  };

  // ─── Google Sign-In ───
  window.authGoogleSignIn = function() {
    if (!firebaseReady) {
      alert('Service non disponible. Veuillez configurer Firebase.');
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
      .then(function(result) {
        const user = result.user;
        // Store user data if new
        if (result.additionalUserInfo && result.additionalUserInfo.isNewUser) {
          const names = (user.displayName || '').split(' ');
          db.collection('users').doc(user.uid).set({
            firstName: names[0] || '',
            lastName: names.slice(1).join(' ') || '',
            email: user.email,
            birthdate: '',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        }
        closeModal('authLoginModal');
        closeModal('authRegisterModal');
      })
      .catch(function(error) {
        if (error.code !== 'auth/popup-closed-by-user') {
          alert('Erreur Google : ' + error.message);
        }
      });
  };

  // ─── Password Reset ───
  window.authForgotPassword = function() {
    const email = document.getElementById('loginEmail').value.trim();
    if (!email) {
      showError('loginError', 'Entrez votre email ci-dessus, puis cliquez sur "Mot de passe oublié".');
      return;
    }
    if (!firebaseReady) {
      showError('loginError', 'Service non disponible.');
      return;
    }
    auth.sendPasswordResetEmail(email)
      .then(function() {
        showError('loginError', '');
        const el = document.getElementById('loginError');
        if (el) {
          el.textContent = 'Un email de réinitialisation a été envoyé à ' + email;
          el.style.display = 'block';
          el.style.color = '#2D6A4F';
        }
      })
      .catch(function() {
        showError('loginError', 'Impossible d\'envoyer l\'email. Vérifiez l\'adresse.');
      });
  };

  // ─── Logout ───
  window.authLogout = function() {
    if (firebaseReady && auth) {
      auth.signOut();
    }
  };

  // ─── Switch modals ───
  window.authShowRegister = function() {
    closeModal('authLoginModal');
    openModal('authRegisterModal');
  };

  window.authShowLogin = function() {
    closeModal('authRegisterModal');
    openModal('authLoginModal');
  };

  window.authOpenLogin = function() {
    openModal('authLoginModal');
  };

  // ─── Toggle user dropdown ───
  window.authToggleUserMenu = function(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('authUserDropdown');
    if (dropdown) dropdown.classList.toggle('active');
  };

  // Close user dropdown on outside click
  document.addEventListener('click', function() {
    const dropdown = document.getElementById('authUserDropdown');
    if (dropdown) dropdown.classList.remove('active');
  });

  // Close modals on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal('authLoginModal');
      closeModal('authRegisterModal');
    }
  });

  // ─── Password visibility toggle ───
  window.authTogglePassword = function(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🙈';
    } else {
      input.type = 'password';
      btn.textContent = '👁';
    }
  };

  // ─── Init ───
  function init() {
    initFirebase();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
