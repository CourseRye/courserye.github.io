import React from 'react';
import Layout from '@theme-original/DocItem/Layout';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import ReadingProgress from '@site/src/components/ReadingProgress';
import ArticleNav from '@site/src/components/ArticleNav';

// 文章页：在原布局外加顶部阅读进度条和随滚动切换的导航
export default function LayoutWrapper(props) {
  const { metadata } = useDoc();
  return (
    <>
      <ReadingProgress />
      <ArticleNav key={metadata.permalink} title={metadata.title} />
      <Layout {...props} />
    </>
  );
}
