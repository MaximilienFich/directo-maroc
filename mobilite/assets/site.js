/* ============================================================
   Directo Maroc — module partagé (chrome + i18n + données)
   Injecte l'en-tête (menu) et le pied de page, gère la langue
   FR/EN, et expose window.DM pour toutes les pages.
   ============================================================ */
(function () {
  "use strict";

  var companies = window.DIRECTO_COMPANIES || [];
  var meta = window.DIRECTO_META || {};

  /* -----------------------------  i18n  ----------------------------- */
  var I18N = {
    fr: {
      /* chrome */
      nav_home: "Accueil", nav_directory: "Annuaire", nav_news: "Actualités",
      nav_rankings: "Classements", nav_add: "Ajouter mon entreprise", nav_login: "Se connecter",
      nav_dir_all: "Toutes les entreprises", nav_dir_sector: "Par secteur",
      nav_dir_city: "Par ville", nav_dir_form: "Par forme juridique",
      verify: "à vérifier", na: "Non disponible",
      /* footer */
      foot_desc: "L'annuaire libre et bilingue des entreprises au Maroc. Basé à Rabat.",
      foot_explore: "Explorer", foot_pilot: "Couverture", foot_legal: "Cadre",
      foot_disclaimer: "Données compilées à partir de sources publiques (annuaires professionnels). Les champs officiels (ICE, RC, IF, capital, dirigeants, effectif, chiffre d'affaires, établissements, statut) sont fournis à titre indicatif et doivent être vérifiés auprès de l'OMPIC. Positions cartographiques approximatives au niveau du quartier.",
      foot_rights: "Directo Maroc, Rabat.",
      foot_method: "Méthode & sources", foot_sector: "Mobilité", foot_city: "Casablanca & Rabat",
      /* home */
      hero_eyebrow: "Mobilité &middot; Casablanca & Rabat",
      hero_title: 'Découvre et approfondis <span class="accent">les entreprises au Maroc</span>',
      hero_sub: "Un annuaire libre et bilingue construit à partir de données publiques. Dénomination, ICE, forme juridique, activité, adresse et statut, en quelques secondes.",
      search_ph: "entreprise, numéro ICE, dirigeant, mot clé...",
      search_btn: "Rechercher", no_results: "Aucune entreprise ne correspond.",
      view_sheet: "Voir la fiche", view_full: "Voir la fiche complète",
      stat_companies: "entreprises référencées", stat_employees: "salariés recensés", stat_sectors: "secteurs d'activité", stat_langs: "langues disponibles", stat_sector: "secteur : textile & cuir",
      stat_city: "ville : Casablanca", stat_free: "consultation illimitée",
      fields_kicker: "Ce que contient chaque fiche",
      fields_title: "Les faits officiels d'une entreprise, réunis et lisibles",
      fields_lead: "L'identité légale, l'activité, les dirigeants, l'effectif et les établissements : l'essentiel d'une entreprise, réuni sur une seule page.",
      f1_k: "Identité légale", f1_d: "Dénomination, forme juridique et ICE de l'entreprise.",
      f2_k: "Identifiants", f2_d: "RC, identifiant fiscal, taxe professionnelle, CNSS.",
      f3_k: "Activité", f3_d: "Activité déclarée et code NMA 2010.",
      f4_k: "Taille & finances", f4_d: "Effectif, tranche de chiffre d'affaires, capital social.",
      f5_k: "Dirigeants", f5_d: "Représentants légaux et leurs fonctions.",
      f6_k: "Établissements", f6_d: "Siège et établissements, situés sur la carte.",
      map_kicker: "Cartographie", map_title: "La mobilité à Casablanca et Rabat, sur la carte",
      map_lead: "Zoome, déplace-toi et clique sur un point pour ouvrir la fiche de l'entreprise.",
      map_search_ph: "Filtrer la liste...", map_count: "entreprises affichées",
      /* fiche */
      sheet_note: "Informations compilées à partir de sources publiques et du registre du commerce. Vérifiez les identifiants officiels auprès de l'OMPIC avant tout usage contractuel.",
      back_dir: "Retour à l'annuaire",
      sec_legal: "Informations juridiques", sec_activity: "Activité", sec_size: "Taille & finances",
      sec_leaders: "Dirigeants", sec_estab: "Établissements", sec_map: "Localisation",
      lbl_name: "Dénomination légale", lbl_ice: "ICE", lbl_rc: "Numéro RC",
      lbl_if: "Identifiant fiscal (IF)", lbl_tp: "Taxe professionnelle (TP)", lbl_cnss: "Numéro CNSS",
      lbl_lei: "Numéro LEI", lbl_form: "Forme juridique", lbl_capital: "Capital social",
      lbl_created: "Date de création", lbl_tva: "Régime de TVA", lbl_close: "Clôture d'exercice",
      lbl_activity_main: "Activité principale déclarée", lbl_nma: "Code activité NMA",
      lbl_domain: "Domaine d'activité", lbl_exercise: "Formes d'exercice", lbl_convention: "Convention collective",
      lbl_effectif: "Effectif", lbl_size: "Classe de taille", lbl_ca: "Chiffre d'affaires",
      lbl_status: "Statut", lbl_address: "Adresse", lbl_region: "Région",
      estab_seat: "Siège social", estab_active: "En activité", estab_closed: "Fermé",
      estab_created: "Création", estab_closedon: "Fermeture", estab_count: "Établissements",
      salaries: "salariés", ice_help: "9 chiffres identifient l'entité, 6 l'établissement.",
      /* annuaire */
      dir_title: "Annuaire des entreprises", dir_lead: "Les entreprises de la mobilité référencées à Casablanca et Rabat.",
      dir_sortby: "Trier par", dir_filter: "Filtrer", dir_search_ph: "Rechercher une entreprise...",
      sort_alpha: "Ordre alphabétique", sort_sector: "Secteur", sort_created: "Date de création",
      sort_city: "Localisation", sort_size: "Taille de l'entreprise", sort_ca: "Chiffre d'affaires",
      sort_capital: "Capital social", sort_form: "Statut de l'entreprise",
      filter_all: "Tous", filter_sector: "Secteur", filter_city: "Localisation", filter_form: "Statut", filter_size: "Taille de l'entreprise",
      dir_showing: "entreprises", dir_reset: "Réinitialiser", group_other: "Autre", load_more: "Afficher plus",
      col_company: "Entreprise", col_sector: "Secteur", col_city: "Localisation", col_form: "Statut", col_created: "Création", col_size: "Effectif",
      /* actualités */
      news_title: "Actualités & analyses", news_lead: "L'actualité de la mobilité à Casablanca et Rabat : marché, opérateurs et tendances.",
      news_all: "Tout", news_read: "Lire l'article",
      cat_market: "Analyse de marché", cat_company: "Entreprises", cat_sector: "Secteur", cat_export: "Export",
      /* classements */
      rank_title: "Classements & palmarès", rank_lead: "Les entreprises classées selon des critères clés.",
      rank_size: "Plus gros effectifs", rank_new: "Les plus récentes", rank_capital: "Capital social le plus élevé",
      rank_ca: "Chiffre d'affaires estimé", rank_rank: "Rang", rank_value: "Valeur",
      /* ajouter */
      add_title: "Référencer mon entreprise", add_lead: "Ajoutez votre société à l'annuaire. Les mêmes informations que celles affichées sur chaque fiche.",
      add_g_identity: "Identité de l'entreprise", add_g_activity: "Activité", add_g_size: "Taille & finances",
      add_g_leaders: "Dirigeant principal", add_g_contact: "Coordonnées & contact", add_g_estab: "Adresse du siège",
      add_submit: "Soumettre pour vérification", add_note: "Les informations légales sont vérifiées auprès du registre avant publication.",
      add_optional: "facultatif", add_contact_email: "E-mail de contact", add_contact_phone: "Téléphone", add_website: "Site web",
      add_dir_name: "Nom du dirigeant", add_dir_role: "Fonction", add_quartier: "Quartier / Zone", add_city: "Ville", add_choose: "Choisir...",
      add_ok: "Merci. Votre demande de référencement a été enregistrée pour vérification.",
      /* connexion */
      log_title: "Se connecter", log_sub: "Accédez à votre espace Directo Maroc.",
      log_email: "Adresse e-mail", log_pass: "Mot de passe", log_btn: "Se connecter",
      log_or: "ou", log_signup: "Créer un compte", log_have: "Déjà inscrit ?",
      reg_title: "Créer un compte", reg_sub: "Suivez des entreprises, revendiquez votre fiche, recevez les actualités.",
      reg_name: "Nom complet", reg_type: "Vous êtes", reg_type_buyer: "Acheteur / sourcing",
      reg_type_owner: "Dirigeant d'entreprise", reg_type_other: "Autre", reg_btn: "Créer mon compte",
      log_demo: "Vos identifiants ne sont transmis à aucun serveur.",
      sess_logout: "Se déconnecter", sess_hi: "Bonjour",
      claim_btn: "Revendiquer cette fiche", claim_owner: "Vous gérez cette fiche",
      claim_pending: "Revendication en cours de vérification",
      claim_title: "Revendiquer cette fiche",
      claim_intro: "Confirmez que vous représentez cette entreprise. Après vérification, vous pourrez compléter les informations non légales (contact, site, description). Les faits légaux du registre restent verrouillés.",
      claim_role: "Votre fonction dans l'entreprise", claim_email: "E-mail professionnel",
      claim_confirm: "Je certifie être habilité à représenter cette entreprise.",
      claim_submit: "Envoyer la demande", claim_cancel: "Annuler",
      claim_need_login: "Connectez-vous pour revendiquer cette fiche.",
      claim_ok: "Demande envoyée. Elle sera vérifiée avant validation.",
      claim_sim: "Simuler la vérification",
      owner_edit: "Compléter mes informations", owner_save: "Enregistrer",
      owner_saved: "Informations enregistrées, visibles ci-dessous sur votre fiche.",
      own_desc: "Description de l'entreprise", own_email: "E-mail de contact", own_phone: "Téléphone", own_website: "Site web",
      claim_added: "Informations complétées par l'entreprise", claim_verified_badge: "Fiche revendiquée"
    },
    en: {
      nav_home: "Home", nav_directory: "Directory", nav_news: "News",
      nav_rankings: "Rankings", nav_add: "Add my company", nav_login: "Sign in",
      nav_dir_all: "All companies", nav_dir_sector: "By sector",
      nav_dir_city: "By city", nav_dir_form: "By legal form",
      verify: "to verify", na: "Not available",
      foot_desc: "The free, bilingual directory of companies in Morocco. Based in Rabat.",
      foot_explore: "Explore", foot_pilot: "Coverage", foot_legal: "Framework",
      foot_disclaimer: "Data compiled from public sources (professional directories). Official fields (ICE, RC, IF, capital, directors, headcount, revenue, establishments, status) are provided for information and should be verified with OMPIC. Map positions are approximate at district level.",
      foot_rights: "Directo Maroc, Rabat.",
      foot_method: "Method & sources", foot_sector: "Mobility", foot_city: "Casablanca & Rabat",
      hero_eyebrow: "Mobility &middot; Casablanca & Rabat",
      hero_title: 'Discover and dig into <span class="accent">companies in Morocco</span>',
      hero_sub: "A free, bilingual directory built from public records. Name, ICE, legal form, activity, address and status, in seconds.",
      search_ph: "company, ICE number, director, keyword...",
      search_btn: "Search", no_results: "No company matches.",
      view_sheet: "View profile", view_full: "View full profile",
      stat_companies: "listed companies", stat_employees: "employees counted", stat_sectors: "business sectors", stat_langs: "languages available", stat_sector: "sector: textile & leather",
      stat_city: "city: Casablanca", stat_free: "unlimited lookups",
      fields_kicker: "What every profile contains",
      fields_title: "A company's official facts, gathered and readable",
      fields_lead: "Legal identity, activity, directors, headcount and establishments: the essentials of a company, on a single page.",
      f1_k: "Legal identity", f1_d: "Company name, legal form and ICE.",
      f2_k: "Identifiers", f2_d: "RC, tax ID, professional tax, CNSS.",
      f3_k: "Activity", f3_d: "Declared activity and NMA 2010 code.",
      f4_k: "Size & finances", f4_d: "Headcount, revenue band, share capital.",
      f5_k: "Directors", f5_d: "Legal representatives and their roles.",
      f6_k: "Establishments", f6_d: "Head office and sites, placed on the map.",
      map_kicker: "Map", map_title: "Mobility in Casablanca and Rabat, on the map",
      map_lead: "Zoom, pan and click a point to open a company's profile.",
      map_search_ph: "Filter the list...", map_count: "companies shown",
      sheet_note: "Information compiled from public sources and the trade register. Verify official identifiers with OMPIC before any contractual use.",
      back_dir: "Back to directory",
      sec_legal: "Legal information", sec_activity: "Activity", sec_size: "Size & finances",
      sec_leaders: "Directors", sec_estab: "Establishments", sec_map: "Location",
      lbl_name: "Legal name", lbl_ice: "ICE", lbl_rc: "RC number",
      lbl_if: "Tax ID (IF)", lbl_tp: "Professional tax (TP)", lbl_cnss: "CNSS number",
      lbl_lei: "LEI number", lbl_form: "Legal form", lbl_capital: "Share capital",
      lbl_created: "Incorporation date", lbl_tva: "VAT status", lbl_close: "Financial year-end",
      lbl_activity_main: "Main declared activity", lbl_nma: "NMA activity code",
      lbl_domain: "Activity domain", lbl_exercise: "Forms of exercise", lbl_convention: "Collective agreement",
      lbl_effectif: "Headcount", lbl_size: "Size class", lbl_ca: "Revenue",
      lbl_status: "Status", lbl_address: "Address", lbl_region: "Region",
      estab_seat: "Head office", estab_active: "Active", estab_closed: "Closed",
      estab_created: "Created", estab_closedon: "Closed on", estab_count: "Establishments",
      salaries: "employees", ice_help: "9 digits identify the entity, 6 the establishment.",
      dir_title: "Company directory", dir_lead: "Mobility companies listed in Casablanca and Rabat.",
      dir_sortby: "Sort by", dir_filter: "Filter", dir_search_ph: "Search a company...",
      sort_alpha: "Alphabetical", sort_sector: "Sector", sort_created: "Incorporation date",
      sort_city: "Location", sort_size: "Company size", sort_ca: "Revenue",
      sort_capital: "Share capital", sort_form: "Company status",
      filter_all: "All", filter_sector: "Sector", filter_city: "Location", filter_form: "Status", filter_size: "Company size",
      dir_showing: "companies", dir_reset: "Reset", group_other: "Other", load_more: "Show more",
      col_company: "Company", col_sector: "Sector", col_city: "Location", col_form: "Status", col_created: "Created", col_size: "Headcount",
      news_title: "News & analysis", news_lead: "Mobility news in Casablanca and Rabat: market, operators and trends.",
      news_all: "All", news_read: "Read article",
      cat_market: "Market analysis", cat_company: "Companies", cat_sector: "Sector", cat_export: "Export",
      rank_title: "Rankings & leaderboards", rank_lead: "Companies ranked by key criteria.",
      rank_size: "Largest headcount", rank_new: "Newest companies", rank_capital: "Highest share capital",
      rank_ca: "Estimated revenue", rank_rank: "Rank", rank_value: "Value",
      add_title: "List my company", add_lead: "Add your company to the directory. The same information shown on every profile.",
      add_g_identity: "Company identity", add_g_activity: "Activity", add_g_size: "Size & finances",
      add_g_leaders: "Main director", add_g_contact: "Contact details", add_g_estab: "Head office address",
      add_submit: "Submit for verification", add_note: "Legal information is verified against the registry before publishing.",
      add_optional: "optional", add_contact_email: "Contact e-mail", add_contact_phone: "Phone", add_website: "Website",
      add_dir_name: "Director name", add_dir_role: "Role", add_quartier: "District / Zone", add_city: "City", add_choose: "Choose...",
      add_ok: "Thank you. Your listing request has been recorded for verification.",
      log_title: "Sign in", log_sub: "Access your Directo Maroc space.",
      log_email: "E-mail address", log_pass: "Password", log_btn: "Sign in",
      log_or: "or", log_signup: "Create an account", log_have: "Already registered?",
      reg_title: "Create an account", reg_sub: "Follow companies, claim your profile, get the news.",
      reg_name: "Full name", reg_type: "You are", reg_type_buyer: "Buyer / sourcing",
      reg_type_owner: "Company director", reg_type_other: "Other", reg_btn: "Create my account",
      log_demo: "Your credentials are not sent to any server.",
      sess_logout: "Sign out", sess_hi: "Hi",
      claim_btn: "Claim this profile", claim_owner: "You manage this profile",
      claim_pending: "Claim under verification",
      claim_title: "Claim this profile",
      claim_intro: "Confirm you represent this company. Once verified, you can complete the non-legal information (contact, website, description). The registry's legal facts stay locked.",
      claim_role: "Your role in the company", claim_email: "Professional e-mail",
      claim_confirm: "I certify I am authorised to represent this company.",
      claim_submit: "Submit request", claim_cancel: "Cancel",
      claim_need_login: "Sign in to claim this profile.",
      claim_ok: "Request submitted. It will be verified before approval.",
      claim_sim: "Simulate verification",
      owner_edit: "Complete my information", owner_save: "Save",
      owner_saved: "Information saved, shown below on your profile.",
      own_desc: "Company description", own_email: "Contact e-mail", own_phone: "Phone", own_website: "Website",
      claim_added: "Information provided by the company", claim_verified_badge: "Claimed profile"
    },
    ar: {
      nav_home: "الرئيسية", nav_directory: "دليل الشركات", nav_news: "الأخبار",
      nav_rankings: "الترتيب", nav_add: "زيد شركتك", nav_login: "دخل",
      nav_dir_all: "گاع الشركات", nav_dir_sector: "حسب القطاع",
      nav_dir_city: "حسب الموقع", nav_dir_form: "حسب الشكل القانوني",
      verify: "خاصو التأكيد", na: "ماكاينش",
      foot_desc: "دليل الشركات فالمغرب، مجاني وبأكثر من لغة. مقرو فالرباط.",
      foot_explore: "تصفّح", foot_pilot: "التغطية", foot_legal: "الإطار",
      foot_disclaimer: "المعلومات مجمّعة من مصادر عمومية (أدلة مهنية). الحقول الرسمية (ICE، RC، IF، الرأسمال، المسيّرون، المستخدمون، رقم المعاملات، الفروع، الحالة) مقدّمة للاستئناس وخاصها التأكد عند OMPIC. مواقع الخريطة تقريبية على مستوى الحي.",
      foot_rights: "ديريكتو المغرب، الرباط.",
      foot_method: "المنهجية والمصادر", foot_sector: "التنقل", foot_city: "الدار البيضاء والرباط",
      hero_eyebrow: "التنقل &middot; الدار البيضاء والرباط",
      hero_title: 'اكتشف وتعمّق فـ<span class="accent">الشركات فالمغرب</span>',
      hero_sub: "دليل مجاني وبأكثر من لغة مبني على المعطيات العمومية. الاسم، ICE، الشكل القانوني، النشاط، العنوان والحالة، فثواني.",
      search_ph: "شركة، رقم ICE، مسيّر، كلمة...",
      search_btn: "قلّب", no_results: "ماكاين حتى شركة.",
      view_sheet: "شوف البطاقة", view_full: "شوف البطاقة الكاملة",
      stat_companies: "شركة مسجّلة", stat_employees: "مستخدم محصى", stat_sectors: "قطاع نشاط", stat_langs: "لغات متاحة",
      stat_sector: "القطاع: النسيج والجلد", stat_city: "المدينة: الدار البيضاء", stat_free: "استشارة غير محدودة",
      fields_kicker: "شنو كاين فكل بطاقة",
      fields_title: "الحقائق الرسمية ديال الشركة، مجموعة وواضحة",
      fields_lead: "الهوية القانونية، النشاط، المسيّرون، المستخدمون والفروع: جوهر الشركة فصفحة وحدة.",
      f1_k: "الهوية القانونية", f1_d: "الاسم، الشكل القانوني وICE ديال الشركة.",
      f2_k: "المعرّفات", f2_d: "RC، المعرّف الجبائي، الضريبة المهنية، CNSS.",
      f3_k: "النشاط", f3_d: "النشاط المصرّح به ورمز NMA 2010.",
      f4_k: "الحجم والمالية", f4_d: "عدد المستخدمين، رقم المعاملات، الرأسمال.",
      f5_k: "المسيّرون", f5_d: "الممثلون القانونيون ووظائفهم.",
      f6_k: "الفروع", f6_d: "المقر والفروع، على الخريطة.",
      map_kicker: "الخريطة", map_title: "التنقل فالدار البيضاء والرباط على الخريطة",
      map_lead: "كبّر، تحرّك ودوس على نقطة باش تحل بطاقة الشركة.",
      map_search_ph: "صفّي اللائحة...", map_count: "شركة مبيّنة",
      sheet_note: "معلومات مجمّعة من مصادر عمومية ومن السجل التجاري. تأكد من المعرّفات الرسمية عند OMPIC قبل أي استعمال رسمي.",
      back_dir: "رجوع للدليل",
      sec_legal: "معلومات قانونية", sec_activity: "النشاط", sec_size: "الحجم والمالية",
      sec_leaders: "المسيّرون", sec_estab: "الفروع", sec_map: "الموقع",
      lbl_name: "التسمية القانونية", lbl_ice: "ICE", lbl_rc: "رقم RC",
      lbl_if: "المعرّف الجبائي (IF)", lbl_tp: "الضريبة المهنية (TP)", lbl_cnss: "رقم CNSS",
      lbl_lei: "رقم LEI", lbl_form: "الشكل القانوني", lbl_capital: "الرأسمال",
      lbl_created: "تاريخ الإنشاء", lbl_tva: "نظام TVA", lbl_close: "ختم السنة المحاسبية",
      lbl_activity_main: "النشاط الرئيسي المصرّح به", lbl_nma: "رمز نشاط NMA",
      lbl_domain: "مجال النشاط", lbl_exercise: "أشكال الممارسة", lbl_convention: "الاتفاقية الجماعية",
      lbl_effectif: "عدد المستخدمين", lbl_size: "فئة الحجم", lbl_ca: "رقم المعاملات",
      lbl_status: "الحالة", lbl_address: "العنوان", lbl_region: "الجهة",
      estab_seat: "المقر الاجتماعي", estab_active: "نشيطة", estab_closed: "مسدودة",
      estab_created: "الإنشاء", estab_closedon: "الإغلاق", estab_count: "الفروع",
      salaries: "مستخدم", ice_help: "9 أرقام كيعرّفو الشركة، و6 كيعرّفو الفرع.",
      dir_title: "دليل الشركات", dir_lead: "شركات التنقل المسجّلة فالدار البيضاء والرباط.",
      dir_sortby: "رتّب حسب", dir_filter: "صفّي", dir_search_ph: "قلّب على شركة...",
      sort_alpha: "أبجدياً", sort_sector: "القطاع", sort_created: "تاريخ الإنشاء",
      sort_city: "الموقع", sort_size: "حجم الشركة", sort_ca: "رقم المعاملات",
      sort_capital: "الرأسمال", sort_form: "حالة الشركة",
      filter_all: "الكل", filter_sector: "القطاع", filter_city: "الموقع", filter_form: "الحالة", filter_size: "حجم الشركة",
      dir_showing: "شركة", dir_reset: "إعادة", group_other: "أخرى", load_more: "بيّن أكثر",
      col_company: "الشركة", col_sector: "القطاع", col_city: "الموقع", col_form: "الحالة", col_created: "الإنشاء", col_size: "المستخدمون",
      news_title: "الأخبار والتحليلات", news_lead: "أخبار التنقل فالدار البيضاء والرباط: السوق، المشغّلين والاتجاهات.",
      news_all: "الكل", news_read: "قرا المقال",
      cat_market: "تحليل السوق", cat_company: "شركات", cat_sector: "القطاع", cat_export: "التصدير",
      rank_title: "الترتيب والتصنيفات", rank_lead: "الشركات مرتّبة حسب معايير أساسية.",
      rank_size: "أكبر عدد مستخدمين", rank_new: "أحدث الشركات", rank_capital: "أعلى رأسمال",
      rank_ca: "رقم المعاملات المقدّر", rank_rank: "الرتبة", rank_value: "القيمة",
      add_title: "سجّل شركتك", add_lead: "زيد شركتك للدليل. نفس المعلومات اللي كتبان فكل بطاقة.",
      add_g_identity: "هوية الشركة", add_g_activity: "النشاط", add_g_size: "الحجم والمالية",
      add_g_leaders: "المسيّر الرئيسي", add_g_contact: "معلومات الاتصال", add_g_estab: "عنوان المقر",
      add_submit: "أرسل للتحقق", add_note: "المعلومات القانونية كتّحقّق قبل النشر.",
      add_optional: "اختياري", add_contact_email: "البريد الإلكتروني", add_contact_phone: "الهاتف", add_website: "الموقع الإلكتروني",
      add_dir_name: "اسم المسيّر", add_dir_role: "الوظيفة", add_quartier: "الحي / المنطقة", add_city: "المدينة", add_choose: "اختر...",
      add_ok: "شكراً. طلب التسجيل ديالك تسجّل وغادي يتحقّق منو.",
      log_title: "دخل لحسابك", log_sub: "دخل لفضاء Directo Maroc ديالك.",
      log_email: "البريد الإلكتروني", log_pass: "كلمة السر", log_btn: "دخل",
      log_or: "أو", log_signup: "إنشاء حساب", log_have: "عندك حساب؟",
      reg_title: "إنشاء حساب", reg_sub: "تبّع الشركات، طالب ببطاقتك، توصل بالأخبار.",
      reg_name: "الاسم الكامل", reg_type: "نتا", reg_type_buyer: "مشتري / تزويد",
      reg_type_owner: "مسيّر شركة", reg_type_other: "آخر", reg_btn: "أنشئ حسابي",
      log_demo: "المعرّفات ديالك ماكيتصيفطو لحتى سيرفور.",
      sess_logout: "خروج", sess_hi: "أهلا",
      claim_btn: "طالب بهاد البطاقة", claim_owner: "نتا كتسيّر هاد البطاقة",
      claim_pending: "الطلب فطور التحقق", claim_title: "طالب بهاد البطاقة",
      claim_intro: "أكّد بلي كتمثّل هاد الشركة. من بعد التحقق، تقدر تكمّل المعلومات غير القانونية (الاتصال، الموقع، الوصف). الحقائق القانونية كتبقى مقفولة.",
      claim_role: "وظيفتك فالشركة", claim_email: "بريد مهني",
      claim_confirm: "كنأكّد بلي عندي الحق نمثّل هاد الشركة.",
      claim_submit: "صيفط الطلب", claim_cancel: "لغِ",
      claim_need_login: "دخل باش تطالب بهاد البطاقة.",
      claim_ok: "الطلب تصيفط. غادي يتحقّق قبل المصادقة.", claim_sim: "محاكاة التحقق",
      owner_edit: "كمّل معلوماتي", owner_save: "سجّل",
      owner_saved: "المعلومات تسجّلات، كتبان تحت فبطاقتك.",
      own_desc: "وصف الشركة", own_email: "بريد الاتصال", own_phone: "الهاتف", own_website: "الموقع الإلكتروني",
      claim_added: "معلومات زادتها الشركة", claim_verified_badge: "بطاقة مطالَب بها"
    }
  };

  var lang = (function () { try { return localStorage.getItem("dm_lang") || "fr"; } catch (e) { return "fr"; } })();
  var listeners = [];
  function t(k) { return (I18N[lang] && I18N[lang][k]) != null ? I18N[lang][k] : k; }
  function setLang(l) { lang = l; try { localStorage.setItem("dm_lang", l); } catch (e) {} applyLang(); listeners.forEach(function (f) { f(l); }); }
  function onLang(f) { listeners.push(f); }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-lang") === lang); });
  }

  /* -----------------------------  Helpers  ----------------------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (m) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]; }); }
  function fmtMAD(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " MAD"; }
  function company(id) { for (var i = 0; i < companies.length; i++) if (companies[i].id === +id) return companies[i]; return null; }
  function yearOf(c) { var p = (c.created || "").split("/"); return parseInt(p[2], 10) || 0; }

  /* Session & revendication (démonstration, stockage local) */
  function lsGet(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function getUser() { return lsGet("dm_user", null); }
  function setUser(u) { lsSet("dm_user", u); }
  function logout() { try { localStorage.removeItem("dm_user"); } catch (e) {} }
  function getClaim(id) { return lsGet("dm_claims", {})[id] || null; }
  function setClaim(id, obj) { var c = lsGet("dm_claims", {}); if (obj) c[id] = obj; else delete c[id]; lsSet("dm_claims", c); }
  function getOverride(id) { return lsGet("dm_overrides", {})[id] || null; }
  function setOverride(id, obj) { var o = lsGet("dm_overrides", {}); o[id] = obj; lsSet("dm_overrides", o); }

  var ICON = {
    search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    chevron: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    user: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>'
  };

  var LOGO = '<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">' +
    '<rect x="1.5" y="1.5" width="37" height="37" rx="10" stroke="#141414" stroke-width="1.6"/>' +
    '<path d="M12 27V13h6.2c4.2 0 7 2.8 7 7s-2.8 7-7 7H12Z" stroke="#141414" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<circle cx="27.5" cy="20" r="2.1" fill="#c1272d"/></svg>';

  /* -----------------------------  En-tête (menu)  ----------------------------- */
  function buildHeader() {
    var page = document.body.getAttribute("data-page") || "";
    var host = document.getElementById("site-header");
    if (!host) return;
    function link(href, key, name) {
      return '<a href="' + href + '" class="navlink' + (page === name ? " is-current" : "") + '" data-i18n="' + key + '">' + t(key) + "</a>";
    }
    function authHtml() {
      var u = getUser();
      if (!u) return '<a href="connexion.html" class="btn btn--ghost btn--sm">' + ICON.user + '<span data-i18n="nav_login">' + t("nav_login") + "</span></a>";
      var first = esc(String(u.name || u.email || "").split(" ")[0] || "Compte");
      return '<div class="navdrop nav__user">' +
        '<button class="btn btn--ghost btn--sm" type="button">' + ICON.user + "<span>" + first + "</span>" + ICON.chevron + "</button>" +
        '<div class="navdrop__menu navdrop__menu--right">' +
          '<a href="#" id="nav-logout" data-i18n="sess_logout">' + t("sess_logout") + "</a></div></div>";
    }
    host.className = "nav" + (page === "home" ? "" : " nav--static");
    host.innerHTML =
      '<div class="wrap nav__inner">' +
        '<a class="brand" href="index.html" aria-label="Directo Maroc">' + LOGO +
          '<span class="brand__name">Directo<b>Maroc</b></span></a>' +
        '<button class="nav__burger" id="nav-burger" aria-label="Menu">' + ICON.menu + '</button>' +
        '<nav class="nav__links" id="nav-links">' +
          link("index.html", "nav_home", "home") +
          '<div class="navdrop">' +
            '<a href="annuaire.html" class="navlink navlink--drop' + (page === "directory" ? " is-current" : "") + '">' +
              '<span data-i18n="nav_directory">' + t("nav_directory") + "</span>" + ICON.chevron + "</a>" +
            '<div class="navdrop__menu">' +
              '<a href="annuaire.html" data-i18n="nav_dir_all">' + t("nav_dir_all") + "</a>" +
              '<a href="annuaire.html?sort=sector" data-i18n="nav_dir_sector">' + t("nav_dir_sector") + "</a>" +
              '<a href="annuaire.html?sort=city" data-i18n="nav_dir_city">' + t("nav_dir_city") + "</a>" +
              '<a href="annuaire.html?sort=form" data-i18n="nav_dir_form">' + t("nav_dir_form") + "</a>" +
            "</div></div>" +
          link("actualites.html", "nav_news", "news") +
          link("classements.html", "nav_rankings", "rankings") +
        "</nav>" +
        '<div class="nav__actions">' +
          '<a href="ajouter.html" class="btn btn--primary btn--sm">' + ICON.plus + '<span data-i18n="nav_add">' + t("nav_add") + "</span></a>" +
          authHtml() +
          '<div class="lang" role="group" aria-label="Langue / Language">' +
            '<button data-lang="fr">FR</button><button data-lang="en">EN</button><button data-lang="ar">دارجة</button></div>' +
        "</div>" +
      "</div>";

    host.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
    var logoutBtn = document.getElementById("nav-logout");
    if (logoutBtn) logoutBtn.addEventListener("click", function (e) { e.preventDefault(); logout(); location.reload(); });
    var burger = document.getElementById("nav-burger");
    burger.addEventListener("click", function () { host.classList.toggle("nav--open"); });

    if (page === "home") {
      var sentinel = document.getElementById("top-sentinel");
      if (sentinel && "IntersectionObserver" in window) {
        new IntersectionObserver(function (e) { host.classList.toggle("is-visible", !e[0].isIntersecting); }, { threshold: 0 }).observe(sentinel);
      } else { host.classList.add("is-visible"); }
    } else {
      host.classList.add("is-visible");
    }
  }

  /* -----------------------------  Pied de page  ----------------------------- */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "footer";
    host.innerHTML =
      '<div class="wrap"><div class="footer__grid">' +
        '<div class="footer__brand"><a class="brand" href="index.html">' + LOGO +
          '<span class="brand__name">Directo<b>Maroc</b></span></a>' +
          '<p class="footer__desc" data-i18n="foot_desc">' + t("foot_desc") + "</p></div>" +
        '<div class="footer__col"><h4 data-i18n="foot_explore">' + t("foot_explore") + "</h4>" +
          '<a href="annuaire.html" data-i18n="nav_directory">' + t("nav_directory") + "</a>" +
          '<a href="actualites.html" data-i18n="nav_news">' + t("nav_news") + "</a>" +
          '<a href="classements.html" data-i18n="nav_rankings">' + t("nav_rankings") + "</a>" +
          '<a href="ajouter.html" data-i18n="nav_add">' + t("nav_add") + "</a></div>" +
        '<div class="footer__col"><h4 data-i18n="foot_pilot">' + t("foot_pilot") + "</h4>" +
          '<p data-i18n="foot_sector">' + t("foot_sector") + "</p>" +
          '<p data-i18n="foot_city">' + t("foot_city") + "</p>" +
          '<p data-i18n="foot_method">' + t("foot_method") + "</p></div>" +
      "</div>" +
      '<div class="footer__bottom"><p class="footer__disclaimer" data-i18n="foot_disclaimer">' + t("foot_disclaimer") + "</p>" +
        '<p data-i18n="foot_rights">' + t("foot_rights") + "</p></div></div>";
  }

  window.DM = {
    companies: companies, meta: meta, t: t, get lang() { return lang; }, setLang: setLang, onLang: onLang,
    applyLang: applyLang, company: company, esc: esc, fmtMAD: fmtMAD, yearOf: yearOf, ICON: ICON, LOGO: LOGO,
    getUser: getUser, setUser: setUser, logout: logout, rebuildHeader: buildHeader,
    getClaim: getClaim, setClaim: setClaim, getOverride: getOverride, setOverride: setOverride
  };

  document.addEventListener("DOMContentLoaded", function () {
    buildHeader();
    buildFooter();
    applyLang();
  });
})();
