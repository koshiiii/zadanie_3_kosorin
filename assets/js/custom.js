(() => {
    const loadHtmlInto = async (selector, url) => {
        const target = document.querySelector(selector);
        if (!target) {
            return;
        }

        try {
            const response = await fetch(url, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`Failed to load ${url}`);
            }
            target.innerHTML = await response.text();
        } catch (error) {
            console.warn(error);
        }
    };

    const buildBannerHtml = (data) => {
        if (!data || !Array.isArray(data.slides) || data.slides.length === 0) {
            return '';
        }

        const carouselId = data.id || 'template-mo-zay-hero-carousel';
        const indicators = data.slides
            .map((_, index) => {
                const isActive = index === 0 ? ' class="active"' : '';
                return `<li data-bs-target="#${carouselId}" data-bs-slide-to="${index}"${isActive}></li>`;
            })
            .join('');

        const slidesHtml = data.slides
            .map((slide, index) => {
                const isActive = index === 0 ? ' active' : '';
                const bodyClass = slide.bodyClass || 'text-align-left';
                const titleClass = slide.titleClass || 'h1';
                const subtitleClass = slide.subtitleClass || 'h2';
                const titleHtml = slide.titleHtml || slide.title || '';
                const subtitleHtml = slide.subtitleHtml || slide.subtitle || '';
                const textHtml = slide.textHtml || slide.text || '';
                const imageAlt = slide.imageAlt || '';

                return `
                    <div class="carousel-item${isActive}">
                        <div class="container">
                            <div class="row p-5">
                                <div class="mx-auto col-md-8 col-lg-6 order-lg-last">
                                    <img class="img-fluid" src="${slide.image}" alt="${imageAlt}">
                                </div>
                                <div class="col-lg-6 mb-0 d-flex align-items-center">
                                    <div class="${bodyClass}">
                                        <h1 class="${titleClass}">${titleHtml}</h1>
                                        <h3 class="${subtitleClass}">${subtitleHtml}</h3>
                                        <p>
                                            ${textHtml}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            })
            .join('');

        return `
            <div id="${carouselId}" class="carousel slide" data-bs-ride="carousel">
                <ol class="carousel-indicators">
                    ${indicators}
                </ol>
                <div class="carousel-inner">
                    ${slidesHtml}
                </div>
                <a class="carousel-control-prev text-decoration-none w-auto ps-3" href="#${carouselId}" role="button" data-bs-slide="prev">
                    <i class="fas fa-chevron-left"></i>
                </a>
                <a class="carousel-control-next text-decoration-none w-auto pe-3" href="#${carouselId}" role="button" data-bs-slide="next">
                    <i class="fas fa-chevron-right"></i>
                </a>
            </div>
        `;
    };

    const loadHomeBanner = async () => {
        const container = document.querySelector('#home-hero');
        if (!container) {
            return;
        }

        try {
            const response = await fetch('assets/data/banner.json', { cache: 'no-store' });
            if (!response.ok) {
                throw new Error('Failed to load banner data');
            }
            const data = await response.json();
            container.innerHTML = buildBannerHtml(data);
        } catch (error) {
            console.warn(error);
        }
    };

    const init = () => {
        loadHtmlInto('#site-header', 'header.html');
        loadHtmlInto('#site-footer', 'footer.html');
        loadHomeBanner();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
