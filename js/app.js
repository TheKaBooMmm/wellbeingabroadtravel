/* ===================================================================
 * Wellbeing Abroad Travel — shared i18n engine + interactivity
 * Loaded by every page (index.html + treatment subpages).
 *
 * HOW TO ADD A LANGUAGE:
 *   1) Copy the `en` block below and translate every value.
 *   2) Add an <option> to the #lang-switcher <select> on each page.
 * English ('en') is the source of truth and the fallback for any
 * missing key, so partial translations never break the layout.
 * =================================================================== */

const translations = {
  /* ================================ ENGLISH ======================== */
  en: {
    /* ---- Shared meta (homepage) ---- */
    meta_title: "Wellbeing Abroad Travel | Premium Medical Tourism in Türkiye",
    meta_description: "Premium, all-inclusive medical tourism in Türkiye. Expert surgeons, JCI-accredited hospitals, VIP transfers and 24/7 personal hosts.",
    topbar: "Now welcoming international patients from 50+ countries — your journey begins in Türkiye.",

    /* ---- Navbar ---- */
    nav_treatments: "Treatments",
    nav_journey: "Patient Journey",
    nav_results: "Real Results",
    nav_contact: "Contact",
    nav_cta: "Get a Free Quote",

    /* ---- Hero (homepage) ---- */
    hero_badge: "Partnering with internationally accredited hospitals and clinics trusted by thousands worldwide.",
    hero_title_1: "Premium Healthcare &",
    hero_title_2: "Transformation in Türkiye",
    hero_subtitle: "Expert surgeons, VIP services, and all-inclusive packages. Leave your contact details, and our medical consultants will get back to you within 15 minutes.",
    hero_cta_primary: "Request a Free Callback",
    hero_cta_secondary: "Chat on WhatsApp",
    hero_trust_1: "JCI Accredited",
    hero_trust_2: "5-Star Hotels",
    hero_trust_3: "24/7 Support",
    hero_image_caption: "World-class surgeons & VIP care",
    hero_stat_response: "Avg. response time",
    hero_stat_reviews: "1,200+ reviews",

    /* ---- Stats ---- */
    stat_patients: "Patients Supported",
    stat_years: "Partner Experience",
    stat_countries: "Countries Served",
    stat_satisfaction: "Satisfaction Rate",

    /* ---- Treatments ---- */
    treatments_eyebrow: "What we do",
    treatments_title: "Our Premium Medical Services",
    treatments_subtitle: "All-inclusive treatment packages delivered by internationally accredited specialists.",
    learn_more: "Learn more",
    t1_title: "Weight Loss",
    t1_desc: "Bariatric Surgery, Gastric Sleeve and Gastric Bypass with lifelong dietary support.",
    t2_title: "Aesthetic & Plastic Surgery",
    t2_desc: "Mummy Makeover, Rhinoplasty and Body Contouring by board-certified surgeons.",
    t3_title: "Dental Treatments",
    t3_desc: "Hollywood Smile, Dental Implants and Zirconia Crowns in state-of-the-art clinics.",
    t4_title: "Hair Transplant",
    t4_desc: "FUE, DHI and Sapphire techniques for natural, permanent, fuller results.",

    /* ---- Why ---- */
    why_eyebrow: "Our promise",
    why_title: "Why Wellbeing Abroad?",
    why_subtitle: "Every detail handled, so you can focus on your recovery.",
    why1_title: "JCI Accredited Hospitals",
    why1_desc: "We partner only with internationally accredited hospitals and clinics.",
    why2_title: "5-Star Accommodation",
    why2_desc: "Recover in comfort in carefully selected 5-star hotels.",
    why3_title: "VIP Airport Transfers",
    why3_desc: "Private, door-to-door transfers throughout your entire stay.",
    why4_title: "24/7 Personal Host",
    why4_desc: "A dedicated host who speaks your native language, anytime.",

    /* ---- Journey ---- */
    journey_eyebrow: "How it works",
    journey_title: "5 Simple Steps to Your Transformation",
    journey_subtitle: "A clear, stress-free path from your first message to lifelong follow-up.",
    step1_title: "Free Medical Consultation",
    step1_desc: "Share your details and receive an expert assessment — fast response guaranteed.",
    step2_title: "Treatment Planning & Itinerary",
    step2_desc: "A personalised treatment plan, transparent pricing and full itinerary.",
    step3_title: "Arrival & VIP Transfer",
    step3_desc: "Land in Türkiye and enjoy a private transfer to your 5-star hotel.",
    step4_title: "Medical Treatment & Care",
    step4_desc: "Your procedure performed by expert surgeons in accredited hospitals.",
    step5_title: "Recovery & Lifetime Follow-up",
    step5_desc: "Relax, recover, depart — and stay supported with lifetime follow-up.",

    /* ---- Explore Türkiye ---- */
    explore_eyebrow: "Heal & explore",
    explore_title: "Recover in the Heart of Türkiye",
    explore_subtitle: "Pair world-class treatment with the beauty of Türkiye. Ask us about adding a guided recovery getaway to your package.",
    city_istanbul: "Istanbul",
    city_cappadocia: "Cappadocia",
    city_antalya: "Antalya",

    /* ---- Results ---- */
    results_eyebrow: "Real results",
    results_title: "Real Transformations, Real Stories",
    results_subtitle: "Patients from around the world have trusted us with their journey. Here are a few of their stories.",
    before: "Before",
    after: "After",
    review1_text: "“From the very first call to my flight home, the process was flawless. My consultant answered every question and the doctors were world-class. I couldn't be happier with my results.”",
    review1_name: "Sarah M.",
    review1_meta: "Hair Transplant · United Kingdom",
    review2_text: "“The care I received in Türkiye was beyond anything I expected. The hospital was spotless, the surgeon was incredible, and my personal host made me feel at home.”",
    review2_name: "Maria G.",
    review2_meta: "Mummy Makeover · Spain",
    review3_text: "“Excellent care, fair pricing and a truly premium experience. My new Hollywood Smile changed my life. Highly recommend Wellbeing Abroad to anyone.”",
    review3_name: "Ahmed K.",
    review3_meta: "Dental Treatment · Germany",

    /* ---- Form ---- */
    form_eyebrow: "Free consultation",
    form_title: "Start Your Journey Today",
    form_subtitle: "Fill out the form below. We promise a rapid response from our expert team.",
    form_point1: "100% free, no-obligation consultation",
    form_point2: "Personalised treatment plan & quote",
    form_point3: "Your data is private and secure",
    form_response_badge: "Average response time: 15 minutes",
    label_name: "Full Name",
    ph_name: "e.g. John Smith",
    label_email: "Email Address",
    ph_email: "you@example.com",
    label_phone: "Phone Number",
    ph_phone: "+90 5xx xxx xx xx",
    label_treatment: "Interested Treatment",
    opt_default: "Select a treatment…",
    opt_other: "Other / Not sure yet",
    label_message: "Your Message",
    ph_message: "Tell us a little about what you're looking for…",
    label_consent: "I agree to be contacted by Wellbeing Abroad Travel regarding my enquiry and accept the Privacy Policy.",
    btn_submit: "Get My Free Treatment Plan",
    form_success: "Thank you! Your request has been received. Our medical consultants will contact you within 15 minutes.",
    form_footnote: "We respect your privacy. Your information is never shared with third parties.",

    /* ---- Footer ---- */
    footer_about: "Your trusted partner for premium, all-inclusive medical tourism in Türkiye.",
    footer_links_title: "Quick Links",
    footer_treatments_title: "Treatments",
    footer_contact_title: "Contact",
    footer_address: "Istanbul, Türkiye",
    footer_rights: "All rights reserved.",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",

    /* ---- Shared subpage strings ---- */
    sub_home: "Home",
    sub_included_title: "Included in Every Package",
    sub_included_subtitle: "Your treatment is fully supported from arrival to recovery.",

    /* ---- Procedure Showcase (shared medical-fact labels) ---- */
    procedure_label: "Procedure",
    fact_section_title: "Procedure Facts & Recovery",
    fact_op_time: "Operation Time",
    fact_procedure_time: "Procedure Time",
    fact_hospital_stay: "Hospital Stay",
    fact_hotel_stay: "Hotel Stay in Türkiye",
    fact_back_to_work: "Back to Work",
    fact_total_stay: "Total Stay in Türkiye",
    fact_visits: "Visits Required",
    fact_anesthesia: "Anesthesia",
    anesthesia_general: "General Anesthesia",
    anesthesia_local: "Local Anesthesia",
    anesthesia_sedation: "Light Sedation",
    anesthesia_local_sedation: "Local Anesthesia + Sedation",
    outpatient_none: "None (Outpatient)",
    showcase_img_placeholder: "Placeholder — replace with your image",

    /* ================= WEIGHT LOSS PAGE ================= */
    wl_meta_title: "Bariatric Surgery in Türkiye | Wellbeing Abroad Travel",
    wl_meta_description: "Safe, effective bariatric surgery in Türkiye — Gastric Sleeve, Gastric Bypass and Gastric Balloon with JCI-accredited partner hospitals.",
    wl_eyebrow: "Weight Loss",
    wl_hero_title: "Transform Your Life with Advanced Bariatric Surgery",
    wl_hero_intro: "Reclaim your health and vitality. We partner with Türkiye's top JCI-accredited hospitals and expert bariatric surgeons to provide safe, effective, and life-changing weight loss solutions.",
    wl_sub_title: "Our Bariatric Procedures",
    wl_sub_subtitle: "Choose the approach that fits your goals — every plan is personalised by our medical team.",
    wl_card1_title: "Gastric Sleeve (Sleeve Gastrectomy)",
    wl_card1_desc: "Minimally invasive procedure reducing stomach size for sustainable weight loss. Around 80% of the stomach is removed, lowering hunger hormones and helping you feel full sooner.",
    wl_card1_op: "1–2 Hours",
    wl_card1_hospital: "2–3 Nights",
    wl_card1_hotel: "4–5 Nights",
    wl_card1_work: "1–2 Weeks",
    wl_card2_title: "Gastric Bypass",
    wl_card2_desc: "The gold standard for significant weight loss and resolving metabolic conditions like Type 2 Diabetes by restructuring the digestive tract to reduce calorie absorption.",
    wl_card2_op: "2–3 Hours",
    wl_card2_hospital: "3–4 Nights",
    wl_card2_hotel: "5–6 Nights",
    wl_card2_work: "2–3 Weeks",
    wl_card3_title: "Gastric Balloon",
    wl_card3_desc: "A non-surgical, temporary solution to kickstart your weight loss journey. A soft balloon is placed endoscopically to reduce stomach capacity — no incisions required.",
    wl_card3_op: "20–30 Minutes",
    wl_card3_hotel: "2–3 Nights",
    wl_card3_work: "2–3 Days",
    wl_cta_text: "Need detailed information tailored to your specific case? Contact our medical consultants for a free evaluation.",
    wl_cta_btn: "Get a Free Evaluation",

    /* ================= PLASTIC SURGERY PAGE ================= */
    ps_meta_title: "Aesthetic & Plastic Surgery in Türkiye | Wellbeing Abroad Travel",
    ps_meta_description: "Natural-looking aesthetic and plastic surgery in Türkiye with board-certified surgeons — Mummy Makeover, Rhinoplasty, Breast Surgery and Body Contouring.",
    ps_eyebrow: "Aesthetic & Plastic Surgery",
    ps_hero_title: "Enhance Your Natural Beauty in Türkiye",
    ps_hero_intro: "Achieve the look you've always desired. We collaborate with board-certified plastic surgeons to offer personalized, natural-looking results, combining world-class medical care with a luxurious recovery experience.",
    ps_sub_title: "Our Aesthetic Procedures",
    ps_sub_subtitle: "Tailored treatments designed around your body and your goals.",
    ps_card1_title: "Mummy Makeover",
    ps_card1_desc: "A comprehensive, personalised restoration of your pre-pregnancy body, typically combining a tummy tuck, breast lift or augmentation, and targeted liposuction in a single planned stage.",
    ps_card1_op: "3–5 Hours",
    ps_card1_hospital: "2–3 Nights",
    ps_card1_hotel: "7–10 Nights",
    ps_card1_work: "2–4 Weeks",
    ps_card2_title: "Rhinoplasty (Nose Job)",
    ps_card2_desc: "Aesthetic and functional reshaping for perfect facial harmony, refining the bridge, tip and proportions while preserving — or improving — your natural breathing.",
    ps_card2_op: "1–3 Hours",
    ps_card2_hospital: "1 Night",
    ps_card2_hotel: "7 Nights",
    ps_card2_work: "1–2 Weeks",
    ps_card3_title: "Breast Surgeries",
    ps_card3_desc: "Augmentation, Lift and Reduction procedures customised to your body and goals, using premium implants or your own tissue for natural, balanced proportions.",
    ps_card3_op: "1–3 Hours",
    ps_card3_hospital: "1–2 Nights",
    ps_card3_hotel: "5–7 Nights",
    ps_card3_work: "1–2 Weeks",
    ps_card4_title: "Body Contouring",
    ps_card4_desc: "Advanced Liposuction and Tummy Tuck procedures for a sculpted silhouette, removing stubborn fat and tightening loose skin for smooth, defined contours.",
    ps_card4_op: "2–4 Hours",
    ps_card4_hospital: "1–2 Nights",
    ps_card4_hotel: "7 Nights",
    ps_card4_work: "1–2 Weeks",
    ps_cta_text: "Ready to take the first step? Schedule a free consultation to discuss your aesthetic goals.",
    ps_cta_btn: "Schedule Free Consultation",

    /* ================= DENTAL PAGE ================= */
    dt_meta_title: "Dental Treatments in Türkiye | Wellbeing Abroad Travel",
    dt_meta_description: "Premium dental care in Türkiye at up to 70% savings — Dental Implants, Hollywood Smile and Zirconia Crowns with premium materials.",
    dt_eyebrow: "Dental Treatments",
    dt_hero_title: "Premium Dental Care & The Perfect Hollywood Smile",
    dt_hero_intro: "Experience world-class dental treatments at up to 70% cost savings. Our partner clinics use state-of-the-art technology and premium materials like Zirconia and E-max to craft your perfect smile.",
    dt_sub_title: "Our Dental Procedures",
    dt_sub_subtitle: "Premium materials, expert dentists, and a smile designed just for you.",
    dt_card1_title: "Dental Implants",
    dt_card1_desc: "Lifetime-warranted titanium solutions that replace missing teeth naturally, fusing with the jawbone to restore full chewing strength and a confident smile.",
    dt_card1_time: "1–2 Hours / Session",
    dt_card1_visits: "2 Visits",
    dt_card1_stay: "5–7 Days",
    dt_card2_title: "Hollywood Smile Makeovers",
    dt_card2_desc: "Complete smile design using premium veneers, custom-crafted for shape, shade and symmetry to give you a flawless, camera-ready smile.",
    dt_card2_time: "3–5 Days",
    dt_card2_visits: "1 Visit",
    dt_card2_stay: "5–7 Days",
    dt_card3_title: "Zirconia Crowns",
    dt_card3_desc: "Durable, metal-free and highly aesthetic crowns that mimic natural enamel translucency for strong, flawless teeth that last for years.",
    dt_card3_time: "2–4 Days",
    dt_card3_visits: "1 Visit",
    dt_card3_stay: "4–6 Days",
    dt_cta_text: "Send us your dental X-ray for a free, comprehensive treatment plan and quote.",
    dt_cta_btn: "Get My Free Treatment Plan",

    /* ================= HAIR TRANSPLANT PAGE ================= */
    ht_meta_title: "Hair Transplant in Türkiye | Wellbeing Abroad Travel",
    ht_meta_description: "High-density, natural-looking hair transplants in Türkiye — Sapphire FUE, DHI and Beard & Eyebrow transplants by elite specialists.",
    ht_eyebrow: "Hair Transplant",
    ht_hero_title: "Restore Your Confidence with Advanced Hair Transplants",
    ht_hero_intro: "Türkiye is the undisputed global capital for hair restoration. Experience high-density, natural-looking hair transplants performed by elite specialists using the latest minimally invasive techniques.",
    ht_sub_title: "Our Hair Restoration Techniques",
    ht_sub_subtitle: "The right technique for natural density and permanent results.",
    ht_card1_title: "Sapphire FUE",
    ht_card1_desc: "Precision sapphire-blade incisions for faster healing and natural density. Follicles are extracted and implanted one by one for a seamless, undetectable hairline.",
    ht_card1_op: "6–8 Hours",
    ht_card1_stay: "3 Days",
    ht_card1_work: "3–5 Days",
    ht_card2_title: "DHI (Direct Hair Implantation)",
    ht_card2_desc: "No-shave options with maximum survival rates for hair follicles. Grafts are implanted directly with a Choi pen for precise angle, depth and direction control.",
    ht_card2_op: "6–8 Hours",
    ht_card2_stay: "3 Days",
    ht_card2_work: "3–5 Days",
    ht_card3_title: "Beard & Eyebrow Transplants",
    ht_card3_desc: "Specialised techniques for facial hair restoration, designing fuller, natural-looking beards and eyebrows tailored to your facial features.",
    ht_card3_op: "4–6 Hours",
    ht_card3_stay: "3 Days",
    ht_card3_work: "3–5 Days",
    ht_cta_text: "Get a free hair analysis and graft estimate from our expert medical team today.",
    ht_cta_btn: "Get a Free Hair Analysis",
  },

  /* ================================ TURKISH ======================== */
  tr: {
    meta_title: "Wellbeing Abroad Travel | Türkiye'de Premium Sağlık Turizmi",
    meta_description: "Türkiye'de premium, her şey dahil sağlık turizmi. Uzman cerrahlar, JCI akrediteli hastaneler, VIP transferler ve 7/24 kişisel asistan.",
    topbar: "50'den fazla ülkeden uluslararası hastaları ağırlıyoruz — yolculuğunuz Türkiye'de başlıyor.",

    nav_treatments: "Tedaviler",
    nav_journey: "Hasta Yolculuğu",
    nav_results: "Gerçek Sonuçlar",
    nav_contact: "İletişim",
    nav_cta: "Ücretsiz Teklif Al",

    hero_badge: "Dünya genelinde binlerce kişinin güvendiği, uluslararası akrediteli hastane ve kliniklerle iş birliği yapıyoruz.",
    hero_title_1: "Türkiye'de Premium",
    hero_title_2: "Sağlık ve Dönüşüm",
    hero_subtitle: "Uzman cerrahlar, VIP hizmetler ve her şey dahil paketler. İletişim bilgilerinizi bırakın, medikal danışmanlarımız 15 dakika içinde size dönüş yapsın.",
    hero_cta_primary: "Ücretsiz Geri Arama İste",
    hero_cta_secondary: "WhatsApp'tan Yaz",
    hero_trust_1: "JCI Akrediteli",
    hero_trust_2: "5 Yıldızlı Oteller",
    hero_trust_3: "7/24 Destek",
    hero_image_caption: "Dünya standartında cerrahlar & VIP bakım",
    hero_stat_response: "Ort. yanıt süresi",
    hero_stat_reviews: "1.200+ yorum",

    stat_patients: "Desteklenen Hasta",
    stat_years: "Partner Tecrübesi",
    stat_countries: "Hizmet Verilen Ülke",
    stat_satisfaction: "Memnuniyet Oranı",

    treatments_eyebrow: "Ne yapıyoruz",
    treatments_title: "Premium Medikal Hizmetlerimiz",
    treatments_subtitle: "Uluslararası akrediteli uzmanlar tarafından sunulan her şey dahil tedavi paketleri.",
    learn_more: "Daha fazla",
    t1_title: "Kilo Verme",
    t1_desc: "Bariatrik Cerrahi, Tüp Mide ve Gastrik Bypass; ömür boyu beslenme desteğiyle.",
    t2_title: "Estetik & Plastik Cerrahi",
    t2_desc: "Anne Estetiği, Burun Estetiği ve Vücut Şekillendirme; uzman cerrahlarla.",
    t3_title: "Diş Tedavileri",
    t3_desc: "Hollywood Smile, Diş İmplantı ve Zirkonyum Kaplama; modern kliniklerde.",
    t4_title: "Saç Ekimi",
    t4_desc: "Doğal ve kalıcı sonuçlar için FUE, DHI ve Safir teknikleri.",

    why_eyebrow: "Sözümüz",
    why_title: "Neden Wellbeing Abroad?",
    why_subtitle: "Her detay bizden, siz sadece iyileşmenize odaklanın.",
    why1_title: "JCI Akrediteli Hastaneler",
    why1_desc: "Yalnızca uluslararası akrediteli hastane ve kliniklerle çalışıyoruz.",
    why2_title: "5 Yıldızlı Konaklama",
    why2_desc: "Özenle seçilmiş 5 yıldızlı otellerde konforla iyileşin.",
    why3_title: "VIP Havalimanı Transferi",
    why3_desc: "Tüm konaklamanız boyunca özel, kapıdan kapıya transfer.",
    why4_title: "7/24 Kişisel Asistan",
    why4_desc: "Ana dilinizi konuşan, her an ulaşılabilir özel asistan.",

    journey_eyebrow: "Nasıl çalışır",
    journey_title: "Dönüşümünüze 5 Basit Adım",
    journey_subtitle: "İlk mesajınızdan ömür boyu takibe kadar net ve stressiz bir yol.",
    step1_title: "Ücretsiz Tıbbi Danışmanlık",
    step1_desc: "Bilgilerinizi paylaşın, uzman değerlendirmesi alın — hızlı yanıt garantisi.",
    step2_title: "Tedavi Planı & Program",
    step2_desc: "Kişiye özel tedavi planı, şeffaf fiyatlandırma ve tam program.",
    step3_title: "Varış & VIP Transfer",
    step3_desc: "Türkiye'ye inin ve 5 yıldızlı otelinize özel transferin keyfini çıkarın.",
    step4_title: "Tedavi & Bakım",
    step4_desc: "İşleminiz akrediteli hastanelerde uzman cerrahlar tarafından yapılır.",
    step5_title: "İyileşme & Ömür Boyu Takip",
    step5_desc: "Dinlenin, iyileşin, dönün — ömür boyu takip desteğiyle yanınızdayız.",

    explore_eyebrow: "İyileş & keşfet",
    explore_title: "Türkiye'nin Kalbinde İyileşin",
    explore_subtitle: "Dünya standardında tedaviyi Türkiye'nin güzellikleriyle birleştirin. Paketinize rehberli bir iyileşme gezisi eklemeyi sorun.",
    city_istanbul: "İstanbul",
    city_cappadocia: "Kapadokya",
    city_antalya: "Antalya",

    results_eyebrow: "Gerçek sonuçlar",
    results_title: "Gerçek Dönüşümler, Gerçek Hikayeler",
    results_subtitle: "Dünyanın dört bir yanından hastalar yolculuğunda bize güvendi. İşte birkaç hikayeleri.",
    before: "Önce",
    after: "Sonra",
    review1_text: "“İlk telefondan eve dönüş uçağıma kadar süreç kusursuzdu. Danışmanım her soruma yanıt verdi, doktorlar dünya standartındaydı. Sonuçlardan çok memnunum.”",
    review1_name: "Sarah M.",
    review1_meta: "Saç Ekimi · İngiltere",
    review2_text: "“Türkiye'de aldığım bakım beklentilerimin çok ötesindeydi. Hastane tertemizdi, cerrah harikaydı ve kişisel asistanım kendimi evimde hissettirdi.”",
    review2_name: "Maria G.",
    review2_meta: "Anne Estetiği · İspanya",
    review3_text: "“Mükemmel bakım, adil fiyat ve gerçekten premium bir deneyim. Yeni Hollywood gülüşüm hayatımı değiştirdi. Herkese tavsiye ederim.”",
    review3_name: "Ahmed K.",
    review3_meta: "Diş Tedavisi · Almanya",

    form_eyebrow: "Ücretsiz danışmanlık",
    form_title: "Yolculuğunuza Bugün Başlayın",
    form_subtitle: "Aşağıdaki formu doldurun. Uzman ekibimizden hızlı yanıt sözü veriyoruz.",
    form_point1: "%100 ücretsiz, yükümlülüksüz danışmanlık",
    form_point2: "Kişiye özel tedavi planı ve teklif",
    form_point3: "Verileriniz gizli ve güvende",
    form_response_badge: "Ortalama yanıt süresi: 15 dakika",
    label_name: "Ad Soyad",
    ph_name: "örn. Ayşe Yılmaz",
    label_email: "E-posta Adresi",
    ph_email: "ornek@eposta.com",
    label_phone: "Telefon Numarası",
    ph_phone: "+90 5xx xxx xx xx",
    label_treatment: "İlgilendiğiniz Tedavi",
    opt_default: "Bir tedavi seçin…",
    opt_other: "Diğer / Henüz emin değilim",
    label_message: "Mesajınız",
    ph_message: "Aradığınız tedavi hakkında kısaca bilgi verin…",
    label_consent: "Talebimle ilgili Wellbeing Abroad Travel tarafından iletişim kurulmasını kabul ediyor ve Gizlilik Politikası'nı onaylıyorum.",
    btn_submit: "Ücretsiz Tedavi Planımı Al",
    form_success: "Teşekkürler! Talebiniz alındı. Medikal danışmanlarımız 15 dakika içinde sizinle iletişime geçecek.",
    form_footnote: "Gizliliğinize saygı duyuyoruz. Bilgileriniz asla üçüncü taraflarla paylaşılmaz.",

    footer_about: "Türkiye'de premium, her şey dahil sağlık turizmi için güvenilir ortağınız.",
    footer_links_title: "Hızlı Bağlantılar",
    footer_treatments_title: "Tedaviler",
    footer_contact_title: "İletişim",
    footer_address: "İstanbul, Türkiye",
    footer_rights: "Tüm hakları saklıdır.",
    footer_privacy: "Gizlilik Politikası",
    footer_terms: "Kullanım Şartları",

    sub_home: "Ana Sayfa",
    sub_included_title: "Her Pakete Dahil",
    sub_included_subtitle: "Tedaviniz varıştan iyileşmeye kadar tam destek altındadır.",

    /* ---- İşlem Vitrini (ortak tıbbi bilgi etiketleri) ---- */
    procedure_label: "İşlem",
    fact_section_title: "İşlem Bilgileri & İyileşme",
    fact_op_time: "Operasyon Süresi",
    fact_procedure_time: "İşlem Süresi",
    fact_hospital_stay: "Hastanede Kalış",
    fact_hotel_stay: "Türkiye'de Otel Konaklaması",
    fact_back_to_work: "İşe / Günlük Hayata Dönüş",
    fact_total_stay: "Türkiye'de Toplam Kalış",
    fact_visits: "Gereken Seans",
    fact_anesthesia: "Anestezi",
    anesthesia_general: "Genel Anestezi",
    anesthesia_local: "Lokal Anestezi",
    anesthesia_sedation: "Hafif Sedasyon",
    anesthesia_local_sedation: "Lokal Anestezi + Sedasyon",
    outpatient_none: "Yok (Ayakta Tedavi)",
    showcase_img_placeholder: "Yer tutucu — kendi görselinizle değiştirin",

    /* WEIGHT LOSS */
    wl_meta_title: "Türkiye'de Bariatrik Cerrahi | Wellbeing Abroad Travel",
    wl_meta_description: "Türkiye'de güvenli ve etkili bariatrik cerrahi — JCI akrediteli partner hastanelerle Tüp Mide, Gastrik Bypass ve Mide Balonu.",
    wl_eyebrow: "Kilo Verme",
    wl_hero_title: "İleri Bariatrik Cerrahi ile Hayatınızı Dönüştürün",
    wl_hero_intro: "Sağlığınıza ve enerjinize yeniden kavuşun. Türkiye'nin önde gelen JCI akrediteli hastaneleri ve uzman bariatrik cerrahlarıyla iş birliği yaparak güvenli, etkili ve hayat değiştiren kilo verme çözümleri sunuyoruz.",
    wl_sub_title: "Bariatrik Tedavilerimiz",
    wl_sub_subtitle: "Hedeflerinize uygun yöntemi seçin — her plan medikal ekibimiz tarafından kişiye özel hazırlanır.",
    wl_card1_title: "Tüp Mide (Sleeve Gastrektomi)",
    wl_card1_desc: "Mideyi küçülterek sürdürülebilir kilo kaybı sağlayan minimal invaziv bir işlemdir. Midenin yaklaşık %80'i çıkarılır; bu da açlık hormonlarını azaltır ve daha çabuk doymanızı sağlar.",
    wl_card1_op: "1–2 Saat",
    wl_card1_hospital: "2–3 Gece",
    wl_card1_hotel: "4–5 Gece",
    wl_card1_work: "1–2 Hafta",
    wl_card2_title: "Gastrik Bypass",
    wl_card2_desc: "Belirgin kilo kaybı ve Tip 2 Diyabet gibi metabolik rahatsızlıkların çözümünde altın standarttır; sindirim sistemini yeniden düzenleyerek kalori emilimini azaltır.",
    wl_card2_op: "2–3 Saat",
    wl_card2_hospital: "3–4 Gece",
    wl_card2_hotel: "5–6 Gece",
    wl_card2_work: "2–3 Hafta",
    wl_card3_title: "Mide Balonu",
    wl_card3_desc: "Kilo verme yolculuğunuza hız kazandıran, cerrahi olmayan geçici bir çözümdür. Yumuşak bir balon endoskopik olarak yerleştirilir; herhangi bir kesi gerektirmez.",
    wl_card3_op: "20–30 Dakika",
    wl_card3_hotel: "2–3 Gece",
    wl_card3_work: "2–3 Gün",
    wl_cta_text: "Kendi durumunuza özel detaylı bilgiye mi ihtiyacınız var? Ücretsiz değerlendirme için medikal danışmanlarımızla iletişime geçin.",
    wl_cta_btn: "Ücretsiz Değerlendirme Al",

    /* PLASTIC */
    ps_meta_title: "Türkiye'de Estetik & Plastik Cerrahi | Wellbeing Abroad Travel",
    ps_meta_description: "Sertifikalı cerrahlarla Türkiye'de doğal görünümlü estetik ve plastik cerrahi — Anne Estetiği, Burun Estetiği, Meme Estetiği ve Vücut Şekillendirme.",
    ps_eyebrow: "Estetik & Plastik Cerrahi",
    ps_hero_title: "Türkiye'de Doğal Güzelliğinizi Ortaya Çıkarın",
    ps_hero_intro: "Her zaman hayalini kurduğunuz görünüme kavuşun. Sertifikalı plastik cerrahlarla iş birliği yaparak, dünya standardında tıbbi bakımı lüks bir iyileşme deneyimiyle birleştirip kişiye özel ve doğal görünümlü sonuçlar sunuyoruz.",
    ps_sub_title: "Estetik Tedavilerimiz",
    ps_sub_subtitle: "Vücudunuza ve hedeflerinize göre tasarlanmış kişiye özel tedaviler.",
    ps_card1_title: "Anne Estetiği (Mummy Makeover)",
    ps_card1_desc: "Hamilelik öncesi vücudunuzun kapsamlı ve kişiye özel şekilde yeniden kazandırılması; genellikle karın germe, meme dikleştirme veya büyütme ve hedefli liposuction tek planlı aşamada birleştirilir.",
    ps_card1_op: "3–5 Saat",
    ps_card1_hospital: "2–3 Gece",
    ps_card1_hotel: "7–10 Gece",
    ps_card1_work: "2–4 Hafta",
    ps_card2_title: "Burun Estetiği (Rinoplasti)",
    ps_card2_desc: "Kusursuz yüz uyumu için estetik ve fonksiyonel yeniden şekillendirme; burun sırtı, ucu ve oranları rötuşlanırken doğal nefes alışınız korunur veya iyileştirilir.",
    ps_card2_op: "1–3 Saat",
    ps_card2_hospital: "1 Gece",
    ps_card2_hotel: "7 Gece",
    ps_card2_work: "1–2 Hafta",
    ps_card3_title: "Meme Estetiği",
    ps_card3_desc: "Vücudunuza ve hedeflerinize özel büyütme, dikleştirme ve küçültme işlemleri; doğal ve dengeli oranlar için premium implant veya kendi dokunuz kullanılır.",
    ps_card3_op: "1–3 Saat",
    ps_card3_hospital: "1–2 Gece",
    ps_card3_hotel: "5–7 Gece",
    ps_card3_work: "1–2 Hafta",
    ps_card4_title: "Vücut Şekillendirme",
    ps_card4_desc: "Şekilli bir siluet için ileri liposuction ve karın germe işlemleri; inatçı yağlar alınır ve sarkan cilt gerilerek pürüzsüz, belirgin hatlar elde edilir.",
    ps_card4_op: "2–4 Saat",
    ps_card4_hospital: "1–2 Gece",
    ps_card4_hotel: "7 Gece",
    ps_card4_work: "1–2 Hafta",
    ps_cta_text: "İlk adımı atmaya hazır mısınız? Estetik hedeflerinizi konuşmak için ücretsiz bir danışmanlık planlayın.",
    ps_cta_btn: "Ücretsiz Danışmanlık Planla",

    /* DENTAL */
    dt_meta_title: "Türkiye'de Diş Tedavileri | Wellbeing Abroad Travel",
    dt_meta_description: "Türkiye'de %70'e varan tasarrufla premium diş bakımı — premium malzemelerle Diş İmplantı, Hollywood Gülüşü ve Zirkonyum Kaplama.",
    dt_eyebrow: "Diş Tedavileri",
    dt_hero_title: "Premium Diş Bakımı ve Kusursuz Hollywood Gülüşü",
    dt_hero_intro: "Dünya standardında diş tedavilerini %70'e varan tasarrufla yaşayın. Partner kliniklerimiz, kusursuz gülüşünüz için Zirkonyum ve E-max gibi premium malzemeler ve en son teknolojiyi kullanır.",
    dt_sub_title: "Diş Tedavilerimiz",
    dt_sub_subtitle: "Premium malzemeler, uzman diş hekimleri ve size özel tasarlanmış bir gülüş.",
    dt_card1_title: "Diş İmplantları",
    dt_card1_desc: "Eksik dişleri doğal şekilde değiştiren, ömür boyu garantili titanyum çözümler; çene kemiğiyle kaynaşarak tam çiğneme gücünü ve özgüvenli bir gülüşü geri kazandırır.",
    dt_card1_time: "1–2 Saat / Seans",
    dt_card1_visits: "2 Seans",
    dt_card1_stay: "5–7 Gün",
    dt_card2_title: "Hollywood Gülüş Tasarımı",
    dt_card2_desc: "Premium lamine (veneer) kullanılarak yapılan eksiksiz gülüş tasarımı; şekil, renk ve simetri size özel hazırlanarak kusursuz bir gülüş elde edilir.",
    dt_card2_time: "3–5 Gün",
    dt_card2_visits: "1 Seans",
    dt_card2_stay: "5–7 Gün",
    dt_card3_title: "Zirkonyum Kaplamalar",
    dt_card3_desc: "Kusursuz dişler için dayanıklı, metalsiz ve son derece estetik kaplamalar; doğal mine geçirgenliğini taklit ederek uzun yıllar sağlam dişler sunar.",
    dt_card3_time: "2–4 Gün",
    dt_card3_visits: "1 Seans",
    dt_card3_stay: "4–6 Gün",
    dt_cta_text: "Ücretsiz ve kapsamlı bir tedavi planı ile teklif almak için diş röntgeninizi bize gönderin.",
    dt_cta_btn: "Ücretsiz Tedavi Planımı Al",

    /* HAIR */
    ht_meta_title: "Türkiye'de Saç Ekimi | Wellbeing Abroad Travel",
    ht_meta_description: "Türkiye'de elit uzmanlarla yüksek yoğunluklu, doğal görünümlü saç ekimi — Safir FUE, DHI ve Sakal & Kaş ekimi.",
    ht_eyebrow: "Saç Ekimi",
    ht_hero_title: "İleri Saç Ekimi ile Özgüveninizi Geri Kazanın",
    ht_hero_intro: "Türkiye, saç ekiminde tartışmasız dünya başkentidir. Elit uzmanlar tarafından en son minimal invaziv tekniklerle gerçekleştirilen yüksek yoğunluklu ve doğal görünümlü saç ekimini deneyimleyin.",
    ht_sub_title: "Saç Ekimi Tekniklerimiz",
    ht_sub_subtitle: "Doğal yoğunluk ve kalıcı sonuçlar için doğru teknik.",
    ht_card1_title: "Safir FUE",
    ht_card1_desc: "Daha hızlı iyileşme ve doğal yoğunluk için hassas safir uçlu kanal açma. Kökler tek tek alınır ve ekilir; böylece kusursuz ve fark edilmeyen bir saç çizgisi elde edilir.",
    ht_card1_op: "6–8 Saat",
    ht_card1_stay: "3 Gün",
    ht_card1_work: "3–5 Gün",
    ht_card2_title: "DHI (Doğrudan Saç Ekimi)",
    ht_card2_desc: "Saç köklerinde maksimum tutunma oranı sunan, tıraşsız uygulama seçenekleri. Greftler Choi kalemiyle doğrudan ekilerek açı, derinlik ve yön hassas şekilde kontrol edilir.",
    ht_card2_op: "6–8 Saat",
    ht_card2_stay: "3 Gün",
    ht_card2_work: "3–5 Gün",
    ht_card3_title: "Sakal & Kaş Ekimi",
    ht_card3_desc: "Yüz kıllarının yeniden kazandırılması için özel teknikler; yüz hatlarınıza uygun, daha dolgun ve doğal görünümlü sakal ve kaşlar tasarlanır.",
    ht_card3_op: "4–6 Saat",
    ht_card3_stay: "3 Gün",
    ht_card3_work: "3–5 Gün",
    ht_cta_text: "Bugün uzman medikal ekibimizden ücretsiz saç analizi ve greft tahmini alın.",
    ht_cta_btn: "Ücretsiz Saç Analizi Al",
  },

  /* ================================ GERMAN ========================= */
  de: {
    meta_title: "Wellbeing Abroad Travel | Premium-Medizintourismus in der Türkei",
    meta_description: "Premium All-Inclusive-Medizintourismus in der Türkei. Erfahrene Chirurgen, JCI-akkreditierte Kliniken, VIP-Transfers und 24/7-Betreuung.",
    topbar: "Wir empfangen internationale Patienten aus über 50 Ländern — Ihre Reise beginnt in der Türkei.",

    nav_treatments: "Behandlungen",
    nav_journey: "Patientenreise",
    nav_results: "Echte Ergebnisse",
    nav_contact: "Kontakt",
    nav_cta: "Kostenloses Angebot",

    hero_badge: "Wir arbeiten mit international akkreditierten Kliniken zusammen, denen weltweit Tausende vertrauen.",
    hero_title_1: "Premium-Gesundheit &",
    hero_title_2: "Transformation in der Türkei",
    hero_subtitle: "Erfahrene Chirurgen, VIP-Services und All-Inclusive-Pakete. Hinterlassen Sie Ihre Kontaktdaten – unsere Berater melden sich innerhalb von 15 Minuten.",
    hero_cta_primary: "Kostenlosen Rückruf anfordern",
    hero_cta_secondary: "Auf WhatsApp chatten",
    hero_trust_1: "JCI-akkreditiert",
    hero_trust_2: "5-Sterne-Hotels",
    hero_trust_3: "24/7-Support",
    hero_image_caption: "Weltklasse-Chirurgen & VIP-Betreuung",
    hero_stat_response: "Ø Reaktionszeit",
    hero_stat_reviews: "1.200+ Bewertungen",

    stat_patients: "Betreute Patienten",
    stat_years: "Partner-Erfahrung",
    stat_countries: "Betreute Länder",
    stat_satisfaction: "Zufriedenheitsrate",

    treatments_eyebrow: "Was wir tun",
    treatments_title: "Unsere Premium-Behandlungen",
    treatments_subtitle: "All-Inclusive-Behandlungspakete von international akkreditierten Spezialisten.",
    learn_more: "Mehr erfahren",
    t1_title: "Gewichtsverlust",
    t1_desc: "Bariatrische Chirurgie, Schlauchmagen und Magenbypass mit lebenslanger Ernährungsberatung.",
    t2_title: "Ästhetische & Plastische Chirurgie",
    t2_desc: "Mummy Makeover, Nasenkorrektur und Body Contouring von zertifizierten Chirurgen.",
    t3_title: "Zahnbehandlungen",
    t3_desc: "Hollywood Smile, Zahnimplantate und Zirkonkronen in modernsten Kliniken.",
    t4_title: "Haartransplantation",
    t4_desc: "FUE-, DHI- und Saphir-Techniken für natürliche, dauerhafte Ergebnisse.",

    why_eyebrow: "Unser Versprechen",
    why_title: "Warum Wellbeing Abroad?",
    why_subtitle: "Wir kümmern uns um jedes Detail, damit Sie sich auf Ihre Genesung konzentrieren können.",
    why1_title: "JCI-akkreditierte Kliniken",
    why1_desc: "Wir arbeiten ausschließlich mit international akkreditierten Kliniken zusammen.",
    why2_title: "5-Sterne-Unterkunft",
    why2_desc: "Erholen Sie sich komfortabel in sorgfältig ausgewählten 5-Sterne-Hotels.",
    why3_title: "VIP-Flughafentransfers",
    why3_desc: "Private Transfers von Tür zu Tür während Ihres gesamten Aufenthalts.",
    why4_title: "24/7-Persönliche Betreuung",
    why4_desc: "Ein persönlicher Betreuer, der Ihre Muttersprache spricht – jederzeit.",

    journey_eyebrow: "So funktioniert's",
    journey_title: "5 einfache Schritte zu Ihrer Transformation",
    journey_subtitle: "Ein klarer, stressfreier Weg von der ersten Nachricht bis zur lebenslangen Nachsorge.",
    step1_title: "Kostenlose medizinische Beratung",
    step1_desc: "Teilen Sie uns Ihre Daten mit und erhalten Sie eine Experteneinschätzung – schnelle Antwort garantiert.",
    step2_title: "Behandlungsplanung & Ablauf",
    step2_desc: "Individueller Behandlungsplan, transparente Preise und vollständiger Ablauf.",
    step3_title: "Ankunft & VIP-Transfer",
    step3_desc: "Landen Sie in der Türkei und genießen Sie einen privaten Transfer zu Ihrem 5-Sterne-Hotel.",
    step4_title: "Behandlung & Pflege",
    step4_desc: "Ihr Eingriff wird von erfahrenen Chirurgen in akkreditierten Kliniken durchgeführt.",
    step5_title: "Genesung & lebenslange Nachsorge",
    step5_desc: "Erholen Sie sich, reisen Sie ab – mit lebenslanger Nachsorge an Ihrer Seite.",

    explore_eyebrow: "Heilen & entdecken",
    explore_title: "Erholen Sie sich im Herzen der Türkei",
    explore_subtitle: "Verbinden Sie Weltklasse-Behandlung mit der Schönheit der Türkei. Fragen Sie nach einem geführten Erholungsausflug in Ihrem Paket.",
    city_istanbul: "Istanbul",
    city_cappadocia: "Kappadokien",
    city_antalya: "Antalya",

    results_eyebrow: "Echte Ergebnisse",
    results_title: "Echte Transformationen, echte Geschichten",
    results_subtitle: "Patienten aus aller Welt haben uns ihre Reise anvertraut. Hier einige ihrer Geschichten.",
    before: "Vorher",
    after: "Nachher",
    review1_text: "„Vom ersten Anruf bis zum Heimflug war der Ablauf makellos. Mein Berater beantwortete jede Frage und die Ärzte waren Weltklasse. Ich bin überglücklich mit meinem Ergebnis.“",
    review1_name: "Sarah M.",
    review1_meta: "Haartransplantation · Großbritannien",
    review2_text: "„Die Betreuung in der Türkei übertraf alle meine Erwartungen. Die Klinik war makellos, der Chirurg unglaublich und mein Betreuer ließ mich wie zu Hause fühlen.“",
    review2_name: "Maria G.",
    review2_meta: "Mummy Makeover · Spanien",
    review3_text: "„Exzellente Betreuung, faire Preise und ein wirklich erstklassiges Erlebnis. Mein neues Hollywood-Lächeln hat mein Leben verändert. Sehr empfehlenswert.“",
    review3_name: "Ahmed K.",
    review3_meta: "Zahnbehandlung · Deutschland",

    form_eyebrow: "Kostenlose Beratung",
    form_title: "Starten Sie Ihre Reise noch heute",
    form_subtitle: "Füllen Sie das Formular aus. Wir versprechen eine schnelle Antwort unseres Expertenteams.",
    form_point1: "100 % kostenlose, unverbindliche Beratung",
    form_point2: "Individueller Behandlungsplan & Angebot",
    form_point3: "Ihre Daten sind privat und sicher",
    form_response_badge: "Durchschnittliche Reaktionszeit: 15 Minuten",
    label_name: "Vollständiger Name",
    ph_name: "z. B. Max Mustermann",
    label_email: "E-Mail-Adresse",
    ph_email: "sie@beispiel.de",
    label_phone: "Telefonnummer",
    ph_phone: "+49 1xx xxxxxxx",
    label_treatment: "Gewünschte Behandlung",
    opt_default: "Behandlung auswählen…",
    opt_other: "Andere / Noch unsicher",
    label_message: "Ihre Nachricht",
    ph_message: "Erzählen Sie uns kurz, wonach Sie suchen…",
    label_consent: "Ich stimme zu, von Wellbeing Abroad Travel bezüglich meiner Anfrage kontaktiert zu werden, und akzeptiere die Datenschutzerklärung.",
    btn_submit: "Meinen kostenlosen Behandlungsplan erhalten",
    form_success: "Vielen Dank! Ihre Anfrage ist eingegangen. Unsere Berater melden sich innerhalb von 15 Minuten bei Ihnen.",
    form_footnote: "Wir respektieren Ihre Privatsphäre. Ihre Daten werden niemals an Dritte weitergegeben.",

    footer_about: "Ihr vertrauenswürdiger Partner für Premium-All-Inclusive-Medizintourismus in der Türkei.",
    footer_links_title: "Schnelllinks",
    footer_treatments_title: "Behandlungen",
    footer_contact_title: "Kontakt",
    footer_address: "Istanbul, Türkei",
    footer_rights: "Alle Rechte vorbehalten.",
    footer_privacy: "Datenschutz",
    footer_terms: "Nutzungsbedingungen",

    sub_home: "Startseite",
    sub_included_title: "In jedem Paket enthalten",
    sub_included_subtitle: "Ihre Behandlung wird von der Ankunft bis zur Genesung vollständig betreut.",

    /* ---- Eingriffs-Showcase (gemeinsame medizinische Faktenlabels) ---- */
    procedure_label: "Eingriff",
    fact_section_title: "Eingriffsdaten & Genesung",
    fact_op_time: "Operationsdauer",
    fact_procedure_time: "Behandlungsdauer",
    fact_hospital_stay: "Krankenhausaufenthalt",
    fact_hotel_stay: "Hotelaufenthalt in der Türkei",
    fact_back_to_work: "Rückkehr zum Alltag",
    fact_total_stay: "Gesamtaufenthalt in der Türkei",
    fact_visits: "Erforderliche Besuche",
    fact_anesthesia: "Anästhesie",
    anesthesia_general: "Vollnarkose",
    anesthesia_local: "Lokalanästhesie",
    anesthesia_sedation: "Leichte Sedierung",
    anesthesia_local_sedation: "Lokalanästhesie + Sedierung",
    outpatient_none: "Keiner (ambulant)",
    showcase_img_placeholder: "Platzhalter — durch Ihr Bild ersetzen",

    /* WEIGHT LOSS */
    wl_meta_title: "Bariatrische Chirurgie in der Türkei | Wellbeing Abroad Travel",
    wl_meta_description: "Sichere, wirksame bariatrische Chirurgie in der Türkei — Schlauchmagen, Magenbypass und Magenballon mit JCI-akkreditierten Partnerkliniken.",
    wl_eyebrow: "Gewichtsverlust",
    wl_hero_title: "Verändern Sie Ihr Leben mit moderner bariatrischer Chirurgie",
    wl_hero_intro: "Gewinnen Sie Gesundheit und Vitalität zurück. Wir arbeiten mit den führenden JCI-akkreditierten Kliniken der Türkei und erfahrenen bariatrischen Chirurgen zusammen, um sichere, wirksame und lebensverändernde Lösungen zur Gewichtsreduktion anzubieten.",
    wl_sub_title: "Unsere bariatrischen Verfahren",
    wl_sub_subtitle: "Wählen Sie den Ansatz, der zu Ihren Zielen passt – jeder Plan wird von unserem medizinischen Team individuell erstellt.",
    wl_card1_title: "Schlauchmagen (Sleeve-Gastrektomie)",
    wl_card1_desc: "Minimalinvasiver Eingriff zur Verkleinerung des Magens für nachhaltigen Gewichtsverlust. Etwa 80 % des Magens werden entfernt, was die Hungerhormone senkt und ein früheres Sättigungsgefühl bewirkt.",
    wl_card1_op: "1–2 Stunden",
    wl_card1_hospital: "2–3 Nächte",
    wl_card1_hotel: "4–5 Nächte",
    wl_card1_work: "1–2 Wochen",
    wl_card2_title: "Magenbypass",
    wl_card2_desc: "Der Goldstandard für deutlichen Gewichtsverlust und die Behandlung metabolischer Erkrankungen wie Typ-2-Diabetes durch Umstrukturierung des Verdauungstrakts zur Reduzierung der Kalorienaufnahme.",
    wl_card2_op: "2–3 Stunden",
    wl_card2_hospital: "3–4 Nächte",
    wl_card2_hotel: "5–6 Nächte",
    wl_card2_work: "2–3 Wochen",
    wl_card3_title: "Magenballon",
    wl_card3_desc: "Eine nicht-chirurgische, temporäre Lösung, um Ihre Abnehmreise zu starten. Ein weicher Ballon wird endoskopisch platziert, um das Magenvolumen zu verringern — ganz ohne Schnitte.",
    wl_card3_op: "20–30 Minuten",
    wl_card3_hotel: "2–3 Nächte",
    wl_card3_work: "2–3 Tage",
    wl_cta_text: "Benötigen Sie detaillierte, auf Ihren Fall zugeschnittene Informationen? Kontaktieren Sie unsere medizinischen Berater für eine kostenlose Auswertung.",
    wl_cta_btn: "Kostenlose Auswertung erhalten",

    /* PLASTIC */
    ps_meta_title: "Ästhetische & Plastische Chirurgie in der Türkei | Wellbeing Abroad Travel",
    ps_meta_description: "Natürlich wirkende ästhetische und plastische Chirurgie in der Türkei mit zertifizierten Chirurgen — Mummy Makeover, Nasenkorrektur, Brust-OP und Body Contouring.",
    ps_eyebrow: "Ästhetische & Plastische Chirurgie",
    ps_hero_title: "Betonen Sie Ihre natürliche Schönheit in der Türkei",
    ps_hero_intro: "Erreichen Sie das Aussehen, das Sie sich immer gewünscht haben. Wir arbeiten mit zertifizierten plastischen Chirurgen zusammen und bieten individuelle, natürlich wirkende Ergebnisse – verbunden mit Weltklasse-Medizin und einem luxuriösen Genesungserlebnis.",
    ps_sub_title: "Unsere ästhetischen Verfahren",
    ps_sub_subtitle: "Maßgeschneiderte Behandlungen, abgestimmt auf Ihren Körper und Ihre Ziele.",
    ps_card1_title: "Mummy Makeover",
    ps_card1_desc: "Eine umfassende, individuelle Wiederherstellung Ihres Körpers vor der Schwangerschaft – meist kombiniert aus Bauchdeckenstraffung, Bruststraffung oder -vergrößerung und gezielter Fettabsaugung in einem geplanten Eingriff.",
    ps_card1_op: "3–5 Stunden",
    ps_card1_hospital: "2–3 Nächte",
    ps_card1_hotel: "7–10 Nächte",
    ps_card1_work: "2–4 Wochen",
    ps_card2_title: "Nasenkorrektur (Rhinoplastik)",
    ps_card2_desc: "Ästhetische und funktionelle Neuformung für perfekte Gesichtsharmonie – Nasenrücken, Spitze und Proportionen werden verfeinert, während Ihre natürliche Atmung erhalten oder verbessert wird.",
    ps_card2_op: "1–3 Stunden",
    ps_card2_hospital: "1 Nacht",
    ps_card2_hotel: "7 Nächte",
    ps_card2_work: "1–2 Wochen",
    ps_card3_title: "Brustoperationen",
    ps_card3_desc: "Vergrößerung, Straffung und Verkleinerung – individuell auf Ihren Körper und Ihre Ziele abgestimmt, mit Premium-Implantaten oder Eigengewebe für natürliche, ausgewogene Proportionen.",
    ps_card3_op: "1–3 Stunden",
    ps_card3_hospital: "1–2 Nächte",
    ps_card3_hotel: "5–7 Nächte",
    ps_card3_work: "1–2 Wochen",
    ps_card4_title: "Body Contouring",
    ps_card4_desc: "Moderne Fettabsaugung und Bauchdeckenstraffung für eine konturierte Silhouette – hartnäckige Fettpolster werden entfernt und erschlaffte Haut gestrafft für glatte, definierte Konturen.",
    ps_card4_op: "2–4 Stunden",
    ps_card4_hospital: "1–2 Nächte",
    ps_card4_hotel: "7 Nächte",
    ps_card4_work: "1–2 Wochen",
    ps_cta_text: "Bereit für den ersten Schritt? Vereinbaren Sie eine kostenlose Beratung, um Ihre ästhetischen Ziele zu besprechen.",
    ps_cta_btn: "Kostenlose Beratung vereinbaren",

    /* DENTAL */
    dt_meta_title: "Zahnbehandlungen in der Türkei | Wellbeing Abroad Travel",
    dt_meta_description: "Premium-Zahnpflege in der Türkei mit bis zu 70 % Ersparnis — Zahnimplantate, Hollywood Smile und Zirkonkronen aus Premium-Materialien.",
    dt_eyebrow: "Zahnbehandlungen",
    dt_hero_title: "Premium-Zahnpflege & das perfekte Hollywood-Lächeln",
    dt_hero_intro: "Erleben Sie Weltklasse-Zahnbehandlungen mit bis zu 70 % Kostenersparnis. Unsere Partnerkliniken verwenden modernste Technologie und Premium-Materialien wie Zirkon und E-max für Ihr perfektes Lächeln.",
    dt_sub_title: "Unsere Zahnbehandlungen",
    dt_sub_subtitle: "Premium-Materialien, erfahrene Zahnärzte und ein Lächeln, das nur für Sie gestaltet wird.",
    dt_card1_title: "Zahnimplantate",
    dt_card1_desc: "Titan-Lösungen mit lebenslanger Garantie, die fehlende Zähne natürlich ersetzen, mit dem Kieferknochen verwachsen und volle Kaukraft sowie ein selbstbewusstes Lächeln wiederherstellen.",
    dt_card1_time: "1–2 Stunden / Sitzung",
    dt_card1_visits: "2 Besuche",
    dt_card1_stay: "5–7 Tage",
    dt_card2_title: "Hollywood-Smile-Makeover",
    dt_card2_desc: "Komplettes Smile-Design mit Premium-Veneers, individuell gefertigt für Form, Farbe und Symmetrie – für ein makelloses, kamerareifes Lächeln.",
    dt_card2_time: "3–5 Tage",
    dt_card2_visits: "1 Besuch",
    dt_card2_stay: "5–7 Tage",
    dt_card3_title: "Zirkonkronen",
    dt_card3_desc: "Langlebige, metallfreie und hochästhetische Kronen, die die natürliche Transluzenz des Zahnschmelzes nachahmen – für starke, makellose Zähne, die jahrelang halten.",
    dt_card3_time: "2–4 Tage",
    dt_card3_visits: "1 Besuch",
    dt_card3_stay: "4–6 Tage",
    dt_cta_text: "Senden Sie uns Ihr Zahnröntgenbild für einen kostenlosen, umfassenden Behandlungsplan und Kostenvoranschlag.",
    dt_cta_btn: "Kostenlosen Behandlungsplan erhalten",

    /* HAIR */
    ht_meta_title: "Haartransplantation in der Türkei | Wellbeing Abroad Travel",
    ht_meta_description: "Dichte, natürlich aussehende Haartransplantationen in der Türkei — Saphir-FUE, DHI sowie Bart- & Augenbrauentransplantation von Elite-Spezialisten.",
    ht_eyebrow: "Haartransplantation",
    ht_hero_title: "Gewinnen Sie Ihr Selbstvertrauen mit modernen Haartransplantationen zurück",
    ht_hero_intro: "Die Türkei ist die unbestrittene Welthauptstadt der Haarwiederherstellung. Erleben Sie dichte, natürlich aussehende Haartransplantationen, die von Elite-Spezialisten mit den neuesten minimalinvasiven Techniken durchgeführt werden.",
    ht_sub_title: "Unsere Haartransplantationstechniken",
    ht_sub_subtitle: "Die richtige Technik für natürliche Dichte und dauerhafte Ergebnisse.",
    ht_card1_title: "Saphir-FUE",
    ht_card1_desc: "Präzise Schnitte mit Saphirklinge für schnellere Heilung und natürliche Dichte. Follikel werden einzeln entnommen und eingesetzt – für einen nahtlosen, nicht erkennbaren Haaransatz.",
    ht_card1_op: "6–8 Stunden",
    ht_card1_stay: "3 Tage",
    ht_card1_work: "3–5 Tage",
    ht_card2_title: "DHI (Direkte Haarimplantation)",
    ht_card2_desc: "Rasurfreie Optionen mit maximaler Überlebensrate der Haarfollikel. Grafts werden mit einem Choi-Implanter direkt eingesetzt – mit präziser Kontrolle über Winkel, Tiefe und Richtung.",
    ht_card2_op: "6–8 Stunden",
    ht_card2_stay: "3 Tage",
    ht_card2_work: "3–5 Tage",
    ht_card3_title: "Bart- & Augenbrauentransplantation",
    ht_card3_desc: "Spezialisierte Techniken zur Wiederherstellung der Gesichtsbehaarung – für vollere, natürlich wirkende Bärte und Augenbrauen, abgestimmt auf Ihre Gesichtszüge.",
    ht_card3_op: "4–6 Stunden",
    ht_card3_stay: "3 Tage",
    ht_card3_work: "3–5 Tage",
    ht_cta_text: "Erhalten Sie noch heute eine kostenlose Haaranalyse und Graft-Schätzung von unserem medizinischen Expertenteam.",
    ht_cta_btn: "Kostenlose Haaranalyse erhalten",
  },
};

