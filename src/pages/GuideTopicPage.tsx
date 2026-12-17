import { GuideArticleLayout, GuidePageConfig } from '../components/GuideArticleLayout';

interface GuideTopicPageProps {
  page: GuidePageConfig;
}

export function GuideTopicPage({ page }: GuideTopicPageProps) {
  return <GuideArticleLayout page={page} />;
}
