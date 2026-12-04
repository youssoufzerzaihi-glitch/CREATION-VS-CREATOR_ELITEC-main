import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { event } from './data/event.js';

export const translations = {
  en: {
    language: 'Language',
    nav: { about: 'ABOUT', speaker: 'SPEAKER', jury: 'JURY', themes: 'THEMES', register: 'REGISTER', home: 'ELITEC home', menu: 'Main navigation', menuOpen: 'Open navigation', menuClose: 'Close navigation' },
    hero: { versus: 'VS', slogan: event.slogan, register: 'REGISTER NOW', scroll: 'SCROLL TO EXPLORE', countdown: 'Event countdown', days: 'DAYS', hours: 'HOURS', minutes: 'MINUTES', seconds: 'SECONDS', started: 'The event starts now. Let the ideas take the stage.' },
    about: { marker: 'THE IDEA', title: 'One challenge.\nTwo creators.\nOne question.', lead: 'What happens when human creativity faces artificial intelligence?', description: 'CREATOR VS CREATION brings human teams and AI face to face. Teams of 4 to 5 participants choose a theme and bring their ideas to life using their own creativity, skills, and teamwork with no AI tools allowed.\n\nThen, AI takes on the very same theme. Two creations, one challenge. Both results are revealed and compared to explore the strengths, limits, and possibilities of human and artificial creativity.', questionLabel: 'THE BIG QUESTION', question: 'Can AI replace human creativity?' },
    speaker: { marker: 'THE VOICE', featured: 'Featured speaker', featuredTag: 'FEATURED\nVOICE', spotlight: 'IN THE SPOTLIGHT', title: 'Full Professor, Faculty of Science and Technology, University of Jijel', talkLabel: 'THE TALK', talk: 'Human vs Machine', readBio: 'READ FULL BIO', bioHeading: 'Official Biography', closeBio: 'Close biography', bio: event.speaker.bio },
    jury: { marker: 'THE JUDGES', title: 'THE\nJURY.', description: 'Official competition jury.', role: 'COMPETITION JUDGE', photoAlt: '{name} competition judge' },
    themes: { marker: 'OFFICIAL THEMES', title: 'Human creativity\nvs AI.', description: 'Three official competition categories.', categories: ['Improvement', 'Problem Solving', 'Well-being'], categoryLabel: 'OFFICIAL CATEGORY', count: '03 OFFICIAL THEMES', concept: 'HUMAN CREATIVITY VS AI', eventName: 'CREATOR VS CREATION' },
    schedule: { date: '08 DEC 2026', marker: 'THE EVENT SCHEDULE', title: 'A day in\nthe making.', intro: 'From first arrivals to final results,\nhere’s how the day unfolds.', itemLabel: 'EVENT', footVenue: 'UNIVERSITY OF JIJEL, ALGERIA', items: [
      { title: 'CHECK-IN', description: 'Participant registration and attendance.' },
      { title: 'OPENING & WELCOME', description: 'Opening and welcome ceremony.' },
      { title: 'CONFERENCE SESSION', description: 'Conference session with featured speaker Mellite Adel.' },
      { title: 'CLOSING CEREMONY', description: 'Closing ceremony.' },
      { title: 'STAND ACTIVITIES', description: 'Explore the event stands and activities.' },
      { title: 'LUNCH BREAK', description: 'Lunch break.' },
      { title: 'COMPETITION', description: 'Teams take on the Human vs Machine challenge.' }
    ] },
    venue: { marker: 'THE MEETING POINT', meeting: 'ELITEC / JIJEL', title: 'WHERE IT\nHAPPENS', name: 'Central Library', city: 'RQ33+43F, Rue Rouikha Mokhtar, Jijel, Algeria', directions: 'GET DIRECTIONS', mapTitle: 'Map showing the Central Library, University of Jijel, RQ33+43F, Rue Rouikha Mokhtar, Jijel', mapLabel: 'CENTRAL LIBRARY / RQ33+43F, RUE ROUIKHA MOKHTAR, JIJEL' },
    registration: {
      eventInfo: 'Event information', eventDate: 'Tuesday, 08 December 2026', city: 'JIJEL', deadline: 'DEADLINE', deadlineValue: '06 December 2026', location: 'Central Library, University of Jijel, RQ33+43F, Rue Rouikha Mokhtar, Jijel, Algeria',
      progressLabel: 'Registration progress', stepType: 'Registration type', stepInfo: 'Your information', back: 'BACK', formStep: 'STEP 02',
      choiceLead: 'THE', choiceAccent: 'CHOICE.', choiceSubtitle: 'How will you enter the challenge?', chooseType: 'Choose registration type',
      solo: 'SOLO', individual: 'Individual registration', teamPath: 'AS A TEAM', teamRegistration: 'Team registration',
      formHeading: 'Your information', formIntro: 'Complete the required fields to register.',
      fullName: 'FULL NAME', email: 'EMAIL ADDRESS', phone: 'PHONE NUMBER', institution: 'UNIVERSITY / SCHOOL', field: 'FIELD OF STUDY', year: 'YEAR OF STUDY',
      namePlaceholder: 'Your full name', emailPlaceholder: 'you@example.com', phonePlaceholder: '+213 …', institutionPlaceholder: 'Your university or school', fieldPlaceholder: 'Your field of study', yearPlaceholder: 'e.g. 2nd year',
      individualHint: 'Our organizers will help individual participants find a team.', teamName: 'TEAM NAME', teamPlaceholder: 'Your team name', leader: 'TEAM LEADER', leaderName: 'Team leader’s full name', leaderEmail: 'leader@example.com',
      otherMembers: 'OTHER TEAM MEMBERS', teamRule: 'Team size is 4–5 participants total, including the leader.', total: 'TOTAL', member: 'MEMBER {number}', memberName: 'Member full name', memberEmail: 'member@example.com', remove: 'REMOVE MEMBER', add: '+ ADD MEMBER', maxReached: 'MAXIMUM TEAM SIZE REACHED',
      submit: 'SUBMIT REGISTRATION', submitting: 'SUBMITTING…', privacy: 'By registering, you agree to be contacted with event updates.',
      failed: 'We couldn’t confirm that your registration was saved. The registration service may not be connected yet. Please try again later.',
      confirmationLabel: 'CREATOR VS CREATION / CONFIRMATION', confirmationHeading: 'YOU’RE REGISTERED.', confirmationReceived: 'Your registration has been successfully received.', individualConfirmation: 'Our team will help you find your teammates. Stay tuned for updates.', teamConfirmation: 'Your team registration has been received. We look forward to seeing your creation.', home: 'RETURN TO HOMEPAGE'
    },
    validation: { fullName: 'Enter the participant’s full name.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number.', field: 'Enter your field of study.', year: 'Enter your year of study.', institution: 'Enter your university or school.', category: 'Choose a category.', teamName: 'Enter a team name.', teamSize: 'A team must have 4–5 participants, including the leader.' },
    footer: { statement: 'Ideas deserve\na stage.', find: 'FIND US', instagram: 'ELITEC on Instagram', linkedin: 'ELITEC on LinkedIn', copyright: '© 2026 ELITEC · ELITE ENGINEERS CLUB', back: 'BACK TO TOP ↑', made: 'MADE FOR MAKERS', contact: 'Contact details coming soon' }
  },
  fr: {
    language: 'Langue',
    nav: { about: 'À PROPOS', speaker: 'INTERVENANT', jury: 'JURY', themes: 'THÈMES', register: 'INSCRIPTION', home: 'Accueil ELITEC', menu: 'Navigation principale', menuOpen: 'Ouvrir la navigation', menuClose: 'Fermer la navigation' },
    hero: { versus: 'VS', slogan: 'Trois thèmes. Deux créateurs. Un avenir. Qui le façonnera ?', register: 'S’INSCRIRE', scroll: 'DÉCOUVRIR', countdown: 'Compte à rebours de l’événement', days: 'JOURS', hours: 'HEURES', minutes: 'MINUTES', seconds: 'SECONDES', started: 'L’événement commence maintenant. Place aux idées.' },
    about: { marker: 'LE CONCEPT', title: 'Un défi.\nDeux créateurs.\nUne question.', lead: 'Que se passe-t-il lorsque la créativité humaine rencontre l’intelligence artificielle ?', description: 'CREATOR VS CREATION met face à face des équipes humaines et l’IA. Les équipes de 4 à 5 participants choisissent un thème et donnent vie à leurs idées grâce à leur créativité, leurs compétences et leur esprit d’équipe sans aucun outil d’IA.\n\nEnsuite, l’IA relève le défi sur le même thème. Deux créations, un défi. Les deux résultats sont dévoilés et comparés afin d’explorer les forces, les limites et les possibilités de la créativité humaine et artificielle.', questionLabel: 'LA GRANDE QUESTION', question: 'L’IA peut-elle remplacer la créativité humaine ?' },
    speaker: { marker: 'L’INTERVENANT', featured: 'Intervenant principal', featuredTag: 'INVITÉ\nD’HONNEUR', spotlight: 'À LA UNE', title: 'Professeur, Faculté des sciences et de la technologie, Université de Jijel', talkLabel: 'CONFÉRENCE', talk: 'Humain vs machine', readBio: 'LIRE LA BIOGRAPHIE', bioHeading: 'Biographie officielle', closeBio: 'Fermer la biographie', bio: 'Le professeur Adel Mellit a obtenu ses diplômes de master et de doctorat en électronique à l’Université des sciences et de la technologie Houari Boumediene (USTHB), à Alger, respectivement en 2002 et 2006. Depuis 2013, il est professeur à la Faculté des sciences et de la technologie de l’Université de Jijel, en Algérie, et membre senior de l’ICTP, à Trieste, en Italie. Depuis plus de 20 ans, ses travaux de recherche portent sur l’énergie solaire, notamment sur l’application des techniques d’intelligence artificielle au contrôle, au diagnostic, à la surveillance et à l’optimisation des systèmes photovoltaïques. Le professeur Mellit a signé ou cosigné plus de 200 articles dans des revues internationales à comité de lecture et des actes de conférences, principalement consacrés aux systèmes photovoltaïques. Il a également contribué à plusieurs chapitres d’ouvrages et publié trois livres. Il est l’éditeur de l’ouvrage Handbook of Artificial Intelligence Techniques in Photovoltaic Systems: Modeling, Control, Optimization, Forecasting and Fault Diagnosis, Academic Press, 2022. Il a dirigé le Laboratoire des énergies renouvelables de l’Université de Jijel pendant dix ans. Il siège actuellement au comité éditorial de la revue Renewable Energy (Elsevier Ltd.), est éditeur associé de la revue Energy (Elsevier Ltd.) et éditeur de l’IEEE Journal of Photovoltaics.' },
    jury: { marker: 'LE JURY', title: 'LE\nJURY.', description: 'Jury officiel du concours.', role: 'MEMBRE DU JURY', photoAlt: '{name} membre du jury' },
    themes: { marker: 'THÈMES OFFICIELS', title: 'Créativité humaine\nvs IA.', description: 'Trois catégories officielles du concours.', categories: ['Amélioration', 'Résolution de problèmes', 'Bien-être'], categoryLabel: 'CATÉGORIE OFFICIELLE', count: '03 THÈMES OFFICIELS', concept: 'CRÉATIVITÉ HUMAINE VS IA', eventName: 'CREATOR VS CREATION' },
    schedule: { date: '08 DÉC. 2026', marker: 'PROGRAMME DE L’ÉVÉNEMENT', title: 'Une journée\nen création.', intro: 'De l’accueil aux résultats finaux,\nvoici le déroulement de la journée.', itemLabel: 'ÉVÉNEMENT', footVenue: 'UNIVERSITÉ DE JIJEL, ALGÉRIE', items: [
      { title: 'ACCUEIL', description: 'Inscription et accueil des participants.' },
      { title: 'OUVERTURE & BIENVENUE', description: 'Cérémonie d’ouverture et mot de bienvenue.' },
      { title: 'CONFÉRENCE', description: 'Conférence avec l’intervenant Mellite Adel.' },
      { title: 'CLÔTURE', description: 'Cérémonie de clôture.' },
      { title: 'ACTIVITÉS DES STANDS', description: 'Découvrez les stands et les activités de l’événement.' },
      { title: 'PAUSE DÉJEUNER', description: 'Pause déjeuner.' },
      { title: 'CONCOURS', description: 'Les équipes relèvent le défi Humain vs Machine.' }
    ] },
    venue: { marker: 'LE LIEU DE RENCONTRE', meeting: 'ELITEC / JIJEL', title: 'LE LIEU\nDU DÉFI', name: 'Bibliothèque centrale', city: 'RQ33+43F, Rue Rouikha Mokhtar, Jijel, Algérie', directions: 'ITINÉRAIRE', mapTitle: 'Carte de la Bibliothèque centrale de l’Université de Jijel', mapLabel: 'BIBLIOTHÈQUE CENTRALE / UNIVERSITÉ DE JIJEL' },
    registration: {
      eventInfo: 'Informations sur l’événement', eventDate: 'Mardi 8 décembre 2026', city: 'JIJEL', deadline: 'DATE LIMITE', deadlineValue: '6 décembre 2026', location: 'Bibliothèque centrale, Université de Jijel, RQ33+43F, Rue Rouikha Mokhtar, Jijel, Algérie',
      progressLabel: 'Progression de l’inscription', stepType: 'Type d’inscription', stepInfo: 'Vos informations', back: 'RETOUR', formStep: 'ÉTAPE 02',
      choiceLead: 'LE', choiceAccent: 'CHOIX.', choiceSubtitle: 'Comment souhaitez-vous relever le défi ?', chooseType: 'Choisir le type d’inscription',
      solo: 'EN SOLO', individual: 'Inscription individuelle', teamPath: 'EN ÉQUIPE', teamRegistration: 'Inscription en équipe',
      formHeading: 'Vos informations', formIntro: 'Remplissez les champs requis pour vous inscrire.',
      fullName: 'NOM COMPLET', email: 'ADRESSE E-MAIL', phone: 'TÉLÉPHONE', institution: 'UNIVERSITÉ / ÉTABLISSEMENT', field: 'DOMAINE D’ÉTUDES', year: 'ANNÉE D’ÉTUDES',
      namePlaceholder: 'Votre nom complet', emailPlaceholder: 'vous@exemple.com', phonePlaceholder: '+213 …', institutionPlaceholder: 'Votre université ou établissement', fieldPlaceholder: 'Votre domaine d’études', yearPlaceholder: 'ex. 2e année',
      individualHint: 'Notre équipe organisatrice vous aidera à trouver une équipe.', teamName: 'NOM DE L’ÉQUIPE', teamPlaceholder: 'Nom de votre équipe', leader: 'RESPONSABLE DE L’ÉQUIPE', leaderName: 'Nom complet du responsable', leaderEmail: 'responsable@exemple.com',
      otherMembers: 'AUTRES MEMBRES', teamRule: 'Une équipe compte 4 à 5 personnes au total, responsable compris.', total: 'AU TOTAL', member: 'MEMBRE {number}', memberName: 'Nom complet du membre', memberEmail: 'membre@exemple.com', remove: 'RETIRER', add: '+ AJOUTER UN MEMBRE', maxReached: 'TAILLE MAXIMALE ATTEINTE',
      submit: 'ENVOYER L’INSCRIPTION', submitting: 'ENVOI EN COURS…', privacy: 'En vous inscrivant, vous acceptez de recevoir des nouvelles de l’événement.',
      failed: 'Nous n’avons pas pu confirmer l’enregistrement de votre inscription. Le service d’inscription n’est peut-être pas encore connecté. Veuillez réessayer plus tard.',
      confirmationLabel: 'CREATOR VS CREATION / CONFIRMATION', confirmationHeading: 'INSCRIPTION REÇUE.', confirmationReceived: 'Votre inscription a bien été reçue.', individualConfirmation: 'Notre équipe vous aidera à trouver vos coéquipiers. Restez à l’écoute.', teamConfirmation: 'L’inscription de votre équipe a bien été reçue. Nous avons hâte de découvrir votre création.', home: 'RETOUR À L’ACCUEIL'
    },
    validation: { fullName: 'Saisissez le nom complet du participant.', email: 'Saisissez une adresse e-mail valide.', phone: 'Saisissez un numéro de téléphone valide.', field: 'Saisissez votre domaine d’études.', year: 'Saisissez votre année d’études.', institution: 'Saisissez le nom de votre université ou établissement.', category: 'Choisissez une catégorie.', teamName: 'Saisissez le nom de votre équipe.', teamSize: 'Une équipe doit compter 4 à 5 personnes, responsable compris.' },
    footer: { statement: 'Les idées méritent\nune scène.', find: 'RETROUVEZ-NOUS', instagram: 'ELITEC sur Instagram', linkedin: 'ELITEC sur LinkedIn', copyright: '© 2026 ELITEC · ELITE ENGINEERS CLUB', back: 'HAUT DE PAGE ↑', made: 'FAIT POUR LES CRÉATEURS', contact: 'Coordonnées à venir' }
  },
  ar: {
    language: 'اللغة',
    nav: { about: 'عن الفعالية', speaker: 'المتحدث', jury: 'لجنة التحكيم', themes: 'المحاور', register: 'التسجيل', home: 'الرئيسية ELITEC', menu: 'قائمة التنقل الرئيسية', menuOpen: 'فتح قائمة التنقل', menuClose: 'إغلاق قائمة التنقل' },
    hero: { versus: 'ضد', slogan: 'ثلاثة محاور. مبدعان. مستقبل واحد. من سيصنعه؟', register: 'سجّل الآن', scroll: 'اكتشف المزيد', countdown: 'العد التنازلي للفعالية', days: 'أيام', hours: 'ساعات', minutes: 'دقائق', seconds: 'ثوانٍ', started: 'تبدأ الفعالية الآن. حان وقت الأفكار.' },
    about: { marker: 'الفكرة', title: 'تحدٍ واحد.\nمبدعان.\nسؤال واحد.', lead: 'ماذا يحدث عندما يواجه الإبداع البشري الذكاء الاصطناعي؟', description: 'تجمع فعالية CREATOR VS CREATION فرقاً بشرية والذكاء الاصطناعي في مواجهة مباشرة. تختار الفرق المكوّنة من 4 إلى 5 مشاركين محوراً، ثم تجسّد أفكارها اعتماداً على إبداعها ومهاراتها وعملها الجماعي دون استخدام أي أدوات ذكاء اصطناعي.\n\nبعد ذلك، يتناول الذكاء الاصطناعي المحور نفسه. ابتكاران وتحدٍ واحد. تُعرض النتيجتان وتُقارنان لاستكشاف نقاط القوة والحدود والإمكانات في الإبداع البشري والاصطناعي.', questionLabel: 'السؤال الأهم', question: 'هل يستطيع الذكاء الاصطناعي أن يحل محل الإبداع البشري؟' },
    speaker: { marker: 'المتحدث', featured: 'المتحدث الرئيسي', featuredTag: 'ضيف\nمميز', spotlight: 'في دائرة الضوء', title: 'أستاذ التعليم العالي، كلية العلوم والتكنولوجيا، جامعة جيجل', talkLabel: 'المحاضرة', talk: 'الإنسان ضد الآلة', readBio: 'اقرأ السيرة الكاملة', bioHeading: 'السيرة الرسمية', closeBio: 'إغلاق السيرة', bio: 'حصل الأستاذ عادل مليل على شهادتي الماجستير والدكتوراه في الإلكترونيات من جامعة العلوم والتكنولوجيا هواري بومدين (USTHB) في الجزائر العاصمة، عامي 2002 و2006 على التوالي. ومنذ عام 2013، يشغل منصب أستاذ التعليم العالي بكلية العلوم والتكنولوجيا في جامعة جيجل بالجزائر، وهو عضو أقدم في المركز الدولي للفيزياء النظرية (ICTP) في ترييستي بإيطاليا. وعلى مدى أكثر من 20 عاماً، انخرط في أبحاث الطاقة الشمسية، ولا سيما تطبيق تقنيات الذكاء الاصطناعي في التحكم بالأنظمة الكهروضوئية وتشخيصها ومراقبتها وتحسين أدائها. ألّف الأستاذ مليل أو شارك في تأليف أكثر من 200 مقالة في مجلات دولية محكّمة وأعمال مؤتمرات، تركز أساساً على الأنظمة الكهروضوئية. كما ساهم في عدة فصول كتب وألّف ثلاثة كتب. وهو محرر كتاب Handbook of Artificial Intelligence Techniques in Photovoltaic Systems: Modeling, Control, Optimization, Forecasting and Fault Diagnosis، الصادر عن Academic Press عام 2022. وتولى إدارة مخبر الطاقات المتجددة بجامعة جيجل على مدى السنوات العشر الماضية. ويشغل حالياً عضوية هيئة تحرير مجلة Renewable Energy (Elsevier Ltd.)، ومحرر موضوعات في مجلة Energy (Elsevier Ltd.)، ومحرراً في مجلة IEEE Journal of Photovoltaics.' },
    jury: { marker: 'لجنة التحكيم', title: 'لجنة\nالتحكيم.', description: 'لجنة التحكيم الرسمية للمسابقة.', role: 'عضو لجنة التحكيم', photoAlt: '{name} عضو لجنة التحكيم' },
    themes: { marker: 'المحاور الرسمية', title: 'الإبداع البشري\nضد الذكاء الاصطناعي.', description: 'ثلاث فئات رسمية للمسابقة.', categories: ['التحسين', 'حل المشكلات', 'الرفاهية'], categoryLabel: 'فئة رسمية', count: '03 محاور رسمية', concept: 'الإبداع البشري ضد الذكاء الاصطناعي', eventName: 'CREATOR VS CREATION' },
    schedule: { date: '08 ديسمبر 2026', marker: 'برنامج الفعالية', title: 'يومٌ\nمن الإبداع.', intro: 'من استقبال المشاركين إلى إعلان النتائج،\nإليكم برنامج اليوم.', itemLabel: 'الفعالية', footVenue: 'جامعة جيجل، الجزائر', items: [
      { title: 'استقبال المشاركين', description: 'تسجيل المشاركين وتأكيد الحضور.' },
      { title: 'الافتتاح والترحيب', description: 'مراسم الافتتاح والترحيب بالحضور.' },
      { title: 'جلسة المحاضرة', description: 'محاضرة مع المتحدث الرئيسي مليت عادل.' },
      { title: 'مراسم الاختتام', description: 'مراسم اختتام الفعالية.' },
      { title: 'أنشطة الأجنحة', description: 'اكتشف أجنحة الفعالية وأنشطتها.' },
      { title: 'استراحة الغداء', description: 'استراحة الغداء.' },
      { title: 'المسابقة', description: 'تخوض الفرق تحدي الإنسان ضد الآلة.' }
    ] },
    venue: { marker: 'مكان اللقاء', meeting: 'ELITEC / جيجل', title: 'مكان\nالفعالية', name: 'المكتبة المركزية', city: 'RQ33+43F, Rue Rouikha Mokhtar، جيجل، الجزائر', directions: 'الاتجاهات', mapTitle: 'خريطة المكتبة المركزية في جامعة جيجل', mapLabel: 'المكتبة المركزية / جامعة جيجل' },
    registration: {
      eventInfo: 'معلومات الفعالية', eventDate: 'الثلاثاء، 8 ديسمبر 2026', city: 'جيجل', deadline: 'آخر أجل للتسجيل', deadlineValue: '6 ديسمبر 2026', location: 'المكتبة المركزية، جامعة جيجل، RQ33+43F, Rue Rouikha Mokhtar، جيجل، الجزائر',
      progressLabel: 'مراحل التسجيل', stepType: 'نوع التسجيل', stepInfo: 'معلوماتك', back: 'رجوع', formStep: 'الخطوة 02',
      choiceLead: '', choiceAccent: 'الاختيار.', choiceSubtitle: 'كيف ستخوض التحدي؟', chooseType: 'اختر نوع التسجيل',
      solo: 'بمفردي', individual: 'تسجيل فردي', teamPath: 'ضمن فريق', teamRegistration: 'تسجيل فريق',
      formHeading: 'معلوماتك', formIntro: 'أكمل الحقول المطلوبة للتسجيل.',
      fullName: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'رقم الهاتف', institution: 'الجامعة / المدرسة', field: 'التخصص الدراسي', year: 'السنة الدراسية',
      namePlaceholder: 'اسمك الكامل', emailPlaceholder: 'you@example.com', phonePlaceholder: '+213 …', institutionPlaceholder: 'جامعتك أو مدرستك', fieldPlaceholder: 'تخصصك الدراسي', yearPlaceholder: 'مثال: السنة الثانية',
      individualHint: 'سيساعدك المنظمون في العثور على فريق.', teamName: 'اسم الفريق', teamPlaceholder: 'اسم فريقك', leader: 'قائد الفريق', leaderName: 'الاسم الكامل لقائد الفريق', leaderEmail: 'leader@example.com',
      otherMembers: 'بقية أعضاء الفريق', teamRule: 'يتكوّن الفريق من 4 إلى 5 مشاركين إجمالاً، بمن فيهم القائد.', total: 'الإجمالي', member: 'العضو {number}', memberName: 'الاسم الكامل للعضو', memberEmail: 'member@example.com', remove: 'إزالة العضو', add: '+ إضافة عضو', maxReached: 'تم بلوغ الحد الأقصى للفريق',
      submit: 'إرسال التسجيل', submitting: 'جارٍ الإرسال…', privacy: 'بالتسجيل، توافق على تلقي تحديثات الفعالية.',
      failed: 'تعذّر تأكيد حفظ تسجيلك. قد لا تكون خدمة التسجيل متصلة بعد. يرجى المحاولة لاحقاً.',
      confirmationLabel: 'CREATOR VS CREATION / تأكيد التسجيل', confirmationHeading: 'تم تسجيلك.', confirmationReceived: 'تم استلام تسجيلك بنجاح.', individualConfirmation: 'سيساعدك فريقنا في العثور على زملائك. ترقّب التحديثات.', teamConfirmation: 'تم استلام تسجيل فريقك. نتطلع إلى مشاهدة ابتكاركم.', home: 'العودة إلى الصفحة الرئيسية'
    },
    validation: { fullName: 'أدخل الاسم الكامل للمشارك.', email: 'أدخل بريداً إلكترونياً صالحاً.', phone: 'أدخل رقم هاتف صالحاً.', field: 'أدخل تخصصك الدراسي.', year: 'أدخل سنتك الدراسية.', institution: 'أدخل اسم جامعتك أو مدرستك.', category: 'اختر فئة.', teamName: 'أدخل اسم الفريق.', teamSize: 'يجب أن يتكوّن الفريق من 4 إلى 5 مشاركين، بمن فيهم القائد.' },
    footer: { statement: 'الأفكار تستحق\nمنصةً لها.', find: 'تابعنا', instagram: 'ELITEC على Instagram', linkedin: 'ELITEC على LinkedIn', copyright: '© 2026 ELITEC · نادي النخبة للمهندسين', back: 'العودة إلى الأعلى ↑', made: 'صُنع للمبدعين', contact: 'تفاصيل التواصل قريباً' }
  }
};

const LanguageContext = createContext(null);
const getSavedLanguage = () => {
  try {
    const saved = localStorage.getItem('creator-vs-creation-language');
    return Object.hasOwn(translations, saved) ? saved : 'en';
  } catch { return 'en'; }
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getSavedLanguage);
  const setLanguage = useCallback((nextLanguage) => {
    if (!Object.hasOwn(translations, nextLanguage)) return;
    setLanguageState(nextLanguage);
    try { localStorage.setItem('creator-vs-creation-language', nextLanguage); } catch { /* Preference remains active for this visit. */ }
  }, []);
  const t = useCallback((key, values = {}) => {
    const value = key.split('.').reduce((node, part) => node?.[part], translations[language])
      ?? key.split('.').reduce((node, part) => node?.[part], translations.en)
      ?? key;
    if (typeof value !== 'string') return value;
    return value.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? `{${name}}`);
  }, [language]);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);
  const context = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);
  return <LanguageContext.Provider value={context}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useTranslation must be used within LanguageProvider.');
  return context;
}
