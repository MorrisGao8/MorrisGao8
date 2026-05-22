const products = [
  {
    id: "q6",
    name: "Q6 多合一读写设备",
    category: "reader",
    label: "读写设备",
    image: "./assets/products/q6-reader-writer.jpg",
    desc: "面向社保、医保、医院和政务柜台，整合实体卡、电子码、身份证与安全认证能力。",
    tags: ["IC卡", "身份证", "二维码"],
    series: "q",
  },
  {
    id: "x9",
    name: "X9 多合一读写设备",
    category: "reader",
    label: "读写设备",
    image: "./assets/products/x9-reader-writer.png",
    desc: "用于电子健康卡、电子社保卡等应用场景，强调解码能力、兼容性与业务扩展。",
    tags: ["健康卡", "社保卡", "扫码"],
    series: "x",
  },
  {
    id: "x3",
    name: "X3 多合一读写设备",
    category: "reader",
    label: "读写设备",
    image: "./assets/products/x3-reader-writer.jpg",
    desc: "桌面级多介质读写终端，可用于发卡、充值、查询、身份核验和业务办理。",
    tags: ["多介质", "柜台", "金融社保"],
    series: "x",
  },
  {
    id: "q7",
    name: "Q7 多合一读写设备",
    category: "reader",
    label: "读写设备",
    image: "./assets/products/q7-reader-writer.png",
    desc: "高端全功能识读终端，适合社保、卫生、医院、税务、交通和银行场景。",
    tags: ["电子卡", "PSAM", "密码键盘"],
    series: "q",
  },
  {
    id: "x1",
    name: "X1 二代证阅读器",
    category: "identity",
    label: "身份识别",
    image: "./assets/products/x1-id-reader.jpg",
    desc: "面向实名制、人证核验与桌面业务办理，支持二代身份证等证件识读。",
    tags: ["二代证", "实名制", "核验"],
    series: "x",
  },
  {
    id: "gpr100",
    name: "GPR100 护照阅读机",
    category: "identity",
    label: "身份识别",
    image: "./assets/products/gpr100-passport-reader.png",
    desc: "用于出入境、酒店、政务和涉外服务场景的证照识别设备。",
    tags: ["护照", "证照", "窗口"],
  },
  {
    id: "t301",
    name: "T301 人脸识别一体机",
    category: "identity",
    label: "人脸识别",
    image: "./assets/products/t301-face-terminal.jpg",
    desc: "集成人脸检测、人证核验、权限认证与多种数据接口，可按行业需求定制。",
    tags: ["人脸", "权限", "人证核验"],
  },
  {
    id: "t308",
    name: "T308 人脸识别交互终端",
    category: "identity",
    label: "人脸识别",
    image: "./assets/products/t308-face-interactive.jpg",
    desc: "面向桌面交互、身份认证、业务确认等场景，适合大厅和窗口部署。",
    tags: ["交互", "认证", "桌面"],
  },
  {
    id: "gs",
    name: "GS 系列智能交互终端",
    category: "terminal",
    label: "智能终端",
    image: "./assets/products/gs-interactive-terminal.jpg",
    desc: "用于政务、医疗、社保等场景的智能交互设备，支持业务扩展和系统对接。",
    tags: ["交互", "政务", "医疗"],
  },
  {
    id: "tg",
    name: "TG 系列台式智能终端",
    category: "terminal",
    label: "智能终端",
    image: "./assets/products/tg-desktop-terminal.jpg",
    desc: "桌面型智能终端，适合窗口服务、身份识别、卡证读写和业务办理。",
    tags: ["台式", "窗口", "读写"],
  },
  {
    id: "q10",
    name: "Q10 智能终端",
    category: "terminal",
    label: "智能终端",
    image: "./assets/products/q10-smart-terminal.jpg",
    desc: "一体化智能终端，可服务扫码、交互、身份核验和行业业务办理。",
    tags: ["一体机", "扫码", "交互"],
    series: "q",
  },
  {
    id: "tz",
    name: "TZ 系列柜式自助机",
    category: "terminal",
    label: "自助终端",
    image: "./assets/products/tz-kiosk.jpg",
    desc: "面向社保、医保、政务和医院大厅的柜式自助设备，承载自助办理与打印能力。",
    tags: ["自助", "大厅", "打印"],
  },
  {
    id: "p53",
    name: "P53 移动支付终端",
    category: "terminal",
    label: "移动终端",
    image: "./assets/products/p53-mobile-payment.jpg",
    desc: "便携式移动支付与业务受理终端，适合移动服务、零售和现场办理。",
    tags: ["移动支付", "便携", "4G"],
  },
  {
    id: "nb801",
    name: "NB801 工业平板",
    category: "terminal",
    label: "智能终端",
    image: "./assets/products/nb801-industrial-tablet.png",
    desc: "工业级平板终端，可用于行业现场、移动采集、业务操作与系统集成。",
    tags: ["工业平板", "移动", "采集"],
  },
  {
    id: "g-camera",
    name: "G 系列多功能高拍仪",
    category: "terminal",
    label: "高拍仪",
    image: "./assets/products/g-document-camera.png",
    desc: "可整合证件、票据、影像采集与桌面业务办理，适合柜台和政务窗口。",
    tags: ["高拍", "影像", "证件"],
  },
  {
    id: "mx9",
    name: "M-X9 嵌入式读卡模块",
    category: "module",
    label: "嵌入式模块",
    image: "./assets/products/mx9-embedded-reader.jpg",
    desc: "适配自助终端、柜机和行业设备的嵌入式读卡模块，便于快速集成。",
    tags: ["嵌入式", "读卡", "集成"],
  },
  {
    id: "p16",
    name: "P16 超高频手持机",
    category: "module",
    label: "手持设备",
    image: "./assets/products/p16-uhf-handheld.png",
    desc: "面向资产、仓储、巡检与标签识别场景的 UHF 手持终端。",
    tags: ["UHF", "手持", "巡检"],
  },
  {
    id: "qr",
    name: "QR 手持扫码器",
    category: "module",
    label: "扫码设备",
    image: "./assets/products/qr-handheld-scanner.jpg",
    desc: "手持式二维码与条码扫描设备，适合支付、核销、票务和窗口采集。",
    tags: ["二维码", "条码", "手持"],
  },
  {
    id: "tb",
    name: "TB 系列通道闸机",
    category: "gate",
    label: "通道闸机",
    image: "./assets/products/tb-turnstile.jpg",
    desc: "适用于园区、医院、交通、景区等通行场景，支持多种开闸与识别方式。",
    tags: ["通道", "门禁", "通行"],
  },
  {
    id: "m1",
    name: "M1 Smart Pet Door",
    category: "module",
    label: "定制产品",
    image: "./assets/products/m1-smart-pet-door.png",
    desc: "面向海外和消费级场景的智能识别定制产品，可作为技术能力延展展示。",
    tags: ["海外", "定制", "智能识别"],
  },
];

