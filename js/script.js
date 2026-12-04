// ==================================================
// ヘッダー・メニュー・ローディング画面の動作
// ==================================================

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.global-nav');
  const loadingScreen = document.getElementById('loadingScreen');
  const progress = document.querySelector('.loading-progress');
  const progressBar = document.querySelector('.loading-track');

  // スクロール量に応じてヘッダーを少し縮める
  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // スマートフォン用ナビゲーションの開閉
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'メニューを開く');
      });
    });
  }

  // ローディングバーは演出として徐々に進め、ページ読み込み後に画面を閉じる
  if (loadingScreen && progress) {
    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(value + Math.random() * 13 + 4, 90);
      progress.style.width = `${value}%`;
      if (progressBar) progressBar.setAttribute('aria-valuenow', String(Math.round(value)));
    }, 140);

    const finishLoading = () => {
      window.clearInterval(timer);
      progress.style.width = '100%';
      if (progressBar) progressBar.setAttribute('aria-valuenow', '100');
      window.setTimeout(() => loadingScreen.classList.add('is-hidden'), 220);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
      // loadイベントが遅れた場合でも画面を出し続けないための保険
      window.setTimeout(finishLoading, 3500);
    }
  }
});

// 画像クリックで拡大表示
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalClose = document.getElementById("imageModalClose");

// 対象画像をクリックしたとき
document.querySelectorAll(".price-image img, .works-item img").forEach(img => {
  img.addEventListener("click", () => {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    imageModal.classList.add("active");
  });
});

// 閉じるボタン・背景クリック
modalClose.addEventListener("click", () => {
  imageModal.classList.remove("active");
});

imageModal.addEventListener("click", event => {
  if (event.target === imageModal) {
    imageModal.classList.remove("active");
  }
});

// Escキーで閉じる
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    imageModal.classList.remove("active");
  }
});
