const stage1 = [
  {
    "questionEn": "What is the primary function of a rail signaling system?",
    "questionAr": "ما هي الوظيفة الأساسية لنظام إشارات السكك الحديدية؟",
    "optionsEn": {"A":"Powering the train","B":"Controlling train movements and preventing collisions","C":"Providing passenger Wi-Fi","D":"Cleaning the tracks"},
    "optionsAr": {"A":"تزويد القطار بالطاقة","B":"التحكم في حركة القطارات ومنع التصادمات","C":"توفير واي فاي للركاب","D":"تنظيف القضبان"},
    "hintAr": "الهدف الأساسي لنظام الإشارات هو سلامة حركة القطارات.",
    "answer": "B"
  },
  {
    "questionEn": "Which field element is used to electrically drive track switches to change routes?",
    "questionAr": "أي عنصر ميداني يُستخدم لتحريك مفاتيح المسار كهربائياً لتغيير المسار؟",
    "optionsEn": {"A":"Track circuits","B":"Point machines","C":"Axle counters","D":"Signals"},
    "optionsAr": {"A":"دوائر المسار","B":"ماكينات التحويل","C":"عدادات المحاور","D":"الإشارات"},
    "hintAr": "هذه الماكينات تحرك سن القضبان.",
    "answer": "B"
  },
  {
    "questionEn": "What is the primary function of power cables in railway systems?",
    "questionAr": "ما هي الوظيفة الأساسية لكابلات القدرة في أنظمة السكك الحديدية؟",
    "optionsEn": {"A":"Transmitting low-voltage control signals","B":"Delivering high bulk electrical energy to drive equipment motors","C":"Sending audio/video data","D":"Detecting train presence"},
    "optionsAr": {"A":"نقل إشارات التحكم منخفضة الجهد","B":"توصيل طاقة كهربائية كبيرة لتشغيل محركات المعدات","C":"إرسال بيانات الصوت والفيديو","D":"كشف وجود القطار"},
    "hintAr": "كابلات القدرة تنقل كميات كبيرة من الطاقة.",
    "answer": "B"
  },
  {
    "questionEn": "Control cables typically operate at which voltage range?",
    "questionAr": "على أي نطاق جهد تعمل كابلات التحكم عادةً؟",
    "optionsEn": {"A":"650V AC","B":"1kV DC","C":"24V DC to 110V DC","D":"25kV AC"},
    "optionsAr": {"A":"650 فولت تيار متردد","B":"1 كيلو فولت تيار مستمر","C":"من 24 فولت إلى 110 فولت تيار مستمر","D":"25 كيلو فولت تيار متردد"},
    "hintAr": "كابلات التحكم تعمل بجهد منخفض.",
    "answer": "C"
  },
  {
    "questionEn": "Which cable connects trackside apparatus boxes directly to rail equipment?",
    "questionAr": "أي كابل يربط صناديق الأجهزة بجانب المسار مباشرةً بمعدات السكة؟",
    "optionsEn": {"A":"Main signaling cables","B":"Tail cables","C":"Power distribution feeders","D":"Overhead catenary lines"},
    "optionsAr": {"A":"كابلات الإشارات الرئيسية","B":"كابلات الذيل","C":"مغذيات توزيع القدرة","D":"خطوط الكاتناري العلوية"},
    "hintAr": "هي وصلات قصيرة من الصندوق إلى المعدة.",
    "answer": "B"
  },
  {
    "questionEn": "What is the primary function of the inner sheath (bedding) in an armored railway cable?",
    "questionAr": "ما هي الوظيفة الأساسية للغلاف الداخلي (Bedding) في كابل سكك حديدية مدرع؟",
    "optionsEn": {"A":"Providing high dielectric strength","B":"Cushioning internal cores against mechanical rubbing","C":"Conducting electricity","D":"Resisting UV rays"},
    "optionsAr": {"A":"توفير قوة عزل كهربائي عالية","B":"حماية القلوب الداخلية من الاحتكاك الميكانيكي","C":"توصيل الكهرباء","D":"مقاومة الأشعة فوق البنفسجية"},
    "hintAr": "الغلاف الداخلي يعمل كوسادة تحت الدرع.",
    "answer": "B"
  },
  {
    "questionEn": "Which material is commonly used for railway cable conductors?",
    "questionAr": "أي مادة تُستخدم عادةً لموصلات كابلات السكك الحديدية؟",
    "optionsEn": {"A":"PVC","B":"High-purity annealed copper","C":"XLPE","D":"Steel wire"},
    "optionsAr": {"A":"PVC","B":"نحاس مُلدّن عالي النقاء","C":"XLPE","D":"سلك فولاذي"},
    "hintAr": "الموصل الأكثر توصيلية شيوعاً هو النحاس.",
    "answer": "B"
  },
  {
    "questionEn": "Railway cables face electromagnetic interference primarily from:",
    "questionAr": "تواجه كابلات السكك الحديدية تداخلًا كهرومغناطيسيًا أساسًا من:",
    "optionsEn": {"A":"Rodent chewing","B":"Water immersion","C":"25kV AC overhead catenary power lines","D":"Direct UV exposure"},
    "optionsAr": {"A":"قرض القوارض","B":"الغمر بالمياه","C":"خطوط الكاتناري الهوائية 25 كيلو فولت تيار متردد","D":"التعرض المباشر للأشعة فوق البنفسجية"},
    "hintAr": "مصدر التداخل هو خطوط القدرة العلوية عالية الجهد.",
    "answer": "C"
  },
  {
    "questionEn": "According to the fail-safe concept, a cable defect must force signals to:",
    "questionAr": "وفقًا لمفهوم Fail-Safe، يجب أن يجبر عطل الكابل الإشارات على حالة:",
    "optionsEn": {"A":"PROCEED","B":"SLOW","C":"STOP","D":"REVERSE"},
    "optionsAr": {"A":"المضي قدمًا","B":"التباطؤ","C":"التوقف","D":"الرجوع للخلف"},
    "hintAr": "عند الشك في سلامة النظام يكون التوقف هو الحالة الآمنة.",
    "answer": "C"
  },
  {
    "questionEn": "Why are LSZH cables used in underground tunnels?",
    "questionAr": "لماذا تُستخدم كابلات LSZH في الأنفاق؟",
    "optionsEn": {"A":"To increase train speed","B":"To prevent toxic halogen gas emission","C":"To provide higher voltage","D":"To reduce electromagnetic interference"},
    "optionsAr": {"A":"لزيادة سرعة القطار","B":"لمنع انبعاث غازات هالوجينية سامة","C":"لتوفير جهد أعلى","D":"لتقليل التداخل الكهرومغناطيسي"},
    "hintAr": "LSZH تعني دخان منخفض وخالية من الهالوجين.",
    "answer": "B"
  },
  {
    "questionEn": "How are railway cables protected against crosstalk and false signal activation?",
    "questionAr": "كيف تُحمى كابلات السكك الحديدية من التداخل الإشاري والتفعيل الخاطئ للإشارات؟",
    "optionsEn": {"A":"Using bare copper wires","B":"Using twisted pairs and aluminum foil shields","C":"Using single-core heavy conductors","D":"Using PVC outer sheaths only"},
    "optionsAr": {"A":"استخدام أسلاك نحاسية عارية","B":"استخدام الأزواج المزدوجة ودروع رقائق الألومنيوم","C":"استخدام موصلات ثقيلة أحادية القلب","D":"استخدام غلاف PVC خارجي فقط"},
    "hintAr": "الجدل والدروع تقللان التداخل بين الدوائر.",
    "answer": "B"
  },
  {
    "questionEn": "Which test measures degradation of core insulation over time?",
    "questionAr": "أي اختبار يقيس تدهور عزل القلوب بمرور الوقت؟",
    "optionsEn": {"A":"Time-Domain Reflectometry","B":"Insulation resistance (Megger test)","C":"Voltage division","D":"Nodal analysis"},
    "optionsAr": {"A":"انعكاس المجال الزمني TDR","B":"مقاومة العزل باختبار الميجر","C":"تقسيم الجهد","D":"التحليل العقدي"},
    "hintAr": "اختبار الميجر يقيس مقاومة العزل.",
    "answer": "B"
  },
  {
    "questionEn": "What is the purpose of TDR in cable maintenance?",
    "questionAr": "ما غرض استخدام TDR في صيانة الكابلات؟",
    "optionsEn": {"A":"Measuring sheath UV resistance","B":"Locating short/open circuits to exact meters","C":"Increasing system voltage","D":"Preventing fungal growth"},
    "optionsAr": {"A":"قياس مقاومة الغلاف للأشعة فوق البنفسجية","B":"تحديد مواقع الدائرة القصيرة أو المفتوحة بالأمتار بدقة","C":"زيادة جهد النظام","D":"منع نمو الفطريات"},
    "hintAr": "يرسل TDR نبضات ويحدد العطل من الانعكاسات.",
    "answer": "B"
  },
  {
    "questionEn": "What helps cables survive severe environmental stress?",
    "questionAr": "ما الذي يساعد الكابلات على تحمل الإجهاد البيئي الشديد؟",
    "optionsEn": {"A":"High voltage levels","B":"Single-core configurations","C":"Layered XLPE, steel armor, and LSZH construction","D":"Constant current"},
    "optionsAr": {"A":"مستويات الجهد العالية","B":"التكوين أحادي القلب","C":"بنية متعددة الطبقات من XLPE والدرع الفولاذي وLSZH","D":"تيار كهربائي ثابت"},
    "hintAr": "تتألف الحماية من عدة طبقات عزل ودرع وغلاف.",
    "answer": "C"
  },
  {
    "questionEn": "Track circuits and axle counters are used to:",
    "questionAr": "تُستخدم دوائر المسار وعدادات المحاور من أجل:",
    "optionsEn": {"A":"Deliver bulk electrical energy","B":"Detect train presence on track blocks","C":"Measure temperature swings","D":"Drive track switches"},
    "optionsAr": {"A":"توصيل طاقة كهربائية كبيرة","B":"كشف وجود القطار على مقاطع المسار","C":"قياس تغيرات الحرارة","D":"تشغيل مفاتيح المسار"},
    "hintAr": "تحدد هاتان الطريقتان ما إذا كانت مقطع السكة مشغولاً.",
    "answer": "B"
  },
  {
    "questionEn": "What do reliable railway cables carry?",
    "questionAr": "ماذا تحمل كابلات السكك الحديدية الموثوقة؟",
    "optionsEn": {"A":"Mechanical power","B":"Vital signaling information","C":"High-voltage electricity only","D":"Wireless data"},
    "optionsAr": {"A":"طاقة ميكانيكية","B":"معلومات إشارات حيوية","C":"كهرباء عالية الجهد فقط","D":"بيانات لاسلكية"},
    "hintAr": "المعلومات المنقولة ضرورية لسلامة القطار.",
    "answer": "B"
  },
  {
    "questionEn": "Copper cables carry electrical signals through:",
    "questionAr": "تحمل الكابلات النحاسية الإشارات الكهربائية عبر:",
    "optionsEn": {"A":"A central shield","B":"Optical fibers","C":"Separated copper conductors","D":"Wireless transmission"},
    "optionsAr": {"A":"درع مركزي","B":"ألياف ضوئية","C":"موصلات نحاسية منفصلة","D":"نقل لاسلكي"},
    "hintAr": "الكابل النحاسي يحتوي موصلات نحاسية معزولة.",
    "answer": "C"
  },
  {
    "questionEn": "Coaxial cables are specifically designed to carry:",
    "questionAr": "صُممت الكابلات المحورية خصيصاً لنقل:",
    "optionsEn": {"A":"High-frequency signals","B":"Direct current","C":"Low-voltage power","D":"Water and fluids"},
    "optionsAr": {"A":"إشارات عالية التردد","B":"تيار مستمر","C":"قدرة منخفضة الجهد","D":"المياه والسوائل"},
    "hintAr": "الكابل المحوري مناسب للإشارات عالية التردد.",
    "answer": "A"
  },
  {
    "questionEn": "Which cable component carries the signal?",
    "questionAr": "أي مكون في الكابل مسؤول عن حمل الإشارة؟",
    "optionsEn": {"A":"Insulation","B":"Shielding","C":"Jacket","D":"Conductor"},
    "optionsAr": {"A":"العزل","B":"التدريع","C":"الغلاف","D":"الموصل"},
    "hintAr": "الموصل هو الوسط المعدني لسريان الإشارة.",
    "answer": "D"
  },
  {
    "questionEn": "What is the main function of cable insulation?",
    "questionAr": "ما الوظيفة الرئيسية لعزل الكابل؟",
    "optionsEn": {"A":"Carry the signal","B":"Separate and protect conductors","C":"Increase interference","D":"Block high-frequency signals"},
    "optionsAr": {"A":"حمل الإشارة","B":"فصل الموصلات وحمايتها","C":"زيادة التداخل","D":"حجب الإشارات عالية التردد"},
    "hintAr": "العزل يمنع التلامس وتسرب التيار.",
    "answer": "B"
  },
  {
    "questionEn": "What blocks interference in coaxial cables?",
    "questionAr": "ما الذي يمنع التداخل في الكابلات المحورية؟",
    "optionsEn": {"A":"Plastic core","B":"Extra copper","C":"Metal shielding","D":"Optical glass"},
    "optionsAr": {"A":"قلب بلاستيكي","B":"نحاس إضافي","C":"تدريع معدني","D":"زجاج بصري"},
    "hintAr": "الطبقة المعدنية تحمي من المجالات الخارجية.",
    "answer": "C"
  },
  {
    "questionEn": "Regulatory standards for railway cables are used to set:",
    "questionAr": "تُستخدم المعايير التنظيمية لكابلات السكك الحديدية لتحديد:",
    "optionsEn": {"A":"Optional guidelines","B":"Color coding only","C":"Mandatory requirements","D":"Cable pricing"},
    "optionsAr": {"A":"إرشادات اختيارية","B":"الترميز اللوني فقط","C":"متطلبات إلزامية","D":"أسعار الكابلات"},
    "hintAr": "معايير السلامة إلزامية وليست اختيارية.",
    "answer": "C"
  },
  {
    "questionEn": "In railway standards, what does IEC stand for?",
    "questionAr": "ماذا يعني الاختصار IEC في معايير السكك الحديدية؟",
    "optionsEn": {"A":"International Electrotechnical Commission","B":"Internal Electrical Codes","C":"Independent European Cables","D":"Indian Electrical Commission"},
    "optionsAr": {"A":"اللجنة الكهروتقنية الدولية","B":"الأكواد الكهربائية الداخلية","C":"الكابلات الأوروبية المستقلة","D":"اللجنة الكهربائية الهندية"},
    "hintAr": "IEC منظمة معايير كهروتقنية دولية.",
    "answer": "A"
  },
  {
    "questionEn": "EN standards refer to:",
    "questionAr": "تشير معايير EN إلى:",
    "optionsEn": {"A":"Egyptian National standards","B":"European standards","C":"Electrical Network codes","D":"Engineering Norms"},
    "optionsAr": {"A":"المعايير الوطنية المصرية","B":"المعايير الأوروبية","C":"أكواد الشبكات الكهربائية","D":"الأعراف الهندسية"},
    "hintAr": "EN اختصار للمعايير الأوروبية.",
    "answer": "B"
  },
  {
    "questionEn": "Visual cable checks include inspecting the jacket for:",
    "questionAr": "تشمل الفحوصات البصرية للكابل فحص الغلاف الخارجي بحثًا عن:",
    "optionsEn": {"A":"Voltage limits","B":"Cuts, cracks, or swelling","C":"Current leakage","D":"Reflected signals"},
    "optionsAr": {"A":"حدود الجهد","B":"القطوع والشقوق أو الانتفاخ","C":"تسرب التيار","D":"الإشارات المنعكسة"},
    "hintAr": "ابحث عن التلف الظاهر في الغلاف الخارجي.",
    "answer": "B"
  },
  {
    "questionEn": "During physical checks, cable diameter is compared against:",
    "questionAr": "أثناء الفحوصات المادية، يقارن قطر الكابل بـ:",
    "optionsEn": {"A":"Track length","B":"Train size","C":"Specification","D":"Earth resistance"},
    "optionsAr": {"A":"طول المسار","B":"حجم القطار","C":"المواصفات","D":"مقاومة الأرض"},
    "hintAr": "يجب مطابقة أبعاد الكابل للمواصفات.",
    "answer": "C"
  },
  {
    "questionEn": "Continuity testing primarily confirms:",
    "questionAr": "ما الذي يؤكده اختبار الاستمرارية أساسًا؟",
    "optionsEn": {"A":"The circuit is complete","B":"The insulation is broken","C":"The voltage is too high","D":"The signal is lost"},
    "optionsAr": {"A":"اكتمال الدائرة","B":"كسر العزل","C":"ارتفاع الجهد جدًا","D":"فقد الإشارة"},
    "hintAr": "الاستمرارية تؤكد عدم وجود قطع في الموصل.",
    "answer": "A"
  },
  {
    "questionEn": "An unbroken conductive path during continuity testing allows:",
    "questionAr": "المسار الموصل غير المنقطع أثناء اختبار الاستمرارية يسمح بـ:",
    "optionsEn": {"A":"Current to pass","B":"Current to stop","C":"Infinite resistance","D":"Interference to enter"},
    "optionsAr": {"A":"مرور التيار","B":"توقف التيار","C":"مقاومة لا نهائية","D":"دخول التداخل"},
    "hintAr": "المسار السليم يكون مسارًا موصلًا للتيار.",
    "answer": "A"
  },
  {
    "questionEn": "Insulation resistance testing reveals:",
    "questionAr": "يكشف اختبار مقاومة العزل عن:",
    "optionsEn": {"A":"Signal speed","B":"Current leakage","C":"Cable length","D":"Conductor size"},
    "optionsAr": {"A":"سرعة الإشارة","B":"تسرب التيار","C":"طول الكابل","D":"حجم الموصل"},
    "hintAr": "يقيس الاختبار قدرة العزل على منع التسرب.",
    "answer": "B"
  },
  {
    "questionEn": "A higher insulation resistance means:",
    "questionAr": "تعني مقاومة العزل الأعلى:",
    "optionsEn": {"A":"The cable is short-circuited","B":"More unwanted current escapes","C":"Less unwanted current can escape","D":"The conductor is broken"},
    "optionsAr": {"A":"وجود دائرة قصر","B":"تسرب تيار غير مرغوب فيه أكثر","C":"تسرب تيار غير مرغوب فيه أقل","D":"كسر الموصل"},
    "hintAr": "المقاومة الأعلى تعني عزلًا أفضل.",
    "answer": "C"
  },
  {
    "questionEn": "In coaxial cables, attenuation refers to:",
    "questionAr": "في الكابلات المحورية، يشير التوهين إلى:",
    "optionsEn": {"A":"Reflected signal power","B":"Increased voltage","C":"Signal power lost","D":"Insulation thickness"},
    "optionsAr": {"A":"قدرة الإشارة المنعكسة","B":"زيادة الجهد","C":"فقدان قدرة الإشارة","D":"سمك العزل"},
    "hintAr": "التوهين هو فقدان قدرة الإشارة.",
    "answer": "C"
  },
  {
    "questionEn": "In coaxial cables, return loss is:",
    "questionAr": "في الكابلات المحورية، خسارة الارتداد هي:",
    "optionsEn": {"A":"Reflected signal power","B":"Absorbed signal power","C":"Conductor resistance","D":"Current leakage"},
    "optionsAr": {"A":"قدرة الإشارة المنعكسة","B":"قدرة الإشارة الممتصة","C":"مقاومة الموصل","D":"تسرب التيار"},
    "hintAr": "تشير إلى انعكاس جزء من الإشارة إلى المصدر.",
    "answer": "A"
  },
  {
    "questionEn": "A cable test is considered a pass if:",
    "questionAr": "يعتبر اختبار الكابل ناجحًا إذا:",
    "optionsEn": {"A":"It is outside the required range","B":"It is exactly zero","C":"It is within the required range","D":"The tester ignores it"},
    "optionsAr": {"A":"كانت النتيجة خارج النطاق المطلوب","B":"كانت النتيجة صفراً بالضبط","C":"كانت النتيجة ضمن النطاق المطلوب","D":"تجاهلها الفاحص"},
    "hintAr": "النتيجة يجب أن تقع ضمن حدود المواصفة.",
    "answer": "C"
  },
  {
    "questionEn": "What does one cable-run failure mean?",
    "questionAr": "ماذا يعني فشل اختبار واحد لمسار الكابل؟",
    "optionsEn": {"A":"The cable can still be approved","B":"The cable is noncompliant","C":"The test should be skipped","D":"The standard should be changed"},
    "optionsAr": {"A":"يمكن اعتماد الكابل","B":"الكابل غير مطابق للمواصفات","C":"يجب تخطي الاختبار","D":"يجب تغيير المعيار"},
    "hintAr": "أي فشل مطلوب يعني عدم مطابقة الكابل.",
    "answer": "B"
  },
  {
    "questionEn": "Which is a common cable-testing mistake?",
    "questionAr": "أي مما يلي خطأ شائع في اختبار الكابلات؟",
    "optionsEn": {"A":"Checking every required limit","B":"Testing with poor terminations","C":"Recording evidence","D":"Comparing results with limits"},
    "optionsAr": {"A":"فحص كل حد مطلوب","B":"الاختبار باستخدام أطراف رديئة","C":"تسجيل الأدلة","D":"مقارنة النتائج بالحدود"},
    "hintAr": "التوصيلات الطرفية الرديئة تعطي قراءات غير موثوقة.",
    "answer": "B"
  }
];

window.quizQuestions = stage1;
