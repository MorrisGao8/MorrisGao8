const products = window.MW_PRODUCTS || [];
const params = new URLSearchParams(window.location.search);
const productId = params.get("id") || (products[0] && products[0].id);
const product = products.find((item) => item.id === productId) || products[0];
const hero = document.querySelector("#productHero");
const descriptionPanel = document.querySelector("#description");
const specsPanel = document.querySelector("#specs");
const structurePanel = document.querySelector("#structure");
const downloadsPanel = document.querySelector("#downloads");
const relatedProducts = document.querySelector("#relatedProducts");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

let galleryIndex = 0;

const moduleNames = new Set([
  "系统",
  "system",
  "Systems",
  "Operating Systems",
  "显示屏",
  "Display",
  "display screen",
  "摄像头",
  "Camera",
  "Camera ",
  "双目摄像头",
  "扫码",
  "Scanning",
  "Barcode Reading",
  "IC卡",
  "接触式IC卡",
  "非接触式IC卡",
  "NFC",
  "RFID",
  "Second Generation ID Card",
  "二代证",
  "指纹",
  "Fingerprint",
  "指纹采集",
  "高拍仪",
  "主机",
  "其他",
  "Other",
  "others",
  "Electronic Passport Reader",
  "Image Capture",
  "Multiple Document Recognition (OCR)",
  "Machine Readable Zone MRZ Recognition",
]);

function editableImage(key, fallback) {
  return window.MWContent ? window.MWContent.getImage(key, fallback) : fallback;
}

function productImage(item) {
  return editableImage(`product.${item.id}`, item.image);
}

function galleryImages(item) {
  const images = [productImage(item), ...(item.gallery || []).filter((src) => src !== item.image)];
  return [...new Set(images)];
}

function featureList(item) {
  const firstSpec = item.specLines && item.specLines[0] ? item.specLines[0] : "";
  const canUseSpec = firstSpec.length < 80 && !firstSpec.includes(":") && firstSpec.includes(" ");
  const fromSpec = canUseSpec ? firstSpec.split(/\s+/).filter((text) => text.length > 1 && text.length <= 14) : [];
  return [...new Set([...(fromSpec.length >= 2 ? fromSpec : []), ...(item.scenarios || [])])].slice(0, 9);
}

function renderHero() {
  const images = galleryImages(product);
  document.title = `${product.name} | 明华澳汉`;
  hero.innerHTML = `
    <div class="product-gallery">
      <div class="main-gallery-frame">
        <img id="mainProductImage" src="${images[galleryIndex]}" alt="${product.name}" />
      </div>
      <div class="gallery-controls">
        <button class="gallery-arrow" type="button" data-gallery-prev aria-label="上一张">‹</button>
        <div class="gallery-thumbs">
          ${images
            .map(
              (src, index) => `
                <button class="gallery-thumb ${index === galleryIndex ? "is-active" : ""}" type="button" data-gallery-index="${index}" aria-label="查看第 ${index + 1} 张图">
                  <img src="${src}" alt="${product.name} 图 ${index + 1}" />
                </button>
              `,
            )
            .join("")}
        </div>
        <button class="gallery-arrow" type="button" data-gallery-next aria-label="下一张">›</button>
      </div>
    </div>
    <div class="product-summary">
      <div class="product-breadcrumb">
        <a href="./index.html#top">首页</a>
        <span>/</span>
        <a href="./index.html#products">产品中心</a>
        <span>/</span>
        <span>${product.name}</span>
      </div>
      <span class="product-label">${product.label}</span>
      <h1>${product.name}</h1>
      <p class="product-desc">${product.desc}</p>
      <div class="feature-chips">
        ${featureList(product).map((feature) => `<span>${feature}</span>`).join("")}
      </div>
      <div class="product-actions">
        <a class="primary-link" href="#specs" data-tab="specs">查看规格参数</a>
        <a class="secondary-link" href="./index.html#contact">咨询产品</a>
      </div>
      <div class="detail-note">参数内容根据产品文档整理，具体配置可按项目需求定制，最终以实际产品和合同配置为准。</div>
    </div>
  `;
}

function setGallery(index) {
  const images = galleryImages(product);
  galleryIndex = (index + images.length) % images.length;
  const mainImage = document.querySelector("#mainProductImage");
  if (mainImage) {
    mainImage.src = images[galleryIndex];
  }
  document.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.galleryIndex) === galleryIndex);
  });
}

