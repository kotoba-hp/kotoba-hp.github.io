// ==================================================
// ローディング画面
// ==================================================
const loadingScreen = document.querySelector("#loadingScreen");
const loadingBar = document.querySelector(".loading-progress");
const loadingTrack = document.querySelector(".loading-track");

let loadingPercent = 0;
let loadingTimer;

// 実際の読み込み状況を厳密に測るのではなく、バーが少しずつ進む演出です。
// ページの読み込みが終わるまでは最大90%で待機します。
if (loadingScreen && loadingBar) {
  loadingTimer = window.setInterval(() => {
    if (loadingPercent < 90) {
      loadingPercent += Math.max(1, Math.floor((90 - loadingPercent) / 12));
      loadingBar.style.width = `${Math.min(loadingPercent, 90)}%`;
      loadingTrack?.setAttribute("aria-valuenow", String(loadingPercent));
    }
  }, 120);

  const finishLoading = () => {
    window.clearInterval(loadingTimer);
    loadingBar.style.width = "100%";
    loadingTrack?.setAttribute("aria-valuenow", "100");

    // バーが100%になったあと、少しだけ見せてからフェードアウト
    window.setTimeout(() => {
      loadingScreen.classList.add("is-hidden");
    }, 1000);
  };

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  // loadイベントが発生しない特殊な状況でも画面が残り続けないようにする保険
  window.setTimeout(finishLoading, 8000);
}

// ==================================================
// スマートフォン用ナビゲーション
// ==================================================
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".global-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// ==================================================
// フッターの年を自動更新
// ==================================================
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
