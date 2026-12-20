# Sortie Détente ESAG-NDE 2026

Site événementiel statique en HTML5, CSS3 et JavaScript vanilla.

## Lancer le site
Ouvrir `index.html` dans un navigateur ou déployer le dossier à la racine d'un hébergement statique (Netlify, Vercel, GitHub Pages).

## Personnalisation indispensable avant publication
1. Remplacer `https://VOTRE-DOMAINE` dans `index.html`, `robots.txt` et `sitemap.xml`.
2. Vérifier l'adresse exacte de Lake View et le lien Google Maps communiqué par l'organisateur.
3. Remplacer les trois photos Unsplash d'ambiance dans `index.html` par des photos autorisées et réellement prises à Lake View si disponibles.
4. Ajouter les photos de l'événement dans `assets/images/gallery/`, puis renseigner le tableau `photos` dans `assets/js/gallery.js`.
5. Le site ouvre la galerie le 23 décembre 2026 à 00:00 UTC (heure du Togo).
6. Vérifier la date et l'heure de départ si l'organisation communique un horaire précis.

## Identité visuelle
- Logo ESAG-NDE fourni : `assets/images/brand/esag-nde-logo.png`
- Logo MEGA fourni : `assets/images/brand/mega-logo.jpeg`
- Affiche fournie : `assets/images/brand/affiche-sortie-detente-2026.jpeg`

## Fonctionnalités
- écran de chargement animé
- menu responsive mobile
- compte à rebours
- carrousel automatique avec commandes tactiles
- carte Google Maps + itinéraire
- page galerie avec verrouillage temporel et lightbox
- page 404
- SEO de base, Open Graph, données structurées Event, robots et sitemap

## Limites à connaître
La galerie est masquée côté interface avant le 23 décembre, mais ce mécanisme JavaScript n'est pas une protection de confidentialité : les fichiers déjà téléversés sur un hébergement public restent accessibles par URL directe. Ne téléversez pas de photos privées avant l'ouverture. Pour une vraie restriction, utiliser un backend ou un stockage privé.
