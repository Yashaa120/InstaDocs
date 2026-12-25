import { ActivePage } from '../types';
import { GlobalArticle } from './globalArticleTypes';
import { GLOBAL_ARTICLES_PART_1 } from './globalArticlesPart1';
import { GLOBAL_ARTICLES_PART_2 } from './globalArticlesPart2';
import { GLOBAL_ARTICLES_PART_3 } from './globalArticlesPart3';

export type { GlobalArticle, GlobalArticleCategory } from './globalArticleTypes';

export const GLOBAL_ARTICLES: GlobalArticle[] = [
  ...GLOBAL_ARTICLES_PART_1,
  ...GLOBAL_ARTICLES_PART_2,
  ...GLOBAL_ARTICLES_PART_3,
];

export const GLOBAL_ARTICLE_BY_ID: Record<string, GlobalArticle> = GLOBAL_ARTICLES.reduce(
  (acc, article) => {
    acc[article.id] = article;
    return acc;
  },
  {} as Record<string, GlobalArticle>
);

export function getGlobalArticleById(id: ActivePage): GlobalArticle | undefined {
  return GLOBAL_ARTICLE_BY_ID[id];
}

export function isGlobalArticleId(id: ActivePage): boolean {
  return Boolean(GLOBAL_ARTICLE_BY_ID[id]);
}
