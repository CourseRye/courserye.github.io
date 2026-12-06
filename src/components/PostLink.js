import React from 'react';
import Link from '@docusaurus/Link';

// 列表里指向文章的链接：首页、列表页、读书笔记网格等都用它，统一在当前页打开
// 浏览器返回时由 src/client/instant-route-scroll.js 恢复到离开时的滚动位置
// 以后新增别的列表样式，链到文章时也用这个组件
export default function PostLink(props) {
  return <Link {...props} />;
}
