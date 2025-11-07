// SecurePass - Générateur de mots de passe sécurisé
// Version améliorée avec Web Crypto API, historique, presets et mode sombre

// ==================== ÉLÉMENTS DOM ====================
const passwordInput = document.getElementById("password-input");
const lengthSlider = document.getElementById("length-slider");
const lengthValue = document.getElementById("length-value");
const btnGenerate = document.querySelector(".btn-generate");
const options = document.querySelectorAll(".option input");
const indicator = document.querySelector(".indicator");
const strengthLabel = document.getElementById("strength-label");
const crackTime = document.getElementById("crack-time");
const copyBtn = document.querySelector(".copy");
const themeToggle = document.querySelector(".theme-toggle");
const presetButtons = document.querySelectorAll(".preset-btn");
const historyBtn = document.querySelector(".btn-history");
const historyPanel = document.getElementById("history-panel");
const historyList = document.getElementById("history-list");
const closeHistoryBtn = document.querySelector(".close-history");
const clearHistoryBtn = document.querySelector(".clear-history");
const exportBtn = document.querySelector(".btn-export");
const importBtn = document.querySelector(".btn-import");
const importFileInput = document.getElementById("import-file");

// ==================== CONSTANTES ====================
const caracteres = {
    majuscules: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    minuscules: "abcdefghijklmnopqrstuvwxyz",
    nombres: "0123456789",
    symboles: "!@#$%^&*()_+-=[]{}|;:,.<>?/~`",
};

const presets = {
    simple: { length: 8, minuscules: true, majuscules: false, nombres: false, symboles: false },
    medium: { length: 12, minuscules: true, majuscules: true, nombres: true, symboles: false },
    strong: { length: 16, minuscules: true, majuscules: true, nombres: true, symboles: true },
    "very-strong": { length: 24, minuscules: true, majuscules: true, nombres: true, symboles: true },
};

const STRENGTH_LEVELS = {
    veryWeak: { label: "Très faible", color: "#d32f2f", width: "20%" },
    weak: { label: "Faible", color: "#f57c00", width: "40%" },
    medium: { label: "Moyen", color: "#fbc02d", width: "60%" },
    strong: { label: "Fort", color: "#388e3c", width: "80%" },
    veryStrong: { label: "Très fort", color: "#1976d2", width: "100%" },
};

// ==================== INITIALISATION ====================
let passwordHistory = JSON.parse(localStorage.getItem("securepass_history")) || [];
let isDarkMode = localStorage.getItem("securepass_theme") === "dark";

// Initialiser le thème
if (isDarkMode) {
    document.body.classList.add("dark-mode");
    updateThemeIcon(true);
}

// Générer un mot de passe au chargement
generatePassword();

// ==================== GÉNÉRATION DE MOT DE PASSE ====================

/**
 * Génère un caractère aléatoire cryptographiquement sûr
 */
async function getSecureRandomInt(max) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
}

/**
 * Génère un mot de passe sécurisé
 */
async function generatePassword() {
    let passwordBase = "";
    let exclureRepetition = document.getElementById("repetitions").checked;
    let includeSpaces = document.getElementById("espaces").checked;
    let passLength = parseInt(lengthSlider.value);

    // Construire la base de caractères disponibles
    options.forEach((option) => {
        if (option.checked && option.id !== "repetitions" && option.id !== "espaces") {
            passwordBase += caracteres[option.id];
        }
    });

    // Ajouter les espaces si nécessaire
    if (includeSpaces) {
        passwordBase += " ";
    }

    // Validation : au moins un type de caractère doit être sélectionné
    if (passwordBase.length === 0) {
        showToast("Veuillez sélectionner au moins un type de caractère", "error");
        return;
    }

    // Validation : longueur minimale selon les options
    if (exclureRepetition && passLength > passwordBase.length) {
        showToast(
            `Impossible : la longueur maximale avec "Exclure les doublons" est ${passwordBase.length}`,
            "error"
        );
        return;
    }

    let password = "";
    const usedChars = new Set();

    for (let i = 0; i < passLength; i++) {
        let randomIndex = await getSecureRandomInt(passwordBase.length);
        let char = passwordBase[randomIndex];

        if (exclureRepetition) {
            // Si on exclut les répétitions, on réessaie jusqu'à trouver un caractère unique
            let attempts = 0;
            while (usedChars.has(char) && attempts < 100) {
                randomIndex = await getSecureRandomInt(passwordBase.length);
                char = passwordBase[randomIndex];
                attempts++;
            }
            if (attempts >= 100) {
                // Si impossible de trouver un caractère unique, on continue quand même
                break;
            }
            usedChars.add(char);
        }

        password += char;
    }

    passwordInput.value = password;
    updatePasswordStrength(password);
    addToHistory(password);
}