/* ===================================================================
 * i18n ENGINE
 * =================================================================== */
const DEFAULT_LANG = "en";
const SUPPORTED = Object.keys(translations);

/** Apply a language across the whole document. */
function applyLanguage(lang) {
  if (!SUPPORTED.includes(lang)) lang = DEFAULT_LANG;
  const dict = translations[lang];
  const fallback = translations[DEFAULT_LANG];

  // Text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key] ?? fallback[key];
    if (value !== undefined) el.textContent = value;
  });

  // Placeholder attributes
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = dict[key] ?? fallback[key];
    if (value !== undefined) el.setAttribute("placeholder", value);
  });

  // Per-page <title> + meta description.
  // Pages declare their key via <body data-page-title="..." data-page-desc="...">.
  const body = document.body;
  const titleKey = body.getAttribute("data-page-title") || "meta_title";
  const descKey = body.getAttribute("data-page-desc") || "meta_description";
  if (dict[titleKey] || fallback[titleKey]) document.title = dict[titleKey] ?? fallback[titleKey];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && (dict[descKey] || fallback[descKey])) {
    metaDesc.setAttribute("content", dict[descKey] ?? fallback[descKey]);
  }

  // Reflect + persist
  document.documentElement.setAttribute("lang", lang);
  try { localStorage.setItem("wat_lang", lang); } catch (e) {}

  const switcher = document.getElementById("lang-switcher");
  if (switcher) switcher.value = lang;
}

