<style>
    .pink-modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(66, 20, 40, 0.32);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        z-index: 2147483647;
        opacity: 0;
        transition: opacity 0.22s ease;
    }

    .pink-modal-backdrop.is-open {
        display: flex;
        opacity: 1;
    }

    .pink-modal-box {
        width: 100%;
        max-width: 360px;
        background: linear-gradient(160deg, #fff5f8 0%, #ffffff 65%);
        border: 2px solid #f8bbd0;
        border-radius: 26px;
        padding: 26px 22px 22px;
        text-align: center;
        box-shadow: 0 18px 40px rgba(219, 112, 147, 0.28);
        transform: scale(0.92) translateY(8px);
        transition: transform 0.22s ease;
    }

    .pink-modal-backdrop.is-open .pink-modal-box {
        transform: scale(1) translateY(0);
    }

    .pink-modal-badge {
        width: 52px;
        height: 52px;
        margin: 0 auto 14px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f48fb1 0%, #ec739d 100%);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 8px 18px rgba(244, 143, 177, 0.35);
    }

    .pink-modal-badge svg {
        width: 26px;
        height: 26px;
    }

    .pink-modal-title {
        margin: 0 0 6px;
        font-size: 1.18rem;
        font-weight: 800;
        color: #8b2e52;
    }

    .pink-modal-message {
        margin: 0 0 20px;
        font-size: 0.98rem;
        font-weight: 600;
        color: #7a495d;
        line-height: 1.5;
    }

    .pink-modal-btn {
        width: 100%;
        padding: 12px 18px;
        border: none;
        border-radius: 16px;
        background: linear-gradient(135deg, #f48fb1 0%, #ec739d 100%);
        color: #ffffff;
        font-size: 1rem;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 8px 18px rgba(244, 143, 177, 0.35);
        transition: transform 0.16s ease, box-shadow 0.16s ease;
    }

    .pink-modal-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 10px 22px rgba(244, 143, 177, 0.45);
    }

    .pink-modal-btn:active {
        transform: scale(0.98);
    }
</style>

<div id="pinkAlertModal" class="pink-modal-backdrop" dir="rtl" role="dialog" aria-modal="true">
    <div class="pink-modal-box">
        <div class="pink-modal-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M20 6 9 17l-5-5"></path>
            </svg>
        </div>
        <h3 id="pinkAlertTitle" class="pink-modal-title">رائع</h3>
        <p id="pinkAlertMessage" class="pink-modal-message">تم الحفظ بنجاح</p>
        <button type="button" id="pinkAlertOkBtn" class="pink-modal-btn">تمام</button>
    </div>
</div>

<script>
    (function() {
        const modal = document.getElementById("pinkAlertModal");
        const titleEl = document.getElementById("pinkAlertTitle");
        const msgEl = document.getElementById("pinkAlertMessage");
        const okBtn = document.getElementById("pinkAlertOkBtn");

        function closePinkAlert() {
            if (!modal) return;
            modal.classList.remove("is-open");
            setTimeout(() => {
                if (!modal.classList.contains("is-open")) {
                    modal.style.display = "none";
                }
            }, 220);
        }

        if (okBtn) {
            okBtn.addEventListener("click", closePinkAlert);
        }

        if (modal) {
            modal.addEventListener("click", function(e) {
                if (e.target === modal) {
                    closePinkAlert();
                }
            });
        }

        window.pinkAlert = function(message, title = "إشعار") {
            if (!modal || !msgEl || !titleEl) {
                window.alert(message);
                return;
            }
            titleEl.textContent = title;
            msgEl.textContent = message;
            modal.style.display = "flex";
            requestAnimationFrame(() => {
                modal.classList.add("is-open");
            });
        };
    })();
</script>