function buildSpecRows(item) {
  const rows = [];
  let currentModule = "基础参数";
  const lines = (item.specLines || []).slice();
  if (lines[0] && lines[0].includes(" ")) {
    lines.shift();
  }
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (moduleNames.has(line)) {
      currentModule = line;
      continue;
    }
    const value = lines[index + 1] || "";
    if (value && !moduleNames.has(value)) {
      rows.push({ module: currentModule, item: line, value });
      index += 1;
    } else {
      rows.push({ module: currentModule, item: "参数", value: line });
    }
  }
  return rows;
}

function renderDescription() {
  descriptionPanel.innerHTML = `
    <div class="description-grid">
      <div class="description-copy">
        <h2>产品描述</h2>
        <p>${product.desc}</p>
        <p>${product.name} 可面向 ${product.scenarios.join("、")} 等场景部署，围绕身份识别、卡证读写、二维码识读、行业系统适配和二次开发形成组合能力。</p>
        <div class="scenario-grid">
          ${product.scenarios.map((scenario) => `<span>${scenario}</span>`).join("")}
        </div>
      </div>
      <div class="doc-card">
        <strong>资料来源</strong>
        <p>${product.sourceDocName}</p>
        <p>当前页面已优先整理文档中的功能点、接口、系统、读写能力、尺寸和环境等参数。</p>
      </div>
    </div>
  `;
}

function renderSpecs() {
  const rows = buildSpecRows(product);
  specsPanel.innerHTML = `
    <h2>规格参数</h2>
    <div class="spec-table-wrap">
      <table class="spec-table">
        <thead>
          <tr>
            <th>模块</th>
            <th>项目</th>
            <th>参数内容</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => `<tr><td class="spec-module">${row.module}</td><td class="spec-item">${row.item}</td><td>${row.value}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderStructure() {
  const images = galleryImages(product);
  structurePanel.innerHTML = `
    <h2>产品结构</h2>
    <div class="structure-gallery">
      ${images
        .map(
          (src, index) => `
            <figure>
              <img src="${src}" alt="${product.name} 结构图 ${index + 1}" />
              <figcaption>${product.name} 产品图 ${index + 1}</figcaption>
            </figure>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderDownloads() {
  downloadsPanel.innerHTML = `
    <h2>相关下载</h2>
    <div class="download-list">
      <div class="download-row">
        <div>
          <strong>${product.sourceDocName}</strong>
          <span>产品单页资料，包含规格参数和图片素材。</span>
        </div>
        <a class="primary-link" href="${product.doc}" download>下载文档</a>
      </div>
      <div class="download-row">
        <div>
          <strong>技术参数确认</strong>
          <span>正式项目可根据客户系统、接口、外观、模块组合做二次确认。</span>
        </div>
        <a class="secondary-link" href="./index.html#contact">联系确认</a>
      </div>
    </div>
  `;
}

function renderRelated() {
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  const fallback = products.filter((item) => item.id !== product.id).slice(0, 4);
  const items = related.length ? related : fallback;
  relatedProducts.innerHTML = `
    <h2>相关产品</h2>
    <div class="related-grid">
      ${items
        .map(
          (item) => `
            <a class="related-card" href="./product.html?id=${item.id}">
              <img src="${productImage(item)}" alt="${item.name}" />
              <strong>${item.name}</strong>
              <span>${item.label}</span>
            </a>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAll() {
  if (!product) {
    hero.innerHTML = "<p>暂无产品数据。</p>";
    return;
  }
  renderHero();
  renderDescription();
  renderSpecs();
  renderStructure();
  renderDownloads();
  renderRelated();
}

document.addEventListener("click", (event) => {
  const thumb = event.target.closest("[data-gallery-index]");
  if (thumb) {
    setGallery(Number(thumb.dataset.galleryIndex));
    return;
  }
  if (event.target.closest("[data-gallery-prev]")) {
    setGallery(galleryIndex - 1);
    return;
  }
  if (event.target.closest("[data-gallery-next]")) {
    setGallery(galleryIndex + 1);
    return;
  }
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    event.preventDefault();
    document.querySelectorAll(".detail-tab").forEach((button) => button.classList.toggle("is-active", button.dataset.tab === tab.dataset.tab));
    document.querySelectorAll(".detail-panel").forEach((panel) => panel.classList.toggle("is-active", panel.id === tab.dataset.tab));
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (window.MWContent) {
  window.MWContent.subscribe(() => {
    renderAll();
    setGallery(galleryIndex);
  });
}

renderAll();