/** Decide which language to load first. */
function detectInitialLanguage() {
  let saved = null;
  try { saved = localStorage.getItem("wat_lang"); } catch (e) {}
  if (saved && SUPPORTED.includes(saved)) return saved;

  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  return SUPPORTED.includes(browser) ? browser : DEFAULT_LANG;
}

/* ===================================================================
 * INIT + INTERACTIVITY (runs on every page)
 * =================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // ---- Language ----
  applyLanguage(detectInitialLanguage());
  const switcher = document.getElementById("lang-switcher");
  if (switcher) switcher.addEventListener("change", (e) => applyLanguage(e.target.value));

  // ---- Footer year ----
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile menu ----
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("hidden") === false;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.innerHTML = open
        ? '<i class="fa-solid fa-xmark text-xl"></i>'
        : '<i class="fa-solid fa-bars text-xl"></i>';
    });
    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
      });
    });
  }

  // ---- Navbar shadow on scroll ----
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => navbar.classList.toggle("shadow-md", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // ---- Scroll-reveal animations ----
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // ---- Lead form (front-end demo handler) ----
  const form = document.getElementById("lead-form");
  const success = document.getElementById("form-success");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // TODO: replace with a real submission (fetch to your backend / CRM).
      if (success) {
        success.classList.remove("hidden");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  }
});
