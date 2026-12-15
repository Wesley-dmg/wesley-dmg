import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Schéma commun aux trois collections : blog, projects, skills.
// Un contenu existe en anglais et en français : `translationKey` relie les deux versions
// (même clé, langues différentes) pour le hreflang et le sélecteur de langue.
const entrySchema = ({ image }: SchemaContext) =>
  z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      language: z.enum(['en', 'fr']),
      translationKey: z.string().min(1),
      image: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    })
    // Texte alternatif obligatoire dès qu'il y a une image (SEO et accessibilité).
    .refine((entry) => !entry.image || (entry.imageAlt && entry.imageAlt.length > 0), {
      message: 'imageAlt est obligatoire quand image est renseignée',
      path: ['imageAlt'],
    });

const collection = (name: 'blog' | 'projects' | 'skills') =>
  defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${name}` }),
    schema: entrySchema,
  });

export const collections = {
  blog: collection('blog'),
  projects: collection('projects'),
  skills: collection('skills'),
};
