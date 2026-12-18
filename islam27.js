/* WORLD OF EDUCATION - Islam: "How to pray" (wudu, the five prayers, every step of the prayer with what to say, after the prayer, quiz).
   The Quran verses come from the same Quran text as the rest of the game. Written for children in the common way of praying; small details differ between schools,
   so please have a parent, teacher or imam check it and teach the details they follow. */
(function(){"use strict";try{
if(window.__pray)return;window.__pray=1;
var T_=function(a,b){return LANG==="ar"?b:a};
var eh=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var Q={"FAT":[{"a":"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","tr":"Bismillahir-Rahmanir-Raheem","en":"In the name of Allah, the Most Kind, the Most Merciful.","ar":"بسم الله الرحمن الرحيم."},{"a":"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","tr":"Alhamdu lillahi Rabbil-'alameen","en":"All praise is for Allah, Lord of all the worlds.","ar":"الحمد لله ربّ العالمين."},{"a":"الرَّحْمَٰنِ الرَّحِيمِ","tr":"Ar-Rahmanir-Raheem","en":"The Most Kind, the Most Merciful.","ar":"الرحمن الرحيم."},{"a":"مَالِكِ يَوْمِ الدِّينِ","tr":"Maliki yawmid-deen","en":"Master of the Day of Judgment.","ar":"مالك يوم الدين."},{"a":"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","tr":"Iyyaka na'budu wa iyyaka nasta'een","en":"You alone we worship, and You alone we ask for help.","ar":"إياك نعبد وإياك نستعين."},{"a":"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","tr":"Ihdinas-siratal-mustaqeem","en":"Guide us to the straight path.","ar":"اهدنا الصراط المستقيم."},{"a":"صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ","tr":"Siratal-lazeena an'amta 'alayhim ghayril-maghdoobi 'alayhim wa lad-daalleen","en":"The path of those You have blessed, not of those who made You angry, nor of those who went astray.","ar":"صراط الذين أنعمت عليهم غير المغضوب عليهم ولا الضالين."}],"IK":[{"a":"قُلْ هُوَ اللَّهُ أَحَدٌ","tr":"Qul huwa Allahu ahad","en":"Say: He is Allah, the One.","ar":"قل: هو الله واحد."},{"a":"اللَّهُ الصَّمَدُ","tr":"Allahus-samad","en":"Allah, the One everyone needs.","ar":"الله الذي يحتاج إليه الجميع."},{"a":"لَمْ يَلِدْ وَلَمْ يُولَدْ","tr":"Lam yalid wa lam yoolad","en":"He has no children and was not born.","ar":"لم يلد ولم يولد."},{"a":"وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ","tr":"Wa lam yakun lahu kufuwan ahad","en":"And there is nothing like Him.","ar":"ولم يكن له مثيل."}],"KW":[{"a":"إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ","tr":"Inna a'taynakal-kawthar","en":"We have given you abundant good.","ar":"إنا أعطيناك الخير الكثير."},{"a":"فَصَلِّ لِرَبِّكَ وَانْحَرْ","tr":"Fasalli li Rabbika wanhar","en":"So pray to your Lord and give.","ar":"فصلّ لربك وانحر."},{"a":"إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ","tr":"Inna shani'aka huwal-abtar","en":"Truly, the one who hates you is the one cut off.","ar":"إن مبغضك هو المقطوع."}],"DUA":[{"a":"وَمِنْهُم مَّن يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","tr":"Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina 'azaban-nar","en":"Our Lord, give us good in this world and good in the next, and protect us from the Fire.","ar":"ربنا أعطنا الخير في الدنيا والآخرة وأبعدنا عن النار."}]};
var AR=function(){return LANG==="ar"};
/* ---------- little drawings of the body positions ---------- */
function fig(n){
  var P={
   stand:'<circle cx="60" cy="20" r="10"/><path d="M60 30V72M60 72V108M60 38L74 52L64 50"/>',
   hands:'<circle cx="60" cy="20" r="10"/><path d="M60 30V72M60 72V108M60 38L76 28L80 16"/>',
   bow:'<circle cx="106" cy="62" r="10"/><path d="M42 70H96M42 70V108M96 70L44 94"/>',
   rise:'<circle cx="60" cy="20" r="10"/><path d="M60 30V72M60 72V108M60 38L58 74"/>',
   sujud:'<circle cx="96" cy="98" r="9"/><path d="M30 110L50 102L46 74L84 90L98 108"/>',
   sit:'<circle cx="60" cy="34" r="10"/><path d="M60 44V86M60 86L88 96M88 96L48 104M60 56L78 90"/>',
   salam:'<circle cx="66" cy="34" r="10"/><path d="M60 44V86M60 86L88 96M88 96L48 104M60 56L78 90"/>',
   wudu:'<path d="M40 30Q60 10 80 30Q80 50 60 60Q40 50 40 30Z"/><path d="M52 70Q60 62 68 70M44 84Q60 96 76 84"/>'
  };
  return '<svg viewBox="0 0 120 120" width="110" height="110" style="display:block;margin:0 auto;fill:none;stroke:#ffd84d;stroke-width:5;stroke-linecap:round;stroke-linejoin:round"><path d="M10 112H110" stroke="#fff6" stroke-width="3"/>'+(P[n]||P.stand)+'</svg>'}

/* ---------- the lessons ---------- */
var SHORT={a:"اللَّهُ أَكْبَرُ",tr:"Allahu Akbar",en:"Allah is the Greatest.",ar:"الله أكبر."};
var TAK={a:"اللَّهُ أَكْبَرُ",tr:"Allahu Akbar",en:"Allah is the Greatest.",ar:"الله أكبر."};
var WUDU=[
 {f:"wudu",t:["Start with Bismillah","ابدأ باسم الله"],d:["Make the intention in your heart that you are washing to pray. Then say Bismillah. Use clean water.","انوِ بقلبك أنك تتوضأ للصلاة ثم قل: بسم الله. استعمل ماءً نظيفاً."],ph:[{a:"بِسْمِ اللَّهِ",tr:"Bismillah",en:"In the name of Allah.",ar:"باسم الله."}]},
 {f:"wudu",t:["Wash your hands","اغسل يديك"],d:["Wash both hands up to the wrists, 3 times. Rub between your fingers.","اغسل كلتا اليدين إلى الرسغين ثلاث مرات، وخلّل أصابعك."]},
 {f:"wudu",t:["Rinse your mouth","تمضمض"],d:["Take water into your mouth, swish it around and spit it out. Do this 3 times.","خذ ماءً إلى فمك وحرّكه ثم أخرجه، ثلاث مرات."]},
 {f:"wudu",t:["Clean your nose","استنشق"],d:["Sniff a little water into your nose and blow it out gently. Do this 3 times.","اسحب قليلاً من الماء بأنفك ثم انثره بلطف، ثلاث مرات."]},
 {f:"wudu",t:["Wash your face","اغسل وجهك"],d:["Wash your whole face, from the top of your forehead to your chin and from one ear to the other. 3 times.","اغسل وجهك كله من أعلى الجبهة إلى الذقن ومن أذن إلى أذن، ثلاث مرات."]},
 {f:"wudu",t:["Wash your arms","اغسل ذراعيك"],d:["Wash your right arm up to the elbow, including the elbow, 3 times. Then the left arm the same way.","اغسل ذراعك اليمنى إلى المرفق مع المرفق ثلاث مرات، ثم اليسرى مثلها."]},
 {f:"wudu",t:["Wipe your head","امسح رأسك"],d:["Wet your hands and wipe over your hair once, from the front to the back. Then wipe your ears once.","بلّل يديك وامسح شعرك مرة واحدة من الأمام إلى الخلف، ثم امسح أذنيك مرة."]},
 {f:"wudu",t:["Wash your feet","اغسل قدميك"],d:["Wash your right foot up to the ankle, including the ankle, 3 times, rubbing between the toes. Then the left foot.","اغسل قدمك اليمنى إلى الكعبين ثلاث مرات وخلّل أصابعك، ثم اليسرى."]},
 {f:"wudu",t:["Say the dua","قل الدعاء"],d:["When you finish, say this. You are ready to pray! Your wudu stays good until it breaks: going to the toilet, passing wind, deep sleep, or fainting.","عند الانتهاء قل هذا. أنت جاهز للصلاة! يبقى وضوؤك حتى ينتقض: بالذهاب للحمام أو خروج الريح أو النوم العميق أو الإغماء.",],ph:[{a:"أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",tr:"Ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasooluh",en:"I say that there is no god but Allah alone, with no partner, and I say that Muhammad is His servant and messenger.",ar:"أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله."}]}
];
var PRAY=[
 {f:"stand",t:["Get ready","استعد"],d:["Before you start: your body, clothes and place must be clean. Your body must be covered properly. You have made wudu. Stand facing the Qibla (the direction of the Kaaba in Makkah). Make the intention in your heart for the prayer you are praying. You do not need to say it out loud.","قبل أن تبدأ: يجب أن تكون ملابسك وجسمك ومكانك نظيفة، وجسمك مستوراً جيداً، وقد توضأت. استقبل القبلة (اتجاه الكعبة في مكة). انوِ بقلبك الصلاة التي تصليها، ولا تحتاج أن تنطق بها."]},
 {f:"hands",t:["1. Say Allahu Akbar","١. قل: الله أكبر"],d:["Stand straight. Raise both hands to your shoulders (or ears) and say \"Allahu Akbar\". This starts the prayer. Then put your right hand over your left hand on your chest, and look at the place where your head will go down.","قف مستقيماً وارفع يديك إلى كتفيك (أو أذنيك) وقل «الله أكبر». هذا يبدأ الصلاة. ثم ضع يدك اليمنى على اليسرى على صدرك، وانظر إلى مكان سجودك."],ph:[TAK]},
 {f:"stand",t:["2. Opening words","٢. دعاء الاستفتاح"],d:["Still standing, quietly say the opening dua. Then ask Allah to protect you from Shaytan, and say Bismillah.","وأنت واقف قل بصوت خافت دعاء الاستفتاح، ثم استعذ بالله من الشيطان وقل بسم الله."],ph:[
  {a:"سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",tr:"Subhanakal-lahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk",en:"Glory and praise to You, O Allah. Blessed is Your name, high is Your greatness, and there is no god but You.",ar:"سبحانك اللهم وبحمدك، تبارك اسمك وتعالى جدك ولا إله غيرك."},
  {a:"أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",tr:"A'oodhu billahi minash-shaytanir-rajeem",en:"I ask Allah to protect me from Shaytan, who is sent away.",ar:"أطلب من الله أن يحميني من الشيطان المطرود."}]},
 {f:"stand",t:["3. Read Al-Fatiha","٣. اقرأ الفاتحة"],d:["Read Surat Al-Fatiha. You must read it in every rak'ah (round) of the prayer. At the end, say Ameen.","اقرأ سورة الفاتحة. تقرأها في كل ركعة من الصلاة. وفي النهاية قل: آمين."],ph:Q.FAT.concat([{a:"آمِين",tr:"Ameen",en:"O Allah, please accept.",ar:"اللهم استجب."}])},
 {f:"stand",t:["4. Read another surah","٤. اقرأ سورة أخرى"],d:["In the first two rak'ahs, after Al-Fatiha, read another surah or some verses you know. Here is Surat Al-Ikhlas. You can also use Al-Kawthar. (In the 3rd and 4th rak'ah, read only Al-Fatiha.)","في الركعتين الأولى والثانية، بعد الفاتحة اقرأ سورة أو آيات تحفظها. هنا سورة الإخلاص، ويمكنك أيضاً الكوثر. (في الركعة الثالثة والرابعة اقرأ الفاتحة فقط.)"],ph:Q.IK,alt:{t:["Or Al-Kawthar","أو الكوثر"],ph:Q.KW}},
 {f:"bow",t:["5. Bow (Ruku')","٥. اركع"],d:["Say \"Allahu Akbar\" and bow. Put your hands on your knees. Keep your back straight, like a table. Say the words below 3 times.","قل «الله أكبر» واركع، وضع يديك على ركبتيك، واجعل ظهرك مستقيماً كالطاولة. قل الذكر التالي ثلاث مرات."],ph:[TAK,{a:"سُبْحَانَ رَبِّيَ الْعَظِيمِ",tr:"Subhana Rabbiyal-'Azeem (3 times)",en:"Glory to my Lord, the Great.",ar:"سبحان ربي العظيم. (ثلاث مرات)"}]},
 {f:"rise",t:["6. Stand up again","٦. ارفع من الركوع"],d:["Stand up straight again, raising your hands, and say the first words. When you are standing, say the second words.","ارفع من الركوع وقف مستقيماً مع رفع اليدين وقل الكلمات الأولى، وعندما تستقر واقفاً قل الثانية."],ph:[{a:"سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ",tr:"Sami'allahu liman hamidah",en:"Allah hears the one who praises Him.",ar:"سمع الله لمن حمده."},{a:"رَبَّنَا وَلَكَ الْحَمْدُ",tr:"Rabbana wa lakal-hamd",en:"Our Lord, all praise is for You.",ar:"ربنا ولك الحمد."}]},
 {f:"sujud",t:["7. Go down (Sujud)","٧. اسجد"],d:["Say \"Allahu Akbar\" and go down. Put on the ground: your two hands, your knees, your toes, your forehead and your nose. Your elbows stay up. Say the words below 3 times. You are very close to Allah in sujud, so ask Him for good things.","قل «الله أكبر» وانحنِ للسجود. ضع على الأرض: كفّيك وركبتيك وأصابع قدميك وجبهتك وأنفك، وارفع مرفقيك. قل الذكر ثلاث مرات. أنت قريب جداً من الله في السجود، فادعُ ربك بالخير."],ph:[TAK,{a:"سُبْحَانَ رَبِّيَ الْأَعْلَىٰ",tr:"Subhana Rabbiyal-A'la (3 times)",en:"Glory to my Lord, the Most High.",ar:"سبحان ربي الأعلى. (ثلاث مرات)"}]},
 {f:"sit",t:["8. Sit between the two sujuds","٨. اجلس بين السجدتين"],d:["Say \"Allahu Akbar\" and sit up on your left foot, with your right foot standing. Put your hands on your thighs and say the words below. Then say \"Allahu Akbar\" and make a second sujud, the same as the first.","قل «الله أكبر» واجلس على قدمك اليسرى وقدمك اليمنى منصوبة، وضع يديك على فخذيك وقل الدعاء. ثم قل «الله أكبر» واسجد سجدة ثانية مثل الأولى."],ph:[TAK,{a:"رَبِّ اغْفِرْ لِي",tr:"Rabbighfir li",en:"My Lord, forgive me.",ar:"ربي اغفر لي."}]},
 {f:"stand",t:["9. The next rak'ah","٩. الركعة التالية"],d:["That was ONE rak'ah (one round): standing, bowing, 2 sujuds. Now say \"Allahu Akbar\" and stand up for the next rak'ah. Do it again the same way, but without the opening dua. Start with Bismillah and Al-Fatiha.","هذه كانت ركعة واحدة: قيام وركوع وسجدتان. قل الآن «الله أكبر» وقم للركعة التالية وافعل مثل ما سبق لكن بدون دعاء الاستفتاح. ابدأ ببسم الله ثم الفاتحة."],ph:[TAK]},
 {f:"sit",t:["10. Sit and say the Tashahhud","١٠. اجلس للتشهد"],d:["After the second sujud of the 2nd rak'ah, sit like before and say the Tashahhud. In a prayer of 3 or 4 rak'ahs, stand up for the next rak'ah after this (say \"Allahu Akbar\"). In a 2-rak'ah prayer, go on to the next steps.","بعد السجدة الثانية من الركعة الثانية اجلس كما سبق وقل التشهد. إن كانت الصلاة ثلاثية أو رباعية قم بعدها للركعة التالية (مع «الله أكبر»). وإن كانت ركعتين فانتقل للخطوات التالية."],ph:[{a:"التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",tr:"At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-saliheen. Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasooluh",en:"All greetings, prayers and good things are for Allah. Peace be on you, O Prophet, and Allah's mercy and blessings. Peace be on us and on Allah's good servants. I say there is no god but Allah, and I say Muhammad is His servant and messenger.",ar:"كل التحيات والصلوات والطيبات لله. السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله وأشهد أن محمداً عبده ورسوله."}]},
 {f:"sit",t:["11. Last sitting: bless the Prophet","١١. الجلوس الأخير: الصلاة على النبي"],d:["In the LAST sitting of the prayer (after the last rak'ah), say the Tashahhud and then this. You may then add a dua you like, for example the one below from the Quran.","في الجلوس الأخير من الصلاة (بعد آخر ركعة) قل التشهد ثم هذا. ثم يمكنك أن تدعو بدعاء تحبه، مثل الدعاء القرآني التالي."],ph:[{a:"اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",tr:"Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta 'ala Ibraheema wa 'ala ali Ibraheem, innaka Hameedun Majeed. Allahumma barik 'ala Muhammadin wa 'ala ali Muhammad, kama barakta 'ala Ibraheema wa 'ala ali Ibraheem, innaka Hameedun Majeed",en:"O Allah, send blessings on Muhammad and his family, as You sent blessings on Ibrahim and his family. You are Praiseworthy and Glorious. O Allah, bless Muhammad and his family, as You blessed Ibrahim and his family. You are Praiseworthy and Glorious.",ar:"اللهم صلّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد، اللهم بارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد."}].concat(Q.DUA)},
 {f:"salam",t:["12. Finish with Salam","١٢. انهِ بالتسليم"],d:["Turn your face to the right and say the words below. Then turn to the left and say them again. Now your prayer is finished. Alhamdulillah!","التفت بوجهك إلى اليمين وقل الكلمات التالية، ثم إلى اليسار وقلها مرة أخرى. انتهت صلاتك. الحمد لله!"],ph:[{a:"السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",tr:"As-salamu 'alaykum wa rahmatullah",en:"Peace be on you and Allah's mercy.",ar:"السلام عليكم ورحمة الله."}]}
];
var AFTER=[
 {f:"sit",t:["Ask forgiveness","استغفر"],d:["After the salam, it is good to stay a little and remember Allah. First say this 3 times.","بعد التسليم حسن أن تبقى قليلاً وتذكر الله. قل أولاً هذا ثلاث مرات."],ph:[{a:"أَسْتَغْفِرُ اللَّهَ",tr:"Astaghfirullah (3 times)",en:"I ask Allah for forgiveness.",ar:"أطلب مغفرة الله. (ثلاث مرات)"}]},
 {f:"sit",t:["Remember Allah","اذكر الله"],d:["Many Muslims then say these three, 33 times each, and finish with \"Allahu Akbar\" once more to make 100.","يقول كثير من المسلمين هذه الأذكار الثلاثة ثلاثاً وثلاثين مرة لكل واحدة، ثم يتممون المائة بـ «الله أكبر» مرة أخرى."],ph:[{a:"سُبْحَانَ اللَّهِ",tr:"Subhanallah (33 times)",en:"Glory to Allah.",ar:"سبحان الله. (٣٣ مرة)"},{a:"الْحَمْدُ لِلَّهِ",tr:"Alhamdulillah (33 times)",en:"All praise is for Allah.",ar:"الحمد لله. (٣٣ مرة)"},{a:"اللَّهُ أَكْبَرُ",tr:"Allahu Akbar (34 times)",en:"Allah is the Greatest.",ar:"الله أكبر. (٣٤ مرة)"}]}
];
var TIMES=[
 ["🌅","Fajr","الفجر","2","Before sunrise (at dawn)","قبل شروق الشمس (في الفجر)"],
 ["☀️","Dhuhr","الظهر","4","After the sun passes the middle of the sky","بعد زوال الشمس عن منتصف السماء"],
 ["🌤️","Asr","العصر","4","In the afternoon","بعد الظهر (العصر)"],
 ["🌇","Maghrib","المغرب","3","Just after sunset","بعد غروب الشمس مباشرة"],
 ["🌙","Isha","العشاء","4","At night","في الليل"]
];
var QZ=[
 {q:["How many prayers do Muslims pray every day?","كم صلاة يصلي المسلم كل يوم؟"],o:[["3","٣"],["5","٥"],["7","٧"]],a:1},
 {q:["What do you do FIRST, before you pray?","ماذا تفعل أولاً قبل الصلاة؟"],o:[["Make wudu","أتوضأ"],["Say salam","أسلّم"],["Bow (ruku')","أركع"]],a:0},
 {q:["Which direction do we face when we pray?","إلى أي اتجاه نتوجه في الصلاة؟"],o:[["Any direction","أي اتجاه"],["The Qibla (the Kaaba)","القبلة (الكعبة)"],["The sun","الشمس"]],a:1},
 {q:["What do we say to start the prayer?","ماذا نقول لنبدأ الصلاة؟"],o:[["Allahu Akbar","الله أكبر"],["Astaghfirullah","أستغفر الله"],["Ameen","آمين"]],a:0},
 {q:["Which surah must we read in every rak'ah?","ما السورة التي نقرأها في كل ركعة؟"],o:[["Al-Ikhlas","الإخلاص"],["Al-Fatiha","الفاتحة"],["An-Nas","الناس"]],a:1},
 {q:["What do we say 3 times when we bow (ruku')?","ماذا نقول ثلاث مرات في الركوع؟"],o:[["Subhana Rabbiyal-A'la","سبحان ربي الأعلى"],["Subhana Rabbiyal-'Azeem","سبحان ربي العظيم"],["Rabbighfir li","رب اغفر لي"]],a:1},
 {q:["What do we say 3 times in sujud?","ماذا نقول ثلاث مرات في السجود؟"],o:[["Subhana Rabbiyal-A'la","سبحان ربي الأعلى"],["Subhana Rabbiyal-'Azeem","سبحان ربي العظيم"],["Sami'allahu liman hamidah","سمع الله لمن حمده"]],a:0},
 {q:["What is ONE rak'ah?","ما هي الركعة الواحدة؟"],o:[["Standing, bowing and 2 sujuds","قيام وركوع وسجدتان"],["Only standing","قيام فقط"],["Only sujud","سجود فقط"]],a:0},
 {q:["How many rak'ahs is the Fajr prayer?","كم ركعة صلاة الفجر؟"],o:[["2","٢"],["3","٣"],["4","٤"]],a:0},
 {q:["How many rak'ahs is the Maghrib prayer?","كم ركعة صلاة المغرب؟"],o:[["2","٢"],["3","٣"],["4","٤"]],a:1},
 {q:["How do we finish the prayer?","كيف ننهي الصلاة؟"],o:[["Salam to the right and to the left","نسلّم عن اليمين وعن اليسار"],["Bow again","نركع مرة أخرى"],["Just walk away","نمشي فقط"]],a:0}
];
/* ---------- screens ---------- */
function say(t){try{window.islStopL&&window.islStopL()}catch(e){}try{window.araSayS&&window.araSayS(t)}catch(e){}}
var SAY=[];
window.prayHear=function(i){if(SAY[i])say(SAY[i])};
function phHtml(list){
  return list.map(function(p){var i=SAY.length;SAY.push(p.a);
    return '<div class="is-box" style="text-align:center"><div class="ar-font" style="font-size:1.6rem;line-height:2.1;direction:rtl">'+p.a+'</div>'+
    (AR()?'':'<div class="is-s" style="direction:ltr;color:#ffe08a">'+eh(p.tr)+'</div>')+
    '<div class="is-s" style="direction:'+(AR()?'rtl':'ltr')+'">'+eh(AR()?p.ar:p.en)+'</div>'+
    '<button class="btn green" onclick="prayHear('+i+')">🔊 '+T_("Hear it","اسمع")+'</button></div>'}).join('')}
function wrap(h){app.innerHTML=hud()+'<div class="is">'+h+'</div>'}
var DISC='<div class="is-box is-s">🛡️ '+T_("This is the common way to pray. Small details can be a little different in different schools, so ask your parent, teacher or imam to pray with you and teach you.","هذه هي الطريقة الشائعة للصلاة. قد تختلف بعض التفاصيل الصغيرة بين المذاهب، فاسأل والديك أو معلمك أو الإمام ليصلّوا معك ويعلّموك.")+'</div>';
var BACK='<div class="center"><button class="btn" onclick="prayHome()">'+T_("⬅ Back","رجوع ➡")+'</button></div>';
window.prayHome=function(){
  try{window.islStopL&&window.islStopL()}catch(e){}try{window.araSayStop&&window.araSayStop()}catch(e){}
  var c=function(ic,en,ar,sub,fn){return '<button class="is-card" onclick="'+fn+'"><span class="is-ic">'+ic+'</span><span class="is-nm">'+T_(en,ar)+'<br><span class="is-s">'+sub+'</span></span><span>›</span></button>'};
  wrap('<h1>🕌 '+T_("How to pray","كيف أصلي")+'</h1><p class="center is-s">'+T_("Learn step by step how to pray (Salah) and what to say. Press 🔊 to hear the Arabic words.","تعلّم خطوة خطوة كيف تصلي وماذا تقول. اضغط 🔊 لتسمع الكلمات العربية.")+'</p>'+
  c("🕌","The 5 daily prayers","الصلوات الخمس","Names, times and rak'ahs","الأسماء والأوقات والركعات","prayTimes()")+
  c("🚿","First: Wudu (washing)","أولاً: الوضوء","9 steps","٩ خطوات","prayOpen('w',0)")+
  c("🧎","How to pray, step by step","كيف أصلي خطوة خطوة","13 steps, with what to say","١٣ خطوة مع ما تقول","prayOpen('p',0)")+
  c("📿","After the prayer","بعد الصلاة","Remembering Allah","ذكر الله","prayOpen('a',0)")+
  c("📝","Quiz","اختبار","11 questions","١١ سؤالاً","prayQuiz()")+
  DISC+'<div class="center"><button class="btn" onclick="islHome()">'+T_("⬅ Back to Islam","رجوع إلى الإسلام ➡")+'</button></div>');
  try{window.scrollTo(0,0)}catch(e){}};
window.prayTimes=function(){
  wrap('<h2>🕌 '+T_("The 5 daily prayers","الصلوات الخمس")+'</h2>'+
  TIMES.map(function(x){return '<div class="is-card" style="cursor:default"><span class="is-ic">'+x[0]+'</span><span class="is-nm">'+T_(x[1],x[2])+' · '+x[3]+' '+T_("rak'ahs","ركعات")+'<br><span class="is-s">'+T_(x[4],x[5])+'</span></span></div>'}).join('')+
  '<div class="is-box is-s">'+T_("A rak'ah is one round of the prayer: standing, bowing and two sujuds. The exact times change every day and in every city, so look at your local prayer times or listen for the adhan (call to prayer). Friday has a special prayer at noon, Jumu'ah, at the mosque.","الركعة هي جزء واحد من الصلاة: قيام وركوع وسجدتان. تتغيّر أوقات الصلاة كل يوم وفي كل مدينة، فانظر إلى مواقيت مدينتك أو استمع للأذان. ويوم الجمعة صلاة خاصة في الظهر في المسجد.")+'</div>'+
  '<div class="center"><button class="btn green" onclick="prayOpen(\'p\',0)">'+T_("Learn how to pray","تعلّم كيف تصلي")+' ›</button></div>'+BACK);try{window.scrollTo(0,0)}catch(e){}};
var LISTS={w:WUDU,p:PRAY,a:AFTER};
window.prayOpen=function(k,i){
  var L=LISTS[k],s=L[i];if(!s)return prayHome();
  try{window.islStopL&&window.islStopL()}catch(e){}try{window.araSayStop&&window.araSayStop()}catch(e){}
  SAY.length=0;
  var h='<h2>'+eh(T_(s.t[0],s.t[1]))+'</h2><p class="center is-s">'+(i+1)+' / '+L.length+'</p>'+fig(s.f)+'<div class="is-box">'+eh(T_(s.d[0],s.d[1]))+'</div>';
  if(s.ph)h+='<div class="center is-s"><b>'+T_("What to say:","ماذا تقول:")+'</b></div>'+phHtml(s.ph);
  if(s.alt)h+='<div class="center is-s"><b>'+eh(T_(s.alt.t[0],s.alt.t[1]))+'</b></div>'+phHtml(s.alt.ph);
  h+='<div class="center">'+(i>0?'<button class="btn" onclick="prayOpen(\''+k+'\','+(i-1)+')">'+T_("⬅ Previous","السابق ➡")+'</button>':'')+
     (i<L.length-1?'<button class="btn green" onclick="prayOpen(\''+k+'\','+(i+1)+')">'+T_("Next ➡","⬅ التالي")+'</button>':'<button class="btn green" onclick="'+(k==="p"?"prayOpen('a',0)":"prayHome()")+'">'+(k==="p"?T_("After the prayer ›","بعد الصلاة ›"):T_("Done ✔","انتهى ✔"))+'</button>')+'</div>'+
     '<div class="center"><button class="btn" onclick="prayHome()">'+T_("⬅ How to pray","كيف أصلي ➡")+'</button></div>';
  wrap(h);try{window.scrollTo(0,0)}catch(e){}};
var qi=0,qok=0;
window.prayQuiz=function(){qi=0;qok=0;prayQ()};
function prayQ(){
  try{window.araSayStop&&window.araSayStop()}catch(e){}
  if(qi>=QZ.length){var p=Math.round(100*qok/QZ.length);
    wrap('<h2>'+(p>=75?"🌟":"💪")+' '+qok+' / '+QZ.length+'</h2><div class="is-box center">'+(p>=75?T_("Masha Allah! You know a lot about the prayer!","ما شاء الله! تعرف الكثير عن الصلاة!"):T_("Good try! Read the steps again and try once more.","محاولة جيدة! اقرأ الخطوات مرة أخرى وحاول من جديد."))+'</div><div class="center"><button class="btn green" onclick="prayQuiz()">'+T_("Try again","حاول من جديد")+'</button></div>'+BACK);return}
  var q=QZ[qi];
  wrap('<h2>📝 '+(qi+1)+' / '+QZ.length+'</h2><div class="is-box center"><b>'+eh(T_(q.q[0],q.q[1]))+'</b></div><div id="pq">'+q.o.map(function(o,k){return '<button class="is-card" onclick="prayAns('+k+')"><span class="is-nm">'+eh(T_(o[0],o[1]))+'</span></button>'}).join('')+'</div>');try{window.scrollTo(0,0)}catch(e){}}
window.prayAns=function(k){
  var q=QZ[qi],bs=[].slice.call(document.querySelectorAll("#pq .is-card"));if(!bs.length||bs[0].disabled)return;
  bs.forEach(function(b,j){b.disabled=true;if(j===q.a)b.style.outline="3px solid #2ee66b";else if(j===k)b.style.outline="3px solid #ff2d2d"});
  if(k===q.a)qok++;
  setTimeout(function(){qi++;prayQ()},900)};
/* ---------- the card on the Islam home ---------- */
function addCard(){try{
  var s=document.querySelector(".is-card[onclick^='islSur(']");if(!s||s.parentNode.querySelector("[data-pray]"))return;
  s.insertAdjacentHTML("beforebegin",'<button class="is-card" data-pray="1" onclick="prayHome()"><span class="is-ic">🕌</span><span class="is-nm">'+T_("How to pray","كيف أصلي")+'<br><span class="is-s">'+T_("Wudu, the prayer step by step and what to say","الوضوء والصلاة خطوة خطوة وماذا تقول")+'</span></span><span>›</span></button>')}catch(e){}}
try{var ob=new MutationObserver(addCard);ob.observe(document.body,{childList:true,subtree:true});addCard()}catch(e){}
}catch(err){console.error("islam27 failed",err)}})();
