const CURRICULUM_DB = {
  levels: [
    {
      id: "level-0-5",
      badge: "TIER 01 // BASIC & ECED",
      title: { en: "Class 0 – 5 (ECED & Primary)", ne: "कक्षा ० – ५ (बालविकास र आधारभूत)" },
      desc: {
        en: "Early Childhood Phonics/Barakhari (Class 0) and CDC Integrated Primary Curriculum (Class 1–5).",
        ne: "कक्षा ० (बालविकास: अक्षर, गन्ती, बालगीत) तथा कक्षा १–५ को एकीकृत पाठ्यक्रम।"
      },
      classes: [
        {
          id: "class-0",
          name: { en: "Class 0 (ECED / Nursery–UKG)", ne: "कक्षा ० (बालविकास / नर्सरी–युकेजी)" },
          subtitle: { en: "Letters, Numbers, Colors & Good Habits", ne: "अक्षर, गन्ती, रङ र असल बानी" },
          subjects: [
            {
              id: "c0-abcd",
              name: { en: "English Alphabet & Phonics (ABCD)", ne: "अङ्ग्रेजी अक्षर र ध्वनि (ABCD)" },
              units: [
                {
                  unit: { en: "Unit 1: Capital & Small Letters (A–Z)", ne: "एकाइ १: ठूला र साना अक्षरहरू (A–Z)" },
                  book: {
                    en: "A for Apple 🍎 | B for Ball ⚽ | C for Cat 🐱 | D for Dog 🐶 | E for Elephant 🐘 | F for Fish 🐟. Every letter has a beginning sound (Phonics): A says /æ/, B says /b/, C says /k/.",
                    ne: "A बाट Apple (स्याउ) 🍎 | B बाट Ball (भकुन्डो) ⚽ | C बाट Cat (बिरालो) 🐱 | D बाट Dog (कुकुर) 🐶। हरेक अक्षरको आफ्नै ध्वनि (Phonics) हुन्छ।"
                  },
                  notes: {
                    en: "• Vowel Letters (5): A, E, I, O, U.\n• Consonant Letters (21): B, C, D, F, G...\n• Practice tracing from top to bottom lines.",
                    ne: "• स्वर अक्षर (५ वटा): A, E, I, O, U।\n• व्यञ्जन अक्षर (२१ वटा): B, C, D, F, G...\n• माथिबाट तल धर्का तानेर लेख्ने अभ्यास गर्ने।"
                  },
                  knowledge: {
                    en: "Why Phonics? Before reading full books, children connect shapes (letters) with real-world objects and sounds around their home.",
                    ne: "किन ध्वनि सिकाइन्छ? किताब पढ्नुअघि साना नानीबाबुले अक्षरको आकारलाई घरवरिपरिका वस्तु र आवाजसँग जोड्न सिक्छन्।"
                  },
                  svg: `<svg viewBox="0 0 420 150" width="100%" height="150"><rect x="15" y="20" width="110" height="110" rx="14" fill="#04152d" stroke="#00f0ff"/><text x="70" y="75" fill="#00f0ff" font-size="38" text-anchor="middle" font-family="Orbitron">A a</text><text x="70" y="108" fill="#fff" font-size="14" text-anchor="middle">Apple (स्याउ)</text><rect x="155" y="20" width="110" height="110" rx="14" fill="#04152d" stroke="#00f0ff"/><text x="210" y="75" fill="#00f0ff" font-size="38" text-anchor="middle" font-family="Orbitron">B b</text><text x="210" y="108" fill="#fff" font-size="14" text-anchor="middle">Ball (भकुन्डो)</text><rect x="295" y="20" width="110" height="110" rx="14" fill="#04152d" stroke="#00f0ff"/><text x="350" y="75" fill="#00f0ff" font-size="38" text-anchor="middle" font-family="Orbitron">C c</text><text x="350" y="108" fill="#fff" font-size="14" text-anchor="middle">Cat (बिरालो)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Fun Activity 1: Picture & Letter Matching (10 Practice Sets)", ne: "रमाइलो अभ्यास १: चित्र र अक्षर चिन्ने खेल (१० अभ्यास)" },
                  questions: [
                    { q: { en: "1. Which letter comes right after 'A'?", ne: "१. 'A' पछि कुन अक्षर आउँछ?" }, marks: "1 Star", a: { en: "B (B for Ball)", ne: "B (B बाट Ball)" } },
                    { q: { en: "2. 🍎 Apple starts with which letter?", ne: "२. 🍎 स्याउ (Apple) कुन अक्षरबाट सुरु हुन्छ?" }, marks: "1 Star", a: { en: "Letter A", ne: "A अक्षरबाट" } },
                    { q: { en: "3. Name any two Vowel letters.", ne: "३. कुनै दुईवटा Vowel अक्षरको नाम भन।" }, marks: "2 Stars", a: { en: "A and E (All vowels: A, E, I, O, U)", ne: "A र E (जम्मा स्वर अक्षर: A, E, I, O, U)" } },
                    { q: { en: "4. 🐟 Fish starts with which letter?", ne: "४. 🐟 माछा (Fish) कुन अक्षरबाट सुरु हुन्छ?" }, marks: "1 Star", a: { en: "Letter F", ne: "F अक्षरबाट" } },
                    { q: { en: "5. What is the small letter for 'D'?", ne: "५. ठूलो 'D' को सानो अक्षर (Small letter) कुन हो?" }, marks: "1 Star", a: { en: "d", ne: "d" } },
                    { q: { en: "6. 🐘 Elephant starts with which letter?", ne: "६. 🐘 हात्ती (Elephant) कुन अक्षरबाट सुरु हुन्छ?" }, marks: "1 Star", a: { en: "Letter E", ne: "E अक्षरबाट" } },
                    { q: { en: "7. Which letter comes between 'C' and 'E'?", ne: "७. 'C' र 'E' को बीचमा कुन अक्षर आउँछ?" }, marks: "1 Star", a: { en: "D", ne: "D" } },
                    { q: { en: "8. How many letters are there in English Alphabet?", ne: "८. अङ्ग्रेजी वर्णमालामा जम्मा कतिवटा अक्षर हुन्छन्?" }, marks: "2 Stars", a: { en: "26 Letters", ne: "२६ वटा अक्षर" } },
                    { q: { en: "9. 🌞 Sun starts with which letter?", ne: "९. 🌞 घाम (Sun) कुन अक्षरबाट सुरु हुन्छ?" }, marks: "1 Star", a: { en: "Letter S", ne: "S अक्षरबाट" } },
                    { q: { en: "10. What is the last letter of the alphabet?", ne: "१०. वर्णमालाको सबैभन्दा अन्तिम अक्षर कुन हो?" }, marks: "1 Star", a: { en: "Z (Z for Zebra)", ne: "Z (Z बाट Zebra)" } }
                  ]
                }
              ]
            },
            {
              id: "c0-nepali",
              name: { en: "Nepali Varnamala (क, ख, ग / अ, आ)", ne: "नेपाली वर्णमाला (स्वर र व्यञ्जन वर्ण)" },
              units: [
                {
                  unit: { en: "Unit 1: Swar & Byanjan Varna", ne: "एकाइ १: स्वर वर्ण (अ–अः) र व्यञ्जन वर्ण (क–ज्ञ)" },
                  book: {
                    en: "स्वर वर्ण: अ (अनार), आ (आँप), इ (इनार), ई (ईश्वर), उ (उखु), ऊ (ऊन)।\nव्यञ्जन वर्ण: क (कछुवा), ख (खरायो), ग (गमला), घ (घर)।",
                    ne: "स्वर वर्ण: अ (अनार), आ (आँप), इ (इनार), ई (ईश्वर), उ (उखु), ऊ (ऊन)।\nव्यञ्जन वर्ण: क (कछुवा), ख (खरायो), ग (गमला), घ (घर)।"
                  },
                  notes: {
                    en: "• डिको (माथिको धर्का) तानेर सफा अक्षर लेख्ने।\n• चित्र हेरेर उच्चारण गर्ने।",
                    ne: "• प्रत्येक नेपाली अक्षरको माथि डिको तानेर लेख्नुपर्छ।\n• चित्रसँग अक्षर मिलाएर उच्चारण गर्ने।"
                  },
                  knowledge: {
                    en: "Nepali uses the Devanagari script, where every letter is pronounced exactly as it is written.",
                    ne: "नेपाली भाषा देवनागरी लिपिमा लेखिन्छ, जसमा जस्तो बोलिन्छ त्यस्तै लेखिन्छ।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><rect x="20" y="20" width="110" height="100" rx="12" fill="#04152d" stroke="#00f0ff"/><text x="75" y="72" fill="#00f0ff" font-size="36" text-anchor="middle">क</text><text x="75" y="102" fill="#fff" font-size="14" text-anchor="middle">कछुवा</text><rect x="155" y="20" width="110" height="100" rx="12" fill="#04152d" stroke="#00f0ff"/><text x="210" y="72" fill="#00f0ff" font-size="36" text-anchor="middle">ख</text><text x="210" y="102" fill="#fff" font-size="14" text-anchor="middle">खरायो</text><rect x="290" y="20" width="110" height="100" rx="12" fill="#04152d" stroke="#00f0ff"/><text x="345" y="72" fill="#00f0ff" font-size="36" text-anchor="middle">ग</text><text x="345" y="102" fill="#fff" font-size="14" text-anchor="middle">गमला</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "अभ्यास १: नेपाली वर्णमाला पहिचान (१० प्रश्न)", ne: "अभ्यास १: नेपाली वर्णमाला पहिचान (१० प्रश्न)" },
                  questions: [
                    { q: { en: "१. 'क' पछि कुन अक्षर आउँछ?", ne: "१. 'क' पछि कुन अक्षर आउँछ?" }, marks: "1 Star", a: { en: "ख (ख बाट खरायो)", ne: "ख (ख बाट खरायो)" } },
                    { q: { en: "२. 'अ' बाट सुरु हुने एउटा फलको नाम भन।", ne: "२. 'अ' बाट सुरु हुने एउटा फलको नाम भन।" }, marks: "1 Star", a: { en: "अनार", ne: "अनार" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-1-5",
          name: { en: "Class 1 – 5 (Integrated Primary)", ne: "कक्षा १ – ५ (एकीकृत आधारभूत तह)" },
          subtitle: { en: "Mero Serophero, Nepali, English & Math", ne: "मेरो सेरोफेरो, नेपाली, अङ्ग्रेजी र गणित" },
          subjects: [
            {
              id: "c15-serophero",
              name: { en: "Our Surroundings (मेरो सेरोफेरो)", ne: "मेरो सेरोफेरो (Our Surroundings)" },
              units: [
                {
                  unit: { en: "Theme 1: Me, My Family & Cleanliness", ne: "क्षेत्र १: म, मेरो परिवार र व्यक्तिगत सरसफाइ" },
                  book: {
                    en: "We live together in a family with parents, grandparents, brothers, and sisters. Washing hands with soap before meals and brushing teeth twice a day keeps us healthy.",
                    ne: "हामी घरमा बुबा, आमा, हजुरबुबा, हजुरआमा र दाजुभाइ-दिदीबहिनीसँग मिलेर बस्छौं। खाना खानुअघि साबुनपानीले हात धुने र दिनको दुईपटक दाँत माझ्ने बानीले हामीलाई स्वस्थ राख्छ।"
                  },
                  notes: {
                    en: "• Nuclear Family (सानो परिवार) vs Joint Family (ठूलो परिवार).\n• Personal Hygiene: Bathing regularly, clipping nails, wearing clean clothes.",
                    ne: "• सानो परिवार र ठूलो परिवारको भिन्नता।\n• व्यक्तिगत सरसफाइ: नियमित नुहाउने, नङ काट्ने, सफा लुगा लगाउने।"
                  },
                  knowledge: {
                    en: "CDC Integrated Curriculum combines Science, Social Studies, and Health into 'Mero Serophero' so children learn life skills practically.",
                    ne: "नयाँ पाठ्यक्रमले विज्ञान, सामाजिक र स्वास्थ्य शिक्षालाई जोडेर 'मेरो सेरोफेरो' बनाएको छ, जसले व्यवहारिक जीवन सीप सिकाउँछ।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><circle cx="90" cy="70" r="45" fill="#04152d" stroke="#00f0ff"/><text x="90" y="75" fill="#fff" font-size="12" text-anchor="middle">म र परिवार</text><line x1="135" y1="70" x2="175" y2="70" stroke="#00f0ff" stroke-width="2"/><circle cx="220" cy="70" r="45" fill="#04152d" stroke="#00f0ff"/><text x="220" y="75" fill="#fff" font-size="12" text-anchor="middle">सरसफाइ</text><line x1="265" y1="70" x2="305" y2="70" stroke="#00f0ff" stroke-width="2"/><circle cx="350" cy="70" r="45" fill="#04152d" stroke="#00f0ff"/><text x="350" y="75" fill="#fff" font-size="12" text-anchor="middle">स्वस्थ जीवन</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Question No. 1: Short Questions (2 Marks Each)", ne: "प्रश्न नं. १: छोटो उत्तर आउने प्रश्नहरू (२ अङ्क)" },
                  questions: [
                    { q: { en: "1. Why should we wash our hands before eating?", ne: "१. खाना खानुअघि किन साबुनपानीले हात धुनुपर्छ?" }, marks: "2 Marks", a: { en: "To remove germs and dirt so we do not fall sick.", ne: "हातमा टाँसिएका कीटाणु र फोहोर पखाल्न तथा रोगबाट बच्न साबुनपानीले हात धुनुपर्छ।" } },
                    { q: { en: "2. Write any two good habits you follow at school.", ne: "२. विद्यालयमा तिमीले गर्ने कुनै दुई असल बानी लेख।" }, marks: "2 Marks", a: { en: "1. Respecting teachers and friends.\n2. Throwing waste only in the dustbin.", ne: "१. गुरुबा-गुरुआमा र साथीलाई आदर गर्ने।\n२. फोहोरलाई डस्टबिनमा मात्र फाल्ने।" } }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "level-6-10",
      badge: "TIER 02 // SECONDARY LEVEL (CDC NEPAL)",
      title: { en: "Class 6 – 10 (SEE & Basic Secondary)", ne: "कक्षा ६ – १० (आधारभूत र माध्यमिक तह)" },
      desc: {
        en: "5 dedicated class portals (Class 6, 7, 8, 9, 10) aligned with CDC Nepal's latest curriculum & SEE Exam Grid.",
        ne: "कक्षा ६, ७, ८, ९ र १० का ५ वटै कक्षाका छुट्टाछुट्टै पोर्टल—नयाँ पाठ्यक्रम र SEE परीक्षा ग्रिडमा आधारित।"
      },
      classes: [
        {
          id: "class-6",
          name: { en: "Class 6", ne: "कक्षा ६" },
          subtitle: { en: "CDC New Syllabus — Basic Level", ne: "नयाँ पाठ्यक्रम — आधारभूत तह" },
          subjects: [
            {
              id: "c6-nepali",
              name: { en: "Compulsory Nepali (अनिवार्य नेपाली)", ne: "अनिवार्य नेपाली (कक्षा ६)" },
              units: [
                {
                  unit: { en: "पाठ १: जन्मभूमि (कविता) र शब्दभण्डार", ne: "पाठ १: जन्मभूमि (कविता) र नेपाली व्याकरण" },
                  book: {
                    en: "‘जन्मभूमि’ कवितामा कविले आफ्नो मातृभूमि नेपालको प्राकृतिक सौन्दर्य, हिमाल, पहाड र तराईको महिमा गाएका छन्। जननी र जन्मभूमि स्वर्गभन्दा पनि महान् हुन्छन् भन्ने भाव यस पाठमा व्यक्त गरिएको छ।",
                    ne: "‘जन्मभूमि’ कवितामा कविले आफ्नो मातृभूमि नेपालको प्राकृतिक सौन्दर्य, हिमाल, पहाड र तराईको महिमा गाएका छन्। जननी र जन्मभूमि स्वर्गभन्दा पनि महान् हुन्छन् भन्ने भाव यस पाठमा व्यक्त गरिएको छ।"
                  },
                  notes: {
                    en: "• मुख्य भाव: मातृभूमिप्रतिको अगाध प्रेम र कर्तव्यबोध।\n• पर्यायवाची शब्द: जननी = आमा, माता | भूमि = धर्ती, पृथ्वी | हिमाल = गिरि, शैल।\n• व्याकरण (नामपद): व्यक्तिवाचक, जातिवाचक, समूहवाचक, द्रव्यवाचक र भाववाचक नाम।",
                    ne: "• मुख्य भाव: मातृभूमिप्रतिको अगाध प्रेम र कर्तव्यबोध।\n• पर्यायवाची शब्द: जननी = आमा, माता | भूमि = धर्ती, पृथ्वी | हिमाल = गिरि, शैल।\n• व्याकरण (नामपद): व्यक्तिवाचक, जातिवाचक, समूहवाचक, द्रव्यवाचक र भाववाचक नाम।"
                  },
                  knowledge: {
                    en: "यस पाठले विद्यार्थीमा राष्ट्रप्रेम, सामाजिक सद्भाव र शुद्ध नेपाली उच्चारण तथा लेखन सीपको विकास गराउँछ।",
                    ne: "यस पाठले विद्यार्थीमा राष्ट्रप्रेम, सामाजिक सद्भाव र शुद्ध नेपाली उच्चारण तथा लेखन सीपको विकास गराउँछ।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><rect x="20" y="20" width="115" height="100" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="77" y="65" fill="#00f0ff" font-size="14" text-anchor="middle">साहित्य विधा</text><text x="77" y="90" fill="#fff" font-size="12" text-anchor="middle">कविता, कथा, जीवनी</text><rect x="152" y="20" width="115" height="100" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="209" y="65" fill="#00f0ff" font-size="14" text-anchor="middle">शब्दभण्डार</text><text x="209" y="90" fill="#fff" font-size="12" text-anchor="middle">पर्यायवाची र विपरीतार्थी</text><rect x="285" y="20" width="115" height="100" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="342" y="65" fill="#00f0ff" font-size="14" text-anchor="middle">व्याकरण</text><text x="342" y="90" fill="#fff" font-size="12" text-anchor="middle">नाम, सर्वनाम, काल</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "प्रश्न नं. १: शब्दार्थ र व्याकरण (१ अङ्कका प्रश्नहरू)", ne: "प्रश्न नं. १: शब्दार्थ र व्याकरण (१ अङ्कका प्रश्नहरू)" },
                  questions: [
                    { q: { en: "१. ‘जननी’ शब्दको पर्यायवाची शब्द लेख्नुहोस्।", ne: "१. ‘जननी’ शब्दको पर्यायवाची शब्द लेख्नुहोस्।" }, marks: "1 Mark", a: { en: "आमा (माता)", ne: "आमा (माता)" } },
                    { q: { en: "२. ‘सगरमाथा’ कुन प्रकारको नामपद हो?", ne: "२. ‘सगरमाथा’ कुन प्रकारको नामपद हो?" }, marks: "1 Mark", a: { en: "व्यक्तिवाचक नाम", ne: "व्यक्तिवाचक नाम" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-7",
          name: { en: "Class 7", ne: "कक्षा ७" },
          subtitle: { en: "CDC New Syllabus — Basic Level", ne: "नयाँ पाठ्यक्रम — आधारभूत तह" },
          subjects: [
            {
              id: "c7-math",
              name: { en: "Mathematics (गणित)", ne: "अनिवार्य गणित (कक्षा ७)" },
              units: [
                {
                  unit: { en: "Unit 1: Sets (समूह)", ne: "एकाइ १: समूह (Sets)" },
                  book: {
                    en: "A well-defined collection of distinct objects is called a Set. Sets are denoted by capital letters (A, B, C) and elements are enclosed in curly brackets { }.",
                    ne: "सुपरिभाषित वस्तुहरूको सङ्ग्रहलाई समूह (Set) भनिन्छ। समूहलाई अङ्ग्रेजी ठूलो अक्षर (A, B, C) ले जनाइन्छ र सदस्यहरूलाई मझौला कोष्ठ { } भित्र लेखिन्छ।"
                  },
                  notes: {
                    en: "• Empty Set (खाली समूह): Ø or { }\n• Subset (उपसमूह): A ⊆ B\n• Union (संयोजन): A ∪ B | Intersection (प्रतिच्छेदन): A ∩ B",
                    ne: "• खाली समूह (Empty Set): Ø वा { }\n• उपसमूह (Subset): A ⊆ B\n• संयोजन (Union): A ∪ B | प्रतिच्छेदन (Intersection): A ∩ B"
                  },
                  knowledge: {
                    en: "Sets help organize data in computer databases, library catalogs, and logical filtering.",
                    ne: "कम्प्युटर डाटाबेस, पुस्तकालयको वर्गीकरण र दैनिक जीवनका वस्तुहरू व्यवस्थित गर्न समूह सिद्धान्त प्रयोग हुन्छ।"
                  },
                  svg: `<svg viewBox="0 0 420 150" width="100%" height="150"><circle cx="175" cy="75" r="52" fill="rgba(0,240,255,0.12)" stroke="#00f0ff" stroke-width="2"/><circle cx="245" cy="75" r="52" fill="rgba(0,102,255,0.18)" stroke="#38bdf8" stroke-width="2"/><text x="145" y="78" fill="#fff" font-size="14">Set A</text><text x="275" y="78" fill="#fff" font-size="14">Set B</text><text x="210" y="78" fill="#00f0ff" font-size="13" text-anchor="middle">A ∩ B</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Question No. 1: Short Questions (2 Marks)", ne: "प्रश्न नं. १: छोटो प्रश्नहरू (२ अङ्क)" },
                  questions: [
                    { q: { en: "1. If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∩ B.", ne: "१. यदि A = {1, 2, 3, 4} र B = {3, 4, 5, 6} भए A ∩ B पत्ता लगाउनुहोस्।" }, marks: "2 Marks", a: { en: "A ∩ B = {3, 4} (Common elements in both sets)", ne: "A ∩ B = {3, 4} (दुवै समूहमा साझा भएका सदस्यहरू)" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-8",
          name: { en: "Class 8 (BLE)", ne: "कक्षा ८ (आधारभूत तह परीक्षा)" },
          subtitle: { en: "Basic Level Examination Curriculum", ne: "आधारभूत तह उत्तीर्ण परीक्षा पाठ्यक्रम" },
          subjects: [
            {
              id: "c8-social",
              name: { en: "Social Studies & Human Value Education", ne: "सामाजिक अध्ययन तथा मानव मूल्य शिक्षा" },
              units: [
                {
                  unit: { en: "Unit 1: We and Our Society", ne: "एकाइ १: हामी र हाम्रो समाज" },
                  book: {
                    en: "Nepal is a federal democratic republic divided into 7 provinces and 753 local levels. Unity in diversity among various castes, languages, and religions is Nepal's core identity.",
                    ne: "नेपाल ७ प्रदेश र ७५३ स्थानीय तहमा विभाजित सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक मुलुक हो। विभिन्न जातजाति, भाषा र धर्मबीचको विविधतामा एकता नै नेपालको मुख्य पहिचान हो।"
                  },
                  notes: {
                    en: "• 7 Provinces: Koshi, Madhesh, Bagmati, Gandaki, Lumbini, Karnali, Sudurpashchim.\n• Local Levels: 6 Metropolitan, 11 Sub-metropolitan, 276 Municipalities, 460 Rural Municipalities.",
                    ne: "• ७ प्रदेश: कोशी, मधेश, बागमती, गण्डकी, लुम्बिनी, कर्णाली र सुदूरपश्चिम।\n• स्थानीय तह: ६ महानगरपालिका, ११ उपमहानगरपालिका, २७६ नगरपालिका र ४६० गाउँपालिका (जम्मा ७५३)।"
                  },
                  knowledge: {
                    en: "Understanding local governance helps citizens participate in community development and exercise constitutional rights.",
                    ne: "स्थानीय तहको संरचना बुझ्नाले नागरिकलाई समुदायको विकास र संवैधानिक अधिकार प्रयोग गर्न सक्षम बनाउँछ।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><rect x="135" y="12" width="150" height="32" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="210" y="33" fill="#00f0ff" font-size="13" text-anchor="middle">सङ्घीय सरकार (Federal)</text><line x1="210" y1="44" x2="210" y2="62" stroke="#00f0ff"/><rect x="135" y="62" width="150" height="32" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="210" y="83" fill="#fff" font-size="13" text-anchor="middle">७ प्रदेश सरकार (Provincial)</text><line x1="210" y1="94" x2="210" y2="108" stroke="#00f0ff"/><rect x="115" y="108" width="190" height="28" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="210" y="126" fill="#fff" font-size="12" text-anchor="middle">७५३ स्थानीय तह (Local Levels)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Question No. 1: BLE Model Questions (4 Marks)", ne: "प्रश्न नं. १: BLE मोडल प्रश्नहरू (४ अङ्क)" },
                  questions: [
                    { q: { en: "1. Write any four functions of a Rural Municipality or Municipality.", ne: "१. गाउँपालिका वा नगरपालिकाका कुनै चारवटा कामहरू लेख्नुहोस्।" }, marks: "4 Marks", a: { en: "1. Managing basic and secondary education.\n2. Operating local health posts and sanitation.\n3. Constructing local roads and drinking water projects.\n4. Vital registration (birth, marriage, death).", ne: "१. आधारभूत र माध्यमिक शिक्षाको व्यवस्थापन गर्नु।\n२. स्थानीय स्वास्थ्य चौकी र सरसफाइ सञ्चालन गर्नु।\n३. स्थानीय सडक र खानेपानी आयोजना निर्माण गर्नु।\n४. व्यक्तिगत घटना दर्ता (जन्म, विवाह, मृत्यु) गर्नु।" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-9",
          name: { en: "Class 9", ne: "कक्षा ९" },
          subtitle: { en: "Secondary Level — New Curriculum", ne: "माध्यमिक तह — नयाँ पाठ्यक्रम" },
          subjects: [
            {
              id: "c9-english",
              name: { en: "Compulsory English", ne: "अनिवार्य अङ्ग्रेजी (कक्षा ९)" },
              units: [
                {
                  unit: { en: "Unit 1: Travel and Holidays & Grammar (Tenses)", ne: "एकाइ १: यात्रा र बिदा (Travel & Grammar)" },
                  book: {
                    en: "Reading comprehension on eco-tourism in Nepal, writing travelogues, and mastering Present, Past, and Future tenses in context.",
                    ne: "नेपालको पर्या-पर्यटनसम्बन्धी पठन बोध, यात्रा संस्मरण लेखन, र काल (Tenses) को सही प्रयोग।"
                  },
                  notes: {
                    en: "• Present Simple: Sub + V1/V5 + Obj (Universal truths & habits).\n• Present Perfect: Sub + has/have + V3 + Obj.\n• Essay Structure: Introduction → Body Paragraphs → Conclusion.",
                    ne: "• Present Simple: Sub + V1/V5 + Obj\n• Present Perfect: Sub + has/have + V3 + Obj\n• निबन्ध लेखन: परिचय → मुख्य विषयवस्तु → निष्कर्ष।"
                  },
                  knowledge: {
                    en: "Communicative English builds global confidence for academic writing, presentations, and tourism hospitality.",
                    ne: "व्यावहारिक अङ्ग्रेजीले शैक्षिक लेखन, प्रस्तुतीकरण र पर्यटन क्षेत्रमा आत्मविश्वास बढाउँछ।"
                  },
                  svg: `<svg viewBox="0 0 420 130" width="100%" height="130"><rect x="20" y="30" width="110" height="70" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="75" y="70" fill="#00f0ff" font-size="13" text-anchor="middle">PAST (V2)</text><rect x="155" y="30" width="110" height="70" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="210" y="70" fill="#fff" font-size="13" text-anchor="middle">PRESENT (V1/V5)</text><rect x="290" y="30" width="110" height="70" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="345" y="70" fill="#00f0ff" font-size="13" text-anchor="middle">FUTURE (will+V1)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Question No. 1: Grammar Transformation (1 Mark Each)", ne: "प्रश्न नं. १: व्याकरण रूपान्तरण (१ अङ्क)" },
                  questions: [
                    { q: { en: "1. She visits Pokhara every winter. (Change into Past Simple)", ne: "१. She visits Pokhara every winter. (Past Simple मा बदल्नुहोस्)" }, marks: "1 Mark", a: { en: "She visited Pokhara last winter.", ne: "She visited Pokhara last winter." } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-10",
          name: { en: "Class 10 (SEE Board)", ne: "कक्षा १० (SEE परीक्षा बोर्ड)" },
          subtitle: { en: "Complete SEE Grid & 10-Probability Question Bank", ne: "SEE ग्रिड र १० सम्भावित प्रश्न बैंक" },
          subjects: [
            {
              id: "c10-science",
              name: { en: "Science & Technology (विज्ञान तथा प्रविधि)", ne: "विज्ञान तथा प्रविधि (कक्षा १०)" },
              units: [
                {
                  unit: { en: "Unit 1: Scientific Learning | Unit 2: Classification of Living Beings | Unit 4: Heredity | Unit 7: Motion & Force", ne: "एकाइ १: वैज्ञानिक सिकाइ | एकाइ २: सजीवहरूको वर्गीकरण | एकाइ ४: वंशानुक्रम | एकाइ ७: बल र चाल" },
                  book: {
                    en: "• Universal Law of Gravitation: Every body in the universe attracts every other body with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers: F = G(m1·m2)/d².\n• Five Kingdom Classification (R.H. Whittaker): Monera, Protista, Fungi, Plantae, Animalia.\n• Mendel's Laws of Inheritance: Law of Dominance, Law of Segregation, Law of Independent Assortment.",
                    ne: "• गुरुत्वाकर्षणको विश्वव्यापी नियम: ब्रह्माण्डमा रहेका प्रत्येक पिण्डले अर्को पिण्डलाई तिनीहरूको पिण्डको गुणनफलसँग समानुपातिक र तिनीहरूको केन्द्रबीचको दूरीको वर्गसँग व्युत्क्रमानुपातिक हुने बलले आकर्षण गर्दछन्: F = G(m1·m2)/d²।\n• पाँच जगत प्रणाली: मोनेरा, प्रोटिस्टा, फन्जाई, प्लान्टी र एनिमेलिया।\n• मेन्डलका वंशानुक्रमका नियमहरू: प्रबलताको नियम, लैङ्गिक शुद्धताको नियम र स्वतन्त्र गुण प्रसारणको नियम।"
                  },
                  notes: {
                    en: "• Value of G = 6.67 × 10⁻¹¹ Nm²/kg² (Constant everywhere).\n• Acceleration due to gravity (g) on Earth = 9.8 m/s² (Poles: 9.83 m/s², Equator: 9.78 m/s²).\n• Monohybrid Phenotypic Ratio = 3:1 | Genotypic Ratio = 1:2:1.",
                    ne: "• G को मान = 6.67 × 10⁻¹¹ Nm²/kg² (सर्वत्र समान रहन्छ)।\n• पृथ्वीको गुरुत्वप्रवेग (g) = 9.8 m/s² (ध्रुवमा 9.83 m/s², भूमध्यरेखामा 9.78 m/s²)।\n• मोनोहाइब्रिड क्रसमा फिनोटाइप अनुपात = 3:1 | जिनोटाइप अनुपात = 1:2:1।"
                  },
                  knowledge: {
                    en: "Gravitation keeps satellites in orbit around Earth for GPS and weather forecasting, while Genetics enables disease-resistant crops in agriculture.",
                    ne: "गुरुत्वाकर्षणकै कारण भू-उपग्रहहरू पृथ्वीको कक्षमा घुमेर मौसम पूर्वानुमान र सञ्चार सम्भव भएको छ, भने वंशानुक्रम विज्ञानले कृषिमा उन्नत बीउबिजन विकास गर्न मद्दत गर्छ।"
                  },
                  svg: `<svg viewBox="0 0 420 150" width="100%" height="150"><circle cx="110" cy="75" r="34" fill="#04152d" stroke="#00f0ff" stroke-width="2"/><text x="110" y="80" fill="#fff" font-size="13" text-anchor="middle">m₁</text><circle cx="310" cy="75" r="26" fill="#04152d" stroke="#00f0ff" stroke-width="2"/><text x="310" y="80" fill="#fff" font-size="13" text-anchor="middle">m₂</text><line x1="144" y1="75" x2="284" y2="75" stroke="#00f0ff" stroke-dasharray="5,5" stroke-width="2"/><text x="214" y="62" fill="#00f0ff" font-size="12" text-anchor="middle">F = G(m₁m₂)/d²</text><text x="214" y="96" fill="#7fa3c7" font-size="11" text-anchor="middle">Distance (d)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Question No. 1: Very Short Questions (1 Mark — 10 SEE Probable Questions)", ne: "प्रश्न नं. १: अति छोटो प्रश्नहरू (१ अङ्क — SEE का १० सम्भावित प्रश्न)" },
                  questions: [
                    { q: { en: "1. What is the SI unit of Universal Gravitational Constant (G)?", ne: "१. विश्वव्यापी गुरुत्वाकर्षण अचर (G) को SI एकाइ के हो?" }, marks: "1 Mark", a: { en: "Nm²/kg²", ne: "Nm²/kg²" } },
                    { q: { en: "2. Which kingdom includes unicellular prokaryotic organisms like Bacteria?", ne: "२. ब्याक्टेरिया जस्ता एककोषीय प्रोकारियोटिक जीव कुन जगतमा पर्दछन्?" }, marks: "1 Mark", a: { en: "Kingdom Monera", ne: "मोनेरा जगत (Kingdom Monera)" } },
                    { q: { en: "3. Write the phenotypic ratio of Mendel's monohybrid cross in F₂ generation.", ne: "३. मेन्डलको मोनोहाइब्रिड क्रसमा F₂ पुस्ताको फिनोटाइप अनुपात लेख्नुहोस्।" }, marks: "1 Mark", a: { en: "3 : 1", ne: "३ : १" } },
                    { q: { en: "4. What is the weight of a body at the center of the Earth?", ne: "४. पृथ्वीको केन्द्रमा कुनै वस्तुको तौल कति हुन्छ?" }, marks: "1 Mark", a: { en: "Zero (0 N), because g = 0 at the center of the Earth.", ne: "शून्य (0 N), किनकि पृथ्वीको केन्द्रमा गुरुत्वप्रवेग (g) शून्य हुन्छ।" } },
                    { q: { en: "5. Name the female honeybee that lays eggs in a hive.", ne: "५. घारमा फुल पार्ने पोथी मौरीलाई के भनिन्छ?" }, marks: "1 Mark", a: { en: "Queen Bee (रानी मौरी)", ne: "रानी मौरी (Queen Bee)" } },
                    { q: { en: "6. State Pascal's Law.", ne: "६. पास्कलको नियम लेख्नुहोस्।" }, marks: "1 Mark", a: { en: "Pressure exerted on a confined liquid is transmitted equally and perpendicular in all directions.", ne: "बन्द भाँडामा रहेको तरल पदार्थको कुनै भागमा चाप दिँदा उक्त चाप सबैतिर बराबर र लम्ब रूपले प्रसारण हुन्छ।" } },
                    { q: { en: "7. Which lens is used to correct Myopia (short-sightedness)?", ne: "७. अदूरदृष्टि (Myopia) को कमजोरी हटाउन कुन लेन्स प्रयोग गरिन्छ?" }, marks: "1 Mark", a: { en: "Concave Lens (कन्केभ लेन्स)", ne: "कन्केभ लेन्स (Concave Lens)" } },
                    { q: { en: "8. Write the molecular formula of Acetylene (Ethyne).", ne: "८. एसिटिलिन (Ethyne) को अणुसूत्र लेख्नुहोस्।" }, marks: "1 Mark", a: { en: "C₂H₂", ne: "C₂H₂" } },
                    { q: { en: "9. What is the main ore of Aluminium?", ne: "९. आल्मुनियमको मुख्य धाउ (Ore) कुन हो?" }, marks: "1 Mark", a: { en: "Bauxite (Al₂O₃·2H₂O)", ne: "बक्साइट (Bauxite)" } },
                    { q: { en: "10. Define Free Fall.", ne: "१०. स्वतन्त्र खसाइ (Free Fall) भनेको के हो?" }, marks: "1 Mark", a: { en: "When an object falls towards the Earth solely under the influence of gravity without any external resistance.", ne: "कुनै बाह्य अवरोध बिना गुरुत्वबलको मात्र प्रभावमा वस्तु पृथ्वीतिर खस्ने अवस्थालाई स्वतन्त्र खसाइ भनिन्छ।" } }
                  ]
                },
                {
                  qGroup: { en: "Question No. 2: Analytical & Numerical Questions (4 Marks — SEE Model)", ne: "प्रश्न नं. २: विश्लेषणात्मक र गणितीय प्रश्नहरू (४ अङ्क — SEE मोडल)" },
                  questions: [
                    { q: { en: "1. Calculate the gravitational force between two spheres of mass 100 kg and 200 kg kept 2 meters apart. (G = 6.67 × 10⁻¹¹ Nm²/kg²)", ne: "१. २ मिटरको दूरीमा राखिएका 100 kg र 200 kg पिण्ड भएका दुई गोलाहरूबीच उत्पन्न हुने गुरुत्वाकर्षण बल हिसाब गर्नुहोस्।" }, marks: "4 Marks", a: { en: "Given: m₁ = 100 kg, m₂ = 200 kg, d = 2 m, G = 6.67 × 10⁻¹¹ Nm²/kg²\nFormula: F = G(m₁·m₂)/d²\nF = (6.67 × 10⁻¹¹ × 100 × 200) / (2)²\nF = (6.67 × 10⁻¹¹ × 20000) / 4\nF = 3.335 × 10⁻⁷ N.", ne: "दिइएको: m₁ = 100 kg, m₂ = 200 kg, d = 2 m\nसूत्र: F = G(m₁·m₂)/d²\nF = (6.67 × 10⁻¹¹ × 100 × 200) / 4 = 3.335 × 10⁻⁷ N।" } }
                  ]
                }
              ]
            },
            {
              id: "c10-nepali",
              name: { en: "Compulsory Nepali (अनिवार्य नेपाली — SEE)", ne: "अनिवार्य नेपाली (कक्षा १० — SEE)" },
              units: [
                {
                  unit: { en: "पाठ १: उज्यालो यात्रा (कविता) | पाठ २: घरझगडा (कथा) | पाठ ३: चिकित्सा विज्ञान र आयुर्वेद (निबन्ध)", ne: "पाठ १: उज्यालो यात्रा (कविता) | पाठ २: घरझगडा (कथा) | पाठ ३: चिकित्सा विज्ञान र आयुर्वेद (निबन्ध)" },
                  book: {
                    en: "• पाठ १ (उज्यालो यात्रा): कवि रामप्रसाद ज्ञवालीद्वारा रचित यस कविताले अन्धकार, निराशा र कुरीतिलाई चिर्दै ज्ञान र परिश्रमको उज्यालो बाटोमा हिँड्न प्रेरित गर्दछ।\n• पाठ २ (घरझगडा): बद्रीनाथ भट्टराईको ऐतिहासिक कथा जसमा राजपरिवारको आन्तरिक कलहले राष्ट्रलाई कमजोर बनाउँछ भन्ने सन्देश छ।\n• व्याकरण खण्ड: वर्णविन्यास, पदवर्ग (नाम, सर्वनाम, विशेषण, क्रियापद, अव्यय), काल, पक्ष, भाव, वाच्य र वाक्य संश्लेषण-विश्लेषण।",
                    ne: "• पाठ १ (उज्यालो यात्रा): कवि रामप्रसाद ज्ञवालीद्वारा रचित यस कविताले अन्धकार, निराशा र कुरीतिलाई चिर्दै ज्ञान र परिश्रमको उज्यालो बाटोमा हिँड्न प्रेरित गर्दछ।\n• पाठ २ (घरझगडा): बद्रीनाथ भट्टराईको ऐतिहासिक कथा जसमा राजपरिवारको आन्तरिक कलहले राष्ट्रलाई कमजोर बनाउँछ भन्ने सन्देश छ।\n• व्याकरण खण्ड: वर्णविन्यास, पदवर्ग (नाम, सर्वनाम, विशेषण, क्रियापद, अव्यय), काल, पक्ष, भाव, वाच्य र वाक्य संश्लेषण-विश्लेषण।"
                  },
                  notes: {
                    en: "• सप्रसङ्ग व्याख्या लेख्ने तरिका: १. परिचय (कवि/लेखक र पाठको नाम) → २. व्याख्या (मुख्य भाव) → ३. निष्कर्ष।\n• निबन्ध लेखन (२५० शब्द): शीर्षक, भूमिका, विषयवस्तुको विस्तार र उपसंहार।",
                    ne: "• सप्रसङ्ग व्याख्या लेख्ने तरिका: १. परिचय (कवि/लेखक र पाठको नाम) → २. व्याख्या (मुख्य भाव) → ३. निष्कर्ष।\n• निबन्ध लेखन (२५० शब्द): शीर्षक, भूमिका, विषयवस्तुको विस्तार र उपसंहार।"
                  },
                  knowledge: {
                    en: "नेपाली साहित्यका विभिन्न विधा (कविता, कथा, निबन्ध, जीवनी, मनोवाद) ले विद्यार्थीमा सिर्जनात्मक लेखन, तार्किक अभिव्यक्ति र मौलिक संस्कृतिको ज्ञान दिन्छ।",
                    ne: "नेपाली साहित्यका विभिन्न विधा (कविता, कथा, निबन्ध, जीवनी, मनोवाद) ले विद्यार्थीमा सिर्जनात्मक लेखन, तार्किक अभिव्यक्ति र मौलिक संस्कृतिको ज्ञान दिन्छ।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><rect x="18" y="22" width="118" height="96" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="77" y="64" fill="#00f0ff" font-size="13" text-anchor="middle">पद्य र गद्य</text><text x="77" y="88" fill="#fff" font-size="11" text-anchor="middle">कविता, कथा, निबन्ध</text><rect x="151" y="22" width="118" height="96" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="210" y="64" fill="#00f0ff" font-size="13" text-anchor="middle">प्रयोगात्मक व्याकरण</text><text x="210" y="88" fill="#fff" font-size="11" text-anchor="middle">पदवर्ग, काल, वाच्य</text><rect x="284" y="22" width="118" height="96" rx="10" fill="#04152d" stroke="#00f0ff"/><text x="343" y="64" fill="#00f0ff" font-size="13" text-anchor="middle">सिर्जनात्मक लेखन</text><text x="343" y="88" fill="#fff" font-size="11" text-anchor="middle">निबन्ध, चिठी, व्याख्या</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "प्रश्न नं. १: SEE नेपाली व्याकरण र बोध (१ अङ्कका १० प्रश्न)", ne: "प्रश्न नं. १: SEE नेपाली व्याकरण र बोध (१ अङ्कका १० प्रश्न)" },
                  questions: [
                    { q: { en: "१. ‘उज्यालो यात्रा’ कविताका कवि को हुन्?", ne: "१. ‘उज्यालो यात्रा’ कविताका कवि को हुन्?" }, marks: "1 Mark", a: { en: "रामप्रसाद ज्ञवाली", ne: "रामप्रसाद ज्ञवाली" } },
                    { q: { en: "२. ‘ऊ सधैँ मिहिनेत गर्छ।’ यस वाक्यमा ‘सधैँ’ कुन पदवर्ग हो?", ne: "२. ‘ऊ सधैँ मिहिनेत गर्छ।’ यस वाक्यमा ‘सधैँ’ कुन पदवर्ग हो?" }, marks: "1 Mark", a: { en: "क्रियायोगी (अव्यय)", ne: "क्रियायोगी (अव्यय)" } },
                    { q: { en: "३. ‘भाइले चिठी लेख्यो।’ यस वाक्यलाई कर्मवाच्यमा बदल्नुहोस्।", ne: "३. ‘भाइले चिठी लेख्यो।’ यस वाक्यलाई कर्मवाच्यमा बदल्नुहोस्।" }, marks: "1 Mark", a: { en: "भाइद्वारा चिठी लेखियो।", ne: "भाइद्वारा चिठी लेखियो।" } }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "level-11-12",
      badge: "TIER 03 // HIGHER SECONDARY (NEB)",
      title: { en: "Class 11 – 12 (+2 NEB Board)", ne: "कक्षा ११ – १२ (+२ राष्ट्रिय परीक्षा बोर्ड)" },
      desc: {
        en: "NEB Science, Management, and Humanities streams with board exam models and conceptual diagrams.",
        ne: "विज्ञान (Science), व्यवस्थापन (Management) र मानविकी संकायका विषय, नोट्स र बोर्ड परीक्षा मोडल।"
      },
      classes: [
        {
          id: "class-11-12-sci",
          name: { en: "Class 11 & 12 — Science Stream", ne: "कक्षा ११ र १२ — विज्ञान संकाय" },
          subtitle: { en: "Physics, Chemistry, Biology, Mathematics", ne: "भौतिकशास्त्र, रसायनशास्त्र, जीवविज्ञान र गणित" },
          subjects: [
            {
              id: "neb-physics",
              name: { en: "Physics (Class 11 & 12 NEB)", ne: "भौतिकशास्त्र (कक्षा ११ र १२)" },
              units: [
                {
                  unit: { en: "Mechanics, Thermodynamics, Optics & Modern Physics", ne: "मेकानिक्स, थर्मोडायनामिक्स, अप्टिक्स र आधुनिक भौतिकशास्त्र" },
                  book: {
                    en: "• Class 11 Core: Kinematics, Laws of Motion, Work-Energy-Power, Circular Motion, Gravitation, Heat & Thermodynamics, Electrostatics.\n• Class 12 Core: Rotational Dynamics, Fluid Statics, Wave Optics (Interference & Diffraction), Electromagnetism, Semiconductor Devices (Diodes & Transistors), Radioactivity.",
                    ne: "• कक्षा ११ मुख्य एकाइ: मेकानिक्स, ताप र थर्मोडायनामिक्स, अप्टिक्स, र स्थिर विद्युत।\n• कक्षा १२ मुख्य एकाइ: रोटेसनल डाइनामिक्स, वेभ अप्टिक्स, विद्युत चुम्बकत्व, सेमिकन्डक्टर (डायोड र ट्रान्जिस्टर) र आधुनिक भौतिकशास्त्र।"
                  },
                  notes: {
                    en: "• Moment of Inertia of a solid sphere: I = (2/5)MR².\n• Fringe width in Young's Double Slit Experiment: β = λD/d.\n• Einstein's Photoelectric Equation: hf = Φ₀ + K_max.",
                    ne: "• ठोस गोलाको जडत्व आघूर्ण: I = (2/5)MR²।\n• आइन्स्टाइनको फोटोइलेक्ट्रिक समीकरण: hf = Φ₀ + K_max।"
                  },
                  knowledge: {
                    en: "Semiconductor physics powers every microchip, smartphone, and solar panel in the modern world.",
                    ne: "सेमिकन्डक्टर भौतिकशास्त्रकै आधारमा आजका मोबाइल, कम्प्युटर चिप्स र सोलार प्यानलहरू बनेका हुन्।"
                  },
                  svg: `<svg viewBox="0 0 420 140" width="100%" height="140"><polygon points="150,115 210,25 270,115" fill="rgba(0,240,255,0.1)" stroke="#00f0ff" stroke-width="2"/><line x1="70" y1="80" x2="173" y2="80" stroke="#fff" stroke-width="2"/><line x1="247" y1="80" x2="350" y2="98" stroke="#00f0ff" stroke-width="2"/><text x="210" y="132" fill="#7fa3c7" font-size="11" text-anchor="middle">Dispersion of Light through Prism (Optics)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "NEB Board Model: Short & Long Questions (5 Marks)", ne: "NEB बोर्ड मोडल: छोटो र लामो प्रश्नहरू (५ अङ्क)" },
                  questions: [
                    { q: { en: "1. State and prove Bernoulli's theorem for the steady flow of an incompressible, non-viscous liquid.", ne: "१. बर्नौलीको प्रमेय (Bernoulli's Theorem) लेख्नुहोस् र प्रमाणित गर्नुहोस्।" }, marks: "5 Marks", a: { en: "Statement: For an ideal fluid in streamline flow, the sum of pressure energy, kinetic energy, and potential energy per unit volume remains constant: P + ½ρv² + ρgh = Constant.", ne: "कथन: आदर्श तरल पदार्थको धाराप्रवाहमा प्रति एकाइ आयतनको चाप शक्ति, गति शक्ति र स्थिति शक्तिको योगफल सधैँ स्थिर रहन्छ: P + ½ρv² + ρgh = Constant।" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "class-11-12-mgmt",
          name: { en: "Class 11 & 12 — Management Stream", ne: "कक्षा ११ र १२ — व्यवस्थापन संकाय" },
          subtitle: { en: "Accountancy, Economics, Business Studies", ne: "लेखाशास्त्र, अर्थशास्त्र र व्यवसाय अध्ययन" },
          subjects: [
            {
              id: "neb-account",
              name: { en: "Principles of Accounting", ne: "लेखाशास्त्र (Accountancy)" },
              units: [
                {
                  unit: { en: "Journal, Ledger, Trial Balance & Final Accounts (NFRS)", ne: "गोश्वारा भौचर, खाता, सन्तुलन परीक्षण र अन्तिम खाता" },
                  book: {
                    en: "Accounting records, classifies, and summarizes financial transactions. Fundamental Accounting Equation: Assets = Liabilities + Owner's Equity.",
                    ne: "आर्थिक कारोबारहरूको अभिलेख राख्ने, वर्गीकरण गर्ने र नतिजा निकाल्ने विज्ञान नै लेखाशास्त्र हो। आधारभूत समीकरण: सम्पत्ति = दायित्व + पुँजी।"
                  },
                  notes: {
                    en: "• Golden Rules: Debit what comes in, Credit what goes out (Real A/c).\n• Trading Account → Gross Profit | Profit & Loss A/c → Net Profit | Balance Sheet → Financial Position.",
                    ne: "• व्यापार खाता → कुल नाफा | नाफा-नोक्सान खाता → खुद नाफा | वासलात → वित्तीय अवस्था।"
                  },
                  knowledge: {
                    en: "Financial literacy and accounting are essential for running startups, auditing companies, and banking careers.",
                    ne: "कम्पनी सञ्चालन, लेखापरीक्षण (Auditing) र बैंकिङ क्षेत्रमा सफल हुन लेखाशास्त्रको ज्ञान अनिवार्य छ।"
                  },
                  svg: `<svg viewBox="0 0 420 130" width="100%" height="130"><rect x="30" y="35" width="140" height="60" rx="8" fill="#04152d" stroke="#00f0ff"/><text x="100" y="70" fill="#00f0ff" font-size="14" text-anchor="middle">ASSETS (सम्पत्ति)</text><text x="200" y="72" fill="#fff" font-size="22" text-anchor="middle">=</text><rect x="230" y="35" width="160" height="60" rx="8" fill="#04152d" stroke="#00f0ff"/><text x="310" y="70" fill="#fff" font-size="13" text-anchor="middle">LIABILITIES + CAPITAL</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "NEB Accounting Question Bank (2 Marks)", ne: "NEB लेखाशास्त्र प्रश्न बैंक (२ अङ्क)" },
                  questions: [
                    { q: { en: "1. Write any two differences between Trial Balance and Balance Sheet.", ne: "१. सन्तुलन परीक्षण (Trial Balance) र वासलात (Balance Sheet) बीच कुनै दुई भिन्नता लेख्नुहोस्।" }, marks: "2 Marks", a: { en: "1. Trial Balance checks arithmetical accuracy of ledgers; Balance Sheet shows financial position.\n2. Trial Balance has Debit & Credit columns; Balance Sheet has Assets & Liabilities sides.", ne: "१. सन्तुलन परीक्षणले खाताको गणितीय शुद्धता जाँच्छ भने वासलातले संस्थाको वित्तीय अवस्था देखाउँछ।\n२. सन्तुलन परीक्षणमा डेबिट र क्रेडिट महल हुन्छन् भने वासलातमा सम्पत्ति र दायित्व पक्ष हुन्छन्।" } }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "level-bachelor-job",
      badge: "TIER 04 // HIGHER ED & CAREER",
      title: { en: "Bachelor – Job (TU/PU & Loksewa)", ne: "स्नातक – रोजगारी (विश्वविद्यालय र लोकसेवा)" },
      desc: {
        en: "BSc.CSIT / BCA / BBS core modules + Public Service Commission (Loksewa Aayog) & Banking Exam Prep.",
        ne: "BSc.CSIT / BCA / BBS का मुख्य विषयहरू तथा लोकसेवा आयोग (खरिदार, नासु, अधिकृत) र बैंकिङ तयारी।"
      },
      classes: [
        {
          id: "bachelor-it",
          name: { en: "Bachelor in IT (BSc.CSIT / BCA)", ne: "सूचना प्रविधि स्नातक (BSc.CSIT / BCA)" },
          subtitle: { en: "Data Structures, DBMS, OS & Web Tech", ne: "डाटा स्ट्रक्चर, डाटाबेस, अपरेटिङ सिस्टम" },
          subjects: [
            {
              id: "dsa-dbms",
              name: { en: "Data Structures & Algorithms (DSA)", ne: "डाटा स्ट्रक्चर र एल्गोरिदम (DSA)" },
              units: [
                {
                  unit: { en: "Stack, Queue, Linked List, Trees & Sorting Algorithms", ne: "स्ट्याक, क्यु, लिङ्क्ड लिस्ट, ट्री र सर्टिङ एल्गोरिदम" },
                  book: {
                    en: "• Stack follows LIFO (Last-In, First-Out) with push() and pop() operations.\n• Queue follows FIFO (First-In, First-Out) with enqueue() and dequeue().\n• Binary Search Tree (BST) provides O(log n) average search time.",
                    ne: "• Stack ले LIFO (पछिल्लो भित्र, पहिले बाहिर) सिद्धान्तमा काम गर्छ।\n• Queue ले FIFO (पहिले भित्र, पहिले बाहिर) सिद्धान्तमा काम गर्छ।"
                  },
                  notes: {
                    en: "• Binary Search Time Complexity: O(log n).\n• Quick Sort Average Complexity: O(n log n) | Worst Case: O(n²).",
                    ne: "• बाइनरी सर्चको समय जटिलता: O(log n)।"
                  },
                  knowledge: {
                    en: "Every software engineering interview at top tech companies tests DSA efficiency and memory optimization.",
                    ne: "सफ्टवेयर इन्जिनियरिङका हरेक प्राविधिक अन्तर्वार्तामा कोडको गति र मेमोरी बचत गर्न DSA सोधिन्छ।"
                  },
                  svg: `<svg viewBox="0 0 420 130" width="100%" height="130"><rect x="40" y="45" width="75" height="40" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="77" y="70" fill="#fff" font-size="12" text-anchor="middle">Node 1</text><line x1="115" y1="65" x2="165" y2="65" stroke="#00f0ff" stroke-width="2"/><rect x="165" y="45" width="75" height="40" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="202" y="70" fill="#fff" font-size="12" text-anchor="middle">Node 2</text><line x1="240" y1="65" x2="290" y2="65" stroke="#00f0ff" stroke-width="2"/><rect x="290" y="45" width="75" height="40" rx="6" fill="#04152d" stroke="#00f0ff"/><text x="327" y="70" fill="#00f0ff" font-size="12" text-anchor="middle">NULL</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "TU Board Exam Questions (4 Marks)", ne: "त्रि.वि. (TU) बोर्ड परीक्षा प्रश्नहरू (४ अङ्क)" },
                  questions: [
                    { q: { en: "1. Differentiate between Stack and Queue with real-world applications.", ne: "१. स्ट्याक (Stack) र क्यु (Queue) बीचको भिन्नता उदाहरणसहित लेख्नुहोस्।" }, marks: "4 Marks", a: { en: "Stack uses LIFO (used in Undo/Redo, Function Call Stack). Queue uses FIFO (used in CPU Scheduling, Printer Spooling).", ne: "स्ट्याक LIFO मा आधारित हुन्छ (Undo/Redo मा प्रयोग हुन्छ)। क्यु FIFO मा आधारित हुन्छ (प्रिन्टर र CPU सेड्युलिङमा प्रयोग हुन्छ)।" } }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "loksewa-job",
          name: { en: "Loksewa Aayog & Banking Career", ne: "लोकसेवा आयोग र बैंकिङ तयारी" },
          subtitle: { en: "GK, IQ, Constitution of Nepal & Public Management", ne: "सामान्य ज्ञान (GK), बौद्धिक परीक्षण (IQ) र नेपालको संविधान" },
          subjects: [
            {
              id: "loksewa-gk",
              name: { en: "Nepal GK, Constitution & IQ", ne: "नेपालको सामान्य ज्ञान, संविधान र IQ" },
              units: [
                {
                  unit: { en: "Constitution of Nepal 2072, Geography & Current Affairs", ne: "नेपालको संविधान २०७२, नेपालको भूगोल र समसामयिक" },
                  book: {
                    en: "• Constitution of Nepal promulgated on: 2072 Ashwin 3 (20 September 2015). It has 35 Parts, 308 Articles, and 9 Schedules.\n• Fundamental Rights (मौलिक हक): Articles 16 to 46 (31 Fundamental Rights).\n• Area of Nepal: 1,47,516 sq. km (including Kalapani, Lipulekh, Limpiyadhura).",
                    ne: "• नेपालको संविधान जारी मिति: वि.सं. २०७२ असोज ३ गते। यसमा ३५ भाग, ३०८ धारा र ९ अनुसूची छन्।\n• मौलिक हक: धारा १६ देखि ४६ सम्म (३१ वटा मौलिक हक)।\n• नेपालको कुल क्षेत्रफल: १,४७,५१६ वर्ग कि.मि.।"
                  },
                  notes: {
                    en: "• Right to Education: Article 31 | Right to Information: Article 27 | Right to Constitutional Remedy: Article 46.\n• 8 Peaks above 8000m in Nepal: Sagarmatha, Kanchenjunga, Lhotse, Makalu, Cho Oyu, Dhaulagiri, Manaslu, Annapurna.",
                    ne: "• शिक्षासम्बन्धी हक: धारा ३१ | सूचनाको हक: धारा २७ | संवैधानिक उपचारको हक: धारा ४६।\n• नेपालमा रहेका ८,००० मिटरभन्दा अग्ला ८ हिमालहरू।"
                  },
                  knowledge: {
                    en: "Mastering constitutional provisions and analytical IQ prepares candidates for Kharidar, Nayab Subba, Section Officer, and NRB/RBB Banking exams.",
                    ne: "संविधानका धारा र तार्किक IQ को अभ्यासले खरिदार, नायब सुब्बा, शाखा अधिकृत तथा नेपाल राष्ट्र बैंकको परीक्षामा सफलता दिलाउँछ।"
                  },
                  svg: `<svg viewBox="0 0 420 130" width="100%" height="130"><rect x="25" y="30" width="110" height="70" rx="8" fill="#04152d" stroke="#00f0ff"/><text x="80" y="62" fill="#00f0ff" font-size="18" text-anchor="middle" font-family="Orbitron">35</text><text x="80" y="84" fill="#fff" font-size="11" text-anchor="middle">भाग (Parts)</text><rect x="155" y="30" width="110" height="70" rx="8" fill="#04152d" stroke="#00f0ff"/><text x="210" y="62" fill="#00f0ff" font-size="18" text-anchor="middle" font-family="Orbitron">308</text><text x="210" y="84" fill="#fff" font-size="11" text-anchor="middle">धारा (Articles)</text><rect x="285" y="30" width="110" height="70" rx="8" fill="#04152d" stroke="#00f0ff"/><text x="340" y="62" fill="#00f0ff" font-size="18" text-anchor="middle" font-family="Orbitron">9</text><text x="340" y="84" fill="#fff" font-size="11" text-anchor="middle">अनुसूची (Schedules)</text></svg>`
                }
              ],
              examModel: [
                {
                  qGroup: { en: "Loksewa First Paper: Objective GK Questions", ne: "लोकसेवा प्रथम पत्र: वस्तुगत सामान्य ज्ञान प्रश्नहरू" },
                  questions: [
                    { q: { en: "1. Which article of the Constitution of Nepal guarantees the Right to Education?", ne: "१. नेपालको संविधानको कुन धारामा शिक्षासम्बन्धी हकको व्यवस्था गरिएको छ?" }, marks: "2 Marks", a: { en: "Article 31 (धारा ३१)", ne: "धारा ३१ (Article 31)" } },
                    { q: { en: "2. How many Schedules (अनुसूची) are there in the Constitution of Nepal 2072?", ne: "२. नेपालको संविधान २०७२ मा कतिवटा अनुसूची रहेका छन्?" }, marks: "2 Marks", a: { en: "9 Schedules (९ अनुसूची)", ne: "९ वटा अनुसूची" } }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