// ==================== ÉVALUATION DE LA FORCE ====================

/**
 * Calcule le score de force d'un mot de passe (0-100)
 */
function calculatePasswordStrength(password) {
    let score = 0;
    const length = password.length;

    // Score basé sur la longueur
    if (length >= 4) score += 10;
    if (length >= 8) score += 10;
    if (length >= 12) score += 15;
    if (length >= 16) score += 15;
    if (length >= 20) score += 10;

    // Score basé sur la variété de caractères
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^a-zA-Z0-9]/.test(password)) score += 15;
    if (/\s/.test(password)) score += 5;

    // Pénalité pour les répétitions
    const uniqueChars = new Set(password).size;
    const repetitionPenalty = ((length - uniqueChars) / length) * 20;
    score -= repetitionPenalty;

    // Pénalité pour les séquences communes
    const commonSequences = ["123", "abc", "qwe", "password", "admin"];
    commonSequences.forEach((seq) => {
        if (password.toLowerCase().includes(seq)) score -= 15;
    });

    return Math.max(0, Math.min(100, score));
}

/**
 * Estime le temps nécessaire pour cracker le mot de passe
 */
function estimateCrackTime(password) {
    const strength = calculatePasswordStrength(password);
    const length = password.length;
    const uniqueChars = new Set(password).size;
    const charsetSize = uniqueChars;

    // Calcul simplifié : combinaisons possibles
    const combinations = Math.pow(charsetSize, length);

    // Estimation basée sur des attaques modernes (milliards de tentatives par seconde)
    const attemptsPerSecond = 1e9; // 1 milliard de tentatives/seconde
    const seconds = combinations / (attemptsPerSecond * 2); // Divisé par 2 pour moyenne

    if (seconds < 1) return "Instantané";
    if (seconds < 60) return `${Math.round(seconds)} seconde${seconds > 1 ? "s" : ""}`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minute${seconds > 60 ? "s" : ""}`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} heure${seconds > 3600 ? "s" : ""}`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} jour${seconds > 86400 ? "s" : ""}`;
    if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} an${seconds > 31536000 ? "s" : ""}`;
    return "Millions d'années";
}

/**
 * Met à jour l'affichage de la force du mot de passe
 */
function updatePasswordStrength(password) {
    const score = calculatePasswordStrength(password);
    let level;

    if (score < 20) level = STRENGTH_LEVELS.veryWeak;
    else if (score < 40) level = STRENGTH_LEVELS.weak;
    else if (score < 60) level = STRENGTH_LEVELS.medium;
    else if (score < 80) level = STRENGTH_LEVELS.strong;
    else level = STRENGTH_LEVELS.veryStrong;

    indicator.style.width = level.width;
    indicator.style.backgroundColor = level.color;
    strengthLabel.textContent = level.label;
    strengthLabel.style.color = level.color;

    const time = estimateCrackTime(password);
    crackTime.textContent = `Temps estimé de crackage : ${time}`;
    crackTime.style.color = level.color;
}