const grid = document.querySelector("#productGrid");
const filters = document.querySelectorAll(".filter");
const menuLinks = document.querySelectorAll("[data-menu-filter]");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
let currentFilter = "all";

function editableImage(key, fallback) {
  return window.MWContent ? window.MWContent.getImage(key, fallback) : fallback;
}

function applyEditableImages() {
  document.querySelectorAll("[data-content-image]").forEach((image) => {
    image.src = editableImage(image.dataset.contentImage, image.getAttribute("src"));
  });
}

function renderProducts(filter = "all") {
  currentFilter = filter;
  const visible =
    filter === "all"
      ? products
      : filter.startsWith("series:")
        ? products.filter((product) => product.series === filter.split(":")[1])
        : products.filter((product) => product.category === filter);
  grid.innerHTML = visible
    .map(
      (product) => `
        <a class="product-card" href="./product.html?id=${product.id}">
          <div class="product-media">
            <img src="${editableImage(`product.${product.id}`, product.image)}" alt="${product.name}" loading="lazy" />
          </div>
          <div class="product-body">
            <span class="product-category">${product.label}</span>
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <div class="product-tags">
              ${product.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
        </a>
      `,
    )
    .join("");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activateFilter(button.dataset.filter);
  });
});

menuLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    activateFilter(link.dataset.menuFilter);
  });
});

function activateFilter(filter) {
  filters.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.filter === filter);
  });
  renderProducts(filter);
}

if (window.MWContent) {
  window.MWContent.subscribe(() => {
    applyEditableImages();
    renderProducts(currentFilter);
  });
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

applyEditableImages();
renderProducts();
