/**
 * Media Gallery & Lightbox Controller
 * Supports Local Uploaded Photos & Videos + URL Media Links
 */

class GalleryController {
    constructor() {
        this.lightboxModal = document.getElementById('lightboxModal');
        this.lightboxOverlay = document.getElementById('lightboxOverlay');
        this.closeBtn = document.getElementById('closeLightboxBtn');
        this.mediaContainer = document.getElementById('lightboxMediaContainer');
        this.captionTxt = document.getElementById('lightboxCaption');

        this.init();
    }

    init() {
        if (this.lightboxOverlay) {
            this.lightboxOverlay.addEventListener('click', () => this.closeLightbox());
        }
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.closeLightbox());
        }

        // Keydown Esc to close
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.lightboxModal.classList.contains('hidden')) {
                this.closeLightbox();
            }
        });
    }

    openLightbox(mediaItem) {
        if (!this.lightboxModal || !this.mediaContainer) return;

        this.mediaContainer.innerHTML = '';
        this.captionTxt.textContent = mediaItem.caption || '';

        if (mediaItem.type === 'video') {
            const videoElem = document.createElement('video');
            videoElem.src = mediaItem.url;
            videoElem.controls = true;
            videoElem.autoplay = true;
            videoElem.playsInline = true;
            this.mediaContainer.appendChild(videoElem);
        } else {
            const imgElem = document.createElement('img');
            imgElem.src = mediaItem.url;
            imgElem.alt = mediaItem.caption || 'Memory Photo';
            this.mediaContainer.appendChild(imgElem);
        }

        this.lightboxModal.classList.remove('hidden');
        if (window.soundCtrl) window.soundCtrl.playPop();
    }

    closeLightbox() {
        if (!this.lightboxModal) return;
        this.lightboxModal.classList.add('hidden');
        if (this.mediaContainer) {
            // Stop any playing video
            const video = this.mediaContainer.querySelector('video');
            if (video) video.pause();
            this.mediaContainer.innerHTML = '';
        }
    }
}

window.galleryCtrl = new GalleryController();
