/**
 * Main Application Logic & URL State Manager
 * Handles rich text with images, multiple photos & videos, dodging button physics, and URL state encoding.
 */

// Default Rich Card Data with Text + Images + Videos
const DEFAULT_CARD_DATA = {
    recipientName: "rasmalai",
    senderName: "bachha",
    theme: "theme-lavender",
    heading: "I'm Truly Sorry",
    paragraphs: [
        {
            text: "I know I messed up, and I really regret making you feel hurt or let down. Our friendship means the absolute world to me, and not being okay with you feels so empty. i dont wanna lose you and you me a lot to me you are too special important close for me and this bond too i know i am sometimes too much bu t i know you can handle me and done it so far and you always care for me and i am grateful for that and sometimes i feel you dont deserve me i trust you a lot and can share anything i know that i have leaver side and idc side but for you its completely different i get affected by you like to talk to you and get melted when you call me something hn farq padhta h it is what it is and you always be my bachha gudda duggu gudiya rani pyaara beta rasmalai  and i know you have gone through something and still going on but the way you handle the things is great proud of you bachha touchwood may this bond forever",
            image: "https://tse2.mm.bing.net/th/id/OIP.DIbrmqHaaiSM1Mgp2xBAgwHaE3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
            imageCaption: "keep shinning like a star✨"
        }
    ],
    beggingCaption: "I promise to always annoy you,care for you , spam you and always be there whenever you need me 🧋✨",
    reasons: [
        {
            text: "You always listen when I need someone to talk and you are pretty as",
            media: "https://images.fineartamerica.com/images-medium-large/lavender-lilly-talea-gokey.jpg",
            type: "image"
        },
        {
            text: "You are sweet as",
            media: "https://www.bing.com/th/id/OIP.2NvVD16QvLOYyTJyPSWTiAHaLG?w=193&h=290&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2",
            type: "image"
        },
        {
            text: "We have the best memories",
            media: "https://c.tenor.com/IIVRczBOR1sAAAAM/cats-jump.gif",
            type: "image"
        },
        {
            text: "For me you are special as",
            media: "https://tse3.mm.bing.net/th/id/OIP.LOGCEbxrYhSqypUNENGBZQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=32",
            type: "image"
        },
        {
            text: "You calm me as",
            media: "https://i.pinimg.com/originals/1e/59/f0/1e59f0407b15e9b49355ee35a1094358.jpg",
            type: "image"
        },
        {
            text: "You comfort me as",
            media: "https://wallpaperbat.com/img/71545271-bear-lake-wallpaper-4k-rocky-mountain.jpg",
            type: "image"
        }
    ],
    media: [
        {
            type: "image",
            url: "https://tse2.mm.bing.net/th/id/OIP.DIbrmqHaaiSM1Mgp2xBAgwHaE3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
            caption: "keep shinning like a star✨"
        }
    ],
    coupons: [
        { icon: "☕", title: "1x Free Boba / Coffee", desc: "Redeemable anytime on me!", claimed: false },
        { icon: "🍿", title: "1x Movie & Snack Night", desc: "You pick the movie, I bring snacks!", claimed: false },
        { icon: "🤗", title: "1x Unlimited Warm Hug", desc: "Valid 24/7 whenever you need it.", claimed: false }
    ],
    mainVideo: {
        heading: "A Special Message For You ✨💖",
        url: "1000070965.mp4",
        caption: "I created this special message for you to show how much our friendship means to me! 💖",
        type: "video"
    }
};

// Playful quotes when "No" button dodges
const DODGE_QUOTES = [
    "Wait, think again! 🥺",
    "Pretty please with cherry on top? 🍒",
    "I'll buy you boba! 🧋",
    "You can't click no! 😜",
    "Look at our sweet memories above! 💖",
    "Give me one more chance? 🙏",
    "Nope, not allowed! 😂"
];

class App {
    constructor() {
        this.cardData = JSON.parse(JSON.stringify(DEFAULT_CARD_DATA));
        this.dodgeCount = 0;
        this.currentFilter = 'all';

        this.init();
    }

    async init() {
        // Clear any old stale local storage
        try {
            localStorage.removeItem('heartfelt_custom_card_v1');
            localStorage.removeItem('heartfelt_card_data');
        } catch (e) {}

        // Bind events first so all clicks work immediately
        this.bindEvents();

        // Always force fresh rasmalai custom card data
        this.cardData = JSON.parse(JSON.stringify(DEFAULT_CARD_DATA));

        this.loadStateFromUrl();
        this.applyTheme(this.cardData.theme || 'theme-lavender');
        this.renderCardContent();

        window.addEventListener('hashchange', () => {
            this.loadStateFromUrl();
            this.applyTheme(this.cardData.theme || 'theme-lavender');
            this.renderCardContent();
        });
    }

    openEnvelopeDirectly() {
        const envBox = document.getElementById('envelopeBox');
        const envStage = document.getElementById('envelopeStage');
        const cardStage = document.getElementById('cardStage');
        if (envBox) envBox.classList.add('open');
        if (window.soundCtrl) {
            window.soundCtrl.playChime();
            window.soundCtrl.startAmbient();
        }
        if (window.particleSystem) window.particleSystem.triggerConfetti();

        setTimeout(() => {
            if (envStage) envStage.classList.add('hidden');
            if (cardStage) cardStage.classList.remove('hidden');
        }, 500);
    }

    openStudioDirectly() {
        const studioModal = document.getElementById('studioModal');
        if (studioModal) {
            studioModal.classList.remove('hidden');
            try {
                this.populateStudioInputs();
            } catch (e) {
                console.warn("Resilient studio populate warning:", e);
            }
            if (window.soundCtrl) window.soundCtrl.playPop();
        }
    }

    setInputValue(id, val) {
        const el = document.getElementById(id);
        if (el) el.value = val || '';
    }

