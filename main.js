const projectItems = document.querySelectorAll(".project-item"); // 選取所有 project 卡片

function attachProjectClickListeners() {
  const projectItems = document.querySelectorAll(".project-item");
  projectItems.forEach((item) => {
    item.addEventListener("click", function () {
      const url = this.getAttribute("data-url");
      if (url) {
        window.open(url, "_blank");
      }
    });
  });
}

const projects = [
  {
    title: "問卷填寫自動化系統設計",
    description:
      "• 擔任國科會計畫研究助理，執行招募 250 人、為期 21 天的研究，負責設計 LINE 官方帳號問卷發放系統與建立自動化流程。\n" +
      "• 系統設計與建置：自學 n8n 建立自動化工作流，串接 LINE 官方帳號、Google Sheets、問卷平台 SurveyMonkey，實現涵蓋問卷發送、填寫進度追蹤、積分排名計算、排行榜更新的全自動化流程，大幅降低人力成本。\n" +
      "• 遊戲化互動設計：導入連續填寫加分機制與即時排行榜功能，運用 LINE Messaging API 的 Flex Message，自訂視覺化訊息版型，提升使用者參與率與回覆意願",
    date: "2025/1 ~ 2025/8",
    url: "https://n8n.io/",
  },
  {
    title: "員工離職預測機器學習專案",
    description:
      "工研院人工智慧共創平台－員工離職預測專案，以機器學習方式建立模型，預測未來員工是否會離職。\n" +
      "成果：F1 Score 達 0.197，排名為 171 / 614（前 30%）\n" +
      "資料清洗與模型訓練流程：\n" +
      "1. 整併跨年份資料，處理缺失值、異常值與欄位轉換\n" +
      "2. 對離職樣本進行 oversampling 處理，改善資料不平衡問題\n" +
      "3. 建立並比較四種模型（Random Forest、Lasso、Ridge、Decision Tree），以 F1 Score 作為評估指標\n" +
      "4. 運用Lasso回歸自動選取最佳變數與超參數，提升模型解釋力與預測表現\n" +
      "5. 成功上傳預測結果至工研院人工智慧共創平台",
    date: "2024/11 ~ 2025/1",
    url: "https://www.aidea-web.tw/topic/2f3ee780-855b-4ea7-8fc8-61f26447af1d",
  },
  {
    title: "新聞網站設計",
    description:
      "簡介：刊登各主題新聞作品的網站設計\n" +
      "HTML / CSS：設計網頁架構與排版樣式，負責製作頁首（header）、頁尾（footer）及「關於我們」頁面\n" +
      "Bootstrap 5：使用其元件系統搭配 CSS 建構響應式導覽列（Navbar），設計手機版收合選單，與動態變色按鈕，提升跨裝置操作體驗\n" +
      "負責統整組員開發的各頁面，進行版面一致性檢查與結構整合，確保網站整體風格一致，並將專案上傳至 GitHub，管理版本更新",
    date: "2023/4 ~ 2023/6",
    url: "https://108405042.github.io/solutions-news/homepage.html",
  },
];

const projectsList = document.querySelector(".project-list");
function renderProjects(list) {
  projectsList.innerHTML = list
    .map((p) => {
      return `
            <div class="project-item" data-url="${p.url}">
                <div class="content">
                    <h3>${p.title}</h3>
                    <p class="meta">${p.date}</p>
                    <p>${p.description.replace(/\n/g, "<br>")}</p>
                </div>
            </div>
            `;
    })
    .join("");

  attachProjectClickListeners(); // ← 必須加回來
}
// Typewriter effect
const typewriterElement = document.querySelector(".typewriter");
const texts = [
  "國立陽明交通大學 傳播與科技學系碩士班",
  "#積極 #細心 #學習力強",
];
let textIndex = 0;
let isDeleting = false;
console.log(typewriterElement);

function typeWriter() {
  const currentText = texts[textIndex];
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseAfterTyping = 2000;
  const pauseAfterDeleting = 500;

  if (!isDeleting) {
    // typing phase
    let charIndex = 0;
    typewriterElement.textContent = "";

    const typingInterval = setInterval(() => {
      typewriterElement.textContent += currentText[charIndex];
      charIndex++;

      if (charIndex === currentText.length) {
        // finished typing
        clearInterval(typingInterval);
        // pause after typing, then start deleting
        setTimeout(() => {
          isDeleting = true;
          typeWriter();
        }, pauseAfterTyping);
      }
    }, typingSpeed);
  } else {
    // deleting phase
    let charIndex = currentText.length;

    const deletingInterval = setInterval(() => {
      typewriterElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        clearInterval(deletingInterval);
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;

        setTimeout(() => {
          typeWriter();
        }, pauseAfterDeleting);
      }
    }, deletingSpeed);
  }
}

// Search functionality
const searchInput = document.getElementById("project-search-input");
const searchBtn = document.getElementById("project-search-btn");

function searchProjects() {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm)
  );
  renderProjects(filteredProjects);
}

searchBtn.addEventListener("click", searchProjects);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchProjects();
  }
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-item a");

function updateActiveNav() {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;

    // 如果畫面捲動位置在這個 section 的範圍內
    if (window.scrollY >= sectionTop - 100) {
      currentSection = section.getAttribute("id");
    }
  });

  // 更新 nav 連結的 active 狀態
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

const observerOptions = {
  threshold: 0.15, // 當 section 有 15% 進入畫面時觸發
  rootMargin: "0px",
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // 當 section 進入畫面時淡入
      entry.target.classList.add("visible");
    } else {
      // 當 section 離開畫面時淡出
      entry.target.classList.remove("visible");
    }
  });
}, observerOptions);

// 觀察所有 section
sections.forEach((section) => {
  sectionObserver.observe(section);
});

// 觀察 About section 裡的子區塊（About Me, Tech Stack, Timeline）
const fadeInSections = document.querySelectorAll(".fade-in-section");
fadeInSections.forEach((section) => {
  sectionObserver.observe(section);
});

// Timeline toggle open/close
document.querySelectorAll(".timeline-cards .card").forEach((card) => {
  card.addEventListener("click", function () {
    this.classList.toggle("expanded");
  });
});

// Paper cards expand/collapse
document.querySelectorAll(".paper-card").forEach((card) => {
  card.addEventListener("click", function () {
    this.classList.toggle("expanded");
  });
});

// Project cards expand/collapse (mobile only)
document.querySelectorAll(".project-item").forEach((item) => {
  item.addEventListener("click", function (event) {
    // 避免桌機 hover 狀態下造成判定問題
    if (window.innerWidth <= 768) {
      this.classList.toggle("expanded");
    }
  });
});

// Start the typewriter effect
typeWriter();
renderProjects(projects);
