# Plan SEO du blog partpro.fr

Ce fichier guide chaque publication automatique. **À lire en entier avant d'écrire un article.**
À la fin de chaque publication : mettre à jour le « Journal » et cocher le sujet traité dans le « Planning des sujets ».

## Fonctionnement technique

- Site publié = dossier `public/`, déployé automatiquement par Netlify à chaque push sur `main`.
- Un article = un fichier `blog-src/posts/<slug>.html` : bloc `<!-- {JSON} -->` puis le corps en HTML simple
  (`p`, `h2`, `h3`, `ul`, `ol`, `li`, `strong`, `a`, `table` dans `<div class="tablewrap">`). Pas de `h1`, ni de script, ni de style.
- Champs JSON : `title`, `seo_title` (≤ 60 car.), `description` (120-160 car.), `date` (AAAA-MM-JJ), `category`,
  `faq` (3 à 5 questions/réponses), `local_links` (pages locales pertinentes), `related` (slugs d'articles liés, facultatif), `updated` (si mise à jour).
- Catégories autorisées : Solaire, Pompe à chaleur, Climatisation, Aides et financement, Rénovation,
  Salle de bain et seniors, Vendre un bien, Nettoyage pro.
- Générer : `python3 tools/build_blog.py`. S'il affiche « ERREURS », corriger avant de publier. Lire aussi les « ! » (avertissements).
- Une date future = article programmé (non publié tant que la date n'est pas atteinte).
- Exemple de format : `blog-src/posts/maprimerenov-2026-pompe-a-chaleur-par-geste.html`.

## Règles éditoriales

- Public : particuliers (propriétaires surtout), en Auvergne-Rhône-Alpes d'abord. Vouvoiement. Ton clair, concret, honnête, sans survente.
- 1 000 à 1 600 mots. Une intention de recherche par article (un mot-clé principal dans le titre, l'URL, le 1er paragraphe et au moins un h2).
- Structure : intro qui répond vite → h2 clairs → tableau si chiffres → « En résumé » → phrase finale PartPro (mise en relation gratuite, pro vérifié, rappel sous 24 h).
- **Chaque chiffre, montant, date ou règle d'aide doit être vérifié par une recherche web le jour même** (sources officielles en priorité : service-public.gouv.fr, anah.gouv.fr, france-renov.gouv.fr, economie.gouv.fr, impots.gouv.fr, CRE, Légifrance). En cas de doute : formuler prudemment ou ne pas citer de chiffre.
- Ne jamais copier un texte trouvé en ligne : tout rédiger soi-même.
- Jamais de nom d'entreprise partenaire de PartPro. Jamais de faux avis, faux témoignages, fausses statistiques, ni de « client » inventé.
- Ne pas promettre d'aide sûre, de montant garanti ni de délai garanti. Rappeler : dossier d'aide avant les travaux, artisan RGE quand c'est requis.
- 2 à 4 liens internes dans le corps (autres articles, pages locales) + `local_links` si pertinent. Liens externes seulement vers des sites officiels.
- Éviter les tics d'IA : pas de « sans mauvaise surprise » à répétition, pas de « en toute sérénité », pas de mots en trop en fin de phrase.
- Ne pas cannibaliser : vérifier dans le Journal qu'aucun article publié ne cible déjà le même mot-clé. Si c'est le cas, mettre à jour l'article existant (champ `updated`) plutôt que d'en créer un nouveau.

## Faits de référence (vérifiés le 17/11/2026, complétés le 18/11/2026, le 20/11/2026 le 21/11/2026, le 23/11/2026, le 25/11/2026, le 27/11/2026, le 28/11/2026, le 30/11/2026, le 02/12/2026, le 04/12/2026, le 05/12/2026, le 07/12/2026, le 09/12/2026, le 11/12/2026, le 14/12/2026, le 16/12/2026, le 28/12/2026 et le 31/12/2026 — revérifier avant usage)

- Prime à l'autoconsommation : **supprimée** (arrêté du 1er juin 2026) pour les demandes de raccordement déposées depuis le 5 juin 2026.
- Rachat du surplus solaire (nouvelles demandes) : 1,1 c€ HT/kWh, indexé 2 %/an, contrat 20 ans. ≤ 9 kWc : vente totale impossible.
- TVA 5,5 % photovoltaïque (depuis le 1/10/2025) : ≤ 9 kWc par installation, dans un local d'habitation **sans condition d'ancienneté** (corrigé le 20/11/2026, BOFiP BOI-TVA-LIQ-30-20-97), panneaux bas carbone (critères arrêté du 8/09/2025), système de gestion de l'énergie pilotant automatiquement les usages (précisé 09/12/2026, BOFiP version 10/06/2026 § 30 : mesure en temps réel production + consommation, pilotage continu et autonome d'au moins 2 usages électriques — ECS, chauffage…, simple programmation horaire exclue, système intégré ou vendu dans une offre unique, pas forcément fourni par l'installateur) ; sinon 20 %. Batterie vendue et posée avec les panneaux = tout à 20 %. Condition « installateur qualifié » votée en loi de finances 2026, doctrine pas encore publiée.
- Prix PV posés 2026 (ordres de grandeur comparateurs, TTC) : 3 kWc 6 000-10 000 €, 6 kWc 10 000-16 000 €, 9 kWc 13 000-21 000 €. Production région lyonnaise ≈ 1 000-1 200 kWh/kWc/an (toit sud sans ombre).
- MaPrimeRénov' par geste depuis le 1er/09/2026 (décret 2026-822) : restent PAC air-eau, PAC géothermique/solarothermique, réseau de chaleur, audit, dépose cuve fioul. Isolation, ventilation, bois, chauffe-eau thermo et solaire sortis du geste.
- Forfaits PAC air-eau : 5 000 / 4 000 / 3 000 € (très modestes / modestes / intermédiaires), plafond 12 000 €. Géothermie : 11 000 / 9 000 / 6 000 €, plafond 18 000 €. Rien pour les revenus supérieurs.
- Rénovation d'ampleur (vérifié 16/12/2026, service-public F35083 du 1er/09/2026, guide et mode d'emploi Anah sept. 2026) : DPE E, F ou G, logement ≥ 15 ans, résidence principale (occupant 3 ans, bailleur 6 ans), personnes morales exclues ; gain ≥ 2 classes, ≥ 2 gestes d'isolation (≥ 25 % de la surface chacun). Plafonds 30 000 € HT (2 classes) / 40 000 € HT (3+). Taux 80/60/45/10 % HT ; total des aides ≤ 100/90/80/50 % du TTC. Chauffage gaz/fioul/charbon conservé ou installé = inéligible **en maison individuelle seulement** (précisé le 16/12/2026 : possible en appartement) ; PAC hybrides non financées. Mon Accompagnateur Rénov' obligatoire, tarif libre, pris en charge 100/80/40/20 % dans la limite de 2 000 € TTC (4 000 € prestation renforcée). Rendez-vous France Rénov' obligatoire (attestation). Avance ≤ 30 % (occupants modestes et très modestes), travaux alors finis en 1 an ; sinon 3 ans. CEE intégrés à l'aide, pas de dossier séparé. 2e étape sous 5 ans : classe C (départ F/G) ou B (départ E).
- Plafonds de ressources Anah 2026 hors IDF (1 à 5 pers.) : très modestes 17 363 / 25 393 / 30 540 / 35 676 / 40 835 € ; modestes 22 259 / 32 553 / 39 148 / 45 735 / 52 348 € ; intermédiaires 31 185 / 45 842 / 55 196 / 64 550 / 73 907 €.
- PAC air-air : pas de MaPrimeRénov' par geste ; TVA 5,5 % depuis le 18/07/2026 (arrêté du 13/07/2026, JO 17/07) : appareil fixe posé par un pro, logement > 2 ans, ≤ 12 kW classe ≥ A++ (mono-split) / ≥ A+ (multi-split) ; sinon pose 10 %, matériel seul 20 % (précisé le 21/11/2026). Prime CEE possible (fiche BAR-TH-129, pro RGE), montant libre. Précisions (service-public A19002, CAPEB 24/07/2026, vérifié 07/12/2026) : > 12 kW = seuils d'efficacité saisonnière (PAC en toiture) ; fluide conforme F-Gas à la date du devis ; climatiseurs mobiles exclus ; 5,5 % sur fourniture + pose ; fait générateur = travaux/encaissement (pas date du devis) ; seuil 12 kW en multi-split : puissance totale probable, non confirmé. Attestation Cerfa 1301-SD remplacée par une mention sur devis/facture (loi 2025-127, art. 41), facture à garder jusqu'au 31/12 de la 5e année.
- Offre intégrée PAC (arrêté du 6/11/2026, JO du 10/11) : depuis le 17/11/2026, bonification CEE 760 000 / 875 000 kWh cumac (chauffage seul / + ECS) pour PAC air-eau agréée remplaçant une chaudière gaz/fioul/charbon, ménages en précarité énergétique, résidence principale. Exclue si aide Anah demandée (sauf refus) ; pas de cumul Coup de pouce Chauffage. « Aide moyenne 9 800 € » = annonce gouvernement, aucun montant en € dans le texte.
- CEE : depuis le 16/11/2026 (arrêté du 5/11), « modestes » renommés « précarité énergétique » (plafonds hors IDF : 22 259 € pour 1 pers., 32 553 € pour 2, 45 735 € pour 4) ; anciens « précaires » deviennent « très modestes ».
- Coup de pouce Chauffage : bonification réservée aux PAC agréées (décret 2026-413) pour les devis signés depuis le 1er/09/2026 (n° d'agrément sur devis et facture). Montant fixé par chaque signataire (plus de montant fixe depuis le 1/10/2025). Équipements : PAC air-eau, PAC eau-eau, chaudière biomasse, SSC, raccordement réseau de chaleur, en remplacement charbon/fioul/gaz ; prévu jusqu'au 31/12/2030 (service-public F34421, vérifié 25/11/2026). Cumulable MaPrimeRénov' par geste et éco-PTZ. Nouveau barème (arrêté du 8/12/2026, JO 10/12) pour les opérations engagées depuis le 11/12/2026 : bonifications relevées (forfaits 358 000 kWh cumac très modestes/modestes, 690 000 intermédiaires PAC air-eau, 828 000 géothermie intermédiaires ; supérieurs inchangés) ; exclusion si dossier MaPrimeRénov' déposé avant le 1/01/2027 sauf refus Anah (presse jechange 11/12, non vérifié Légifrance).
- MaPrimeRénov' PAC en 2027 : suppression annoncée (15/10/2026) au 1er/01/2027 via le budget 2027. Au 23/11/2026 : 1re partie du PLF rejetée par l'Assemblée le 4/11 (mission Cohésion des territoires non débattue), texte au Sénat (mission Cohésion le 1er/12, vote global le 9/12), aucun décret publié (toujours vrai au 28/11/2026, Sénat : 1re partie votée vers le 28-29/11) ; au 02/12/2026 : mission Cohésion examinée au Sénat le 1er/12 (issue non encore relayée), vote d'ensemble prévu le 9/12, au 04/12/2026 : 1re partie adoptée par le Sénat le 29/11 (194 voix contre 119), vote solennel 9/12 puis CMP, fin du délai de 70 jours le 17/12 ; toujours aucun texte publié → forfait 2026 toujours applicable ; aucune règle de transition connue → conseiller de déposer en décembre 2026. **Au 16/12/2026** : Sénat a adopté le PLF le 9/12, CMP en échec le même jour, 49.3 à l'Assemblée les 11 et 14/12, adoption définitive non trouvée ; budget Anah 2027 voté le 9/12 (presse : 2,1 Md€ contre 3,2, dont ampleur ≈ 1,8 Md€, -30 %) ; ministre : plus de nouveaux dossiers par geste en 2027, guichet ampleur « devrait rester ouvert » début 2027 ; date exacte de fin de dépôt des gestes contradictoire selon la presse, aucun décret trouvé. Revérifier à chaque article PAC. **Au 31/12/2026 (presse : toutsurmesfinances 11/12, politiquematin 17/12, jechange 11/12 ; sources officielles non joignables)** : guichet MaPrimeRénov' par geste **fermé aux nouveaux dépôts le 9/12/2026 à 18 h** selon l'Anah (dossiers déjà déposés instruits, 133,5 M€ réservés en 2027) ; projet de décret + arrêté en consultation jusqu'au 1/01/2027 retenant le 10/12, non publié ; MaPrimeRénov' réservée à la rénovation d'ampleur. Enveloppe Anah 3,2 Md€ (2026) → 2,1 Md€ (2027).
- Urbanisme solaire (vérifié 27/11/2026, service-public F36798, DRAC ARA) : panneaux en toiture = déclaration préalable (cerfa 16702), réponse sous 1 mois si dossier complet, délai allongé notifié dans le 1er mois en SPR / abords MH (accord ABF requis), accord tacite sauf exceptions ; affichage ≥ 2 mois, recours des tiers 2 mois ; DAACT en fin de travaux. Lyon : UNESCO depuis 1998, 2 SPR (Vieux-Lyon PSMV, pentes de la Croix-Rousse).
- Raccordement PV (energie-info, 26/11/2026) : proposition Enedis sous 6 semaines max sans extension (3 mois avec), Consuel obligatoire avant mise en service ; demande de raccordement = demande de contrat EDF OA.
- Climat Loire (Météo-France, Saint-Étienne-Bouthéon 395 m, normales 1991-2020) : ≈ 60 j/an Tn ≤ 0 °C, 12 j ≤ -5 °C, 1 j ≤ -10 °C, Tn moyenne janvier 0,3 °C. Conseil France Rénov' Loire = Rénov'actions42.
- Ensoleillement (Météo-France, fiches climatologiques, insolation 1991-2020, vérifié 30/11/2026) : Lyon-Bron 2 050 h/an (déc. 59 h, juil. 288 h), rayonnement global ≈ 1 300 kWh/m² ; Clermont-Ferrand 1 958 h, ≈ 1 270 kWh/m² ; Grenoble-St-Geoirs 2 108 h, ≈ 1 340 kWh/m² ; Montélimar 2 441 h, ≈ 1 450 kWh/m². Production estimée PartPro (toit sud 30°) : Clermont 1 000-1 150, Lyon 1 050-1 200, Isère 1 100-1 250, sud Drôme 1 150-1 350 kWh/kWc/an. Dégradation : garantie ≥ 80 % à 25 ans, médiane terrain ≈ 0,5 %/an (photovoltaique.info).
- Climat Isère (Météo-France, normales, vérifié 02/12/2026) : Grenoble-Le Versoud 220 m ≈ 67 j Tn ≤ 0, 12 j ≤ -5, 1 j ≤ -10, Tn janv. -1,3 °C (1999-2020) ; Grenoble-St-Geoirs 384 m 66/13/2, -0,7 °C ; Monestier (Trièves) 806 m 92/22/3, -2,1 °C ; Lavaldens 1 070 m 140/52/14, -4,5 °C (2004-2020). Température de base Isère ≈ -10 °C en plaine, ≈ -1 °C par 100 m au-delà de 400 m (≈ -15 °C à 800 m, -17 °C à 1 000 m ; valeurs variables selon la norme). Géothermie « minime importance » ≤ 200 m : déclaration (ADEME).
- Éco-PTZ (service-public F19905 vérifié 01/09/2026, ANIL à jour 02/09/2026, vérifié 04/12/2026) : sans condition de ressources ; propriétaire occupant ou bailleur (résidence principale), copropriétaire pour sa quote-part ; logement achevé > 2 ans (sauf éco-PTZ MaPrimeRénov'). Plafonds : parois vitrées seules 7 000 €, 1 action 15 000 €, 2 actions 25 000 €, 3+ 30 000 € (15 ans) ; performance globale 50 000 € (20 ans, audit + gain ≥ 2 classes DPE) ; couplé MaPrimeRénov' 50 000 € dans la limite du reste à payer (20 ans, notification Anah < 6 mois) ; assainissement non collectif 10 000 €. Complémentaire dans les 5 ans. Entreprise RGE (sauf assainissement sans énergie). Travaux justifiés sous 3 ans. Dispositif jusqu'au 31/12/2027. Critères techniques réécrits par arrêté du 25/08/2026 (offres depuis le 1er/09/2026), catégories inchangées. PLF 2027 : amendement Sénat (24/11/2026) ouvrant l'éco-PTZ au confort d'été, non définitif.
- Batterie solaire (vérifié 05/12/2026) : BOFiP BOI-TVA-LIQ-30-20-97 version du 10/06/2026 : batterie = aucun taux réduit ; panneaux + batterie en prestation unique = tout à 20 % ; éléments réellement vendus séparément = chacun son taux. Aucune aide nationale au stockage. Prix posés (comparateurs 2026) : ≈ 5 kWh 3 500-6 000 €, ≈ 10 kWh 6 000-10 000 €. Tarif Bleu Base 6 kVA depuis le 1/08/2026 ≈ 0,2001 €/kWh TTC (HP 0,2142 / HC 0,1589), abonnement 190,35 €/an ; prochaine évolution TRVE possible au 1/02/2027.
- Heures creuses (Enedis, magazine 9/11/2026 et CP 10/11/2026, vérifié 09/12/2026) : phase 1 ≈ 1,7 M clients nov. 2025-mai 2026 ; phase 2 depuis le 1er/12/2026, 9,3 M clients progressivement jusqu'à fin oct. 2027. 8 h creuses/jour dont ≥ 5 h consécutives la nuit ; hiver (1/11-31/03) fenêtres 11 h-17 h et 21 h-7 h, été (1/04-31/10) 10 h-18 h et 23 h-7 h ; plages fixées par Enedis, non choisies ; fournisseur prévient ≈ 1 mois avant ; contacteur HP/HC du ballon s'adapte normalement seul, appareils à horaire fixe à reprogrammer.
- Routeur solaire (comparateurs 2026, vérifié 09/12/2026) : boîtier 150-900 €, pose 100-300 €, total ≈ 250-1 100 € ; jamais en gradateur sur ballon thermodynamique ; précautions sur ballons à carte électronique/ACI. Tarif Bleu Base 0,2001 €/kWh toujours en vigueur au 09/12/2026, évolution au 1/02/2027 non décidée.
- Démarchage (vérifié 11/12/2026, service-public F23224 vérifiée 11/08/2026, ANIL loi 2025-594) : démarchage téléphonique interdit pour économies d'énergie/ENR depuis loi 2020-901, même avec accord, sauf contrat en cours ; loi 2025-594 du 30/06/2025 : étendu SMS/messageries, courriels, réseaux sociaux (dès juillet 2025) et adaptation au vieillissement/handicap (11/08/2026) ; contrat conclu = nul ; amende ≤ 75 000 € / 375 000 €. **Bloctel supprimé le 11/08/2026** → consentement préalable exprès, preuve à la charge du pro. Porte-à-porte autorisé : 14 j de rétractation (prolongé 12 mois si info absente), aucun paiement ni exécution pendant 7 j (contrat non valable sinon, 2 ans / 150 000 €), remboursement sous 14 j ; mention RGE par catégorie + sous-traitants au contrat ; usurpation organisme public 2 ans / 300 000 €. Signalement : SignalConso, 33700, France Rénov' 0 808 800 700. Crédit affecté : réforme entrée en vigueur le 20/11/2026, fiche service-public en cours de mise à jour.
- RGE (vérifié 14/12/2026, service-public F32251 vérifiée 09/06/2026, guide Anah sept. 2026, ANIL loi 2025-594 + presse spécialisée) : label 4 ans, suivi annuel, contrôle de chantiers dans les 2 ans suivant attribution/renouvellement (2 à 5 chantiers déclarés par catégorie) ; organismes travaux : Qualibat, Qualit'EnR, Qualifelec, Éco Artisan, Pros de la performance énergétique ; exigé pour MaPrimeRénov', aides Anah, CEE, éco-PTZ. Anah : RGE au dépôt de la demande ET à la réalisation ; CEE : à la date d'engagement (devis). Sous-traitance chantiers aidés limitée à 2 rangs depuis le 1/01/2026 ; à partir du 1/01/2027 l'entreprise principale qui facture des travaux sous-traités doit détenir un signe de qualité (RGE travaux suffit ; sinon certification « vente sous-traitée », arrêté du 30/09/2026 ; décret de déc. 2026 cité par la presse, non vérifié sur Légifrance) ; aucune règle de transition publiée pour devis 2026 facturés en 2027.
- Interdiction de location / DPE (vérifié 28/12/2026, service-public A17975, F2042, F16096, F1314 vérifiée 24/11/2026, dossiers Sénat/AN) : logement non décent si bail signé/renouvelé/reconduit : 2023-2024 ≥ 450 kWh EF/m²/an, dès 2025 G, dès 2028 F, dès 2034 E (outre-mer : G 2028, F 2031) ; bail en cours non concerné avant reconduction. DPE 10 ans ; DPE 01/01/2018-30/06/2021 caducs depuis 1/01/2025. Recours locataire : LRAR, CDC (gratuite), juge après 2 mois (travaux, baisse/suspension de loyer) ; juge ne peut ordonner si risque bâti attesté par architecte ou refus urbanisme/patrimoine. Gel des loyers F/G métropole : révision et relocation depuis 24/08/2022, renouvellement depuis 22/08/2024. Coefficient électricité 2,3 → 1,9 (1/01/2026, ≈ 850 000 logements sortis selon gouvernement) → 1,7 au 1/01/2027 (arrêté 19/08/2026) ; étiquette GES inchangée ; attestation ADEME gratuite (Observatoire DPE-Audit) pour DPE valides. PJL « relance et décentralisation du logement » : Sénat 8/07, AN 24/11, CMP échec début déc., AN nouvelle lecture 16/12/2026 (2028 maintenu pour nouveaux baux, date butoir 2031 pour baux en cours F selon presse, dérogations travaux impossibles/copropriété) ; Sénat nouvelle lecture 13-14/01/2027 ; non définitif.
- Plafonds CEE 2027 (arrêté du 17/12/2026, JO 27/12, NOR ECOR2632298A, via reproductions presse) pour opérations engagées dès le 1/01/2027, hors IDF 1 à 5 pers. : très modestes 17 898 / 26 175 / 31 481 / 36 775 / 42 093 € ; précarité énergétique 22 945 / 33 556 / 40 354 / 47 144 / 53 961 € ; intermédiaires 32 146 / 47 255 / 56 896 / 66 539 / 76 184 €.
- Isolation combles CEE (fiche BAR-EN-101 vA64-6, ADEME, vérifié 31/12/2026) : comble perdu R ≥ 7, rampant R ≥ 6 m².K/W (isolant existant non compté) ; logement > 2 ans ; RGE ; visite technique avant devis ; 7 jours francs entre acceptation du devis et travaux ; 1 700 / 1 400 / 920 kWh cumac/m² (H1/H2/H3) ; aucune condition de ressources ; **fiche abrogée au 1/05/2027** (projet d'arrêté de report au 1/05/2028 en consultation 9-30/12/2026, non publié). Coup de pouce isolation supprimé le 1/07/2022. Prix posés (comparateurs 2026) : combles perdus 20-50 €/m², rampants intérieur 35-75 €/m², sarking 100-270 €/m². Écoréno'v (Métropole de Lyon, ANIL 31/03/2026) : isolation toiture éligible, RGE, travaux de ventilation obligatoires, dossier avant travaux, montants non vérifiés.
- MaPrimeAdapt' : 70 ans et +, ou 60-69 ans GIR 1 à 6, ou handicap (≥ 50 % ou PCH) ; revenus modestes/très modestes ; 50 % / 70 % des travaux HT, plafond 22 000 € HT ; AMO obligatoire ; dossier avant travaux.

## Planning des sujets (ordre de priorité)

Rythme : 4 articles par semaine (lundi, mercredi, vendredi, samedi). Alterner les catégories.
Priorité aux requêtes avec intention de projet (prix, aides, comparatifs, « que choisir ») et aux villes d'Auvergne-Rhône-Alpes.

- [x] Prime à l'autoconsommation supprimée : aides solaires restantes
- [x] MaPrimeRénov' 2026 : la pompe à chaleur, dernier geste aidé
- [x] Douche senior : prix et MaPrimeAdapt'
- [x] Prix d'une pompe à chaleur air-eau en 2026 (posée, avant et après aides)
- [x] Prix des panneaux solaires en 2026 selon la puissance (3, 6, 9 kWc)
- [x] Prix d'une climatisation réversible (mono-split, multi-split) en 2026
- [x] Remplacer une chaudière gaz par une pompe à chaleur : étapes, coût, aides
- [x] Prime CEE / Coup de pouce Chauffage 2026 : montants et conditions
- [x] Panneaux solaires à Lyon : ensoleillement, production, démarches en mairie
- [x] Combien produit un panneau solaire en Auvergne-Rhône-Alpes ?
- [x] Pompe à chaleur à Saint-Étienne et dans la Loire : climat, choix, aides
- [x] Pompe à chaleur en montagne / Isère : quelle PAC pour un hiver froid ?
- [x] Éco-PTZ 2026 : montant, travaux éligibles, démarches
- [x] Batterie solaire en 2026 : rentable maintenant que le surplus ne rapporte plus ?
- [x] Autoconsommation : comment consommer sa production (chauffe-eau, routeur, programmation)
- [x] Climatisation réversible et TVA 5,5 % : quelles conditions ?
- [x] Démarchage abusif rénovation énergétique : vos droits (rétractation, Bloctel, signalement)
- [x] Vérifier qu'un artisan est RGE : la méthode pas à pas
- [x] Rénovation d'ampleur MaPrimeRénov' 2026 : conditions et Mon Accompagnateur Rénov'
- [x] DPE et passoires thermiques : calendrier des interdictions de location
- [x] Isolation des combles en 2026 sans MaPrimeRénov' : quelles aides restent ?
- [ ] Remplacer une chaudière fioul : solutions et aides 2026
- [ ] Ballon thermodynamique : prix et intérêt en 2026
- [ ] Baignoire à porte ou douche senior : que choisir ?
- [ ] Adapter son logement pour vieillir chez soi : les aménagements prioritaires
- [ ] Aides des caisses de retraite pour adapter son logement
- [ ] Vendre une maison à rénover en l'état : comment fixer le prix
- [ ] Vendre à un marchand de biens : avantages, délais, prix
- [ ] Vendre une passoire thermique (DPE F ou G) : obligations et options
- [ ] Nettoyage de cabinet médical ou dentaire : fréquence, normes, prix
- [ ] Externaliser le nettoyage de ses bureaux : prix et contrat
- [ ] Remplacement de toiture : prix au m² et aides
- [ ] Mur de soutènement : prix, autorisations, quel professionnel ?

Quand la liste se vide : chercher de nouvelles requêtes (« prix … 2026 », « aide … », « … ou … que choisir », « … Lyon / Grenoble / Saint-Étienne / Clermont-Ferrand / Annecy / Chambéry ») et ajouter 10 sujets.

## Déjà traités par l'ancien blog Soro (contenu supprimé, sujets réutilisables)

Erreurs projet solaire, reste-à-vivre, PAC bruyante, onduleurs, dossier rachat de crédits, location ou achat de panneaux, entretien des panneaux, visite technique PAC, puissance de clim, géothermie ou PAC air-eau, rachat de crédits ou prêt perso, rénovation décarbonée, consommation clim réversible, guide rénovation énergétique, chauffage électrique ou clim, démarchage frauduleux, financement rénovation, installateur clim fiable, comparatif PAC air-eau, artisan RGE obligatoire, coût d'un regroupement de crédits, arnaques PAC, PAC air-air ou air-eau, puissance PAC, dossier prime énergie, délai de raccordement solaire, solaire thermique ou photovoltaïque, diagnostic thermique, batterie solaire, devis photovoltaïque, dimensionnement solaire, PAC maison ancienne, chaudière fioul vers PAC, climatisation pour chauffer l'hiver, autorisation clim en appartement.
Ces sujets peuvent être réécrits proprement (meilleure qualité, chiffres à jour).

## Journal des publications

| Date | Slug | Mot-clé principal | Catégorie |
|---|---|---|---|
| 2026-11-17 | prime-autoconsommation-supprimee-aides-solaire | prime autoconsommation supprimée | Solaire |
| 2026-11-17 | maprimerenov-2026-pompe-a-chaleur-par-geste | maprimerenov 2026 pompe à chaleur | Pompe à chaleur |
| 2026-11-17 | douche-senior-prix-aides-maprimeadapt | douche senior prix aide | Salle de bain et seniors |
| 2026-11-18 | prix-pompe-a-chaleur-air-eau-2026 | prix pompe à chaleur air-eau | Pompe à chaleur |
| 2026-11-20 | prix-panneaux-solaires-2026 | prix panneaux solaires 2026 | Solaire |
| 2026-11-21 | prix-climatisation-reversible-2026 | prix climatisation réversible | Climatisation |
| 2026-11-23 | remplacer-chaudiere-gaz-pompe-a-chaleur | remplacer chaudière gaz par pompe à chaleur | Pompe à chaleur |
| 2026-11-25 | prime-cee-coup-de-pouce-chauffage-2026 | prime CEE coup de pouce chauffage | Aides et financement |
| 2026-11-27 | panneaux-solaires-lyon-demarches-mairie | panneaux solaires Lyon démarches | Solaire |
| 2026-11-28 | pompe-a-chaleur-saint-etienne-loire | pompe à chaleur Saint-Étienne | Pompe à chaleur |
| 2026-11-30 | production-panneau-solaire-auvergne-rhone-alpes | production panneau solaire Auvergne-Rhône-Alpes | Solaire |
| 2026-12-02 | pompe-a-chaleur-montagne-isere | pompe à chaleur montagne Isère | Pompe à chaleur |
| 2026-12-04 | eco-ptz-2026 | éco-PTZ 2026 | Aides et financement |
| 2026-12-05 | batterie-solaire-rentable-2026 | batterie solaire rentable 2026 | Solaire |
| 2026-12-07 | climatisation-reversible-tva-5-5 | climatisation réversible TVA 5,5 % | Climatisation |
| 2026-12-09 | autoconsommation-solaire-consommer-sa-production | autoconsommation solaire | Solaire |
| 2026-12-11 | demarchage-abusif-renovation-energetique | démarchage abusif rénovation énergétique | Rénovation |
| 2026-12-14 | verifier-artisan-rge | vérifier artisan RGE | Aides et financement |
| 2026-12-16 | renovation-ampleur-maprimerenov-2026 | rénovation d'ampleur MaPrimeRénov' 2026 | Rénovation |
| 2026-12-28 | passoire-thermique-interdiction-location | passoire thermique interdiction de location | Rénovation |
| 2026-12-31 | isolation-combles-aides-2026 | isolation combles aides 2026 | Aides et financement |
