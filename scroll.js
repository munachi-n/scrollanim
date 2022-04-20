class ScrollAnim {
  constructor(options = {}) {
    this.elements = document.querySelectorAll(options.selector || '[data-anim]');
    this.threshold = options.threshold || 0.1;
    this.once = options.once || true;
    this.init();
  }
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          if (this.once) observer.unobserve(entry.target);
        } else if (!this.once) {
          entry.target.classList.remove('animated');
        }
      });
    }, { threshold: this.threshold });
    this.elements.forEach(el => observer.observe(el));
  }
}
export default ScrollAnim;
