# TP final « Médiathèque » : réponses

**Dépôt Git :** <https://gitlab.com/lynouchka/mediatheque>

## Étape 0

- **E0.1** : en dev la page s'affiche. `typecheck` et `build` échouent (TS2322). `vite build` seul réussit.
- **E0.2** : sans le préfixe `VITE_`, la variable n'est pas exposée : `undefined`, même après relance.
- **E0.3** : Vite refuse de lancer un second serveur sur le même projet (« Found another Vite dev process »).
- **E0.4** : `/users` répond 403. Le login renvoie 200 et l'utilisateur sans mot de passe.
- **E0.5** : la durée se lit dans l'onglet Réseau (colonne Time, détail Timing).
- **Q0.1** : le proxy évite le CORS (même origine). En production, il faut un reverse-proxy qui route `/api`, ou l'URL complète du backend avec CORS.
- **Q0.2** : Vite résout les imports au build, TypeScript pour les types. Sans l'un, le build casse ; sans l'autre, « Cannot find module ».
- **Q0.3** : `react`, `zod` : dependencies (exécutés dans l'app). `json-server`, `tailwindcss` : devDependencies (dev ou build seulement).
- **Q0.4** : `tsc -b` vérifie les types et bloque le build. `vite build` ne fait que transpiler.
- **Q0.5** : non : tout `VITE_*` est publié dans le JavaScript. La clé doit rester côté serveur.

## Étape 1

- **E1.1** : `typecheck` échoue sur les `satisfies Record<Genre, string>` (`GENRE_LABELS`, `GENRE_COLORS`).
- **E1.2** : TS1294, dû à `erasableSyntaxOnly` (pas d'`enum`).
- **E1.3** : `Genre` devient `string`, `z.enum(GENRES)` ne compile plus, les oublis ne sont plus détectés.
- **E1.4** : l'année est la chaîne `"1857"`. Le message de `z.number()` vaut pour toute erreur de type.
- **E1.5** : `"2025-12-31"` : `toISOString` convertit en UTC.
- **E1.6** : `parse` lève une `ZodError`, `safeParse` renvoie `{ success: false, error }`. `safeParse` pour les données externes, `parse` quand l'invalide est un bug.
- **Q1.1** : de `z.infer`. La forme n'est écrite qu'une fois (le schéma donne type et validation).
- **Q1.2** : saisie contre réponse de l'API. Le formulaire n'envoie jamais `id`, `borrowedBy`, `dueDate`.
- **Q1.3** : JSON n'a pas de type date ; l'ISO est standard, triable et sans ambiguïté.
- **Q1.4** : leur création est coûteuse. `UTC` évite d'afficher la veille à l'ouest de UTC.
- **Q1.5** : non. On perd aussi les clés littérales, l'autocomplétion et la détection des fautes de clé.

## Étape 2

- **E2.1** : avertissement « unique key » en console ; le linter signale `react/jsx-key`.
- **E2.2** : la page affiche `0`.
- **E2.3** : 2 astérisques en dev (double rendu de StrictMode), davantage à chaque rendu : on mute une prop.
- **E2.4** : TypeScript refuse (balise inconnue). En JavaScript : une balise `<bookcard>` vide.
- **E2.5** : erreur « children manquant ». C'est voulu.
- **Q2.1** : 1 composant, 6 éléments, 6 instances.
- **Q2.2** : il ne demande que ce qu'il utilise : `<Availability book={{ borrowedBy: null, dueDate: null }} />`.
- **Q2.3** : l'id est stable ; l'index change avec le tri ou le filtre.
- **Q2.4** : 2 colonnes dès 640 px, 4 dès 1024 px, 1 sinon.

## Étape 3

- **E3.1** : rien : pas de nouveau rendu, et la variable est réinitialisée à chaque rendu.
- **E3.2** : l'ancienne.
- **E3.3** : la première carte reste ouverte, avec un autre livre : l'état suit l'instance, identifiée par sa key.
- **E3.4** : `set-state-in-effect`. Rendu en trop avec affichage périmé, et donnée dérivée dupliquée.
- **E3.5** : identique au début, puis « Rendered fewer hooks than expected ».
- **E3.6** : le badge Memo disparaît sans le plugin.
- **Q3.1** : la liste en a besoin aussi ; dans `CatalogFilters`, elle ne pourrait pas les lire.
- **Q3.2** : état propre à chaque carte.
- **Q3.3** : la forme fonctionnelle lit la dernière valeur. L'autre est fausse avec plusieurs mises à jour d'affilée ou en asynchrone.
- **Q3.4** : la valeur inconnue passerait pour un `Genre` : liste vide sans erreur.

## Étape 4

- **E4.1** : 2 requêtes (StrictMode, en dev seulement). `ignore` écarte la réponse de la première.
- **E4.2** : refusé : un effet renvoie une fonction de nettoyage ou rien, pas une promesse.
- **E4.3** : sans `ignore`, la liste peut ne plus correspondre au genre. Avec, elle correspond.
- **E4.4** : « Erreur HTTP 404 ». Sans le test : « Réponse inattendue du serveur ».
- **E4.5** : écran : « Réponse inattendue du serveur ». Console : erreurs Zod en positions `[1]`, `[4]`, `[9]` (livres 2, 5, 10). Toute la liste est refusée.
- **E4.6** : `exhaustive-deps` ; changer de genre ne recharge plus.
- **Q4.1** : les états absurdes sont impossibles (chargement et erreur à la fois).
- **Q4.2** : un `setState` synchrone dans un effet provoque un rendu en cascade.
- **Q4.3** : la requête repart et « Chargement… » revient. Manquent : cache, dédoublonnage, retry, rafraîchissement, annulation, invalidation.
- **Q4.4** : pour distinguer les cas : fiche (404), emprunt et ajout (codes 409).

## Étape 5

- **E5.1** : une seule entrée ; on voit les livres d'un autre genre.
- **E5.2** : 4 requêtes, environ 7 s. Option `retry`.
- **E5.3** : pas de « Chargement… » (cache). Si la donnée est périmée, requête en arrière-plan.
- **E5.4** : les requêtes périmées sont relancées au retour ; pas avant 10 s avec `staleTime`.
- **E5.5** : 1 requête : même clé, dédoublonnée.
- **E5.6** : non : chaque réponse est rangée sous sa clé.
- **Q5.1** : remplacés par la clé, `isPending`/`isError`/`data` et `refetch`, gérés par TanStack Query.
- **Q5.2** : `isPending` : aucune donnée ; `isFetching` : requête en cours. En E5.3, seul `isFetching` (si périmée).
- **Q5.3** : `staleTime` : durée de fraîcheur ; `gcTime` : durée en cache sans utilisateur. Dangereux : disponibilité d'un livre.
- **Q5.4** : clé et fonction définies une fois, typées et réutilisées.

## Étape 6

- **E6.1** : rechargement complet, cache perdu.
- **E6.2** : seul l'en-tête s'affiche.
- **E6.3** : `string | undefined` : le type ne se déduit pas du chemin.
- **E6.4** : « Tous les genres », dans les deux cas.
- **E6.5** : non : la fiche vient du cache.
- **Q6.1** : `/` : `RootLayout` ; `catalogue/:bookId` : `BookPage` dans l'`Outlet`.
- **Q6.2** : recréé à chaque rendu, il perdrait son état.
- **Q6.3** : `NavLink` connaît son état actif. `Link` est un vrai lien ; `useNavigate` navigue depuis le code.
- **Q6.4** : remplace l'entrée d'historique. Sinon « précédent » redirige en boucle.

## Étape 7

- **E7.1** : oui, les filtres sont dans l'URL.
- **E7.2** : valeurs par défaut. Sans `.catch`, `ZodError` affichée par `RouteError`.
- **E7.3** : `replace: true` évite une entrée d'historique par lettre : préférable.
- **E7.4** : avec : l'ancienne page reste, atténuée. Sans : « Chargement… » et sauts d'affichage.
- **E7.5** : toutes les listes partagent le cache : résultats faux pour genre, tri, recherche et page.
- **E7.6** : 8 requêtes, seule la dernière est utile.
- **Q7.1** : l'URL est modifiable par n'importe qui.
- **Q7.2** : la page courante peut ne plus exister.
- **Q7.3** : client : instantané ; serveur : passe à l'échelle. Limite : quelques milliers de livres.
- **Q7.4** : le `Suspense` remplacerait la page à chaque frappe : perte du focus.

## Étape 8

- **E8.1** : erreur « shared/ ne dépend d'aucune feature ».
- **E8.2** : erreur « Importer une autre feature par son index.ts » (motif `@/features/*/**`). Correction : `@/features/books`.
- **E8.3** : refusé : le relatif distingue l'interne de l'externe.
- **Q8.1** : tout est groupé ; supprimer une fonctionnalité revient à supprimer un dossier.
- **Q8.2** : sinon cycles et code non réutilisable.
- **Q8.3** : l'`index.ts` et la règle de lint.

## Étape 9

- **E9.1** : la requête part au clic ; l'ancienne page reste avec la barre, au lieu de « Chargement du livre… ».
- **E9.2** : requête au survol, aucune au clic. 20 s après, elle repart : `staleTime: 10_000`.
- **E9.3** : erreur sous l'en-tête. Sans cet `errorElement`, tout le layout est remplacé.
- **E9.4** : oui, le `Suspense` affiche l'attente. On perd le chargement anticipé et la page 404.
- **Q9.1** : `useEffect` : après l'affichage ; `useQuery` : au montage ; loader : dès la navigation.
- **Q9.2** : cache partagé et mis à jour par les mutations.
- **Q9.3** : `Book` : le composant suspend ou lève une erreur tant qu'il n'y a pas de donnée.
- **Q9.4** : le catalogue doit garder l'écran pendant les filtres ; la fiche est un écran entier.

## Étape 10

- **E10.1** : boucle infinie (nouvel objet à chaque appel). `useShallow` compare le contenu.
- **E10.2** : l'utilisateur et son rôle. Avec `admin`, `/admin` s'ouvre : l'API doit vérifier les droits.
- **E10.3** : déconnexion : `merge` rejette la valeur.
- **E10.4** : l'e-mail est effacé : React 19 réinitialise le formulaire après l'action.
- **E10.5** : non : `useFormStatus` ne lit qu'un formulaire parent.
- **E10.6** : `/catalogue` : évite la redirection ouverte (hameçonnage).
- **Q10.1** : état global client. Zustand : sélecteurs et persistance.
- **Q10.2** : l'utilisateur ou un script peut y écrire.
- **Q10.3** : cookie `httpOnly` : illisible par JavaScript (avec protection CSRF).
- **Q10.4** : formulaire simple : les Actions suffisent.
- **Q10.5** : oui : synchronisation avec le DOM, pas une donnée dérivée.

## Étape 11

- **E11.1** : « Disponible » et compteur faux, jusqu'au prochain rechargement des données.
- **E11.2** : « Quelqu'un vient d'emprunter ce livre. » mais la fiche dit « Disponible ». `onSettled` la corrige.
- **E11.3** : disparition immédiate. API arrêtée : le livre revient avec le message d'échec.
- **E11.4** : il ne revient pas : le rechargement échoue aussi.
- **E11.5** : le retour arrière ne fonctionne plus : la photo est mutée (immutabilité).
- **E11.6** : 2 PATCH ; « Quelqu'un vient d'emprunter ce livre. ».
- **Q11.1** : c'est un état serveur, il vit dans le cache Query.
- **Q11.2** : toutes les clés commençant par `books` ; seules les actives sont rechargées tout de suite.
- **Q11.3** : le retour échoue rarement ; l'emprunt a des règles métier.
- **Q11.4** : évite qu'une réponse en cours écrase la mise à jour optimiste.
- **Q11.5** : code stable ; texte et traduction gérés par le client.

## Étape 12

- **E12.1** : « Année obligatoire » : la valeur est une chaîne.
- **E12.2** : « déjà au catalogue » : serveur ; « Clé de contrôle invalide » : client.
- **E12.3** : le bouton se réactive : double envoi, erreurs non attrapées.
- **E12.4** : formulaire : presque aucun rendu (champs non contrôlés). Recherche : `CatalogPage` à chaque frappe (URL).
- **E12.5** : `AdminPage-*.js`, pour l'admin seulement.
- **E12.6** : focus sur le champ ; `aria-invalid` et `aria-describedby`, pour les lecteurs d'écran.
- **Q12.1** : un seul : `schemas.ts`.
- **Q12.2** : le client est contournable ; l'unicité demande toute la base.
- **Q12.3** : connexion simple : Actions ; plusieurs champs et erreurs par champ : React Hook Form.

## Étape 13

- **E13.1** : à la fin du `body` (portail). Le contexte suit l'arbre React.
- **E13.2** : focus piégé ; Échap le rend à l'élément déclencheur.
- **E13.3** : la fausse modale est rognée ; avec le portail elle couvre la fenêtre.
- **E13.4** : `cn` donne `text-sm px-4`. En concaténant, l'ordre de la feuille CSS décide.
- **E13.5** : audit Lighthouse non réalisé.
- **Q13.1** : code modifiable, mais à maintenir soi-même.
- **Q13.2** : headless : comportement sans style ; kit : composants déjà stylés.
- **Q13.3** : coût à l'exécution. Tailwind génère le CSS au build.

## Étape 14

- **E14.1** : « erreur 500 » échoue : les nouvelles tentatives dépassent le délai.
- **E14.2** : échec immédiat : `getByRole` n'attend pas.
- **E14.3** : « filtre par genre… » : le test d'intégration protège le cache.
- **E14.4** : « intercepted a request without a matching request handler » (`onUnhandledFrame: "error"`).
- **E14.5** : 2 tests échouent. En UTC, le bug passe inaperçu.
- **E14.6** : le handler 500 reste actif pour les tests suivants.
- **Q14.1** : MSW teste aussi `http.ts`, les URL et la validation.
- **Q14.2** : c'est ce que perçoit l'utilisateur ; résiste aux refontes.
- **Q14.3** : pas de cache partagé entre tests.
- **Q14.4** : unitaires : format, schémas, recherche ; intégration : les pages. Bout en bout : vrai navigateur et vrai serveur.
