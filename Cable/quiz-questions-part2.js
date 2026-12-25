const stage2 = [
  {
    "questionEn": "What is a key difference between copper and coaxial cables in railway signaling?",
    "questionAr": "ما الفرق الرئيسي بين الكابلات النحاسية والكابلات المحورية في إشارات السكك الحديدية؟",
    "optionsEn": {"A":"Copper carries high-frequency signals only","B":"Copper uses separated conductors while coaxial uses a central conductor and shield","C":"Coaxial cables have no insulation","D":"Copper cables use Raman scattering"},
    "optionsAr": {"A":"النحاس يحمل إشارات عالية التردد فقط","B":"النحاس يستخدم موصلات منفصلة والمحوري موصلًا مركزيًا ودروعًا","C":"الكابلات المحورية بلا عزل","D":"الكابلات النحاسية تستخدم تشتت رامان"},
    "answer": "B"
  },
  {
    "questionEn": "Which parameters measure lost signal power and reflected signal power in coaxial cables?",
    "questionAr": "ما المعلمتان اللتان تقيسان فقد قدرة الإشارة وانعكاسها في الكابلات المحورية؟",
    "optionsEn": {"A":"Polarization index and dynamic cable rating","B":"Attenuation and return loss","C":"Contact resistance and shear-bolt torque","D":"Loop unbalance and spiking depth"},
    "optionsAr": {"A":"مؤشر الاستقطاب وتقدير الكابل الديناميكي","B":"التوهين وخسارة الارتداد","C":"مقاومة التلامس وعزم تثبيت البراغي","D":"عدم اتزان الحلقة وعمق الشوكة"},
    "answer": "B"
  },
  {
    "questionEn": "According to DC sheath voltage testing (IEC 60229), what is the minimum sheath insulation resistance?",
    "questionAr": "وفقًا لاختبار جهد غلاف التيار المستمر (IEC 60229)، ما الحد الأدنى لمقاومة عزل الغلاف؟",
    "optionsEn": {"A":"1 Ω·km","B":"50 μΩ","C":"10 MΩ·km","D":"100 Ω"},
    "optionsAr": {"A":"1 أوم·كيلومتر","B":"50 ميكروأوم","C":"10 ميجا أوم·كيلومتر","D":"100 أوم"},
    "answer": "C"
  },
  {
    "questionEn": "Which jacketing material prevents toxic halogen gas release during fires?",
    "questionAr": "أي مادة غلاف تمنع انبعاث غازات هالوجينية سامة أثناء الحريق؟",
    "optionsEn": {"A":"XLPE","B":"PVC","C":"LSZH","D":"EPR"},
    "optionsAr": {"A":"XLPE","B":"PVC","C":"LSZH","D":"EPR"},
    "answer": "C"
  },
  {
    "questionEn": "What is the purpose of cable spiking in safe repair procedures?",
    "questionAr": "ما غرض شوكة الكابل في إجراءات الإصلاح الآمنة؟",
    "optionsEn": {"A":"Testing high-voltage withstand for 60 minutes","B":"Driving a needle into the cable to ensure zero energy before cutting","C":"Measuring near-end crosstalk","D":"Calculating dynamic cable rating"},
    "optionsAr": {"A":"اختبار تحمل الجهد العالي لمدة 60 دقيقة","B":"غرز إبرة ميكانيكية للتأكد من انعدام الطاقة قبل القطع","C":"قياس التداخل القريب","D":"حساب تقدير الكابل الديناميكي"},
    "answer": "B"
  },
  {
    "questionEn": "Which common cable-testing mistake should be avoided?",
    "questionAr": "أي خطأ شائع في اختبار الكابلات يجب تجنبه؟",
    "optionsEn": {"A":"Inspecting the jacket","B":"Comparing every result with limits","C":"Testing with poor terminations or skipping required checks","D":"Recording test evidence"},
    "optionsAr": {"A":"فحص الغلاف","B":"مقارنة كل نتيجة بالحدود","C":"الاختبار بأطراف رديئة أو تخطي الفحوصات المطلوبة","D":"تسجيل أدلة الاختبار"},
    "answer": "C"
  }
];

window.quizQuestions = [...window.quizQuestions, ...stage2];