    populateStudioInputs() {
        try {
            this.setInputValue('inputRecipient', this.cardData.recipientName);
            this.setInputValue('inputSender', this.cardData.senderName);
            this.setInputValue('inputHeading', this.cardData.heading);
            this.setInputValue('inputBegging', this.cardData.beggingCaption);

            // Main Video / Photo Special Message inputs
            const mv = this.cardData.mainVideo || {};
            this.setInputValue('inputMainVideoHeading', mv.heading || "A Special Message For You ✨💖");
            this.setInputValue('inputMainVideoUrl', mv.url && !mv.url.startsWith('data:') ? mv.url : '');
            this.setInputValue('inputMainVideoCaption', mv.caption || "");

            // Theme
            document.querySelectorAll('.theme-opt-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.theme === this.cardData.theme);
            });

            // Letter Paragraphs (Text + Image)
            const paraList = document.getElementById('studioLetterParagraphsList');
            if (paraList) {
                paraList.innerHTML = '';
                (this.cardData.paragraphs || []).forEach(p => this.addStudioParagraphInput(p));
            }

            // Reasons & Memories (Text + Media)
            const memoriesList = document.getElementById('studioMemoriesList');
            if (memoriesList) {
                memoriesList.innerHTML = '';
                (this.cardData.reasons || []).forEach(r => this.addStudioReasonInput(r));
            }

            // Multi Photo & Video List
            this.renderStudioMediaList();

            // Coupons
            const couponsList = document.getElementById('studioCouponsList');
            if (couponsList) {
                couponsList.innerHTML = '';
                (this.cardData.coupons || []).forEach(c => this.addStudioCouponInput(c));
            }
        } catch (e) {
            console.warn("Error populating studio inputs:", e);
        }
    }

    /* ----------------------------------------------------------------------
       1. IndexedDB + LocalStorage Persistence (Preserves Large Video Uploads!)
       ---------------------------------------------------------------------- */
    async saveToLocalStorage() {
        // 1. Save to localStorage for lightweight string keys
        try {
            localStorage.setItem('heartfelt_custom_card_v1', JSON.stringify(this.cardData));
        } catch (e) {
            console.warn("LocalStorage quota exceeded (large file uploaded), using IndexedDB fallback:", e);
        }

        // 2. Always save to IndexedDB (supports unlimited storage for large videos & photos!)
        try {
            const db = await this.getStorageDb();
            if (db) {
                const tx = db.transaction('card_store', 'readwrite');
                tx.objectStore('card_store').put(this.cardData, 'active_card');
            }
        } catch (err) {
            console.warn("IndexedDB save warning:", err);
        }
    }

    async loadFromLocalStorage() {
        // 1. Try loading from IndexedDB first (preserves large video & photo uploads!)
        try {
            const db = await this.getStorageDb();
            if (db) {
                const tx = db.transaction('card_store', 'readonly');
                const store = tx.objectStore('card_store');
                const req = store.get('active_card');
                const result = await new Promise((res) => {
                    req.onsuccess = () => res(req.result);
                    req.onerror = () => res(null);
                });
                if (result) return result;
            }
        } catch (e) {
            console.warn("IndexedDB load fallback:", e);
        }

        // 2. Fallback to localStorage
        try {
            const saved = localStorage.getItem('heartfelt_custom_card_v1');
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.error("Failed to load local card data:", e);
        }
        return null;
    }

    getStorageDb() {
        return new Promise((resolve) => {
            if (!window.indexedDB) return resolve(null);
            const req = indexedDB.open('HeartfeltCardDB_v2', 1);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('card_store')) {
                    db.createObjectStore('card_store');
                }
            };
            req.onsuccess = (e) => resolve(e.target.result);
            req.onerror = () => resolve(null);
        });
    }

    exportCardJson() {
        try {
            const jsonString = JSON.stringify(this.cardData, null, 2);
            const blob = new Blob([jsonString], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const downloadAnchor = document.createElement('a');
            const filename = `heartfelt_card_${(this.cardData.recipientName || 'friend').toLowerCase().replace(/\s+/g, '_')}.json`;
            
            downloadAnchor.href = url;
            downloadAnchor.download = filename;
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            
            setTimeout(() => {
                downloadAnchor.remove();
                URL.revokeObjectURL(url);
            }, 100);

            const saveToast = document.getElementById('saveNotificationToast');
            if (saveToast) {
                const span = saveToast.querySelector('span');
                if (span) span.textContent = '📥 Card File Downloaded Successfully!';
                saveToast.classList.remove('hidden');
                setTimeout(() => saveToast.classList.add('hidden'), 3000);
            }
        } catch (e) {
            console.error("Export error:", e);
        }
    }

    importCardJson(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);
                if (imported) {
                    this.cardData = { ...DEFAULT_CARD_DATA, ...imported };
                    this.saveToLocalStorage();
                    this.applyTheme(this.cardData.theme);
                    this.renderCardContent();
                    document.getElementById('studioModal').classList.add('hidden');
                    if (window.soundCtrl) window.soundCtrl.playPop();
                    if (window.particleSystem) window.particleSystem.triggerConfetti();
                }
            } catch (err) {
                alert("Invalid card file format!");
            }
        };
        reader.readAsText(file);
    }

    loadStateFromUrl() {
        try {
            const hash = window.location.hash;
            const search = window.location.search;

            // If URL hash contains #edit or #creator, enable Creator Mode.
            // Otherwise, default to RECEIVER MODE so your friend rasmalai sees your custom card with NO "Create Yours" button!
            if (hash.includes('#edit') || hash.includes('#creator') || search.includes('mode=edit') || search.includes('edit=true')) {
                this.isSharedView = false;
                document.body.classList.remove('is-receiver-view');
            } else {
                this.isSharedView = true;
                document.body.classList.add('is-receiver-view');
            }

            if (hash.startsWith('#card=')) {
                let rawEncoded = hash.replace('#card=', '').trim();
                let base64 = rawEncoded.replace(/-/g, '+').replace(/_/g, '/');
                while (base64.length % 4 !== 0) base64 += '=';

                let jsonString = '';
                try {
                    jsonString = decodeURIComponent(atob(base64));
                } catch (e) {
                    try {
                        jsonString = atob(base64);
                    } catch (e2) {
                        jsonString = rawEncoded;
                    }
                }

                let parsed = null;
                try {
                    parsed = JSON.parse(jsonString);
                } catch (e) {
                    parsed = this.repairTruncatedJson(jsonString);
                }

                if (parsed) {
                    const recipientName = parsed.r || parsed.recipientName || this.cardData.recipientName;
                    const senderName = parsed.s || parsed.senderName || this.cardData.senderName;
                    const heading = parsed.h || parsed.heading || this.cardData.heading;
                    const beggingCaption = parsed.b || parsed.beggingCaption || this.cardData.beggingCaption;
                    const theme = parsed.t || parsed.theme || this.cardData.theme;

                    let mainVideo = this.cardData.mainVideo || {};
                    if (parsed.vh || parsed.mainVideo) {
                        mainVideo = {
                            heading: parsed.vh || parsed.mainVideo?.heading || mainVideo.heading,
                            url: parsed.vu || parsed.mainVideo?.url || mainVideo.url,
                            caption: parsed.vc || parsed.mainVideo?.caption || mainVideo.caption,
                            type: parsed.vt || parsed.mainVideo?.type || mainVideo.type
                        };
                    }

                    let paragraphs = this.cardData.paragraphs;
                    if (parsed.p && Array.isArray(parsed.p)) {
                        paragraphs = parsed.p.map(item => ({
                            text: item.t || item.text || '',
                            image: item.i || item.image || '',
                            imageCaption: item.c || item.imageCaption || ''
                        }));
                    } else if (parsed.paragraphs) {
                        paragraphs = parsed.paragraphs;
                    }

                    let reasons = this.cardData.reasons;
                    if (parsed.re && Array.isArray(parsed.re)) {
                        reasons = parsed.re.map(item => ({
                            text: item.t || item.text || '',
                            media: item.m || item.media || '',
                            type: item.type || 'image'
                        }));
                    } else if (parsed.reasons) {
                        reasons = parsed.reasons;
                    }

                    this.cardData = {
                        ...DEFAULT_CARD_DATA,
                        ...this.cardData,
                        recipientName,
                        senderName,
                        heading,
                        beggingCaption,
                        theme,
                        mainVideo,
                        paragraphs,
                        reasons
                    };

                    this.saveToLocalStorage();
                }
            }
        } catch (e) {
            console.error("Failed to parse URL card data:", e);
        }
    }

    repairTruncatedJson(jsonStr) {
        let str = jsonStr.trim();
        str = str.replace(/,\s*$/, '');
        
        let inString = false;
        let escapeNext = false;
        let stack = [];

        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (escapeNext) {
                escapeNext = false;
                continue;
            }
            if (char === '\\') {
                escapeNext = true;
                continue;
            }
            if (char === '"') {
                inString = !inString;
                continue;
            }
            if (!inString) {
                if (char === '{' || char === '[') {
                    stack.push(char === '{' ? '}' : ']');
                } else if (char === '}' || char === ']') {
                    if (stack.length > 0 && stack[stack.length - 1] === char) {
                        stack.pop();
                    }
                }
            }
        }

        let fixStr = str;
        if (inString) fixStr += '"';
        fixStr = fixStr.replace(/,\s*$/, '');
        while (stack.length > 0) {
            fixStr += stack.pop();
        }

        try {
            return JSON.parse(fixStr);
        } catch (err) {
            console.warn("Auto JSON repair fallback:", err);
            return null;
        }
    }

    generateShareData() {
        const shareObj = {
            r: this.cardData.recipientName || "Bestie",
            s: this.cardData.senderName || "Your Friend",
            h: this.cardData.heading || "I'm So Sorry",
            b: this.cardData.beggingCaption || "",
            t: this.cardData.theme || "theme-rose",
            vh: this.cardData.mainVideo?.heading || "",
            vc: this.cardData.mainVideo?.caption || "",
            vu: (this.cardData.mainVideo?.url && !this.cardData.mainVideo.url.startsWith('data:')) ? this.cardData.mainVideo.url : "",
            vt: this.cardData.mainVideo?.type || "image",
            p: (this.cardData.paragraphs || []).map(p => ({
                t: p.text || '',
                i: p.image && !p.image.startsWith('data:') ? p.image : '',
                c: p.imageCaption || ''
            })),
            re: (this.cardData.reasons || []).map(r => ({
                t: typeof r === 'string' ? r : (r.text || ''),
                m: typeof r === 'object' && r.media && !r.media.startsWith('data:') ? r.media : '',
                type: typeof r === 'object' ? (r.type || 'image') : 'image'
            }))
        };
        return shareObj;
    }

    generateShareUrl() {
        const pathname = window.location.pathname;
        if (pathname.startsWith('/c/')) {
            const cardId = pathname.replace('/c/', '').trim();
            if (cardId) {
                fetch(`/api/cards/${cardId}`)
                    .then(res => res.json())
                    .then(data => {
                        if (data && data.success && data.card) {
                            this.cardData = { ...DEFAULT_CARD_DATA, ...data.card };
                            this.applyTheme(this.cardData.theme);
                            this.renderCardContent();
                        }
                    })
                    .catch(err => console.warn("Backend card fetch warning:", err));
            }
        }

        try {
            const shareObj = this.generateShareData();
            const jsonString = JSON.stringify(shareObj);
            const encoded = btoa(encodeURIComponent(jsonString)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
            return `${window.location.origin}${window.location.pathname}?view=receiver#card=${encoded}`;
        } catch (e) {
            console.error("Failed to encode share URL:", e);
            return window.location.href;
        }
    }

    /* ----------------------------------------------------------------------
       2. DOM Binding & Interactions
       ---------------------------------------------------------------------- */
    bindEvents() {
        // Audio Toggle
        const audioBtn = document.getElementById('audioToggleBtn');
        if (audioBtn) {
            audioBtn.addEventListener('click', () => {
                const playing = window.soundCtrl.toggleAmbient();
                audioBtn.classList.toggle('playing', playing);
            });
        }

        // Open Envelope & Stage Transition
        const openEnvBtn = document.getElementById('openEnvelopeBtn');
        const envBox = document.getElementById('envelopeBox');
        const envStage = document.getElementById('envelopeStage');
        const cardStage = document.getElementById('cardStage');

        let isOpening = false;
        const openCardStage = (e) => {
            if (e) {
                if (e.cancelable) e.preventDefault();
                e.stopPropagation();
            }
            if (isOpening) return;
            isOpening = true;

            if (envBox) envBox.classList.add('open');
            if (window.soundCtrl) {
                window.soundCtrl.playChime();
                window.soundCtrl.startAmbient();
            }
            if (window.particleSystem) window.particleSystem.triggerConfetti();

            setTimeout(() => {
                if (envStage) envStage.classList.add('hidden');
                if (cardStage) cardStage.classList.remove('hidden');
                isOpening = false;
            }, 600);
        };

        if (openEnvBtn) {
            openEnvBtn.addEventListener('click', openCardStage);
            openEnvBtn.addEventListener('touchstart', openCardStage, { passive: false });
        }
        if (envBox) {
            envBox.addEventListener('click', openCardStage);
            envBox.addEventListener('touchstart', openCardStage, { passive: false });
        }
        if (envStage) {
            envStage.addEventListener('click', (e) => {
                if (e.target.closest('#openStudioBtn') || e.target.closest('#audioToggleBtn')) return;
                openCardStage(e);
            });
        }

        // Forgiveness Yes Button
        const yesBtn = document.getElementById('yesBtn');
        if (yesBtn) {
            yesBtn.addEventListener('click', () => {
                const decContainer = document.getElementById('decisionContainer');
                const succState = document.getElementById('successState');
                if (decContainer) decContainer.classList.add('hidden');
                if (succState) succState.classList.remove('hidden');
                if (window.soundCtrl) window.soundCtrl.playCelebration();
                if (window.particleSystem) window.particleSystem.triggerConfetti();
            });
        }

        // Dodging "No" Button Physics
        const noBtn = document.getElementById('noBtn');
        if (noBtn) {
            const dodge = (e) => {
                if (e && e.cancelable) e.preventDefault();
                this.dodgeCount++;
                if (window.soundCtrl) window.soundCtrl.playDodgeSound();

                const beggingTxt = document.getElementById('beggingCaptionTxt');
                if (beggingTxt) {
                    beggingTxt.textContent = DODGE_QUOTES[this.dodgeCount % DODGE_QUOTES.length];
                    beggingTxt.style.color = 'var(--accent-color)';
                }

                const container = document.getElementById('decisionContainer');
                const rect = container ? container.getBoundingClientRect() : { width: 300 };
                
                const randomX = (Math.random() - 0.5) * (rect.width * 0.7);
                const randomY = (Math.random() - 0.5) * 80;

                noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(0.9)`;
            };

            noBtn.addEventListener('mouseenter', dodge);
            noBtn.addEventListener('click', dodge);
            noBtn.addEventListener('touchstart', dodge, { passive: false });
        }

        // Main Tab Navigation Handling (Resilient ID Matching & Zero Scroll!)
        const cardTabBtns = document.querySelectorAll('.main-card-nav .card-tab-btn');
        const switchCardTab = (targetTabId) => {
            if (!targetTabId) return;
            const cleanTarget = targetTabId.replace(/^card-tab-/, '').replace(/^tab-/, '');

            cardTabBtns.forEach(btn => {
                const btnTab = (btn.dataset.cardTab || '').replace(/^card-tab-/, '').replace(/^tab-/, '');
                btn.classList.toggle('active', btnTab === cleanTarget);
            });

            document.querySelectorAll('.card-tab-pane').forEach(pane => {
                const paneTab = pane.id.replace(/^card-tab-/, '').replace(/^tab-/, '').replace(/^card-/, '');
                if (paneTab === cleanTarget) {
                    pane.classList.remove('hidden');
                } else {
                    pane.classList.add('hidden');
                }
            });

            // Auto-play main video when navigating to video tab
            if (cleanTarget === 'video') {
                const mainVideo = document.getElementById('mainFeaturedVideoPlayer');
                if (mainVideo && mainVideo.src) {
                    mainVideo.muted = true;
                    const p = mainVideo.play();
                    if (p !== undefined) {
                        p.catch(e => console.log("Autoplay waiting:", e));
                    }
                }
            } else {
                const mainVideo = document.getElementById('mainFeaturedVideoPlayer');
                if (mainVideo) mainVideo.pause();
            }

            if (window.soundCtrl) window.soundCtrl.playPop();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        cardTabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                switchCardTab(btn.dataset.cardTab);
            });
        });

        // Next & Previous Tab Buttons
        document.querySelectorAll('.next-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = btn.dataset.nextTab;
                if (targetTab) switchCardTab(targetTab);
            });
        });

        document.querySelectorAll('.prev-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = btn.dataset.prevTab;
                if (targetTab) switchCardTab(targetTab);
            });
        });

        // Media Gallery Filter Buttons
        const filterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderMediaGallery();
            });
        });

        // Studio Customizer Drawer
        this.bindStudioEvents();

        // Share Button
        const shareCardBtn = document.getElementById('shareCardBtn');
        if (shareCardBtn) {
            shareCardBtn.addEventListener('click', () => this.openShareModal());
        }

        const closeShareBtn = document.getElementById('closeShareBtn');
        const shareOverlay = document.getElementById('shareOverlay');
        if (closeShareBtn) closeShareBtn.addEventListener('click', () => this.closeShareModal());
        if (shareOverlay) shareOverlay.addEventListener('click', () => this.closeShareModal());

        const copyBtn = document.getElementById('copyShareUrlBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const input = document.getElementById('shareUrlInput');
                if (input) {
                    input.select();
                    navigator.clipboard.writeText(input.value);
                    document.getElementById('copyAlert').classList.remove('hidden');
                    if (window.soundCtrl) window.soundCtrl.playPop();
                    setTimeout(() => {
                        document.getElementById('copyAlert').classList.add('hidden');
                    }, 3000);
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       3. Studio Customizer Events
       ---------------------------------------------------------------------- */
    bindStudioEvents() {
        const studioModal = document.getElementById('studioModal');
        const openStudioBtn = document.getElementById('openStudioBtn');
        const closeStudioBtn = document.getElementById('closeStudioBtn');
        const studioOverlay = document.getElementById('studioOverlay');
        const saveStudioBtn = document.getElementById('saveStudioBtn');
        const genShareUrlBtn = document.getElementById('generateShareUrlBtn');

        if (openStudioBtn) {
            openStudioBtn.addEventListener('click', () => {
                this.populateStudioInputs();
                studioModal.classList.remove('hidden');
                if (window.soundCtrl) window.soundCtrl.playPop();
            });
        }

        const closeStudio = () => studioModal.classList.add('hidden');
        if (closeStudioBtn) closeStudioBtn.addEventListener('click', closeStudio);
        if (studioOverlay) studioOverlay.addEventListener('click', closeStudio);

        // Tab Navigation
        const tabs = document.querySelectorAll('.studio-tabs .tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const targetTabId = tab.dataset.tab;
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                document.getElementById(targetTabId).classList.add('active');
            });
        });

        // Theme picker
        const themeBtns = document.querySelectorAll('.theme-opt-btn');
        themeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                themeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.cardData.theme = btn.dataset.theme;
                this.applyTheme(this.cardData.theme);
            });
        });

        // Smooth debounced live input updates for 0ms typing lag
        let syncTimeout = null;
        const triggerSmoothSync = () => {
            if (syncTimeout) clearTimeout(syncTimeout);
            syncTimeout = setTimeout(() => {
                this.readStudioInputs();
                this.renderCardContent();
            }, 80);
        };

        const liveInputIds = ['inputRecipient', 'inputSender', 'inputHeading', 'inputBegging', 'inputMainVideoHeading', 'inputMainVideoUrl', 'inputMainVideoCaption'];
        liveInputIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', triggerSmoothSync);
        });

        // Delegate live real-time updates for dynamic paragraph, memory reason, and coupon inputs
        const studioBody = document.querySelector('.studio-body');
        if (studioBody) {
            studioBody.addEventListener('input', (e) => {
                if (e.target.matches('.para-text-input, .para-img-input, .para-caption-input, .reason-text-input, .reason-media-input, .coupon-title-input, .coupon-desc-input, .coupon-icon-input')) {
                    triggerSmoothSync();
                }
            });
            studioBody.addEventListener('change', (e) => {
                if (e.target.matches('.reason-type-select')) {
                    triggerSmoothSync();
                }
            });
        }

        // Add Letter Paragraph Button (Text + Image)
        const addParaBtn = document.getElementById('addParagraphBtn');
        if (addParaBtn) {
            addParaBtn.addEventListener('click', () => {
                this.addStudioParagraphInput({ text: "", image: "", imageCaption: "" });
                this.readStudioInputs();
                this.renderCardContent();
            });
        }

        // Add Memory Reason Button (Text + Media)
        const addReasonBtn = document.getElementById('addMemoryBtn');
        if (addReasonBtn) {
            addReasonBtn.addEventListener('click', () => {
                this.addStudioReasonInput({ text: "", media: "", type: "image" });
                this.readStudioInputs();
                this.renderCardContent();
            });
        }

        // Media Upload (Multiple Photos & Videos)
        const mediaInput = document.getElementById('mediaFileInput');
        if (mediaInput) {
            mediaInput.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => {
                    const isVideo = file.type.startsWith('video/');
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        this.cardData.media.push({
                            type: isVideo ? 'video' : 'image',
                            url: event.target.result,
                            caption: file.name
                        });
                        this.renderStudioMediaList();
                    };
                    reader.readAsDataURL(file);
                });
            });
        }

        // Apply Pasted Card Code
        const applyPastedCodeBtn = document.getElementById('applyPastedCodeBtn');
        if (applyPastedCodeBtn) {
            applyPastedCodeBtn.addEventListener('click', () => {
                const codeInput = document.getElementById('pasteCodeInput');
                if (codeInput && codeInput.value.trim()) {
                    let val = codeInput.value.trim();
                    if (val.includes('#card=')) {
                        val = val.split('#card=')[1];
                    }
                    window.location.hash = `#card=${val}`;
                    this.loadStateFromUrl();
                    this.applyTheme(this.cardData.theme);
                    this.renderCardContent();
                    this.populateStudioInputs();

                    const saveToast = document.getElementById('saveNotificationToast');
                    if (saveToast) {
                        const span = saveToast.querySelector('span');
                        if (span) span.textContent = '✨ Custom Card Code Applied Successfully!';
                        saveToast.classList.remove('hidden');
                        setTimeout(() => saveToast.classList.add('hidden'), 3000);
                    }
                    if (window.soundCtrl) window.soundCtrl.playPop();
                }
            });
        }

        // Add Media URL
        const addMediaUrlBtn = document.getElementById('addMediaUrlBtn');
        if (addMediaUrlBtn) {
            addMediaUrlBtn.addEventListener('click', () => {
                const type = document.getElementById('mediaTypeSelect').value;
                const url = document.getElementById('mediaUrlInput').value.trim();
                const caption = document.getElementById('mediaCaptionInput').value.trim();

                if (url) {
                    this.cardData.media.push({ type, url, caption: caption || "Special Moment" });
                    document.getElementById('mediaUrlInput').value = '';
                    document.getElementById('mediaCaptionInput').value = '';
                    this.renderStudioMediaList();
                }
            });
        }

        // Special Message File Upload Handler (Supports Photo OR Video!)
        const mainVideoFileInput = document.getElementById('mainVideoFileInput');
        if (mainVideoFileInput) {
            mainVideoFileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const isVideo = file.type.startsWith('video/');
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        this.cardData.mainVideo = this.cardData.mainVideo || {};
                        this.cardData.mainVideo.url = event.target.result;
                        this.cardData.mainVideo.type = isVideo ? 'video' : 'image';
                        document.getElementById('inputMainVideoUrl').value = '';
                        this.saveToLocalStorage();
                        this.renderCardContent();
                        if (window.soundCtrl) window.soundCtrl.playPop();
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        // Export Card File (.json)
        const exportBtn = document.getElementById('exportCardBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.readStudioInputs();
                this.exportCardJson();
            });
        }

        // Import Card File (.json)
        const importInput = document.getElementById('importCardFileInput');
        if (importInput) {
            importInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) this.importCardJson(file);
            });
        }

        // In-Section Tab Action Buttons (Apply & Preview, Download JSON)
        document.querySelectorAll('.apply-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.readStudioInputs();
                this.saveToLocalStorage();
                this.applyTheme(this.cardData.theme);
                this.renderCardContent();
                closeStudio();

                const saveToast = document.getElementById('saveNotificationToast');
                if (saveToast) {
                    const span = saveToast.querySelector('span');
                    if (span) span.textContent = '✨ Changes Applied & Card Updated! 👁️';
                    saveToast.classList.remove('hidden');
                    setTimeout(() => saveToast.classList.add('hidden'), 3000);
                }

                if (window.soundCtrl) window.soundCtrl.playPop();
                if (window.particleSystem) window.particleSystem.triggerConfetti();
            });
        });

        document.querySelectorAll('.download-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.readStudioInputs();
                this.saveToLocalStorage();
                this.exportCardJson();
            });
        });

        // Apply & Preview Card
        const applyPreviewBtn = document.getElementById('applyPreviewBtn');
        if (applyPreviewBtn) {
            applyPreviewBtn.addEventListener('click', () => {
                this.readStudioInputs();
                this.saveToLocalStorage();
                this.applyTheme(this.cardData.theme);
                this.renderCardContent();
                closeStudio();

                // Show Preview Toast Banner
                const saveToast = document.getElementById('saveNotificationToast');
                if (saveToast) {
                    const span = saveToast.querySelector('span');
                    if (span) span.textContent = '✨ Preview Updated Successfully! 👁️';
                    saveToast.classList.remove('hidden');
                    setTimeout(() => saveToast.classList.add('hidden'), 3000);
                }

                if (window.soundCtrl) window.soundCtrl.playPop();
                if (window.particleSystem) window.particleSystem.triggerConfetti();
            });
        }

        // Save Card Data
        if (saveStudioBtn) {
            saveStudioBtn.addEventListener('click', () => {
                this.readStudioInputs();
                this.saveToLocalStorage();
                this.applyTheme(this.cardData.theme);
                this.renderCardContent();

                // Show Save Toast Banner
                const saveToast = document.getElementById('saveNotificationToast');
                if (saveToast) {
                    const span = saveToast.querySelector('span');
                    if (span) span.textContent = '💾 Card Saved Successfully!';
                    saveToast.classList.remove('hidden');
                    setTimeout(() => saveToast.classList.add('hidden'), 3000);
                }

                if (window.soundCtrl) window.soundCtrl.playPop();
            });
        }

        // Generate Share URL
        if (genShareUrlBtn) {
            genShareUrlBtn.addEventListener('click', () => {
                this.readStudioInputs();
                this.saveToLocalStorage();
                this.applyTheme(this.cardData.theme);
                this.renderCardContent();
                closeStudio();
                this.openShareModal();
            });
        }
    }

    populateStudioInputs() {
        document.getElementById('inputRecipient').value = this.cardData.recipientName;
        document.getElementById('inputSender').value = this.cardData.senderName;
        document.getElementById('inputHeading').value = this.cardData.heading;
        document.getElementById('inputBegging').value = this.cardData.beggingCaption;

        // Main Video inputs
        const mv = this.cardData.mainVideo || {};
        document.getElementById('inputMainVideoHeading').value = mv.heading || "A Special Video Message For You 🎥💕";
        document.getElementById('inputMainVideoUrl').value = mv.url && !mv.url.startsWith('data:') ? mv.url : '';
        document.getElementById('inputMainVideoCaption').value = mv.caption || "";

        // Theme
        document.querySelectorAll('.theme-opt-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === this.cardData.theme);
        });

        // Letter Paragraphs (Text + Image)
        const paraList = document.getElementById('studioLetterParagraphsList');
        paraList.innerHTML = '';
        this.cardData.paragraphs.forEach(p => this.addStudioParagraphInput(p));

        // Reasons & Memories (Text + Media)
        const memoriesList = document.getElementById('studioMemoriesList');
        memoriesList.innerHTML = '';
        this.cardData.reasons.forEach(r => this.addStudioReasonInput(r));

        // Multi Photo & Video List
        this.renderStudioMediaList();

        // Coupons
        const couponsList = document.getElementById('studioCouponsList');
        couponsList.innerHTML = '';
        this.cardData.coupons.forEach(c => this.addStudioCouponInput(c));
    }

    addStudioParagraphInput(p) {
        const list = document.getElementById('studioLetterParagraphsList');
        const row = document.createElement('div');
        row.className = 'dynamic-input-row';
        row.innerHTML = `
            <div class="dynamic-input-row-header">
                <textarea class="para-text-input" rows="2" placeholder="Paragraph text...">${p.text || ''}</textarea>
                <button class="remove-row-btn">&times;</button>
            </div>
            <div class="url-input-row">
                <input type="text" class="para-img-input" value="${p.image || ''}" placeholder="Image URL (optional)">
                <input type="text" class="para-caption-input" value="${p.imageCaption || ''}" placeholder="Photo caption">
            </div>
        `;
        row.querySelector('.remove-row-btn').addEventListener('click', () => {
            row.remove();
            this.readStudioInputs();
            this.renderCardContent();
        });
        list.appendChild(row);
    }

    addStudioReasonInput(r) {
        const list = document.getElementById('studioMemoriesList');
        const row = document.createElement('div');
        row.className = 'dynamic-input-row';
        const reasonText = typeof r === 'string' ? r : (r.text || '');
        const reasonMedia = typeof r === 'object' ? (r.media || '') : '';
        const reasonType = typeof r === 'object' ? (r.type || 'image') : 'image';

        row.innerHTML = `
            <div class="dynamic-input-row-header">
                <input type="text" class="reason-text-input" value="${reasonText}" placeholder="Reason text note...">
                <button class="remove-row-btn">&times;</button>
            </div>
            <div class="url-input-row">
                <select class="reason-type-select">
                    <option value="image" ${reasonType === 'image' ? 'selected' : ''}>Photo / Animated GIF</option>
                    <option value="video" ${reasonType === 'video' ? 'selected' : ''}>Video Attachment</option>
                </select>
                <input type="text" class="reason-media-input" value="${reasonMedia}" placeholder="Photo, GIF, or Video URL (optional)">
            </div>
        `;
        row.querySelector('.remove-row-btn').addEventListener('click', () => {
            row.remove();
            this.readStudioInputs();
            this.renderCardContent();
        });
        list.appendChild(row);
    }

    addStudioCouponInput(coupon) {
        const list = document.getElementById('studioCouponsList');
        const row = document.createElement('div');
        row.className = 'dynamic-input-row';
        row.innerHTML = `
            <div class="dynamic-input-row-header">
                <input type="text" class="coupon-icon-input" value="${coupon.icon}" style="width: 50px; text-align: center;">
                <input type="text" class="coupon-title-input" value="${coupon.title}" placeholder="Title">
                <button class="remove-row-btn">&times;</button>
            </div>
            <input type="text" class="coupon-desc-input" value="${coupon.desc}" placeholder="Description">
        `;
        row.querySelector('.remove-row-btn').addEventListener('click', () => row.remove());
        list.appendChild(row);
    }

    renderStudioMediaList() {
        const grid = document.getElementById('studioMediaList');
        grid.innerHTML = '';
        this.cardData.media.forEach((item, idx) => {
            const thumb = document.createElement('div');
            thumb.className = 'studio-media-thumb';
            if (item.type === 'video') {
                thumb.innerHTML = `<video src="${item.url}"></video><button class="remove-thumb-btn" data-idx="${idx}">&times;</button>`;
            } else {
                thumb.innerHTML = `<img src="${item.url}" alt="thumb"><button class="remove-thumb-btn" data-idx="${idx}">&times;</button>`;
            }
            thumb.querySelector('.remove-thumb-btn').addEventListener('click', () => {
                this.cardData.media.splice(idx, 1);
                this.renderStudioMediaList();
            });
            grid.appendChild(thumb);
        });
    }

    readStudioInputs() {
        const rec = document.getElementById('inputRecipient');
        const snd = document.getElementById('inputSender');
        const hd = document.getElementById('inputHeading');
        const beg = document.getElementById('inputBegging');

        if (rec && rec.value.trim()) this.cardData.recipientName = rec.value.trim();
        if (snd && snd.value.trim()) this.cardData.senderName = snd.value.trim();
        if (hd && hd.value.trim()) this.cardData.heading = hd.value.trim();
        if (beg) this.cardData.beggingCaption = beg.value.trim();

        // Read Main Video / Photo Special Message inputs
        const mvHeading = document.getElementById('inputMainVideoHeading');
        const mvUrl = document.getElementById('inputMainVideoUrl');
        const mvCaption = document.getElementById('inputMainVideoCaption');

        this.cardData.mainVideo = this.cardData.mainVideo || {};
        if (mvHeading && mvHeading.value.trim()) this.cardData.mainVideo.heading = mvHeading.value.trim();
        if (mvUrl && mvUrl.value.trim()) this.cardData.mainVideo.url = mvUrl.value.trim();
        if (mvCaption && mvCaption.value.trim()) this.cardData.mainVideo.caption = mvCaption.value.trim();

        // Read Paragraphs ONLY IF paragraph DOM rows exist
        const paraRows = document.querySelectorAll('#studioLetterParagraphsList .dynamic-input-row');
        if (paraRows.length > 0) {
            const parsedParas = Array.from(paraRows).map(row => ({
                text: row.querySelector('.para-text-input')?.value.trim() || '',
                image: row.querySelector('.para-img-input')?.value.trim() || '',
                imageCaption: row.querySelector('.para-caption-input')?.value.trim() || ''
            })).filter(p => p.text || p.image);

            if (parsedParas.length > 0) {
                this.cardData.paragraphs = parsedParas;
            }
        }

        // Read Reasons ONLY IF reason DOM rows exist
        const reasonRows = document.querySelectorAll('#studioMemoriesList .dynamic-input-row');
        if (reasonRows.length > 0) {
            const parsedReasons = Array.from(reasonRows).map(row => ({
                text: row.querySelector('.reason-text-input')?.value.trim() || '',
                media: row.querySelector('.reason-media-input')?.value.trim() || '',
                type: row.querySelector('.reason-type-select')?.value || 'image'
            })).filter(r => r.text || r.media);

            if (parsedReasons.length > 0) {
                this.cardData.reasons = parsedReasons;
            }
        }

        this.saveToLocalStorage();
    }

    /* ----------------------------------------------------------------------
       4. Render Final Views (Text with Images, Memories, Multi-Media)
       ---------------------------------------------------------------------- */
    applyTheme(themeName) {
        document.body.className = themeName || 'theme-lavender';
    }

    renderCardContent() {
        this.applyTheme(this.cardData.theme || 'theme-lavender');

        // Completely remove all editing/studio buttons when card is opened via a shared recipient link
        if (this.isSharedView) {
            document.querySelectorAll('#openStudioBtn, .studio-btn, .apply-tab-btn, #applyPreviewBtn, #shareCardBtn, #studioModal').forEach(el => el.remove());
        }

        document.querySelectorAll('.recipient-name-txt').forEach(el => el.textContent = this.cardData.recipientName);
        document.getElementById('senderNameTxt').textContent = this.cardData.senderName;
        document.getElementById('letterHeading').textContent = this.cardData.heading;

        // Render Featured Special Message Media (Photo OR Video)
        const mv = this.cardData.mainVideo || {};
        const videoHeadingEl = document.getElementById('mainVideoHeading');
        const videoPlayerEl = document.getElementById('mainFeaturedVideoPlayer');
        const imagePlayerEl = document.getElementById('mainFeaturedImagePlayer');
        const videoCaptionEl = document.getElementById('mainVideoCaptionTxt');

        if (videoHeadingEl) videoHeadingEl.textContent = mv.heading || "A Special Message For You ✨💖";
        if (videoCaptionEl) videoCaptionEl.textContent = mv.caption || "I created this special message for you to show how much our friendship means to me! 💖";
        
        const fallbackVideoUrl = "1000070965.mp4";
        const videoUrl = (mv && mv.url && mv.url.trim() && mv.type !== 'image') ? mv.url : fallbackVideoUrl;

        if (videoPlayerEl) {
            videoPlayerEl.src = videoUrl;
            videoPlayerEl.muted = true;
            videoPlayerEl.classList.remove('hidden');
            videoPlayerEl.style.display = 'block';
            const p = videoPlayerEl.play();
            if (p !== undefined) {
                p.catch(err => console.log("Video waiting for user interaction:", err));
            }
        }
        if (imagePlayerEl) {
            imagePlayerEl.classList.add('hidden');
            imagePlayerEl.style.display = 'none';
        }

        // Render Letter Body with Text AND Inline Photos
        const letterBody = document.getElementById('letterBodyTxt');
        letterBody.innerHTML = '';

        this.cardData.paragraphs.forEach(para => {
            const block = document.createElement('div');
            block.className = 'letter-paragraph-block';

            if (para.text) {
                const pElem = document.createElement('p');
                pElem.textContent = para.text;
                block.appendChild(pElem);
            }

            if (para.image) {
                const imgContainer = document.createElement('div');
                imgContainer.className = 'inline-letter-image';
                imgContainer.innerHTML = `
                    <img src="${para.image}" alt="${para.imageCaption || 'Memory photo'}">
                    ${para.imageCaption ? `<div class="inline-image-caption">${para.imageCaption}</div>` : ''}
                `;
                imgContainer.addEventListener('click', () => {
                    if (window.galleryCtrl) window.galleryCtrl.openLightbox({ type: 'image', url: para.image, caption: para.imageCaption });
                });
                block.appendChild(imgContainer);
            }

            letterBody.appendChild(block);
        });

        if (this.cardData.beggingCaption) {
            document.getElementById('beggingCaptionTxt').textContent = this.cardData.beggingCaption;
        }

        // Render Memory Cards (Text + Optional Attached Image/Video)
        const memoryGrid = document.getElementById('memoryCardsGrid');
        memoryGrid.innerHTML = '';

        this.cardData.reasons.forEach((reason, idx) => {
            const card = document.createElement('article');
            card.className = 'memory-card';
            
            const rText = typeof reason === 'string' ? reason : reason.text;
            const rMedia = typeof reason === 'object' ? reason.media : '';
            const rType = typeof reason === 'object' ? reason.type : 'image';

            let mediaHtml = '';
            if (rMedia) {
                if (rType === 'video' || /\.(mp4|webm|mov|m4v|avi)(\?.*)?$/i.test(rMedia)) {
                    mediaHtml = `<div class="card-media-attachment"><video src="${rMedia}" controls autoplay muted loop playsinline></video></div>`;
                } else {
                    mediaHtml = `<div class="card-media-attachment"><img src="${rMedia}" alt="Memory photo"></div>`;
                }
            }

            card.innerHTML = `
                <div>
                    <div class="card-num">Reason #${idx + 1}</div>
                    <p class="card-txt">${rText}</p>
                </div>
                ${mediaHtml}
            `;

            if (rMedia) {
                card.addEventListener('click', () => {
                    if (window.galleryCtrl) window.galleryCtrl.openLightbox({ type: rType, url: rMedia, caption: rText });
                });
            }

            memoryGrid.appendChild(card);
        });

        // Render Multi Photo & Video Gallery Grid
        this.renderMediaGallery();

        // Render Coupons
        const couponsGrid = document.getElementById('couponsGrid');
        couponsGrid.innerHTML = '';
        this.cardData.coupons.forEach((coupon) => {
            const card = document.createElement('div');
            card.className = `coupon-card ${coupon.claimed ? 'claimed' : ''}`;
            card.innerHTML = `
                <div class="coupon-icon">${coupon.icon}</div>
                <div class="coupon-info">
                    <div class="coupon-title">${coupon.title}</div>
                    <div class="coupon-desc">${coupon.desc}</div>
                </div>
                ${coupon.claimed ? '<span class="coupon-claimed-badge">CLAIMED!</span>' : ''}
            `;

            card.addEventListener('click', () => {
                coupon.claimed = !coupon.claimed;
                if (window.soundCtrl) window.soundCtrl.playPop();
                if (coupon.claimed && window.particleSystem) window.particleSystem.triggerConfetti();
                this.renderCardContent();
            });

            couponsGrid.appendChild(card);
        });
    }

    renderMediaGallery() {
        const mediaGrid = document.getElementById('mediaGrid');
        if (!mediaGrid) return;
        mediaGrid.innerHTML = '';

        const filteredMedia = this.cardData.media.filter(item => {
            if (this.currentFilter === 'all') return true;
            return item.type === this.currentFilter;
        });

        filteredMedia.forEach((item) => {
            const mediaEl = document.createElement('div');
            mediaEl.className = 'media-item';
            
            if (item.type === 'video') {
                mediaEl.innerHTML = `
                    <video src="${item.url}" muted preload="metadata"></video>
                    <div class="video-badge"><i data-lucide="play"></i> Video</div>
                    <div class="media-overlay">
                        <p class="media-caption">${item.caption || ''}</p>
                    </div>
                `;
            } else {
                mediaEl.innerHTML = `
                    <img src="${item.url}" alt="${item.caption || ''}">
                    <div class="media-overlay">
                        <p class="media-caption">${item.caption || ''}</p>
                    </div>
                `;
            }

            mediaEl.addEventListener('click', () => {
                if (window.galleryCtrl) window.galleryCtrl.openLightbox(item);
            });

            mediaGrid.appendChild(mediaEl);
        });

        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }

    openShareModal() {
        const shareModal = document.getElementById('shareModal');
        const shareUrlInput = document.getElementById('shareUrlInput');
        if (shareModal && shareUrlInput) {
            shareUrlInput.value = this.generateShareUrl();
            shareModal.classList.remove('hidden');
            if (window.soundCtrl) window.soundCtrl.playPop();
        }
    }

    closeShareModal() {
        const shareModal = document.getElementById('shareModal');
        if (shareModal) shareModal.classList.add('hidden');
    }
}

// Global Standalone Functions for Fail-Safe Button Clicks
window.openStudioDirectly = function() {
    if (window.app) {
        window.app.openStudioDirectly();
    } else {
        const modal = document.getElementById('studioModal');
        if (modal) modal.classList.remove('hidden');
    }
};

window.openEnvelopeDirectly = function() {
    if (window.app) {
        window.app.openEnvelopeDirectly();
    } else {
        const envBox = document.getElementById('envelopeBox');
        const envStage = document.getElementById('envelopeStage');
        const cardStage = document.getElementById('cardStage');
        if (envBox) envBox.classList.add('open');
        setTimeout(() => {
            if (envStage) envStage.classList.add('hidden');
            if (cardStage) cardStage.classList.remove('hidden');
        }, 500);
    }
};

// Instantiate App immediately and on DOM load
try {
    window.app = new App();
} catch (e) {
    console.warn("Immediate App initialization deferred to DOMContentLoaded:", e);
}

document.addEventListener('DOMContentLoaded', () => {
    if (!window.app) {
        window.app = new App();
    }
});