// ==================== HISTORIQUE ====================

/**
 * Ajoute un mot de passe à l'historique
 */
function addToHistory(password) {
    if (!password) return;

    // Éviter les doublons consécutifs
    if (passwordHistory.length > 0 && passwordHistory[0] === password) {
        return;
    }

    // Ajouter au début
    passwordHistory.unshift(password);

    // Limiter à 20 éléments
    if (passwordHistory.length > 20) {
        passwordHistory = passwordHistory.slice(0, 20);
    }

    // Sauvegarder
    localStorage.setItem("securepass_history", JSON.stringify(passwordHistory));
    updateHistoryDisplay();
}

/**
 * Met à jour l'affichage de l'historique
 */
function updateHistoryDisplay() {
    historyList.innerHTML = "";

    if (passwordHistory.length === 0) {
        historyList.innerHTML = "<li class='empty-history'>Aucun mot de passe dans l'historique</li>";
        return;
    }

    passwordHistory.forEach((password, index) => {
        const li = document.createElement("li");
        li.className = "history-item";

        const span = document.createElement("span");
        span.textContent = password;
        span.className = "history-password";

        const copyIcon = document.createElement("button");
        copyIcon.className = "history-copy";
        copyIcon.innerHTML = '<ion-icon name="copy-outline"></ion-icon>';
        copyIcon.setAttribute("aria-label", "Copier ce mot de passe");
        copyIcon.onclick = () => copyPassword(password);

        li.appendChild(span);
        li.appendChild(copyIcon);
        historyList.appendChild(li);
    });
}

/**
 * Efface l'historique
 */
function clearHistory() {
    if (confirm("Êtes-vous sûr de vouloir effacer l'historique ?")) {
        passwordHistory = [];
        localStorage.removeItem("securepass_history");
        updateHistoryDisplay();
        showToast("Historique effacé", "success");
    }
}

// ==================== PRESETS ====================

/**
 * Applique un preset de configuration
 */
function applyPreset(presetName) {
    const preset = presets[presetName];
    if (!preset) return;

    lengthSlider.value = preset.length;
    lengthValue.textContent = preset.length;

    document.getElementById("minuscules").checked = preset.minuscules;
    document.getElementById("majuscules").checked = preset.majuscules;
    document.getElementById("nombres").checked = preset.nombres;
    document.getElementById("symboles").checked = preset.symboles;
    document.getElementById("repetitions").checked = false;
    document.getElementById("espaces").checked = false;

    generatePassword();
    showToast(`Preset "${presetName}" appliqué`, "success");
}

// ==================== COPIE ====================

/**
 * Copie le mot de passe dans le presse-papiers
 */
async function copyPassword(password = passwordInput.value) {
    if (!password) {
        showToast("Aucun mot de passe à copier", "error");
        return;
    }

    try {
        await navigator.clipboard.writeText(password);
        copyBtn.innerHTML = '<ion-icon name="checkmark-outline"></ion-icon>';
        copyBtn.style.color = "#4caf50";
        showToast("Mot de passe copié !", "success");

        setTimeout(() => {
            copyBtn.innerHTML = '<ion-icon name="copy-outline"></ion-icon>';
            copyBtn.style.color = "";
        }, 2000);
    } catch (err) {
        showToast("Erreur lors de la copie", "error");
        console.error("Erreur de copie:", err);
    }
}

// ==================== MODE SOMBRE ====================

/**
 * Bascule entre le mode sombre et clair
 */
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle("dark-mode", isDarkMode);
    localStorage.setItem("securepass_theme", isDarkMode ? "dark" : "light");
    updateThemeIcon(isDarkMode);
}

/**
 * Met à jour l'icône du thème
 */
function updateThemeIcon(dark) {
    const icon = themeToggle.querySelector("ion-icon");
    icon.name = dark ? "sunny-outline" : "moon-outline";
}

// ==================== NOTIFICATIONS TOAST ====================

