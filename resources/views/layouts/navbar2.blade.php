<style>
    .pink-main-navbar {
        width: 100%;
        padding: 12px 16px;
        margin-bottom: 16px;
        position: sticky;
        top: 0;
        z-index: 1020;
    }

    .pink-navbar-shell {
        max-width: 1140px;
        margin: 0 auto;
        min-height: 64px;
        padding: 10px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        background: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid #ffd1e3;
        border-radius: 22px;
        box-shadow: 0 8px 24px rgba(219, 112, 147, 0.12);
    }

    .pink-navbar-brand {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
    }

    .pink-navbar-logo img {
        width: 42px;
        height: 42px;
        object-fit: cover;
        border-radius: 50%;
        border: 2px solid #f8bbd0;
        display: block;
    }

    .pink-navbar-title {
        margin: 0;
        font-size: 1.15rem;
        font-weight: 700;
        color: #8b2e52;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .pink-back-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 8px 16px;
        background: linear-gradient(135deg, #fff0f5 0%, #ffe3ed 100%);
        color: #8b2e52;
        border: 1.5px solid #f8bbd0;
        border-radius: 999px;
        font-size: 0.92rem;
        font-weight: 700;
        line-height: 1;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(244, 143, 177, 0.20);
        transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease, color 0.18s ease;
    }

    .pink-back-btn svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        transition: transform 0.18s ease;
    }

    .pink-back-btn:hover {
        background: linear-gradient(135deg, #f48fb1 0%, #ec739d 100%);
        color: #ffffff;
        border-color: #f48fb1;
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(244, 143, 177, 0.35);
    }

    .pink-back-btn:hover svg {
        transform: translateX(3px);
    }

    .pink-back-btn:active {
        transform: translateY(0) scale(0.98);
    }

    .pink-back-btn:focus-visible {
        outline: 3px solid rgba(244, 143, 177, 0.45);
        outline-offset: 2px;
    }

    @media (max-width: 576px) {
        .pink-navbar-shell {
            padding: 8px 14px;
            border-radius: 18px;
        }

        .pink-navbar-logo img {
            width: 36px;
            height: 36px;
        }

        .pink-navbar-title {
            font-size: 1rem;
        }

        .pink-back-btn {
            padding: 7px 13px;
            font-size: 0.85rem;
        }
    }
</style>

<nav class="pink-main-navbar" dir="rtl">
    <div class="pink-navbar-shell">
        <div class="pink-navbar-brand">
            <a href="https://www.facebook.com/share/1ZcLhBXBce/" target="_blank" rel="noopener noreferrer"
                class="pink-navbar-logo">
                <img src="{{ asset('stylingtools/logo.png') }}" alt="Logo">
            </a>
            <h1 class="pink-navbar-title">@yield('page_title', 'جامع الخير')</h1>
        </div>

        @unless (View::hasSection('hide_app_bar'))
            <button type="button" onclick="goBackSmart('@yield('back_url', url('/'))')" class="pink-back-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"
                    stroke-linejoin="round" aria-hidden="true">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                </svg>
                <span>@yield('back_label', 'رجوع')</span>
            </button>
        @endunless
    </div>
</nav>

<script>
    function goBackSmart(fallbackUrl) {
        if (window.history.length > 1 && document.referrer !== '') {
            window.history.back();
        } else {
            window.location.href = fallbackUrl;
        }
    }
</script>
