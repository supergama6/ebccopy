;(()=>{
  // 新导航
function throttle(fn, delay = 200) {
  let timer = null;
  return function (...args) {
    if (timer) return;
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
}
const ebcNoticeA = document.querySelector(".ebcNoticeA");
ebcNoticeA && ebcNoticeA.addEventListener("click", (e) => {
  e.preventDefault();
  localStorage.setItem("ebcNotice", "true");
  location.href = e.target.href
})
const header = document.getElementById("page-navigate");
const linkBox = document.getElementById("linkBox");
// let lastScrollTop = window.scrollY;
function toggleHeaderBg() {
  // 居于页面顶部时，导航栏透明
  if (window.scrollY === 0 && !document.querySelector(".whiteBg")) {
    header.classList.add("transparent");
  } else {
    header.classList.remove("transparent");
  }
  // if (window.homeSection2Animate) {
  //   if (!header.classList.contains("moveDown")) {
  //     header.classList.add("moveDown");
  //     header.classList.remove("moveUp");
  //   }
  //   return;
  // }
  // // 向下滚动，导航栏收起 /向上滚动 导航栏放下
  // if (window.scrollY - lastScrollTop > 360) {
  //   if (!header.classList.contains("moveDown")) {
  //     header.classList.add("moveDown");
  //     header.classList.remove("moveUp");
  //   }
  //   lastScrollTop = window.scrollY;
  // } else if (lastScrollTop - window.scrollY > 360) {
  //   if (!header.classList.contains("moveUp")) {
  //     header.classList.remove("moveDown");
  //     header.classList.add("moveUp");
  //   }
  //   lastScrollTop = window.scrollY;
  // }
}
toggleHeaderBg();
const onScroll = throttle(toggleHeaderBg, 200);
// 监听
window.addEventListener("scroll", onScroll, { passive: true });

let lastViewportHeight = "";
let lastNavigateOffset = "";
let viewportMeasureFrame = 0;

function setTrueViewportHeight() {
  const root = document.documentElement;
  const viewportHeight = `${root.clientHeight * 0.01}px`;
  let offsetProperty = "";
  let navigateOffset = "";

  if (!window.matchMedia("(max-width: 1320px)").matches && linkBox) {
    const linkBoxRect = linkBox.getBoundingClientRect();
    if (root.lang !== "ar") {
      offsetProperty = "--navigate-contentbox-left";
      navigateOffset = `${linkBoxRect.left}px`;
    } else {
      const viewportWidth = root.clientWidth;
      offsetProperty = "--navigate-contentbox-right";
      navigateOffset = `${viewportWidth - linkBoxRect.right}px`;
    }
  }

  if (viewportHeight !== lastViewportHeight) {
    root.style.setProperty("--vh", viewportHeight);
    lastViewportHeight = viewportHeight;
  }
  if (offsetProperty && navigateOffset !== lastNavigateOffset) {
    root.style.setProperty(offsetProperty, navigateOffset);
    lastNavigateOffset = navigateOffset;
  }
}

function scheduleViewportMeasure() {
  if (viewportMeasureFrame) return;
  viewportMeasureFrame = window.requestAnimationFrame(() => {
    viewportMeasureFrame = 0;
    setTrueViewportHeight();
  });
}
  

// 初始化执行
setTrueViewportHeight();
document.fonts?.ready.then(scheduleViewportMeasure);
// 监听窗口大小变化事件（包括地址栏的显示隐藏）
const onResizeForGetVh = throttle(scheduleViewportMeasure, 200);
window.addEventListener("resize", onResizeForGetVh);
window.addEventListener("orientationchange", scheduleViewportMeasure); // 监听横竖屏切换

// (function () {
//   // 浏览器语言（优先用 languages[0]，否则 language）
//   var raw = (navigator.languages && navigator.languages[0]) || navigator.language || navigator.userLanguage || '';
//   var code = raw.toLowerCase().split(/[-_]/)[0]; // 取主标签，如 zh-CN -> zh

//   // 语言代码 → 页面上对应的链接文案（与模板里 a.lang 的文本一致）
//   var codeToLabel = {
//     en: 'English',
//     zh: '简体中文',   // 若页面只有繁体，可改为 '繁體中文' 或做 zh-CN/zh-TW 细分
//     hi: 'हिन्दी',
//     ko: '한국어',
//     ja: '日本語',
//     th: 'ภาษาไทย',
//     es: 'Español',
//     pt: 'Português',
//     ru: 'Русский',
//     vi: 'Tiếng Việt',
//     id: 'Bahasa Indonesia',
//     mn: 'Монгол',
//     ug: 'ئۇيغۇر تىلى',
//     ar: 'العربية'
//   };

//   // 细分：同一 code 下按 region 选不同文案（可选）
//   var codeFullToLabel = {
//     'zh-cn': '简体中文',
//     'zh-sg': '简体中文',
//     'zh-hans': '简体中文',
//     'zh-tw': '繁體中文',
//     'zh-hk': '繁體中文',
//     'zh-mo': '繁體中文',
//     'zh-hant': '繁體中文'
//   };

//   var full = raw.toLowerCase().replace(/_/g, '-').split('-').slice(0, 2).join('-');
//   var label = codeFullToLabel[full] || codeFullToLabel[full.split('-')[0] + '-*'] || codeToLabel[code];
//   if (!label) return;

//   // 对每个 .langList 块：找到文案为 label 的 .lang，置顶
// document.querySelectorAll('.langList').forEach(function (block) {
//   var links = [].slice.call(block.querySelectorAll('.lang'));
//   var idx = links.findIndex(function (a) { return a.textContent.trim() === label; });
//   if (idx <= 0) return;
//   var node = links[idx];
//   var secondChild = block.children[1] ;
//   if(!block.children[0].innerHTML.includes('English')){
//     secondChild = block.children[0];
//   }
//   block.insertBefore(node, secondChild);
// });
// })();
let pageNavigate = document.getElementById("page-navigate");
let langSelector = document.getElementById("langSelector");
langSelector.addEventListener("mouseenter", (e) => {
  if (window.matchMedia("(max-width: 996px)").matches || document.querySelector('.sm-navigate-menu.icon-close')) return;
  e.target.classList.add("active");
  document
    .querySelector(".navigate-menu-item-content-selected")
    ?.classList.remove("navigate-menu-item-content-selected");
  // navigateHoverBg.classList.add("showNavigateHoverBg");
  pageNavigate.classList.add("whiteBg");
  if (!window.scrollY) {
    document.getElementById("page-navigate").classList.remove("transparent");
  }
});

// for (let i = 0; i < langItems.length; i++) {
//   if (langResult.test(langItems[i].href)) {
//     if (flag) {
//       langItems[i].classList.add("active");
//       document.querySelectorAll('.mobileLangList .lang')[i].classList.add("active")
//     } else {
//       if (langItems[i].innerHTML === "English") {
//         langItems[i].classList.add("active");
//         document.querySelectorAll('.mobileLangList .lang')[i].classList.add("active")
//       }
//     }
//   }
// }

// 匹配当前路由并高亮
let hrefReg = new RegExp("^" + window.location.href + "$");
// console.log("hrefReg", window.location, hrefReg);
let linkList = document.getElementById("linkList");
let navigateMenuItemList =
  linkList.getElementsByClassName("navigate-menu-item");
for (let i = 0; i < navigateMenuItemList.length; i++) {
  let linkItems = navigateMenuItemList[i].getElementsByTagName("a");
  for (let j = 0; j < linkItems.length; j++) {
    // console.log("linkItems[j].href",linkItems[j].href)
    if (hrefReg.test(linkItems[j].href)) {
      navigateMenuItemList[i].classList.add("current-group");
      linkItems[j].classList.add("current-link");
    }
  }
}
// 入门/进阶/高阶等课程页：只高亮顶栏「交易学院」（课程归属学院，非在线课程）
(function highlightAcademyOnCoursePages() {
  const pathname = window.location.pathname || "";
  const isAcademyCoursePage =
    /\/jinrong\/(rumen|jinjie|gaojie|whiteboard)\/?$/.test(pathname) ||
    /\/forex\/(beginner|middle-level|advanced|whiteboard)\/?$/.test(pathname);
  if (!isAcademyCoursePage || !linkList) return;

  const isAcademyHubPath = (p) =>
    /^(\/[a-z]{2}(-[a-z]+)?)?\/(jinrong|forex)\/$/i.test(p);

  const items = linkList.getElementsByClassName("navigate-menu-item");
  for (let i = 0; i < items.length; i++) {
    const topLink = items[i].querySelector(
      ".navigate-menu-item-top > .navigate-menu-item-top-link"
    );
    if (!topLink || !topLink.getAttribute("href")) continue;
    let hubPath = "";
    try {
      hubPath = new URL(topLink.href, window.location.origin).pathname;
    } catch (e) {
      continue;
    }
    if (!isAcademyHubPath(hubPath)) continue;
    items[i].classList.add("current-group");
    topLink.classList.add("current-link");
  }
})();
// 设置移入动画
[...document.querySelector(".navigate-entry .langList").children].forEach(
  (child, index) => {
    child.style.setProperty("--ebc-lang-number", index + 1);
  }
);

const listItems = document.querySelectorAll(
  ".navigate-menu-item-content-value"
);
listItems.forEach((item, index) => {
  [...item.children].forEach((child, index2) => {
    child.style.setProperty("--ebc-flyin-number", index2 + 1);
  });
});
// 添加移入移出事件
let navigateMenuItemTopList = document.getElementsByClassName(
  "navigate-menu-item-top"
);
navigateMenuItemList =
  pageNavigate.getElementsByClassName("navigate-menu-item");
for (let i = 0; i < navigateMenuItemTopList.length; i++) {
  navigateMenuItemTopList[i].addEventListener("mouseenter", function (e) {
    if (window.matchMedia("(max-width: 1320px)" || document.querySelector('.sm-navigate-menu.icon-close')).matches) return;
    for (let j = 0; j < navigateMenuItemList.length; j++) {
      if (e.target.parentNode == navigateMenuItemList[j]) {
        e.target.parentNode.classList.add(
          "navigate-menu-item-content-selected"
        );
        langSelector.classList.remove("active");
        if( e.target.parentElement.querySelector('.navigate-menu-item-content')){
          navigateHoverBg.classList.add("showNavigateHoverBg");
        } else {
          navigateHoverBg.classList.remove("showNavigateHoverBg");

        } 
        pageNavigate.classList.add("whiteBg");
        if (!window.scrollY) {
          pageNavigate.classList.remove("transparent");
        }
      } else {
        navigateMenuItemList[j].classList.remove(
          "navigate-menu-item-content-selected"
        );
      }
    }
  });
}
// 清除选中展开样式
function clearNavigateMenuItemList() {
  if (window.matchMedia("(max-width: 996px)").matches) return;
  for (let i = 0; i < navigateMenuItemList.length; i++) {
    navigateMenuItemList[i].classList.remove(
      "navigate-menu-item-content-selected"
    );
  }
  langSelector.classList.remove("active");
  navigateHoverBg.classList.remove("showNavigateHoverBg");
  document.getElementById("page-navigate").classList.remove("whiteBg");
  if (!window.scrollY) {
    // console.log("transparentadd1");
    document.getElementById("page-navigate").classList.add("transparent");
  }
}
document
  .getElementsByClassName("navigate-entry-link")[0]
  .addEventListener("mouseenter", function () {
    if (window.matchMedia("(max-width: 996px)").matches || document.querySelector('.sm-navigate-menu.icon-close')) return;
    clearNavigateMenuItemList();
  });

pageNavigate.addEventListener("mouseleave", function () {
  if (window.matchMedia("(max-width: 1320px)").matches) {
      if(document.querySelector('.sm-navigate-menu')){
      // 小屏移除语言展开
      langSelector.classList.remove("active");
      navigateHoverBg.classList.remove("showNavigateHoverBg");
    }
    if(document.querySelector('.sm-navigate-menu.icon-close') || window.matchMedia("(max-width: 996px)").matches)return
    document.getElementById("page-navigate").classList.remove("whiteBg");
    if (!window.scrollY) {
      // console.log("transparentadd2");
      document.getElementById("page-navigate").classList.add("transparent");
    }
    return
  };
  clearNavigateMenuItemList();
  navigateHoverBg.classList.remove("showNavigateHoverBg");

});
// ipad/小屏
let smNavigateMenu = document.querySelector('.sm-navigate-menu')
smNavigateMenu.addEventListener('mouseenter', function () {
  if(document.querySelector('.sm-navigate-menu.icon-close'))return
  clearNavigateMenuItemList();
})
smNavigateMenu.addEventListener('click', function () {
  let pageNavigate = document.getElementById("page-navigate");
  if(document.querySelector('.sm-navigate-menu.icon-navigate-menu')){
  linkBox.classList.remove("navigate-link-box-close");
    pageNavigate.classList.add("whiteBg");
    pageNavigate.classList.remove("transparent");
    window.matchMedia('(max-width:996px)').matches &&( document.documentElement.style.overflow = "hidden");
  }else{
    linkBox.classList.add("navigate-link-box-close");
    window.matchMedia('(max-width:996px)').matches && (document.documentElement.style.overflow = "auto");
      pageNavigate.classList.remove("whiteBg");
    if(!window.scrollY){
      pageNavigate.classList.add("transparent");

    }
  }
  
  smNavigateMenu.classList.toggle("icon-navigate-menu"); // 打开按钮
  smNavigateMenu.classList.toggle("icon-close"); //关闭按钮
})
// 手机端操作
// 切换菜单栏
let menuBtn = document.getElementById("menu");
let scrollPosition = 0;
let isScrollDisabled = false;

// 检测iOS设备
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

function disableScroll() {
  if (isScrollDisabled) return;

  // 保存当前滚动位置
  scrollPosition = window.pageYOffset;

  // 添加CSS类来禁用滚动
  document.documentElement.classList.add("scroll-disabled");

  // 对于iOS设备，需要额外处理
  if (isIOS) {
    // 固定页面位置
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";

    // 阻止触摸事件的默认行为
    document.addEventListener("touchmove", preventDefault, { passive: false });
  }
  isScrollDisabled = true;
}

function enableScroll() {
  if (!isScrollDisabled) return;

  // 移除CSS类
  document.documentElement.classList.remove("scroll-disabled");

  if (isIOS) {
    // 恢复页面位置和样式
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";

    // 恢复滚动位置
    window.scrollTo(0, scrollPosition);

    // 移除事件监听器
    document.removeEventListener("touchmove", preventDefault);
  }

  isScrollDisabled = false;
}

function preventDefault(e) {
  // 检查事件目标是否在允许滚动的元素内
  const allowScrollElements = document.querySelectorAll(
    ".navigate-menu-list,.mobileLangList"
  );
  let isInScrollable = false;

  for (const element of allowScrollElements) {
    if (element.contains(e.target)) {
      isInScrollable = true;
      break;
    }
  }

  // 如果不在允许滚动的元素内，阻止默认行为
  if (!isInScrollable) {
    e.preventDefault();
  }
}
function dealOpenList(from) {
  if (from == "menu" && document.querySelector("#menu .icon-navigate-menu")) {
    // 展开菜单
    linkBox.classList.remove("navigate-link-box-close");
  } else {
    // 关闭菜单
    linkBox.classList.add("navigate-link-box-close");
  }
  let menuIcon = document.querySelector("#menu .iconfont");
  menuIcon.classList.toggle("icon-navigate-menu"); // 打开按钮
  menuIcon.classList.toggle("icon-close"); //关闭按钮
  langSelectorM.classList.toggle("showLanguage"); // menu icon 左侧语言
  if (!from) {
    // 点击展开语言
    document.querySelector(".mobileLangList").classList.add("showLanList");
  } else {
    // 其余操作都是关闭语言
    document.querySelector(".mobileLangList").classList.remove("showLanList");
  }

  if (
    linkBox.classList.contains("navigate-link-box-close") &&
    !document.querySelector(".mobileLangList").classList.contains("showLanList")
  ) {
    // 没有展开语言和菜单
    enableScroll();
    // console.log("remove1");
    pageNavigate.classList.remove("whiteBg");
    if (!window.scrollY) {
      // console.log("transparentadd4");

      header.classList.add("transparent");
    }
  } else {
    // console.log("zzz");
    // 展开语言或菜单 页面顶部白底+禁止滚动
    pageNavigate.classList.add("whiteBg");
    header.classList.remove("transparent");
    disableScroll();
  }
}
langSelectorM.addEventListener("click", (e) => {
  dealOpenList();
});
menuBtn.addEventListener("click", function (e) {
  dealOpenList("menu");
});
// 点击空白处关闭菜单栏
// let navigateMask = document.getElementsByClassName("navigate-mask")[0];
// navigateMask.addEventListener("click", function (e) {
//   linkBox.classList.toggle("navigate-link-box-close");

// });
//
let navigateMenuItemTopLinkList = document.getElementsByClassName(
  "navigate-menu-item-top-link"
);

for (let i = 0; i < navigateMenuItemTopLinkList.length; i++) {
  navigateMenuItemTopLinkList[i].addEventListener("click", function (e) {
    if (!window.matchMedia("(max-width: 1320px)").matches) return;
    if (e.target.nodeName === "SPAN") {
      e.target.parentNode.parentNode.parentNode.classList.toggle(
        "navigate-menu-item-content-selected"
      );
    } else {
      e.target.parentNode.parentNode.classList.toggle(
        "navigate-menu-item-content-selected"
      );
    }
  });
}
})()


let toTopBtn = document.getElementsByClassName("to-top");
const footerEbcNoticeA = document.querySelector('.footerEbcNoticeA')
footerEbcNoticeA && footerEbcNoticeA.addEventListener('click', function (e) {
  e.preventDefault();
  localStorage.setItem("ebcNotice", "true");
  location.href = e.target.href
})
for (let i = 0; i < toTopBtn.length; i++) {
  toTopBtn[i].addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
}

const urlStrategies = {
    'zh-cn': {url:'https://support.ebchelp.com/hc/zh-cn',text:'帮助中心'},
    'zh': {url:'https://support.ebchelp.com/hc/zh-tw',text:'幫助中心'},
    'ar': {url:'https://support.ebchelp.com/hc/en-001',text:'مركز المساعدة'},
    'es': {url:'https://support.ebchelp.com/hc/es',text:'Centro de ayuda'},
    'hi': {url:'https://support.ebchelp.com/hc/en-001',text:'सहायता केंद्र'},
    'id': {url:'https://support.ebchelp.com/hc/id',text:'Pusat Bantuan'},
    'jp': {url:'https://support.ebchelp.com/hc/ja-jp',text:'ヘルプセンター'},
    'kr': {url:'https://support.ebchelp.com/hc/ko-kr',text:'고객 센터'},
    'mn': {url:'https://support.ebchelp.com/hc/en-001',text:'Тусламжийн төв'},
    'pt': {url:'https://support.ebchelp.com/hc/en-001',text:'Central de Ajuda'},
    'ru': {url:'https://support.ebchelp.com/hc/en-001',text:'Центр помощи',footerText:'Часто задаваемые вопросы'},
    'th': {url:'https://support.ebchelp.com/hc/th',text:'ศูนย์ช่วยเหลือ'},
    'ug': {url:'https://support.ebchelp.com/hc/en-001',text:'ياردەم مەركىزى'},
    'vi': {url:'https://support.ebchelp.com/hc/en-001',text:'Trung tâm trợ giúp'},
    'uz': {url:'https://support.ebchelp.com/hc/en-001',text:'Yordam Markazi'},
    'kk': {url:'https://support.ebchelp.com/hc/en-001',text:'Көмек орталығы'},
    'default': {url:'https://support.ebchelp.com/hc/en-001',text:'Help Centre'}
  };

  function getCurrentLangKey() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('/zh-cn/')) return 'zh-cn';
    if (path.includes('/zh/')) return 'zh';
    const langKeys = Object.keys(urlStrategies).filter(k => k !== 'default' && k !== 'zh-cn' && k !== 'zh');
    for (let key of langKeys) {
      if (path.includes(`/${key}/`)) {
        return key;
      }
    }
    return 'default';
  }