/**
 * Affiche une notification toast
 */
function showToast(message, type = "info") {
    // Supprimer les toasts existants
    const existingToasts = document.querySelectorAll(".toast");
    existingToasts.forEach((toast) => toast.remove());

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Animation d'entrée
    setTimeout(() => toast.classList.add("show"), 10);

    // Suppression après 3 secondes
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== ÉVÉNEMENTS ====================

// Slider de longueur
lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
    generatePassword();
});

// Bouton de génération
btnGenerate.addEventListener("click", generatePassword);

// Options (regénère quand on change une option)
options.forEach((option) => {
    option.addEventListener("change", generatePassword);
});

// Copie
copyBtn.addEventListener("click", () => copyPassword());

// Presets
presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const preset = btn.getAttribute("data-preset");
        applyPreset(preset);
    });
});

// Thème
themeToggle.addEventListener("click", toggleTheme);

// Historique
historyBtn.addEventListener("click", () => {
    historyPanel.style.display = historyPanel.style.display === "none" ? "block" : "none";
    updateHistoryDisplay();
});

closeHistoryBtn.addEventListener("click", () => {
    historyPanel.style.display = "none";
});

clearHistoryBtn.addEventListener("click", clearHistory);

// ==================== EXPORT/IMPORT ====================

/**
 * Exporte les paramètres actuels
 */
function exportSettings() {
    const settings = {
        length: parseInt(lengthSlider.value),
        minuscules: document.getElementById("minuscules").checked,
        majuscules: document.getElementById("majuscules").checked,
        nombres: document.getElementById("nombres").checked,
        symboles: document.getElementById("symboles").checked,
        repetitions: document.getElementById("repetitions").checked,
        espaces: document.getElementById("espaces").checked,
        theme: isDarkMode ? "dark" : "light",
        exportDate: new Date().toISOString(),
        version: "1.0.0"
    };

    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `securepass-settings-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("Paramètres exportés avec succès !", "success");
}

/**
 * Importe des paramètres depuis un fichier
 */
function importSettings(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const settings = JSON.parse(e.target.result);

            // Valider la structure
            if (!settings.length || typeof settings.minuscules === "undefined") {
                throw new Error("Format de fichier invalide");
            }

            // Appliquer les paramètres
            lengthSlider.value = Math.max(4, Math.min(128, settings.length || 12));
            lengthValue.textContent = lengthSlider.value;

            document.getElementById("minuscules").checked = settings.minuscules || false;
            document.getElementById("majuscules").checked = settings.majuscules || false;
            document.getElementById("nombres").checked = settings.nombres || false;
            document.getElementById("symboles").checked = settings.symboles || false;
            document.getElementById("repetitions").checked = settings.repetitions || false;
            document.getElementById("espaces").checked = settings.espaces || false;

            // Appliquer le thème si présent
            if (settings.theme) {
                isDarkMode = settings.theme === "dark";
                document.body.classList.toggle("dark-mode", isDarkMode);
                updateThemeIcon(isDarkMode);
                localStorage.setItem("securepass_theme", settings.theme);
            }

            generatePassword();
            showToast("Paramètres importés avec succès !", "success");
        } catch (error) {
            console.error("Erreur d'import:", error);
            showToast("Erreur : Format de fichier invalide", "error");
        }
    };
    reader.readAsText(file);
}

// ==================== ÉVÉNEMENTS ====================

// Génération automatique au changement de paramètres
lengthSlider.addEventListener("input", generatePassword);
options.forEach((opt) => opt.addEventListener("change", generatePassword));

// Export/Import
exportBtn.addEventListener("click", exportSettings);
importBtn.addEventListener("click", () => importFileInput.click());
importFileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        importSettings(e.target.files[0]);
        e.target.value = ""; // Reset pour permettre la réimportation du même fichier
    }
});

// Initialiser l'affichage de l'historique
updateHistoryDisplay();
