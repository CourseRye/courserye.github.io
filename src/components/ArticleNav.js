import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// 文章页顶部导航，随滚动方向切换三种状态（样式在 custom.css 5.5）：
// 1. 页面顶部或向上滚动：完整导航栏，与首页相同
// 2. 向下滚动且文章标题已滚出导航栏下沿：精简栏，图标 + 文章标题；图标回首页，标题不可点击
// 3. 向下滚动但标题还看得见：都不显示，避免标题在页面上出现两次
// 状态写在 html 的类名上，完整导航栏是主题自带的 .navbar，只靠 CSS 显示隐藏。
// 默认（没有类名）就是完整导航栏，脚本接管前的首屏也不会闪
const HIDE = 'article-nav--hide';       // 完整导航栏隐藏
const COMPACT = 'article-nav--compact'; // 精简栏显示
const THRESHOLD = 8; // 同一方向累计滚动超过 8px 才算换方向，避免触控板细微抖动来回切换

export default function ArticleNav({ title }) {
  const { siteConfig } = useDocusaurusContext();
  const logo = useBaseUrl(siteConfig.themeConfig.navbar.logo.src);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const root = document.documentElement;
    let anchor = window.scrollY; // 上一次确认方向时的位置
    let down = false;
    let frame = 0;

    const titleOut = () => {
      const h1 = document.querySelector('.theme-doc-markdown header h1');
      if (!h1) return true;
      const barH = parseFloat(getComputedStyle(root).getPropertyValue('--bar-h')) || 72;
      return h1.getBoundingClientRect().bottom <= barH;
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y - anchor > THRESHOLD) {
        down = true;
        anchor = y;
      } else if (anchor - y > THRESHOLD) {
        down = false;
        anchor = y;
      }
      const atTop = y <= THRESHOLD;
      const full = atTop || !down;
      root.classList.toggle(HIDE, !full);
      root.classList.toggle(COMPACT, !full && titleOut());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove(HIDE, COMPACT);
    };
  }, []);

  if (!mounted) return null;
  return createPortal(
    <div className="article-bar">
      <div className="article-bar__inner">
        <Link to="/" className="article-bar__home" aria-label="回到首页" title="回到首页">
          <img src={logo} alt="" width="28" height="28" />
        </Link>
        <span className="article-bar__title">{title}</span>
      </div>
    </div>,
    document.body
  );
}