function createFooterA(obj){
      const helpLink = document.createElement('a');
      helpLink.rel = 'nofollow';
      helpLink.target = '_blank';
      helpLink.href= obj.url
      helpLink.textContent = obj.footerText || obj.text;
    let anchor = document.querySelector('a.footerEbcNoticeA');
    if (!anchor) {
        anchor = document.querySelector('.page-footer-menu-list a[href*="/ug/ESG"]');
    }
    if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(helpLink, anchor.nextSibling);
    } else {
        console.warn('未找到合适的插入锚点');
    }
}
function createHeaderA(obj){
  function createHelpLink(className) {
  const a = document.createElement('a');
    a.className = className;
    a.rel = 'nofollow';
    a.target = '_blank';
    a.href= obj.url;
    a.textContent = obj.text;
    a.style.cssText = '--ebc-flyin-number: 1;';
    return a;
}

const afterElement = document.querySelector('.ebchelpafter');
if (afterElement) {
  const link = createHelpLink('body-16_regular');
  afterElement.parentNode.insertBefore(link, afterElement.nextSibling);
}
const innerElement = document.querySelector('.ebchelpinner');
if (innerElement) {
  const link = createHelpLink('navigate-menu-item-top-link body-14_medium  ebchelpa');
  innerElement.appendChild(link);
}
}
  function updateHelpLinks() {
    const currentLang = getCurrentLangKey();
    const targetObject = urlStrategies[currentLang] || urlStrategies['default'];
    createFooterA(targetObject)
    createHeaderA(targetObject)
  }

  updateHelpLinks();

