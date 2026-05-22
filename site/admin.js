const imageList = document.querySelector("#imageList");
const searchInput = document.querySelector("#searchInput");
const sectionTabs = document.querySelectorAll(".section-tab");
const slotCount = document.querySelector("#slotCount");
const customCount = document.querySelector("#customCount");
const saveStatus = document.querySelector("#saveStatus");
const resetAll = document.querySelector("#resetAll");
const refreshPreview = document.querySelector("#refreshPreview");
const sitePreview = document.querySelector("#sitePreview");

let activeGroup = "all";
let query = "";

function isCustom(slot, content) {
  return content.images[slot.key] !== slot.defaultSrc;
}

function filteredSlots() {
  const normalizedQuery = query.trim().toLowerCase();
  return window.MWContent.imageSlots.filter((slot) => {
    const groupMatch = activeGroup === "all" || slot.group === activeGroup;
    const text = `${slot.group} ${slot.title} ${slot.key}`.toLowerCase();
    return groupMatch && (!normalizedQuery || text.includes(normalizedQuery));
  });
}

function setStatus(text) {
  saveStatus.textContent = text;
}

function renderSummary(content) {
  slotCount.textContent = String(window.MWContent.imageSlots.length);
  customCount.textContent = String(window.MWContent.imageSlots.filter((slot) => isCustom(slot, content)).length);
}

function renderList() {
  const content = window.MWContent.getContent();
  const slots = filteredSlots();
  renderSummary(content);

  if (!slots.length) {
    imageList.innerHTML = '<div class="empty-state">没有找到匹配的图片位。</div>';
    return;
  }

  imageList.innerHTML = slots
    .map((slot) => {
      const src = window.MWContent.getImage(slot.key, slot.defaultSrc);
      const customText = isCustom(slot, content) ? "已自定义" : "默认图片";
      return `
        <article class="image-item" data-key="${slot.key}">
          <div class="image-preview">
            <img src="${src}" alt="${slot.title}" />
          </div>
          <div class="image-meta">
            <span>${slot.group}</span>
            <h3>${slot.title}</h3>
            <p>${customText} · ${slot.key}</p>
          </div>
          <div class="image-actions">
            <label class="upload-button">
              替换图片
              <input class="file-input" type="file" accept="image/*" data-upload="${slot.key}" />
            </label>
            <button type="button" class="ghost-button" data-restore="${slot.key}">恢复默认</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function compressImage(file) {
  const raw = await readAsDataUrl(file);
  const image = await loadImage(raw);
  const maxSide = 1500;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.86);
}

async function handleUpload(input) {
  const file = input.files && input.files[0];
  if (!file) {
    return;
  }
  const key = input.dataset.upload;
  setStatus("保存中");
  try {
    const dataUrl = await compressImage(file);
    window.MWContent.setImage(key, dataUrl);
    setStatus("已同步");
    renderList();
  } catch (error) {
    setStatus("保存失败");
    alert("图片保存失败，请换一张较小的图片再试。");
  } finally {
    input.value = "";
  }
}

imageList.addEventListener("change", (event) => {
  const input = event.target.closest("[data-upload]");
  if (input) {
    handleUpload(input);
  }
});

imageList.addEventListener("click", (event) => {
  const restoreButton = event.target.closest("[data-restore]");
  if (!restoreButton) {
    return;
  }
  window.MWContent.resetImage(restoreButton.dataset.restore);
  setStatus("已同步");
  renderList();
});

sectionTabs.forEach((button) => {
  button.addEventListener("click", () => {
    sectionTabs.forEach((item) => item.classList.toggle("is-active", item === button));
    activeGroup = button.dataset.group;
    renderList();
  });
});

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  renderList();
});

resetAll.addEventListener("click", () => {
  if (!confirm("确定恢复所有官网图片为默认版本吗？")) {
    return;
  }
  window.MWContent.resetAll();
  setStatus("已同步");
  renderList();
});

refreshPreview.addEventListener("click", () => {
  sitePreview.src = "./index.html";
});

if (window.MWContent) {
  window.MWContent.subscribe(() => {
    renderList();
    setStatus("已同步");
  });
}

renderList();
