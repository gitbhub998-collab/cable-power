const stage1 = [
  {
    "questionEn": "What is the primary function of a rail signaling system?",
    "questionAr": "ما هي الوظيفة الأساسية لنظام إشارات السكك الحديدية؟",
    "optionsEn": {
      "A": "Powering the train",
      "B": "Controlling train movements and preventing collisions",
      "C": "Providing passenger Wi-Fi",
      "D": "Cleaning the tracks"
    },
    "optionsAr": {
      "A": "تزويد القطار بالطاقة",
      "B": "التحكم في حركة القطارات ومنع التصادمات",
      "C": "توفير شبكة واي فاي للركاب",
      "D": "تنظيف القضبان"
    },
    "hintAr": "الهدف الرئيسي للإشارات هو الأمان وتنظيم السير على القضبان لمنع الحوادث.",
    "answer": "B"
  },
  {
    "questionEn": "Which field element is used to electrically drive track switches to change routes?",
    "questionAr": "ما هو العنصر الميداني الذي يُستخدم لتشغيل محولات المسار (التحويلات) كهربائياً لتغيير مسار القطار؟",
    "optionsEn": {
      "A": "Track circuits",
      "B": "Point machines",
      "C": "Axle counters",
      "D": "Signals"
    },
    "optionsAr": {
      "A": "دوائر المسار",
      "B": "ماكينات التحويل",
      "C": "عدادات المحاور",
      "D": "الإشارات الضوئية"
    },
    "hintAr": "ابحث عن 'الماكينات' المسؤولة عن تحريك نقاط التقاء القضبان لتوجيه القطار.",
    "answer": "B"
  },
  {
    "questionEn": "What is the primary function of power cables in railway systems?",
    "questionAr": "ما هي الوظيفة الأساسية لكابلات الطاقة (Power cables) في أنظمة السكك الحديدية؟",
    "optionsEn": {
      "A": "Transmitting low-voltage control signals",
      "B": "Delivering high bulk electrical energy to drive equipment motors",
      "C": "Sending audio/video data",
      "D": "Detecting train presence"
    },
    "optionsAr": {
      "A": "نقل إشارات التحكم ذات الجهد المنخفض",
      "B": "توصيل طاقة كهربائية عالية لتشغيل محركات المعدات",
      "C": "إرسال بيانات الصوت والفيديو",
      "D": "اكتشاف وجود القطار"
    },
    "hintAr": "اسمها 'كابلات طاقة'، لذا فهي مسؤولة عن نقل كميات كبيرة من الكهرباء لتشغيل المحركات.",
    "answer": "B"
  },
  {
    "questionEn": "Control cables typically operate at which of the following voltage ranges?",
    "questionAr": "تعمل كابلات التحكم عادةً عند أي من نطاقات الجهد التالية؟",
    "optionsEn": {
      "A": "650V AC",
      "B": "1kV DC",
      "C": "24V DC to 110V DC",
      "D": "25kV AC"
    },
    "optionsAr": {
      "A": "650 فولت تيار متردد",
      "B": "1 كيلو فولت تيار مستمر",
      "C": "24 فولت إلى 110 فولت تيار مستمر",
      "D": "25 كيلو فولت تيار متردد"
    },
    "hintAr": "كابلات التحكم تعمل بجهد منخفض وتيار مستمر (DC) مقارنة بكابلات الطاقة.",
    "answer": "C"
  },
  {
    "questionEn": "Which type of cable connects trackside apparatus boxes directly to rail equipment?",
    "questionAr": "أي نوع من الكابلات يربط صناديق الأجهزة بجانب المسار مباشرةً بمعدات السكك الحديدية؟",
    "optionsEn": {
      "A": "Main signaling cables",
      "B": "Tail cables",
      "C": "Power distribution feeders",
      "D": "Overhead catenary lines"
    },
    "optionsAr": {
      "A": "كابلات الإشارات الرئيسية",
      "B": "كابلات الذيل (الكابلات الفرعية القصيرة)",
      "C": "مغذيات توزيع الطاقة",
      "D": "خطوط التغذية العلوية"
    },
    "hintAr": "هي كابلات قصيرة تشبه 'الذيل' تصل بين الصندوق الجانبي والمعدة القريبة منه.",
    "answer": "B"
  },
  {
    "questionEn": "In an armored railway cable, what is the primary function of the Inner Sheath (Bedding)?",
    "questionAr": "في كابلات السكك الحديدية المدرعة، ما هي الوظيفة الأساسية للغلاف الداخلي (Inner Sheath)؟",
    "optionsEn": {
      "A": "To provide high dielectric strength",
      "B": "To cushion internal cores against mechanical rubbing",
      "C": "To conduct electricity",
      "D": "To resist UV rays"
    },
    "optionsAr": {
      "A": "توفير قوة عزل كهربائي عالية",
      "B": "توسيد (حماية) الموصلات الداخلية من الاحتكاك الميكانيكي",
      "C": "توصيل الكهرباء",
      "D": "مقاومة الأشعة فوق البنفسجية"
    },
    "hintAr": "كلمة 'Bedding' تعني فرشة أو وسادة لحماية القلب الداخلي للكابل من ضغط الدرع المعدني.",
    "answer": "B"
  },
  {
    "questionEn": "Which material is commonly used for the conductor in railway cables?",
    "questionAr": "ما هي المادة شائعة الاستخدام للموصل (Conductor) في كابلات السكك الحديدية؟",
    "optionsEn": {
      "A": "PVC",
      "B": "High-purity Annealed Copper",
      "C": "XLPE",
      "D": "Steel Wire"
    },
    "optionsAr": {
      "A": "بولي فينيل كلوريد (PVC)",
      "B": "النحاس المُلدّن عالي النقاء",
      "C": "البولي إيثيلين المتشابك (XLPE)",
      "D": "أسلاك الفولاذ"
    },
    "hintAr": "المطلوب هو المادة التي تنقل الكهرباء بكفاءة عالية وليس مواد العزل أو التدريع.",
    "answer": "B"
  },
  {
    "questionEn": "Railway cables face electromagnetic interference (EMI) primarily from:",
    "questionAr": "تواجه كابلات السكك الحديدية تداخلاً كهرومغناطيسياً (EMI) بشكل أساسي من:",
    "optionsEn": {
      "A": "Rodent chewing",
      "B": "Water immersion",
      "C": "25kV AC overhead catenary power lines",
      "D": "Direct UV exposure"
    },
    "optionsAr": {
      "A": "قرض القوارض",
      "B": "الغمر بالمياه",
      "C": "خطوط الطاقة العلوية ذات الجهد العالي (25 كيلو فولت تيار متردد)",
      "D": "التعرض المباشر للأشعة فوق البنفسجية"
    },
    "hintAr": "التداخل الكهرومغناطيسي ينتج عن مصادر الجهد الكهربائي المرتفع جداً القريبة من المسار.",
    "answer": "C"
  },
  {
    "questionEn": "According to the 'Fail-Safe' concept, any cable defect must force signals to which state?",
    "questionAr": "وفقاً لمفهوم 'الأمان عند التعطل' (Fail-Safe)، يجب أن يجبر أي عطل في الكابل الإشارات على التحول إلى أي حالة؟",
    "optionsEn": {
      "A": "PROCEED",
      "B": "SLOW",
      "C": "STOP",
      "D": "REVERSE"
    },
    "optionsAr": {
      "A": "انطلق (استمر)",
      "B": "أبطئ",
      "C": "توقف",
      "D": "ارجع للخلف"
    },
    "hintAr": "في حالة حدوث أي خلل، أكثر وضع آمن للقطار هو التوقف التام.",
    "answer": "C"
  },
  {
    "questionEn": "Why are LSZH (Low Smoke Zero Halogen) cables used in underground tunnels?",
    "questionAr": "لماذا تُستخدم كابلات (LSZH - منخفضة الدخان وخالية من الهالوجين) في الأنفاق تحت الأرض؟",
    "optionsEn": {
      "A": "To increase train speed",
      "B": "To prevent toxic halogen gas emission",
      "C": "To provide higher voltage",
      "D": "To reduce electromagnetic interference"
    },
    "optionsAr": {
      "A": "لزيادة سرعة القطار",
      "B": "لمنع انبعاث غازات الهالوجين السامة",
      "C": "لتوفير جهد كهربائي أعلى",
      "D": "لتقليل التداخل الكهرومغناطيسي"
    },
    "hintAr": "الأنفاق أماكن مغلقة، وعند نشوب حريق يجب تجنب الاختناق بالأدخنة والغازات السامة.",
    "answer": "B"
  },
  {
    "questionEn": "How are railway cables protected against crosstalk and false signal activation?",
    "questionAr": "كيف تتم حماية كابلات السكك الحديدية ضد التداخل الإشاري (Crosstalk) وتفعيل الإشارات الخاطئة؟",
    "optionsEn": {
      "A": "Using bare copper wires",
      "B": "Using twisted pairs and aluminum foil shields",
      "C": "Using single-core heavy conductors",
      "D": "Using PVC outer sheaths only"
    },
    "optionsAr": {
      "A": "استخدام أسلاك نحاسية عارية",
      "B": "استخدام الأزواج المجدولة ودروع رقائق الألومنيوم",
      "C": "استخدام موصلات ثقيلة أحادية القلب",
      "D": "استخدام أغلفة خارجية من الـ PVC فقط"
    },
    "hintAr": "جدل الأسلاك وتغليفها برقائق معدنية عازلة يمنع تداخل الإشارات بين الأسلاك المتجاورة.",
    "answer": "B"
  },
  {
    "questionEn": "Which electrical testing method measures the degradation of core insulation over time?",
    "questionAr": "أي طريقة اختبار كهربائي تقيس تدهور عزل الموصلات بمرور الوقت؟",
    "optionsEn": {
      "A": "Time-Domain Reflectometry (TDR)",
      "B": "Insulation Resistance (Megger Test)",
      "C": "Voltage Division",
      "D": "Nodal Analysis"
    },
    "optionsAr": {
      "A": "قياس الانعكاس في المجال الزمني (TDR)",
      "B": "اختبار مقاومة العزل (اختبار الميجر)",
      "C": "تقسيم الجهد",
      "D": "التحليل العقدي"
    },
    "hintAr": "اسم الاختبار يحتوي على كلمة 'Insulation' (عزل).",
    "answer": "B"
  },
  {
    "questionEn": "What is the purpose of Time-Domain Reflectometry (TDR) in cable maintenance?",
    "questionAr": "ما هو الغرض من استخدام تقنية (TDR) في صيانة الكابلات؟",
    "optionsEn": {
      "A": "To measure the outer sheath's UV resistance",
      "B": "To send electrical pulses down the cable to locate short/open circuits to exact meters",
      "C": "To increase the voltage of the system",
      "D": "To prevent fungal growth"
    },
    "optionsAr": {
      "A": "لقياس مقاومة الغلاف الخارجي للأشعة فوق البنفسجية",
      "B": "لإرسال نبضات كهربائية عبر الكابل لتحديد مكان القصر أو القطع بالأمتار بدقة",
      "C": "لزيادة جهد النظام",
      "D": "لمنع نمو الفطريات"
    },
    "hintAr": "تعمل هذه التقنية مثل الرادار؛ ترسل نبضة وتقيس انعكاسها لتحديد مسافة العطل بدقة.",
    "answer": "B"
  },
  {
    "questionEn": "What ensures the survival of cables against severe environmental stress?",
    "questionAr": "ما الذي يضمن بقاء الكابلات وتحملها للضغوط البيئية القاسية؟",
    "optionsEn": {
      "A": "High voltage levels",
      "B": "Single-core configurations",
      "C": "Layered construction XLPE, Steel Armor, LSZH",
      "D": "Constant electrical current"
    },
    "optionsAr": {
      "A": "مستويات الجهد العالي",
      "B": "التكوينات أحادية القلب",
      "C": "البنية متعددة الطبقات (عزل XLPE، درع فولاذي، وغلاف LSZH)",
      "D": "التيار الكهربائي الثابت"
    },
    "hintAr": "الحماية تأتي من تعدد طبقات العزل والتدريع الفولاذي المحيطة بالكابل.",
    "answer": "C"
  },
  {
    "questionEn": "Track circuits and axle counters are used to:",
    "questionAr": "تُستخدم دوائر المسار وعدادات المحاور من أجل:",
    "optionsEn": {
      "A": "Deliver bulk electrical energy",
      "B": "Detect train presence on track blocks",
      "C": "Measure temperature swings",
      "D": "Drive track switches"
    },
    "optionsAr": {
      "A": "توصيل طاقة كهربائية كبيرة",
      "B": "اكتشاف وجود القطار في مقاطع المسار",
      "C": "قياس تقلبات درجات الحرارة",
      "D": "تشغيل محولات المسار"
    },
    "hintAr": "وظيفتها معرفة ما إذا كان جزء معين من السكة مشغولاً بقطار أم خالياً.",
    "answer": "B"
  },
  {
    "questionEn": "What do reliable railway cables carry to ensure safe train movements?",
    "questionAr": "ماذا تحمل كابلات السكك الحديدية الموثوقة لضمان حركة قطارات آمنة؟",
    "optionsEn": {
      "A": "Mechanical power",
      "B": "Vital signaling information",
      "C": "High-voltage electricity only",
      "D": "Wireless data"
    },
    "optionsAr": {
      "A": "طاقة ميكانيكية",
      "B": "معلومات إشارات حيوية (هامة للأمان)",
      "C": "كهرباء عالية الجهد فقط",
      "D": "بيانات لاسلكية"
    },
    "hintAr": "البيانات التي تنقلها الكابلات ضرورية وحيوية جداً لنظام الإشارات.",
    "answer": "B"
  },
  {
    "questionEn": "Copper cables carry electrical signals through:",
    "questionAr": "تحمل الكابلات النحاسية الإشارات الكهربائية من خلال:",
    "optionsEn": {
      "A": "A central shield",
      "B": "Optical fibers",
      "C": "Separated copper conductors",
      "D": "Wireless transmission"
    },
    "optionsAr": {
      "A": "درع مركزي",
      "B": "ألياف ضوئية",
      "C": "موصلات نحاسية منفصلة (معزولة عن بعضها)",
      "D": "نقل لاسلكي"
    },
    "hintAr": "يتكون الكابل النحاسي من عدة أسلاك نحاسية معزولة ومنفصلة داخل الكابل.",
    "answer": "C"
  },
  {
    "questionEn": "Coaxial cables are specifically designed to carry:",
    "questionAr": "تم تصميم الكابلات المحورية (Coaxial cables) خصيصاً لنقل:",
    "optionsEn": {
      "A": "High-frequency signals",
      "B": "Direct current (DC)",
      "C": "Low-voltage power",
      "D": "Water and fluids"
    },
    "optionsAr": {
      "A": "الإشارات عالية التردد",
      "B": "التيار المستمر (DC)",
      "C": "طاقة ذات جهد منخفض",
      "D": "المياه والسوائل"
    },
    "hintAr": "تُستخدم الكابلات المحورية (مثل كابل الدش) لنقل الإشارات ذات الترددات العالية دون فقد.",
    "answer": "A"
  }
];

window.quizQuestions = stage1;
