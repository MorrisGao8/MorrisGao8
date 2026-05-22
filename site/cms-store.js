(function () {
  const STORAGE_KEY = "mw-site-content-v1";
  const CHANNEL_NAME = "mw-site-content";

  const imageSlots = [
    {
      key: "hero.q6",
      group: "首页首屏",
      title: "首屏 Q6 读写设备",
      defaultSrc: "./assets/products/q6-reader-writer.jpg",
    },
    {
      key: "hero.x3",
      group: "首页首屏",
      title: "首屏 X3 读写设备",
      defaultSrc: "./assets/products/x3-reader-writer.jpg",
    },
    {
      key: "hero.t301",
      group: "首页首屏",
      title: "首屏 T301 人脸终端",
      defaultSrc: "./assets/products/t301-face-terminal.jpg",
    },
    {
      key: "hero.tz",
      group: "首页首屏",
      title: "首屏 TZ 自助机",
      defaultSrc: "./assets/products/tz-kiosk.jpg",
    },
    {
      key: "product.q6",
      group: "产品中心",
      title: "Q6 多合一读写设备",
      defaultSrc: "./assets/products/q6-reader-writer.jpg",
    },
    {
      key: "product.x9",
      group: "产品中心",
      title: "X9 多合一读写设备",
      defaultSrc: "./assets/products/x9-reader-writer.png",
    },
    {
      key: "product.x3",
      group: "产品中心",
      title: "X3 多合一读写设备",
      defaultSrc: "./assets/products/x3-reader-writer.jpg",
    },
    {
      key: "product.q7",
      group: "产品中心",
      title: "Q7 多合一读写设备",
      defaultSrc: "./assets/products/q7-reader-writer.png",
    },
    {
      key: "product.x1",
      group: "产品中心",
      title: "X1 二代证阅读器",
      defaultSrc: "./assets/products/x1-id-reader.jpg",
    },
    {
      key: "product.gpr100",
      group: "产品中心",
      title: "GPR100 护照阅读机",
      defaultSrc: "./assets/products/gpr100-passport-reader.png",
    },
    {
      key: "product.t301",
      group: "产品中心",
      title: "T301 人脸识别一体机",
      defaultSrc: "./assets/products/t301-face-terminal.jpg",
    },
    {
      key: "product.t308",
      group: "产品中心",
      title: "T308 人脸识别交互终端",
      defaultSrc: "./assets/products/t308-face-interactive.jpg",
    },
    {
      key: "product.gs",
      group: "产品中心",
      title: "GS 系列智能交互终端",
      defaultSrc: "./assets/products/gs-interactive-terminal.jpg",
    },
    {
      key: "product.tg",
      group: "产品中心",
      title: "TG 系列台式智能终端",
      defaultSrc: "./assets/products/tg-desktop-terminal.jpg",
    },
    {
      key: "product.q10",
      group: "产品中心",
      title: "Q10 智能终端",
      defaultSrc: "./assets/products/q10-smart-terminal.jpg",
    },
    {
      key: "product.tz",
      group: "产品中心",
      title: "TZ 系列柜式自助机",
      defaultSrc: "./assets/products/tz-kiosk.jpg",
    },
    {
      key: "product.p53",
      group: "产品中心",
      title: "P53 移动支付终端",
      defaultSrc: "./assets/products/p53-mobile-payment.jpg",
    },
    {
      key: "product.nb801",
      group: "产品中心",
      title: "NB801 工业平板",
      defaultSrc: "./assets/products/nb801-industrial-tablet.png",
    },
    {
      key: "product.g-camera",
      group: "产品中心",
      title: "G 系列多功能高拍仪",
      defaultSrc: "./assets/products/g-document-camera.png",
    },
    {
      key: "product.mx9",
      group: "产品中心",
      title: "M-X9 嵌入式读卡模块",
      defaultSrc: "./assets/products/mx9-embedded-reader.jpg",
    },
    {
      key: "product.p16",
      group: "产品中心",
      title: "P16 超高频手持机",
      defaultSrc: "./assets/products/p16-uhf-handheld.png",
    },
    {
      key: "product.qr",
      group: "产品中心",
      title: "QR 手持扫码器",
      defaultSrc: "./assets/products/qr-handheld-scanner.jpg",
    },
    {
      key: "product.tb",
      group: "产品中心",
      title: "TB 系列通道闸机",
      defaultSrc: "./assets/products/tb-turnstile.jpg",
    },
    {
      key: "product.m1",
      group: "产品中心",
      title: "M1 Smart Pet Door",
      defaultSrc: "./assets/products/m1-smart-pet-door.png",
    },
  ];

  const defaults = imageSlots.reduce((result, slot) => {
    result[slot.key] = slot.defaultSrc;
    return result;
  }, {});

  let memoryContent = null;
  let channel = null;

  try {
    channel = new BroadcastChannel(CHANNEL_NAME);
  } catch (error) {
    channel = null;
  }

  function cloneDefaults() {
    return { ...defaults };
  }

  function createDefaultContent() {
    return {
      version: 1,
      updatedAt: "",
      images: cloneDefaults(),
    };
  }

  function readStoredContent() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return memoryContent;
    }
  }

  function normalizeContent(content) {
    return {
      ...createDefaultContent(),
      ...content,
      images: {
        ...cloneDefaults(),
        ...(content && content.images ? content.images : {}),
      },
    };
  }

  function getContent() {
    return normalizeContent(readStoredContent());
  }

  function notify() {
    window.dispatchEvent(new CustomEvent("mw-content-updated"));
    if (channel) {
      channel.postMessage({ type: "updated", at: Date.now() });
    }
  }

  function saveContent(content) {
    const next = normalizeContent({
      ...content,
      updatedAt: new Date().toISOString(),
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      memoryContent = next;
    }
    notify();
    return next;
  }

  function setImage(key, src) {
    const content = getContent();
    content.images[key] = src;
    return saveContent(content);
  }

  function resetImage(key) {
    return setImage(key, defaults[key]);
  }

  function resetAll() {
    const next = createDefaultContent();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      memoryContent = next;
    }
    notify();
    return next;
  }

  function getImage(key, fallback) {
    const content = getContent();
    return content.images[key] || fallback || defaults[key] || "";
  }

  function subscribe(callback) {
    const handler = () => callback(getContent());
    window.addEventListener("mw-content-updated", handler);
    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        handler();
      }
    });
    if (channel) {
      channel.addEventListener("message", handler);
    }
    return handler;
  }

  window.MWContent = {
    imageSlots,
    getContent,
    getImage,
    resetAll,
    resetImage,
    saveContent,
    setImage,
    subscribe,
  };
})();
