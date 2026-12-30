if(!window.fadeUpObserve) {
;(()=>{
   let fadeUpObserve = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting ) {
        console.log(e.target.classList)
          e.target.classList.add("in-view");
          fadeUpObserve.unobserve(e.target);
      }
    });
  },
);

document
  .querySelectorAll(".scroll-fade-up, .scroll-fade-right, .scroll-fade-left")
  .forEach((el) => fadeUpObserve.observe(el));
 })();
}


function initPublicContainer4Class() {
  if(!document
    .querySelector(".container4 h2")) return;
  document
    .querySelector(".container4 h2")
    .classList.add("title-48_bold", "md-title-24_bold");
  document.querySelectorAll(".container4 .QA-title").forEach((i) => {
    i.classList.add("subtitle-18_medium", "md-body-16_medium");
  });
  document.querySelectorAll(".container4 .QA-li").forEach((i) => {
    i.classList.add("content-16_regular", "md-content-14_regular");
  });
}
initPublicContainer4Class();
let expendSpan = document.querySelectorAll(".QA-item .QA-title");
expendSpan && expendSpan.forEach((item) => {
    item.insertAdjacentHTML(
      "beforeend",
      '<span class="iconfont icon-show" style="color:var(--ebc-text-secondary)"></span><span class="iconfont icon-close2" style="color:var(--ebc-text-secondary)"></span>'
    );
  item.addEventListener("click", function () {
    this.parentNode.classList.toggle("showList");
  });
});

(function(){
  const images = document.querySelectorAll('img.lazyload,video.lazyload');
console.log(images,'images','IntersectionObserver' in window)

  if ('IntersectionObserver' in window) {          // 现代浏览器
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          console.log('inner')
          const img = entry.target;
          ['src', 'srcset', 'sizes'].forEach(attr => {
            const dataVal = img.dataset[attr];
            if (dataVal) img[attr] = dataVal;      // 把 data-* 搬到正式属性
          });
          img.classList.remove('lazyload');
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px' // 提前 50px 开始加载，减少感知空白
    });
    images.forEach(img => io.observe(img));
  } else {                                         // 降级：IE11/旧 Safari
    [].forEach.call(images, img => {
      ['src', 'srcset', 'sizes'].forEach(attr => {
        const dataVal = img.dataset[attr];
        if (dataVal) img[attr] = dataVal;
      });
      img.classList.remove('lazyload');
    });
  }
})();