// 在线客服：Chatwoot（替换原 Salesforce Einstein Embedded Messaging）
// 仍以页脚的 window.ebcSalesforceChatConfig 作为开关，未配置的语言站（如 jp）不加载
(() => {
  const config = window.ebcSalesforceChatConfig;
  if (!config) return;

  // SDK 地址与 websiteToken 由后端从 CRM（/crm/openApi/chatwoot/getConfig）读取，enable=false 时不加载
  const CONFIG_API = "/portal/api_chatwoot/config";
  let started = false;

  // 站点语言 → Chatwoot 界面语言
  // Chatwoot 支持：en zh_CN zh_TW ko ja es id vi th pt ar mn；其余语言站（hi/kk/ru/ug/uz）用英文
  const CHATWOOT_LOCALES = {
    "zh-cn": "zh_CN",
    zh_cn: "zh_CN",
    zh: "zh_TW",
    zh_tw: "zh_TW",
    ar: "ar",
    es: "es",
    id: "id",
    in: "id",
    jp: "ja",
    ja: "ja",
    kr: "ko",
    ko: "ko",
    mn: "mn",
    pt: "pt",
    th: "th",
    vi: "vi",
  };

  function toChatwootLocale(lang) {
    if (!lang) return null;
    return CHATWOOT_LOCALES[String(lang).toLowerCase()] || null;
  }

  function getChatwootLocale() {
    // 优先按 URL 语言前缀（/zh/、/ar/ …）判断
    const firstSegment = window.location.pathname.split("/")[1] || "";
    return (
      toChatwootLocale(firstSegment) ||
      toChatwootLocale(config.userLanguage) ||
      "en"
    );
  }

  window.chatwootSettings = {
    position: "right",
    type: "standard",
    launcherTitle: "",
    locale: getChatwootLocale(),
  };

  // 切换客服语言：支持站点语言代码（如 zh、jp、kr）或 Chatwoot 代码（如 zh_TW、ja、ko）
  window.ebcSetChatLocale = (lang) => {
    const locale = toChatwootLocale(lang) || lang || "en";
    window.chatwootSettings.locale = locale;
    if (window.$chatwoot && window.$chatwoot.hasLoaded) {
      window.$chatwoot.setLocale(locale);
    }
  };

  // 来源平台：写入联系人属性和会话属性（无会话时 Chatwoot 会暂存，开始会话后写入）
  const CHAT_CUSTOM_ATTRIBUTES = { crm_platform: "official_website" };

  window.addEventListener("chatwoot:ready", () => {
    try {
      window.$chatwoot.setCustomAttributes(CHAT_CUSTOM_ATTRIBUTES);
      window.$chatwoot.setConversationCustomAttributes(CHAT_CUSTOM_ATTRIBUTES);
    } catch (err) {
      console.error("Error setting Chatwoot attributes: ", err);
    }
  });

  // 客服窗口尺寸与层级：
  // - 导航 .navigate-wrapper 的 z-index 为浏览器上限，窗口需同级（DOM 在后）才能不被盖住
  // - 桌面端：展开时 Chatwoot 隐藏气泡，窗口下移到距底 20px；尺寸随屏幕放大（2K/4K 不显小），
  //   顶部至少距视口 96px，避开 80px 高的导航
  // - 手机端（<667px）保持 Chatwoot 默认全屏
  // - 客服展开时隐藏 WhatsApp 悬浮按钮，避免从窗口下方露出
  function injectChatwootStyle() {
    if (document.getElementById("ebc-chatwoot-style")) return;
    const style = document.createElement("style");
    style.id = "ebc-chatwoot-style";
    style.textContent = `
      body .woot-widget-holder { z-index: 2147483647 !important; }
      body.ebc-chat-open .whatsApp { display: none !important; }
      @media only screen and (min-width: 667px) {
        body .woot-widget-holder,
        body .woot-widget-holder.woot-widget-holder--expanded {
          bottom: 20px !important;
          height: min(clamp(640px, 70vh, 860px), calc(100vh - 116px)) !important;
          min-height: 250px !important;
        }
        body .woot-widget-holder {
          width: min(clamp(380px, 24vw, 480px), calc(100vw - 40px)) !important;
        }
        body .woot-widget-holder.woot-widget-holder--expanded {
          width: min(clamp(684px, 40vw, 860px), calc(100vw - 40px)) !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  window.addEventListener("chatwoot:opened", () => {
    document.body.classList.add("ebc-chat-open");
  });
  window.addEventListener("chatwoot:closed", () => {
    document.body.classList.remove("ebc-chat-open");
  });

  function loadChatwoot() {
    if (started) return;
    started = true;
    removeInteractionListeners();

    fetch(CONFIG_API, { credentials: "omit" })
      .then((res) => (res.ok ? res.json() : null))
      .then((res) => {
        const data = res && res.data;
        if (!data || !data.enable || !data.url || !data.websiteToken) return;
        injectChatwootStyle();
        injectChatwootSdk(data.url, data.websiteToken);
      })
      .catch((err) => {
        console.error("Error loading Chatwoot config: ", err);
      });
  }

  function injectChatwootSdk(baseUrl, websiteToken) {
    const script = document.createElement("script");
    script.src = baseUrl + "/packs/js/sdk.js";
    script.async = true;
    script.onload = () => {
      try {
        window.chatwootSDK.run({ websiteToken, baseUrl });
      } catch (err) {
        console.error("Error loading Chatwoot: ", err);
      }
    };
    document.head.appendChild(script);
  }

  const interactionEvents = ["pointerdown", "touchstart", "keydown"];

  function removeInteractionListeners() {
    interactionEvents.forEach((eventName) => {
      window.removeEventListener(eventName, loadChatwoot);
    });
  }

  interactionEvents.forEach((eventName) => {
    window.addEventListener(eventName, loadChatwoot, {
      once: true,
      passive: true,
    });
  });

  window.addEventListener(
    "load",
    () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(loadChatwoot, { timeout: 5000 });
      } else {
        window.setTimeout(loadChatwoot, 3000);
      }
    },
    { once: true }
  );
})();