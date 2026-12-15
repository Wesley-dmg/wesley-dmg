# À compléter avant la mise en ligne

Suivi des marqueurs `[À COMPLÉTER PAR WESLEY]` / `[EXEMPLE]`. Session de complétion du 15/12/2026. Rien n'est inventé : chaque point rempli vient d'une réponse de Jorys (pour Wesley) ou de `../contenu/` et `profil-detaille.md`. Pour reprendre : ouvrir une session, lire ce fichier, reposer les questions « en attente ».

## Rempli (marqueur retiré)

| Sujet | Fichier / clé | Réponse retenue |
|---|---|---|
| Certifications | `AboutPage.astro` (`certs`), `about.certs.*` | 3 Claude Academy avec liens de vérification + Hugging Face (texte, sans lien) |
| Niveau d'anglais | `about.languages.en` | Supprimé : aucun niveau affiché |
| Phrase personnelle | `about.personal` | « Sa méthode : comprendre le problème, en faire une petite version, l'essayer, puis l'améliorer. » (LinkedIn) |
| Parcours | `about.journey.*` | 2020 Pigier, 2022 HECM, 2023 freelance ; « Donne des formations Python et Django » sans date |
| Technologies | `AboutPage.astro` (`stack`) | Liste validée + FastAPI, OpenAI API, Claude, MCP, Web scraping |
| Bio | `about.bio` | Version longue de `bios.md`, avec « au Bénin et à l'international » |
| Accueil | `Hero.astro`, `home.description` | Ligne « texte provisoire » retirée ; description écrite à partir du sous-titre de l'accroche |
| Descriptions SEO | `*.description` (EN/FR) | Textes validés, mention provisoire retirée (pour `home`, la description reprend le texte de `site.description`) |
| Services : contenu des offres | `services.offerN.*` | Livrables (Upwork), public, phrases de présentation ; offre 1 sans « Django » (microservice, tout langage) ; offre 2 : validation humaine configurable |
| Services : délais, tarif | `services.offerN.timeline`, `services.price.quote` | 10 j / 7 j / 10 j (Upwork), tarif « Sur devis » |
| Services : ma façon de travailler | `services.process.step1..4` | 4 étapes issues de sa méthode Upwork/LinkedIn |
| E-mail de contact | `src/utils/site.ts` | Adresse de l'export LinkedIn affichée (accord de Jorys) |
| Formulaire | `LegalPage.astro` | Service : Formspree |
| Mentions légales | `LegalPage.astro` | Personne physique, développeur freelance ; directeur : Wesley Domingo ; contact via la page Contact ; hébergeur GitHub Pages sans coordonnées ; CC BY 4.0 (textes) et MIT (code des skills) |
| Confidentialité | `LegalPage.astro` | Messages conservés le temps de répondre, puis supprimés ; aucun texte de loi cité |
| Notice « texte provisoire » légale | `legal.draftNotice` | Retirée : textes relus par Jorys |
| Page Skills | `src/i18n/nav.ts` | Lien masqué (`ready: false`) ; la page existe encore mais n'est pas liée |

## En attente

| Sujet | Fichier / clé | Question posée | Statut |
|---|---|---|---|
| Photo ou avatar | `about.photoTodo` (marqueur visible sur À propos) | Photo fournie plus tard : quel fichier ? avatar stylisé ? | **En attente** |
| Compte Formspree | variable `PUBLIC_FORM_ENDPOINT` (hors dépôt) | Créer le compte et mettre la clé publique dans l'environnement du build ; vide = formulaire non affiché | **En attente** |
| Test WhatsApp | `site.ts` | Tester le lien sur un téléphone avant la mise en ligne | **En attente** |
| Projet Quantix | `content/projects/*/quantix.md` | Même projet que la démo Fashion-Inv ? Chiffres 300+ commandes, 5+ utilisateurs, ~5 h/semaine ? Tenue aux coupures internet ? Captures, accord client | **En attente** (brouillon) |
| Projet SGU | `content/projects/*/sgu.md` | Rôle exact, périmètre, chiffre d'usage, démo testée, captures, accord de l'université | **En attente** (brouillon) |
| Projet Wassa | `content/projects/*/wassa.md` | Emplacement du code, captures, usage réel, lien avec l'offre RAG | **En attente** (brouillon) |
| Projet ragkit | `content/projects/*/ragkit.md` | Problème résolu, dépôt public ou non (clés dans l'historique Git ?), exemple, captures | **En attente** (brouillon) |
| Projet DataHarvest | `content/projects/*/dataharvest.md` | Première version qui tourne avec une mesure réelle | **En attente** (brouillon) |
| Plateforme télécom (WaveGuard anonymisée) | `content/projects/*/telecom-compliance-platform.md` | Chiffre 1 000+ sites, accord écrit du client, captures anonymisées | **En attente** (brouillon) |
| Articles (3, EN et FR) | `content/blog/*/*.md` | Exécuter le code, sorties réelles, images à produire (`<!-- IMAGE: ... -->`), liens vers articles futurs, dates réelles, cas réel d'ajout d'IA | **En attente** (brouillon) |
| Skill d'exemple | `content/skills/*/example-skill.md` | Marqueur `[EXEMPLE]` gardé : fichier en `draft: true`, invisible. Skills à écrire plus tard | **Mis de côté** |
| Nom de domaine, statistiques, sites de référence | — | Décisions optionnelles de `a-fournir.md` | **Non traité** |

## Reste avant la mise en ligne
1. Les fiches projet et articles sont en `draft: true` : le site publié n'a donc ni projets, ni blog, ni skills tant qu'ils ne sont pas validés. Décider du minimum au lancement.
2. Photo ou avatar (marqueur visible sur À propos).
3. Compte Formspree et `PUBLIC_FORM_ENDPOINT`.
4. Relire les pages légales (le texte a été validé par Jorys, pas par un juriste).
5. Faire relire les textes anglais (traductions écrites par Claude) par Wesley.
