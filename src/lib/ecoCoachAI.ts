import { ChatMessage, WasteCategoryType, UserProfile } from '@/types';

interface EcoCoachResponse {
  text: string;
  actionButton?: ChatMessage['actionButton'];
  recommendedCategory?: WasteCategoryType;
}

export function isHindiScript(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

export function isHinglishQuery(text: string): boolean {
  return /\b(kya|kaise|kahan|karo|batao|kuda|kachra|doodh|patti|dawa|pheko|pheka|chahiye|hoga|hai|hain|nahi|dega|paise|bataiye|chhilka|khad|raddi|kabadiwala|namaste|pranam)\b/i.test(text);
}

export function generateEcoCoachAnswer(
  userQuery: string,
  currentUser?: UserProfile,
  forceLang?: 'English' | 'Hindi' | 'Hinglish'
): EcoCoachResponse {
  const query = userQuery.toLowerCase().trim();
  const lang = forceLang || (isHindiScript(userQuery) ? 'Hindi' : isHinglishQuery(query) ? 'Hinglish' : currentUser?.preferredLanguage || 'English');

  const name = currentUser?.name ? currentUser.name.split(' ')[0] : (lang === 'Hindi' ? 'नागरिक' : 'friend');
  const pts = currentUser?.points || 840;
  const toNext = currentUser?.xpToNextLevel || 160;

  // 1. GREETINGS & INTRODUCTIONS
  if (/^(hi|hello|hey|namaste|pranam|namaskar|hola|good morning|good evening|kaise ho|kya hal|नमस्ते|प्रणाम|हैलो|हाय)/i.test(query)) {
    if (lang === 'Hindi') {
      return {
        text: `नमस्ते ${name}! 🙏 मैं हूँ **इकोकोच AI** (EcoCoach AI), आपका 24/7 व्यक्तिगत स्वच्छता एवं कचरा प्रबंधन मार्गदर्शक।\n\nआप मुझसे कुछ भी पूछ सकते हैं, जैसे:\n• *"दूध के पैकेट या चाय पत्ती कहाँ डालें?"*\n• *"पुराना मोबाइल या बैटरी कैसे रीसायकल करें?"*\n• *"घर पर गीले कचरे से खाद कैसे बनाएं?"*\n• *"स्वीगी या मेट्रो डिस्काउंट कूपन कैसे पाएं?"*`,
        actionButton: { label: '📸 कचरा स्कैन करें', actionType: 'open_scanner' },
      };
    }
    if (lang === 'Hinglish') {
      return {
        text: `Namaste ${name}! 🙏 Main hoon **EcoCoach AI**, aapka 24/7 personal smart waste guide.\n\nAap mujhse kuch bhi pooch sakte hain:\n• *"Doodh ka packet ya chai patti kahan phenkein?"*\n• *"Purana phone ya battery kaise dispose karein?"*\n• *"Ghar par compost khad kaise banayein?"*\n• *"Swiggy aur Metro coupons kaise redeem karein?"*`,
        actionButton: { label: '📸 Scan Waste Now', actionType: 'open_scanner' },
      };
    }
    return {
      text: `Namaste ${name}! 🙏 I'm **EcoCoach AI**, your 24/7 personal guide for smart waste segregation, Swachh Bharat Mission 2.0 rules, daily streaks, and eco rewards.\n\nAsk me anything! For example:\n• *"Where do I throw milk packets or chai patti?"*\n• *"How to safely recycle old phones or batteries?"*\n• *"How to make organic compost at home?"*\n• *"How to earn Swiggy or Metro vouchers?"*`,
      actionButton: { label: '📸 Try Waste Scanner', actionType: 'open_scanner' },
    };
  }

  // 2. MILK PACKETS (Amul, Mother Dairy, Nandini)
  if (query.includes('milk') || query.includes('doodh') || query.includes('pouch') || query.includes('amul') || query.includes('mother dairy') || query.includes('दूध') || query.includes('पैकेट')) {
    if (lang === 'Hindi') {
      return {
        text: `🥛 **दूध के पैकेट (LDPE प्लास्टिक #4):**\n\n1. **कोना अलग से न काटें:** कैंची से काटते समय छोटे कोने को पैकेट से जुड़ा रहने दें। अलग कटा कोना नालियों में फंसकर माइक्रोप्लास्टिक बन जाता है।\n2. **धोकर सुखाएं:** पैकेट को पानी से खंगालकर सुखा लें ताकि दूध की बदबू न आए।\n3. **डस्टबिन:** इसे **नीले डिब्बे (सूखा कचरा)** में डालें या सीधे कबाड़ीवाले को दें।\n\n*रीसाइक्लिंग मूल्य: बहुत अधिक (प्लास्टिक क्रेट और पाइप बनाने में उपयोगी)।*`,
        actionButton: { label: '🔍 गाइड देखें', actionType: 'open_scanner' },
        recommendedCategory: 'plastic',
      };
    }
    if (lang === 'Hinglish') {
      return {
        text: `🥛 **Doodh Ke Packet (LDPE Plastic #4):**\n\n1. **Chhota kona alag se mat kaatein:** Cut karte waqt kona packet se laga rehne dein taaki naale me microplastic na bane.\n2. **Rinse & Dry:** Thoda paani daal kar saaf karein aur sukha lein.\n3. **Bin:** Isko **Blue Bin (Sookha Kachra)** me daalein ya apne Kabadiwala ko dein!`,
        actionButton: { label: '🔍 Check Guide', actionType: 'open_scanner' },
        recommendedCategory: 'plastic',
      };
    }
    return {
      text: `🥛 **Milk Pouches (LDPE Plastic #4):**\n\n1. **Do NOT detach the corner tip completely!** Keep the cut corner attached to the pouch to prevent microplastic drainage clogging.\n2. **Rinse & Dry:** Swirl water inside to remove dairy residue, then let it dry.\n3. **Bin:** Place in **Blue Bin (Dry Waste)** or bundle for your local **Kabadiwala**.\n\n*Recycling Value: High (pelletized into plastic crates & piping).*`,
      actionButton: { label: '🔍 Check Guide', actionType: 'open_scanner' },
      recommendedCategory: 'plastic',
    };
  }

  // 3. CHAI PATTI / TEA SCRAPS & KITCHEN COMPOST
  if (query.includes('chai') || query.includes('tea') || query.includes('coffee') || query.includes('kitchen') || query.includes('compost') || query.includes('khad') || query.includes('चाय') || query.includes('खाद') || query.includes('गीला')) {
    if (lang === 'Hindi') {
      return {
        text: `🍃 **इस्तेमाल की गई चाय पत्ती और गीला कचरा (100% जैविक खाद):**\n\n1. **दूध और चीनी धोएं:** चाय पत्ती को नल के नीचे 5 सेकंड धो लें ताकि फफूंद न लगे।\n2. **खाद बनाएं:** इसे सीधे गमलों में या होम कम्पोस्ट बिन में डालें। यह नाइट्रोजन, पोटैशियम और खनिजों से भरपूर होती है।\n3. **डस्टबिन:** इसे **हरे डिब्बे (गीला कचरा)** में डालें।\n\n*💡 इंदौर टिप: चाय पत्ती को सूखे पत्तों के साथ मिलाने से बेहतरीन वर्मीकम्पोस्ट तैयार होती है!*`,
        actionButton: { label: '🌱 कम्पोस्ट गाइड', actionType: 'open_scanner' },
        recommendedCategory: 'organic',
      };
    }
    if (lang === 'Hinglish') {
      return {
        text: `🍃 **Spent Chai Patti & Kitchen Waste (100% Organic Khad):**\n\n1. **Pehle dho lein:** Chai patti ko tap ke neeche 5 second dho lein taaki milk residue nikal jaye aur fafund na lage.\n2. **Compost:** Apne gamlon ya compost bin me daalein. Yeh nitrogen aur minerals ka khazana hai.\n3. **Bin:** Isko **Green Bin (Geela Kachra)** me daalein!`,
        actionButton: { label: '🌱 View Wet Waste Guide', actionType: 'open_scanner' },
        recommendedCategory: 'organic',
      };
    }
    return {
      text: `🍃 **Spent Chai Patti & Kitchen Organics (100% Green Gold):**\n\n1. **Rinse out milk & sugar:** Quick rinse under tap water to prevent fungal mold.\n2. **Composting:** Add to your home compost bin or directly to plant pots. Rich in nitrogen and minerals.\n3. **Bin:** Place in **Green Bin (Wet Waste / Geela Kachra)**.\n\n*💡 Indore Pro-Tip: Mixing spent tea leaves with dry crushed leaves produces rich organic vermicompost!*`,
      actionButton: { label: '🌱 View Composting Guide', actionType: 'open_scanner' },
      recommendedCategory: 'organic',
    };
  }

  // 4. BATTERIES, ALL-OUT & HAZARDOUS WASTE
  if (query.includes('battery') || query.includes('cell') || query.includes('allout') || query.includes('goodknight') || query.includes('medicine') || query.includes('dawa') || query.includes('hazardous') || query.includes('बैटरी') || query.includes('दवा') || query.includes('खतरनाक')) {
    if (lang === 'Hindi') {
      return {
        text: `⚠️ **घरेलू खतरनाक कचरा (Domestic Hazardous Waste):**\n\n• **बैटरी (लिथियम/सेल):** दोनों सिरों पर सेलोटेप चिपकाएं ताकि स्पार्क न हो। कभी भी साधारण कूड़ेदान में न डालें।\n• **मच्छर भगाने वाली रिफिल (All-Out/GoodKnight):** इसमें ट्रांसफ्लुथ्रिन रसायन होता है। इसे सिंक में न धोएं।\n• **एक्सपायर्ड दवाइयां:** दवाइयों को ब्लिस्टर पैक में रखें और अखबार में लपेटकर लाल क्रॉस (Red Cross) मार्क करें।\n• **ड्रॉप-ऑफ:** इसे प्रमाणित हजार्डस कलेक्शन कियोस्क पर जमा करके **+30 XP** पाएं।`,
        actionButton: { label: '📍 नजदीकी कियोस्क खोजें', actionType: 'open_map' },
        recommendedCategory: 'hazardous',
      };
    }
    if (lang === 'Hinglish') {
      return {
        text: `⚠️ **Domestic Hazardous Waste (Khatarnak Kachra):**\n\n• **Batteries:** Terminals par cello tape chipka lein taaki spark na ho. Normal dustbin me kabhi na daalein.\n• **All-Out / GoodKnight Bottles:** Inme toxic chemical hota hai, sink me wash na karein.\n• **Expired Medicines:** Newspaper me wrap karke Red Cross laga kar hazardous collection center par dein (+30 XP).`,
        actionButton: { label: '📍 Find Nearest Drop Hub', actionType: 'open_map' },
        recommendedCategory: 'hazardous',
      };
    }
    return {
      text: `⚠️ **Domestic Hazardous Waste Directives:**\n\n• **Batteries:** Tape battery terminals with cello tape so they cannot short-circuit or spark.\n• **Liquid Vaporizers (All-Out/GoodKnight):** Contain neurotoxins; never rinse in sink or drain.\n• **Expired Medicines:** Keep in packaging, wrap in newspaper marked with a Red Cross.\n• **Drop-off:** Deposit at municipal hazardous collection kiosks or EPR bins for **+30 XP**.`,
      actionButton: { label: '📍 Find Nearest Drop Kiosk', actionType: 'open_map' },
      recommendedCategory: 'hazardous',
    };
  }

  // 5. E-WASTE & ELECTRONICS (Smartphones, Laptops, Chargers)
  if (query.includes('phone') || query.includes('mobile') || query.includes('laptop') || query.includes('charger') || query.includes('cable') || query.includes('headphone') || query.includes('e-waste') || query.includes('electronic') || query.includes('फोन') || query.includes('ई-कचरा')) {
    if (lang === 'Hindi') {
      return {
        text: `💻 **ई-कचरा (E-Waste प्रबंधन):**\n\n1. **डेटा सुरक्षा:** पुराने स्मार्टफोन से UPI और बैंकिंग ऐप्स लॉगआउट करके फ़ैक्टरी रीसेट करें।\n2. **कीमती धातुएं:** ई-कचरे में तांबा, सोना, चांदी और सिलिकॉन मौजूद होते हैं जो रीसायकल किए जा सकते हैं।\n3. **जमा करने की जगह:** क्रोमा (Croma), रिलायंस डिजिटल या नगर निगम MRF सेंटर पर जमा करें।\n4. **इनाम:** प्रमाणित ई-वेस्ट ड्रॉप-ऑफ पर **+30 से +45 XP पॉइंट्स** कमाएं!`,
        actionButton: { label: '🏢 ई-वेस्ट सेंटर देखें', actionType: 'open_map' },
        recommendedCategory: 'ewaste',
      };
    }
    if (lang === 'Hinglish') {
      return {
        text: `💻 **E-Waste (Purana Phone, Charger & Gadgets):**\n\n1. **Data Clear:** Purane phone ko factory reset kar lein aur UPI apps log out karein.\n2. **Recycling:** Certified Croma ya SBM MRF hub par drop karein.\n3. **Points:** Verified drop-off par aapko **+30 se +45 XP Points** milte hain!`,
        actionButton: { label: '🏢 Locate E-Waste Drop Hubs', actionType: 'open_map' },
        recommendedCategory: 'ewaste',
      };
    }
    return {
      text: `💻 **E-Waste Management Guidelines:**\n\n1. **Data Security:** Sign out of personal banking/UPI apps and factory-reset your old smartphone.\n2. **Valuable Recovery:** Electronics contain recoverable gold, silver, copper, and rare magnets.\n3. **Drop-off Points:** Take to authorized Croma, Reliance Digital, or municipal MRF kiosks.\n4. **Reward:** Earn **+30 to +45 XP points** for verified gadget drop-offs!`,
      actionButton: { label: '🏢 Find Certified E-Waste Hub', actionType: 'open_map' },
      recommendedCategory: 'ewaste',
    };
  }

  // 6. PIZZA BOXES & GREASY FOOD PACKAGING
  if (query.includes('pizza') || query.includes('greasy') || query.includes('oil') || query.includes('samosa') || query.includes('box') || query.includes('पिज़्ज़ा') || query.includes('समोसा')) {
    if (lang === 'Hindi') {
      return {
        text: `🍕 **पिज़्ज़ा बॉक्स और तेल लगे पेपर पैकेट्स:**\n\n• **साफ़ ऊपरी ढक्कन:** यदि पिज़्ज़ा बॉक्स का ऊपरी ढक्कन साफ़ है, तो उसे फाड़कर **सूखे कचरे (नीले डिब्बे / रद्दी)** में डालें।\n• **तेल लगा निचला हिस्सा:** तेल की वजह से पेपर रीसायकल नहीं हो पाता। चिकनाई लगे निचले हिस्से को **हरे डिब्बे (गीला कचरा)** में डालें।`,
        actionButton: { label: '📦 कचरा गाइड देखें', actionType: 'open_scanner' },
        recommendedCategory: 'paper',
      };
    }
    return {
      text: `🍕 **Pizza Boxes & Greasy Paper Packaging:**\n\n• **Clean Top Half:** Tear off the clean oil-free lid and place in **Dry Waste (Blue Bin / Paper)**.\n• **Greasy Bottom Half:** Oil ruins the paper recycling pulp process; place the stained oily base in **Green Bin (Wet Waste/Compost)**.`,
      actionButton: { label: '📦 Check Paper Rules', actionType: 'open_scanner' },
      recommendedCategory: 'paper',
    };
  }

  // 7. POOJA FLOWERS (NIRMALYA) & DIYAS
  if (query.includes('flower') || query.includes('pooja') || query.includes('puja') || query.includes('nirmalya') || query.includes('diya') || query.includes('agarbatti') || query.includes('फूल') || query.includes('पूजा') || query.includes('दीया') || query.includes('निर्माल्या')) {
    if (lang === 'Hindi') {
      return {
        text: `🪔 **पूजा के फूल (निर्माल्या) और मिट्टी के दीये:**\n\n• **फूल और मालाएं (निर्माल्या):** धागे और पन्नी अलग करके घर के गमलों में खाद बनाएं या मंदिर के निर्माल्या कुंड में डालें। **नदियों या तालाबों में कभी न विसर्जित करें!**\n• **मिट्टी के दीये और कुल्हड़:** इन्हें बारीक कूटकर गमलों की तली में बिछाएं, इससे पौधों की जड़ों में पानी और हवा का संचार बेहतर होता है।\n• **अगरबत्ती की राख:** गुलाब और तुलसी के पौधों के लिए 100% प्राकृतिक पोटाश खाद है।`,
        actionButton: { label: '🌱 जैविक गाइड देखें', actionType: 'open_scanner' },
        recommendedCategory: 'organic',
      };
    }
    return {
      text: `🪔 **Temple Pooja Flowers (Nirmalya) & Clay Diyas:**\n\n• **Pooja Flowers (निर्माल्या):** Remove plastic threads/glitter and compost in home pots or dedicated Nirmalya bins. **Never dump in rivers or lakes!**\n• **Terracotta Clay Diyas & Kulhad:** Crush into coarse terracotta gravel and spread at the bottom of flower pots for drainage.\n• **Agarbatti Ash:** 100% natural potash fertilizer for rose and tulsi plants.`,
      actionButton: { label: '🌱 Check Organic Guide', actionType: 'open_scanner' },
      recommendedCategory: 'organic',
    };
  }

  // 8. CHIPS PACKETS & MULTILAYER PLASTICS (MLP - Lays, Kurkure, Namkeen)
  if (query.includes('chips') || query.includes('lays') || query.includes('kurkure') || query.includes('namkeen') || query.includes('wrapper') || query.includes('mlp') || query.includes('चिप्स') || query.includes('कुरकुरे')) {
    if (lang === 'Hindi') {
      return {
        text: `🍟 **चिप्स और नमकीन के पैकेट (मल्टीलेयर प्लास्टिक - MLP):**\n\n• **सामग्री:** यह प्लास्टिक और एल्युमीनियम की चिपकी हुई परतों से बनता है।\n• **सही डस्टबिन:** इसे **नीले डिब्बे (सूखा कचरा)** में डालें।\n• **अंतिम निस्तारण:** इसे रीसायकल नहीं किया जा सकता, इसलिए नगर निगम इसे सीमेंट फैक्ट्रियों में ईंधन (RDF) और सड़कें बनाने में उपयोग करता है।`,
        actionButton: { label: '📸 पैकेट स्कैन करें', actionType: 'open_scanner' },
        recommendedCategory: 'plastic',
      };
    }
    return {
      text: `🍟 **Multilayer Packaging (MLP - Chips & Namkeen Wrappers):**\n\n• **Material:** Bonded layers of plastic polymer and metallic aluminium foil.\n• **Proper Bin:** **Blue Bin (Dry Waste)**.\n• **Processing:** Sent by municipal MRFs to **Cement Kilns for Refuse-Derived Fuel (RDF)** and road asphalt mixture.`,
      actionButton: { label: '📸 Scan Wrapper', actionType: 'open_scanner' },
      recommendedCategory: 'plastic',
    };
  }

  // 9. HOW TO EARN POINTS & LEVEL UP
  if (query.includes('point') || query.includes('xp') || query.includes('level') || query.includes('earn') || query.includes('kaise kamaye') || query.includes('पॉइंट') || query.includes('लेवल')) {
    if (lang === 'Hindi') {
      return {
        text: `🏆 **इको पॉइंट्स (XP) कैसे कमाएं और लेवल कैसे बढ़ाएं:**\n\n• **+10 से +30 XP:** सूखा/गीला कचरा सही तरह से अलग करके फोटो स्कैन करें।\n• **+30 से +45 XP:** ई-वेस्ट या बैटरी प्रमाणित कियोस्क पर जमा करें।\n• **+15 XP:** सड़क पर पड़े कचरे का हॉटस्पॉट रिपोर्ट करें।\n• **+50 XP:** लगातार 7 दिन दैनिक चेक-इन स्ट्रीक बनाए रखें।\n• **+100 XP:** सामूहिक स्वच्छता मिशन पूरा करें।\n\n*आपके पास अभी **${pts} XP** हैं (अगले लेवल के लिए केवल **${toNext} XP** शेष)!*`,
        actionButton: { label: '🔥 दैनिक स्ट्रीक क्लेम करें', actionType: 'open_scanner' },
      };
    }
    return {
      text: `🏆 **How to Earn Eco Points (XP) & Level Up:**\n\n• **+10 to +30 XP:** Scan & properly sort dry/wet waste.\n• **+30 to +45 XP:** Verify certified E-Waste or battery drop-offs.\n• **+15 XP:** Report an illegal waste dump on the GIS Radar.\n• **+50 XP:** Maintain daily check-in streaks.\n• **+100 XP:** Complete community missions.\n\n*You currently have **${pts} XP** (only **${toNext} XP** away from Level ${currentUser?.level ? currentUser.level + 1 : 8})!*`,
      actionButton: { label: '🔥 Claim Daily Streak', actionType: 'open_scanner' },
    };
  }

  // 10. REWARDS & VOUCHERS (Swiggy, Metro, Trees)
  if (query.includes('reward') || query.includes('coupon') || query.includes('swiggy') || query.includes('metro') || query.includes('voucher') || query.includes('redeem') || query.includes('इनाम') || query.includes('कूपन')) {
    if (lang === 'Hindi') {
      return {
        text: `🎁 **वेस्टवाइज़ रिवॉर्ड्स स्टोर (Eco Rewards):**\n\nअपने इको पॉइंट्स को शानदार डिस्काउंट और पर्यावरण प्रमाणपत्रों में बदलें:\n\n• 🎟️ **₹150 स्वीगी ग्रीन पैकेजिंग कूपन** (500 XP)\n• 🚇 **₹200 दिल्ली/इंदौर मेट्रो स्मार्टकार्ड टॉप-अप** (600 XP)\n• 🌳 **अरावली वृक्षारोपण डिजिटल सर्टिफिकेट** (300 XP)\n• 🎖️ **स्वच्छ नागरिक डिजिटल मेडल** (150 XP)\n\nरिवॉर्ड्स टैब खोलकर 1-क्लिक में कूपन कोड कॉपी करें!`,
        actionButton: { label: '🛍️ रिवॉर्ड्स स्टोर खोलें', actionType: 'open_rewards' },
      };
    }
    return {
      text: `🎁 **WasteWise Rewards Marketplace:**\n\nConvert your earned Eco Points into real-world sustainable benefits:\n\n• 🎟️ **₹150 Swiggy Green Packaging Coupon** (500 XP)\n• 🚇 **₹200 Metro Smart Card Recharge** (600 XP)\n• 🌳 **Aravalli Tree Plantation Certificate** (300 XP)\n• 🎖️ **Swachh Citizen Digital Merit Badge** (150 XP)\n\nVisit the Rewards tab to redeem instantly with 1-click coupon codes!`,
      actionButton: { label: '🛍️ Open Rewards Store', actionType: 'open_rewards' },
    };
  }

  // 11. SWACHH BHARAT MISSION 2.0 & SWM 2016 RULES
  if (query.includes('swachh') || query.includes('sbm') || query.includes('rule') || query.includes('law') || query.includes('indore') || query.includes('स्वच्छ') || query.includes('नियम') || query.includes('इंदौर')) {
    if (lang === 'Hindi') {
      return {
        text: `🇮🇳 **ठोस अपशिष्ट प्रबंधन नियम 2016 (SWM Rules & SBM 2.0):**\n\nभारतीय कानून के अनुसार हर घर को कचरा 3 वर्गों में अलग करना अनिवार्य है:\n1. 🟢 **गीला कचरा (हरा डिब्बा - गीला / कम्पोस्ट योग्य)**\n2. 🔵 **सूखा कचरा (नीला डिब्बा - रीसायकल योग्य प्लास्टिक, कागज, धातु)**\n3. 🔴 **घरेलू खतरनाक कचरा (लाल थैली - बैटरी, रासायनिक बोतलें, दवाइयां)**\n\n*इंदौर मॉडल:* इंदौर 6 अलग-अलग वर्गों में स्रोत पर ही पृथक्करण करके 100% लैंडफिल डाइवर्जन हासिल करता है!`,
        actionButton: { label: '📊 स्वच्छता स्कोर देखें', actionType: 'open_rewards' },
      };
    }
    return {
      text: `🇮🇳 **Solid Waste Management (SWM) Rules 2016 & SBM 2.0:**\n\nUnder Indian law, every citizen is mandated to source-segregate waste into 3 streams:\n1. 🟢 **Wet Waste (Biodegradable / Geela Kachra)**\n2. 🔵 **Dry Waste (Recyclable / Sookha Kachra)**\n3. 🔴 **Domestic Hazardous (Chemicals, e-waste, medical)**\n\n*Indore Model:* Indore segregates into 6 sub-streams achieving 100% landfill diversion!`,
      actionButton: { label: '📊 View SBM Ledger', actionType: 'open_rewards' },
    };
  }

  // 12. FALLBACK IN CHOSEN LANGUAGE
  if (lang === 'Hindi') {
    return {
      text: `💡 **इकोकोच AI उत्तर:**\n\n**"${userQuery}"** के संबंध में:\n\n1. **सामान्य नियम:** गीले और सूखे कचरे को हमेशा अलग रखें। खाने का कचरा हरे डिब्बे में और पैकेजिंग नीले डिब्बे में डालें।\n2. **माइक्रोप्लास्टिक रोकथाम:** प्लास्टिक की थैलियों के छोटे कोने अलग से न काटें।\n3. **तुरंत समाधान:** क्या आप कैमरे से इसकी फोटो खींचकर AI द्वारा सही वर्गीकरण और पॉइंट्स पाना चाहते हैं?`,
      actionButton: { label: '📸 फोटो स्कैन करें', actionType: 'open_scanner' },
    };
  }

  if (lang === 'Hinglish') {
    return {
      text: `💡 **EcoCoach AI Guide:**\n\n**"${userQuery}"** ke liye:\n\n1. **Golden Rule:** Geela aur Sookha kachra hamesha alag rakhein. Food scraps Green bin me aur dry packaging Blue bin me.\n2. **Instant Scan:** Is cheez ki photo camera se scan karein aur turant +XP points paayein!`,
      actionButton: { label: '📸 Scan Karo & Points Pao', actionType: 'open_scanner' },
    };
  }

  return {
    text: `💡 **EcoCoach Insight:**\n\nFor **"${userQuery}"**:\n\n1. **Golden Sorting Rule:** Separate organic food waste (Green Bin) from clean dry recyclables (Blue Bin).\n2. **Prevent Microplastics:** Keep small plastic tags attached to packaging.\n3. **Quick Action:** Would you like to scan this item using your camera/photo for instant AI material breakdown and point rewards?`,
    actionButton: { label: '📸 Scan This Item', actionType: 'open_scanner' },
  };
}
