import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from '../i18n/utils';

export type CollectionName = 'blog' | 'projects' | 'skills';

/** `en/mon-article` -> `mon-article` : le dossier de langue ne fait pas partie de l'URL. */
export const entrySlug = (id: string): string => id.replace(/^(en|fr)\//, '');

const isVisible = (draft: boolean): boolean => import.meta.env.DEV || !draft;

/** Entrées publiées d'une langue, la plus récente d'abord. Les brouillons ne sont visibles qu'en dev. */
export async function getPublished<N extends CollectionName>(
  name: N,
  lang: Lang,
): Promise<CollectionEntry<N>[]> {
  const entries = await getCollection(name, ({ data }) => data.language === lang && isVisible(data.draft));
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Pour chaque langue, le chemin (sous /{lang}/) de la version qui porte la même
 * `translationKey` et qui est visible. Une langue absente n'a pas de hreflang.
 */
export async function getAlternates(
  name: CollectionName,
  entry: CollectionEntry<CollectionName>,
): Promise<Partial<Record<Lang, string>>> {
  const siblings = await getCollection(name, ({ data }) => data.translationKey === entry.data.translationKey && isVisible(data.draft));
  const alternates: Partial<Record<Lang, string>> = {};
  for (const lang of languages) {
    const match = siblings.find((sibling) => sibling.data.language === lang);
    if (match) alternates[lang] = `${name}/${entrySlug(match.id)}/`;
  }
  return alternates;
}
