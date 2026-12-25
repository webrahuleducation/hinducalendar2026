import { CalendarEvent } from "@/types/calendar";

type LocalizedCalendarEvent = CalendarEvent & {
  hindiTitle: string;
  hindiDescription: string;
};

const eventRows: LocalizedCalendarEvent[] = [
  { id: "saphala-ekadashi-2027-01-03", title: "Saphala Ekadashi", date: "2027-01-03", type: "vrat", description: "Pausha, Krishna Ekadashi", hindiTitle: "सफला एकादशी", hindiDescription: "पौष, कृष्ण एकादशी" },
  { id: "pongal-2027-01-15", title: "Pongal", date: "2027-01-15", type: "utsav", description: "on Makara Sankranti day", hindiTitle: "पोंगल", hindiDescription: "मकर संक्रांति के दिन" },
  { id: "gauna-pausha-putrada-ekadashi-2027-01-19", title: "Gauna Pausha Putrada Ekadashi", date: "2027-01-19", type: "vrat", description: "Pausha, Shukla Ekadashi", hindiTitle: "गौण पौष पुत्रदा एकादशी", hindiDescription: "पौष, शुक्ल एकादशी" },
  { id: "sakat-chauth-2027-01-25", title: "Sakat Chauth", date: "2027-01-25", type: "vrat", description: "Magha, Krishna Chaturthi", hindiTitle: "सकट चौथ", hindiDescription: "माघ, कृष्ण चतुर्थी" },
  { id: "makara-sankranti-2027-01-15", title: "Makara Sankranti", date: "2027-01-15", type: "utsav", description: "Dhanu to Makara transit of Sun", hindiTitle: "मकर संक्रांति", hindiDescription: "सूर्य का धनु से मकर राशि में प्रवेश" },
  { id: "pausha-putrada-ekadashi-2027-01-18", title: "Pausha Putrada Ekadashi", date: "2027-01-18", type: "vrat", description: "Pausha, Shukla Ekadashi", hindiTitle: "पौष पुत्रदा एकादशी", hindiDescription: "पौष, शुक्ल एकादशी" },
  { id: "pausha-purnima-2027-01-22", title: "Pausha Purnima", date: "2027-01-22", type: "vrat", description: "Pausha, Shukla Purnima", hindiTitle: "पौष पूर्णिमा", hindiDescription: "पौष, शुक्ल पूर्णिमा" },
  { id: "shattila-ekadashi-2027-02-02", title: "Shattila Ekadashi", date: "2027-02-02", type: "vrat", description: "Magha, Krishna Ekadashi", hindiTitle: "षटतिला एकादशी", hindiDescription: "माघ, कृष्ण एकादशी" },
  { id: "surya-grahan-valayakara-2027-02-06", title: "Surya Grahan Valayakara", date: "2027-02-06", type: "vrat", description: "Occurs during Amavasya; annular solar eclipse", hindiTitle: "वलयाकार सूर्य ग्रहण", hindiDescription: "अमावस्या के दिन वलयाकार सूर्य ग्रहण" },
  { id: "ratha-saptami-2027-02-13", title: "Ratha Saptami", date: "2027-02-13", type: "utsav", description: "Magha, Shukla Saptami", hindiTitle: "रथ सप्तमी", hindiDescription: "माघ, शुक्ल सप्तमी" },
  { id: "bhishma-ashtami-2027-02-14", title: "Bhishma Ashtami", date: "2027-02-14", type: "vrat", description: "Magha, Shukla Ashtami", hindiTitle: "भीष्म अष्टमी", hindiDescription: "माघ, शुक्ल अष्टमी" },
  { id: "magha-purnima-2027-02-20", title: "Magha Purnima", date: "2027-02-20", type: "vrat", description: "Magha, Shukla Purnima", hindiTitle: "माघ पूर्णिमा", hindiDescription: "माघ, शुक्ल पूर्णिमा" },
  { id: "mauni-amavas-2027-02-06", title: "Mauni Amavas", date: "2027-02-06", type: "vrat", description: "Magha, Krishna Amavasya", hindiTitle: "मौनी अमावस्या", hindiDescription: "माघ, कृष्ण अमावस्या" },
  { id: "vasant-panchami-2027-02-11", title: "Vasant Panchami", date: "2027-02-11", type: "utsav", description: "Magha, Shukla Panchami", hindiTitle: "वसंत पंचमी", hindiDescription: "माघ, शुक्ल पंचमी" },
  { id: "kumbha-sankranti-2027-02-13", title: "Kumbha Sankranti", date: "2027-02-13", type: "utsav", description: "Makara to Kumbha transit of Sun", hindiTitle: "कुंभ संक्रांति", hindiDescription: "सूर्य का मकर से कुंभ राशि में प्रवेश" },
  { id: "jaya-ekadashi-2027-02-17", title: "Jaya Ekadashi", date: "2027-02-17", type: "vrat", description: "Magha, Shukla Ekadashi", hindiTitle: "जया एकादशी", hindiDescription: "माघ, शुक्ल एकादशी" },
  { id: "chandra-grahan-upachchaya-2027-02-21", title: "Chandra Grahan Upachchaya", date: "2027-02-21", type: "vrat", description: "Occurs during Purnima; penumbral lunar eclipse", hindiTitle: "उपच्छाया चंद्र ग्रहण", hindiDescription: "पूर्णिमा के दिन उपच्छाया चंद्र ग्रहण" },
  { id: "vijaya-ekadashi-2027-03-04", title: "Vijaya Ekadashi", date: "2027-03-04", type: "vrat", description: "Phalguna, Krishna Ekadashi", hindiTitle: "विजया एकादशी", hindiDescription: "फाल्गुन, कृष्ण एकादशी" },
  { id: "somavati-amavasya-2027-03-08", title: "Somavati Amavasya", date: "2027-03-08", type: "vrat", description: "Phalguna, Krishna Amavasya", hindiTitle: "सोमवती अमावस्या", hindiDescription: "फाल्गुन, कृष्ण अमावस्या" },
  { id: "amalaki-ekadashi-2027-03-18", title: "Amalaki Ekadashi", date: "2027-03-18", type: "vrat", description: "Phalguna, Shukla Ekadashi", hindiTitle: "आमलकी एकादशी", hindiDescription: "फाल्गुन, शुक्ल एकादशी" },
  { id: "holika-dahan-2027-03-21", title: "Holika Dahan", date: "2027-03-21", type: "utsav", description: "Phalguna, Shukla Purnima", hindiTitle: "होलिका दहन", hindiDescription: "फाल्गुन, शुक्ल पूर्णिमा" },
  { id: "phalguna-purnima-2027-03-22", title: "Phalguna Purnima", date: "2027-03-22", type: "vrat", description: "Phalguna, Shukla Purnima", hindiTitle: "फाल्गुन पूर्णिमा", hindiDescription: "फाल्गुन, शुक्ल पूर्णिमा" },
  { id: "basoda-2027-03-30", title: "Basoda", date: "2027-03-30", type: "utsav", description: "Chaitra, Krishna Ashtami", hindiTitle: "बसोड़ा", hindiDescription: "चैत्र, कृष्ण अष्टमी" },
  { id: "maha-shivaratri-2027-03-06", title: "Maha Shivaratri", date: "2027-03-06", type: "utsav", description: "Phalguna, Krishna Chaturdashi", hindiTitle: "महाशिवरात्रि", hindiDescription: "फाल्गुन, कृष्ण चतुर्दशी" },
  { id: "meena-sankranti-2027-03-15", title: "Meena Sankranti", date: "2027-03-15", type: "utsav", description: "Kumbha to Meena transit of Sun", hindiTitle: "मीन संक्रांति", hindiDescription: "सूर्य का कुंभ से मीन राशि में प्रवेश" },
  { id: "chhoti-holi-2027-03-21", title: "Chhoti Holi", date: "2027-03-21", type: "utsav", description: "Phalguna, Shukla Purnima", hindiTitle: "छोटी होली", hindiDescription: "फाल्गुन, शुक्ल पूर्णिमा" },
  { id: "holi-2027-03-22", title: "Holi", date: "2027-03-22", type: "utsav", description: "Chaitra, Krishna Pratipada", hindiTitle: "होली", hindiDescription: "चैत्र, कृष्ण प्रतिपदा" },
  { id: "sheetala-ashtami-2027-03-30", title: "Sheetala Ashtami", date: "2027-03-30", type: "utsav", description: "Chaitra, Krishna Ashtami", hindiTitle: "शीतला अष्टमी", hindiDescription: "चैत्र, कृष्ण अष्टमी" },
  { id: "papamochani-ekadashi-2027-04-02", title: "Papamochani Ekadashi", date: "2027-04-02", type: "vrat", description: "Chaitra, Krishna Ekadashi", hindiTitle: "पापमोचनी एकादशी", hindiDescription: "चैत्र, कृष्ण एकादशी" },
  { id: "ugadi-2027-04-07", title: "Ugadi", date: "2027-04-07", type: "utsav", description: "Chaitra, Shukla Pratipada", hindiTitle: "उगादि", hindiDescription: "चैत्र, शुक्ल प्रतिपदा" },
  { id: "chaitra-navratri-2027-04-07", title: "Chaitra Navratri", date: "2027-04-07", type: "utsav", description: "Chaitra, Shukla Pratipada", hindiTitle: "चैत्र नवरात्रि", hindiDescription: "चैत्र, शुक्ल प्रतिपदा" },
  { id: "gangaur-2027-04-09", title: "Gangaur", date: "2027-04-09", type: "utsav", description: "Chaitra, Shukla Tritiya", hindiTitle: "गणगौर", hindiDescription: "चैत्र, शुक्ल तृतीया" },
  { id: "mesha-sankranti-2027-04-14", title: "Mesha Sankranti", date: "2027-04-14", type: "utsav", description: "Meena to Mesha transit of Sun", hindiTitle: "मेष संक्रांति", hindiDescription: "सूर्य का मीन से मेष राशि में प्रवेश" },
  { id: "rama-navami-2027-04-15", title: "Rama Navami", date: "2027-04-15", type: "utsav", description: "Chaitra, Shukla Navami", hindiTitle: "राम नवमी", hindiDescription: "चैत्र, शुक्ल नवमी" },
  { id: "kamada-ekadashi-2027-04-17", title: "Kamada Ekadashi", date: "2027-04-17", type: "vrat", description: "Chaitra, Shukla Ekadashi", hindiTitle: "कामदा एकादशी", hindiDescription: "चैत्र, शुक्ल एकादशी" },
  { id: "hanuman-janmotsava-2027-04-20", title: "Hanuman Janmotsava", date: "2027-04-20", type: "utsav", description: "Chaitra, Shukla Purnima", hindiTitle: "हनुमान जन्मोत्सव", hindiDescription: "चैत्र, शुक्ल पूर्णिमा" },
  { id: "nutan-varsh-prarambha-2027-04-07", title: "Nutan Varsh Prarambha", date: "2027-04-07", type: "utsav", description: "Chaitra, Shukla Pratipada", hindiTitle: "नूतन वर्ष प्रारंभ", hindiDescription: "चैत्र, शुक्ल प्रतिपदा" },
  { id: "gudi-padwa-2027-04-07", title: "Gudi Padwa", date: "2027-04-07", type: "utsav", description: "Chaitra, Shukla Pratipada", hindiTitle: "गुड़ी पड़वा", hindiDescription: "चैत्र, शुक्ल प्रतिपदा" },
  { id: "gauri-puja-2027-04-09", title: "Gauri Puja", date: "2027-04-09", type: "utsav", description: "Chaitra, Shukla Tritiya", hindiTitle: "गौरी पूजा", hindiDescription: "चैत्र, शुक्ल तृतीया" },
  { id: "yamuna-chhath-2027-04-12", title: "Yamuna Chhath", date: "2027-04-12", type: "utsav", description: "Chaitra, Shukla Shashthi", hindiTitle: "यमुना छठ", hindiDescription: "चैत्र, शुक्ल षष्ठी" },
  { id: "solar-new-year-2027-04-14", title: "Solar New Year", date: "2027-04-14", type: "utsav", description: "First day of Hindu Solar calendar", hindiTitle: "हिंदू सौर नववर्ष", hindiDescription: "हिंदू सौर कैलेंडर का पहला दिन" },
  { id: "swaminarayan-jayanti-2027-04-15", title: "Swaminarayan Jayanti", date: "2027-04-15", type: "utsav", description: "Chaitra, Shukla Navami", hindiTitle: "स्वामीनारायण जयंती", hindiDescription: "चैत्र, शुक्ल नवमी" },
  { id: "hanuman-jayanti-2027-04-20", title: "Hanuman Jayanti", date: "2027-04-20", type: "utsav", description: "Chaitra, Shukla Purnima", hindiTitle: "हनुमान जयंती", hindiDescription: "चैत्र, शुक्ल पूर्णिमा" },
  { id: "chaitra-purnima-2027-04-20", title: "Chaitra Purnima", date: "2027-04-20", type: "vrat", description: "Chaitra, Shukla Purnima", hindiTitle: "चैत्र पूर्णिमा", hindiDescription: "चैत्र, शुक्ल पूर्णिमा" },
  { id: "varuthini-ekadashi-2027-05-02", title: "Varuthini Ekadashi", date: "2027-05-02", type: "vrat", description: "Vaishakha, Krishna Ekadashi", hindiTitle: "वरुथिनी एकादशी", hindiDescription: "वैशाख, कृष्ण एकादशी" },
  { id: "akshaya-tritiya-2027-05-09", title: "Akshaya Tritiya", date: "2027-05-09", type: "utsav", description: "Vaishakha, Shukla Tritiya", hindiTitle: "अक्षय तृतीया", hindiDescription: "वैशाख, शुक्ल तृतीया" },
  { id: "parashurama-jayanti-2027-05-08", title: "Parashurama Jayanti", date: "2027-05-08", type: "utsav", description: "Vaishakha, Shukla Tritiya", hindiTitle: "परशुराम जयंती", hindiDescription: "वैशाख, शुक्ल तृतीया" },
  { id: "ganga-saptami-2027-05-12", title: "Ganga Saptami", date: "2027-05-12", type: "utsav", description: "Vaishakha, Shukla Saptami", hindiTitle: "गंगा सप्तमी", hindiDescription: "वैशाख, शुक्ल सप्तमी" },
  { id: "sita-navami-2027-05-14", title: "Sita Navami", date: "2027-05-14", type: "utsav", description: "Vaishakha, Shukla Navami", hindiTitle: "सीता नवमी", hindiDescription: "वैशाख, शुक्ल नवमी" },
  { id: "vrishabha-sankranti-2027-05-15", title: "Vrishabha Sankranti", date: "2027-05-15", type: "utsav", description: "Mesha to Vrishabha transit of Sun", hindiTitle: "वृषभ संक्रांति", hindiDescription: "सूर्य का मेष से वृषभ राशि में प्रवेश" },
  { id: "narasimha-jayanti-2027-05-18", title: "Narasimha Jayanti", date: "2027-05-18", type: "utsav", description: "Vaishakha, Shukla Chaturdashi", hindiTitle: "नरसिंह जयंती", hindiDescription: "वैशाख, शुक्ल चतुर्दशी" },
  { id: "mohini-ekadashi-2027-05-16", title: "Mohini Ekadashi", date: "2027-05-16", type: "vrat", description: "Vaishakha, Shukla Ekadashi", hindiTitle: "मोहिनी एकादशी", hindiDescription: "वैशाख, शुक्ल एकादशी" },
  { id: "buddha-purnima-2027-05-20", title: "Buddha Purnima", date: "2027-05-20", type: "utsav", description: "Vaishakha, Shukla Purnima", hindiTitle: "बुद्ध पूर्णिमा", hindiDescription: "वैशाख, शुक्ल पूर्णिमा" },
  { id: "narada-jayanti-2027-05-21", title: "Narada Jayanti", date: "2027-05-21", type: "utsav", description: "Jyeshtha, Krishna Pratipada", hindiTitle: "नारद जयंती", hindiDescription: "ज्येष्ठ, कृष्ण प्रतिपदा" },
  { id: "vaishakha-purnima-2027-05-20", title: "Vaishakha Purnima", date: "2027-05-20", type: "vrat", description: "Vaishakha, Shukla Purnima", hindiTitle: "वैशाख पूर्णिमा", hindiDescription: "वैशाख, शुक्ल पूर्णिमा" },
  { id: "apara-ekadashi-2027-06-01", title: "Apara Ekadashi", date: "2027-06-01", type: "vrat", description: "Jyeshtha, Krishna Ekadashi", hindiTitle: "अपरा एकादशी", hindiDescription: "ज्येष्ठ, कृष्ण एकादशी" },
  { id: "shani-jayanti-2027-06-04", title: "Shani Jayanti", date: "2027-06-04", type: "utsav", description: "Jyeshtha, Krishna Amavasya", hindiTitle: "शनि जयंती", hindiDescription: "ज्येष्ठ, कृष्ण अमावस्या" },
  { id: "nirjala-ekadashi-2027-06-14", title: "Nirjala Ekadashi", date: "2027-06-14", type: "vrat", description: "Jyeshtha, Shukla Ekadashi", hindiTitle: "निर्जला एकादशी", hindiDescription: "ज्येष्ठ, शुक्ल एकादशी" },
  { id: "vat-purnima-vrat-2027-06-18", title: "Vat Purnima Vrat", date: "2027-06-18", type: "vrat", description: "Jyeshtha, Shukla Purnima", hindiTitle: "वट पूर्णिमा व्रत", hindiDescription: "ज्येष्ठ, शुक्ल पूर्णिमा" },
  { id: "yogini-ekadashi-2027-06-30", title: "Yogini Ekadashi", date: "2027-06-30", type: "vrat", description: "Ashadha, Krishna Ekadashi", hindiTitle: "योगिनी एकादशी", hindiDescription: "आषाढ़, कृष्ण एकादशी" },
  { id: "vat-savitri-vrat-2027-06-04", title: "Vat Savitri Vrat", date: "2027-06-04", type: "vrat", description: "Jyeshtha, Krishna Amavasya", hindiTitle: "वट सावित्री व्रत", hindiDescription: "ज्येष्ठ, कृष्ण अमावस्या" },
  { id: "ganga-dussehra-2027-06-13", title: "Ganga Dussehra", date: "2027-06-13", type: "utsav", description: "Jyeshtha, Shukla Dashami", hindiTitle: "गंगा दशहरा", hindiDescription: "ज्येष्ठ, शुक्ल दशमी" },
  { id: "mithuna-sankranti-2027-06-15", title: "Mithuna Sankranti", date: "2027-06-15", type: "utsav", description: "Vrishabha to Mithuna transit of Sun", hindiTitle: "मिथुन संक्रांति", hindiDescription: "सूर्य का वृषभ से मिथुन राशि में प्रवेश" },
  { id: "jyeshtha-purnima-2027-06-18", title: "Jyeshtha Purnima", date: "2027-06-18", type: "vrat", description: "Jyeshtha, Shukla Purnima", hindiTitle: "ज्येष्ठ पूर्णिमा", hindiDescription: "ज्येष्ठ, शुक्ल पूर्णिमा" },
  { id: "jagannath-rathyatra-2027-07-05", title: "Jagannath Rathyatra", date: "2027-07-05", type: "utsav", description: "Ashadha, Shukla Dwitiya", hindiTitle: "जगन्नाथ रथयात्रा", hindiDescription: "आषाढ़, शुक्ल द्वितीया" },
  { id: "karka-sankranti-2027-07-17", title: "Karka Sankranti", date: "2027-07-17", type: "utsav", description: "Mithuna to Karka transit of Sun", hindiTitle: "कर्क संक्रांति", hindiDescription: "सूर्य का मिथुन से कर्क राशि में प्रवेश" },
  { id: "guru-purnima-2027-07-18", title: "Guru Purnima", date: "2027-07-18", type: "utsav", description: "Ashadha, Shukla Purnima", hindiTitle: "गुरु पूर्णिमा", hindiDescription: "आषाढ़, शुक्ल पूर्णिमा" },
  { id: "kamika-ekadashi-2027-07-29", title: "Kamika Ekadashi", date: "2027-07-29", type: "vrat", description: "Shravana, Krishna Ekadashi", hindiTitle: "कामिका एकादशी", hindiDescription: "श्रावण, कृष्ण एकादशी" },
  { id: "devshayani-ekadashi-2027-07-14", title: "Devshayani Ekadashi", date: "2027-07-14", type: "vrat", description: "Ashadha, Shukla Ekadashi", hindiTitle: "देवशयनी एकादशी", hindiDescription: "आषाढ़, शुक्ल एकादशी" },
  { id: "simhasta-kumbha-nashik-2027-07-17", title: "Simhasta Kumbha @Nashik", date: "2027-07-17", type: "utsav", description: "Karka Surya and Simha Guru", hindiTitle: "सिंहस्थ कुंभ @नाशिक", hindiDescription: "कर्क सूर्य और सिंह गुरु" },
  { id: "ashadha-purnima-2027-07-18", title: "Ashadha Purnima", date: "2027-07-18", type: "vrat", description: "Ashadha, Shukla Purnima", hindiTitle: "आषाढ़ पूर्णिमा", hindiDescription: "आषाढ़, शुक्ल पूर्णिमा" },
  { id: "gauna-kamika-ekadashi-2027-07-30", title: "Gauna Kamika Ekadashi", date: "2027-07-30", type: "vrat", hindiTitle: "गौण कामिका एकादशी", hindiDescription: "" },
  { id: "somavati-amavasya-2027-08-02", title: "Somavati Amavasya", date: "2027-08-02", type: "vrat", description: "Shravana, Krishna Amavasya", hindiTitle: "सोमवती अमावस्या", hindiDescription: "श्रावण, कृष्ण अमावस्या" },
  { id: "surya-grahan-purna-2027-08-02", title: "Surya Grahan Purna", date: "2027-08-02", type: "vrat", description: "Occurs during Amavasya; total solar eclipse", hindiTitle: "पूर्ण सूर्य ग्रहण", hindiDescription: "अमावस्या के दिन पूर्ण सूर्य ग्रहण" },
  { id: "krishna-janmashtami-2027-08-25", title: "Krishna Janmashtami", date: "2027-08-25", type: "utsav", description: "Bhadrapada, Krishna Ashtami", hindiTitle: "कृष्ण जन्माष्टमी", hindiDescription: "भाद्रपद, कृष्ण अष्टमी" },
  { id: "hariyali-teej-2027-08-04", title: "Hariyali Teej", date: "2027-08-04", type: "utsav", description: "Shravana, Shukla Tritiya", hindiTitle: "हरियाली तीज", hindiDescription: "श्रावण, शुक्ल तृतीया" },
  { id: "nag-panchami-2027-08-06", title: "Nag Panchami", date: "2027-08-06", type: "utsav", description: "Shravana, Shukla Panchami", hindiTitle: "नाग पंचमी", hindiDescription: "श्रावण, शुक्ल पंचमी" },
  { id: "varalakshmi-vrat-2027-08-13", title: "Varalakshmi Vrat", date: "2027-08-13", type: "vrat", description: "Friday before Shravana Purnima", hindiTitle: "वरलक्ष्मी व्रत", hindiDescription: "श्रावण पूर्णिमा से पहले का शुक्रवार" },
  { id: "raksha-bandhan-2027-08-17", title: "Raksha Bandhan", date: "2027-08-17", type: "utsav", description: "Shravana, Shukla Purnima", hindiTitle: "रक्षा बंधन", hindiDescription: "श्रावण, शुक्ल पूर्णिमा" },
  { id: "rakhi-2027-08-17", title: "Rakhi", date: "2027-08-17", type: "utsav", hindiTitle: "राखी", hindiDescription: "" },
  { id: "simha-sankranti-2027-08-17", title: "Simha Sankranti", date: "2027-08-17", type: "utsav", description: "Karka to Simha transit of Sun", hindiTitle: "सिंह संक्रांति", hindiDescription: "सूर्य का कर्क से सिंह राशि में प्रवेश" },
  { id: "chandra-grahan-upachchaya-2027-08-17", title: "Chandra Grahan Upachchaya", date: "2027-08-17", type: "vrat", description: "Occurs during Purnima; penumbral lunar eclipse", hindiTitle: "उपच्छाया चंद्र ग्रहण", hindiDescription: "पूर्णिमा के दिन उपच्छाया चंद्र ग्रहण" },
  { id: "simhasta-kumbha-ends-nashik-2027-08-17", title: "Simhasta Kumbha ends @Nashik", date: "2027-08-17", type: "utsav", description: "Karka Surya and Simha Guru", hindiTitle: "सिंहस्थ कुंभ का समापन @नाशिक", hindiDescription: "कर्क सूर्य और सिंह गुरु" },
  { id: "gayatri-jayanti-2027-08-17", title: "Gayatri Jayanti", date: "2027-08-17", type: "utsav", description: "Shravana, Shukla Purnima", hindiTitle: "गायत्री जयंती", hindiDescription: "श्रावण, शुक्ल पूर्णिमा" },
  { id: "kajari-teej-2027-08-20", title: "Kajari Teej", date: "2027-08-20", type: "utsav", description: "Bhadrapada, Krishna Tritiya", hindiTitle: "कजरी तीज", hindiDescription: "भाद्रपद, कृष्ण तृतीया" },
  { id: "shravana-putrada-ekadashi-2027-08-12", title: "Shravana Putrada Ekadashi", date: "2027-08-12", type: "vrat", description: "Shravana, Shukla Ekadashi", hindiTitle: "श्रावण पुत्रदा एकादशी", hindiDescription: "श्रावण, शुक्ल एकादशी" },
  { id: "aja-ekadashi-2027-08-28", title: "Aja Ekadashi", date: "2027-08-28", type: "vrat", description: "Bhadrapada, Krishna Ekadashi", hindiTitle: "अजा एकादशी", hindiDescription: "भाद्रपद, कृष्ण एकादशी" },
  { id: "hartalika-teej-2027-09-03", title: "Hartalika Teej", date: "2027-09-03", type: "utsav", description: "Bhadrapada, Shukla Tritiya", hindiTitle: "हरतालिका तीज", hindiDescription: "भाद्रपद, शुक्ल तृतीया" },
  { id: "rishi-panchami-2027-09-04", title: "Rishi Panchami", date: "2027-09-04", type: "vrat", description: "Bhadrapada, Shukla Panchami", hindiTitle: "ऋषि पंचमी", hindiDescription: "भाद्रपद, शुक्ल पंचमी" },
  { id: "balarama-jayanti-2027-09-06", title: "Balarama Jayanti", date: "2027-09-06", type: "utsav", description: "Bhadrapada, Shukla Shashthi", hindiTitle: "बलराम जयंती", hindiDescription: "भाद्रपद, शुक्ल षष्ठी" },
  { id: "parsva-ekadashi-2027-09-11", title: "Parsva Ekadashi", date: "2027-09-11", type: "vrat", description: "Bhadrapada, Shukla Ekadashi", hindiTitle: "पार्श्व एकादशी", hindiDescription: "भाद्रपद, शुक्ल एकादशी" },
  { id: "ganesh-visarjan-2027-09-14", title: "Ganesh Visarjan", date: "2027-09-14", type: "utsav", description: "Bhadrapada, Shukla Chaturdashi", hindiTitle: "गणेश विसर्जन", hindiDescription: "भाद्रपद, शुक्ल चतुर्दशी" },
  { id: "bhadrapada-purnima-2027-09-15", title: "Bhadrapada Purnima", date: "2027-09-15", type: "vrat", description: "Bhadrapada, Shukla Purnima", hindiTitle: "भाद्रपद पूर्णिमा", hindiDescription: "भाद्रपद, शुक्ल पूर्णिमा" },
  { id: "vishwakarma-puja-2027-09-17", title: "Vishwakarma Puja", date: "2027-09-17", type: "utsav", description: "On Kanya Sankranti day", hindiTitle: "विश्वकर्मा पूजा", hindiDescription: "कन्या संक्रांति के दिन" },
  { id: "indira-ekadashi-2027-09-26", title: "Indira Ekadashi", date: "2027-09-26", type: "vrat", description: "Ashwina, Krishna Ekadashi", hindiTitle: "इंदिरा एकादशी", hindiDescription: "आश्विन, कृष्ण एकादशी" },
  { id: "navratri-begins-2027-09-30", title: "Navratri Begins", date: "2027-09-30", type: "utsav", description: "Ashwina, Shukla Pratipada", hindiTitle: "नवरात्रि प्रारंभ", hindiDescription: "आश्विन, शुक्ल प्रतिपदा" },
  { id: "ganesh-chaturthi-2027-09-04", title: "Ganesh Chaturthi", date: "2027-09-04", type: "utsav", description: "Bhadrapada, Shukla Chaturthi", hindiTitle: "गणेश चतुर्थी", hindiDescription: "भाद्रपद, शुक्ल चतुर्थी" },
  { id: "agastya-arghya-2027-09-04", title: "Agastya Arghya", date: "2027-09-04", type: "utsav", description: "Based on Astronomy calculations", hindiTitle: "अगस्त्य अर्घ्य", hindiDescription: "खगोलीय गणनाओं पर आधारित" },
  { id: "radha-ashtami-2027-09-08", title: "Radha Ashtami", date: "2027-09-08", type: "utsav", description: "Bhadrapada, Shukla Ashtami", hindiTitle: "राधा अष्टमी", hindiDescription: "भाद्रपद, शुक्ल अष्टमी" },
  { id: "onam-2027-09-12", title: "Onam", date: "2027-09-12", type: "utsav", description: "Sun in Simha & Shravana Nakshatra", hindiTitle: "ओणम", hindiDescription: "सिंह राशि में सूर्य और श्रवण नक्षत्र" },
  { id: "anant-chaturdashi-2027-09-14", title: "Anant Chaturdashi", date: "2027-09-14", type: "utsav", description: "Bhadrapada, Shukla Chaturdashi", hindiTitle: "अनंत चतुर्दशी", hindiDescription: "भाद्रपद, शुक्ल चतुर्दशी" },
  { id: "pitrupaksha-begins-2027-09-16", title: "Pitrupaksha Begins", date: "2027-09-16", type: "utsav", description: "Ashwina, Krishna Pratipada", hindiTitle: "पितृपक्ष प्रारंभ", hindiDescription: "आश्विन, कृष्ण प्रतिपदा" },
  { id: "kanya-sankranti-2027-09-17", title: "Kanya Sankranti", date: "2027-09-17", type: "utsav", description: "Simha to Kanya transit of Sun", hindiTitle: "कन्या संक्रांति", hindiDescription: "सूर्य का सिंह से कन्या राशि में प्रवेश" },
  { id: "sarva-pitru-amavasya-2027-09-29", title: "Sarva Pitru Amavasya", date: "2027-09-29", type: "vrat", description: "Ashwina, Krishna Amavasya", hindiTitle: "सर्व पितृ अमावस्या", hindiDescription: "आश्विन, कृष्ण अमावस्या" },
  { id: "saraswati-avahan-2027-10-06", title: "Saraswati Avahan", date: "2027-10-06", type: "utsav", description: "Ashwina, Mula Nakshatra", hindiTitle: "सरस्वती आवाहन", hindiDescription: "आश्विन, मूल नक्षत्र" },
  { id: "saraswati-puja-2027-10-07", title: "Saraswati Puja", date: "2027-10-07", type: "utsav", description: "Ashwina, Purva Ashadha Nakshatra", hindiTitle: "सरस्वती पूजा", hindiDescription: "आश्विन, पूर्वाषाढ़ा नक्षत्र" },
  { id: "durga-ashtami-2027-10-07", title: "Durga Ashtami", date: "2027-10-07", type: "utsav", description: "Ashwina, Shukla Ashtami", hindiTitle: "दुर्गा अष्टमी", hindiDescription: "आश्विन, शुक्ल अष्टमी" },
  { id: "maha-navami-2027-10-08", title: "Maha Navami", date: "2027-10-08", type: "utsav", description: "Ashwina, Shukla Navami", hindiTitle: "महा नवमी", hindiDescription: "आश्विन, शुक्ल नवमी" },
  { id: "vijayadashami-2027-10-09", title: "Vijayadashami", date: "2027-10-09", type: "utsav", description: "Ashwina, Shukla Dashami", hindiTitle: "विजयादशमी", hindiDescription: "आश्विन, शुक्ल दशमी" },
  { id: "dussehra-2027-10-09", title: "Dussehra", date: "2027-10-09", type: "utsav", description: "Ashwina, Shukla Dashami", hindiTitle: "दशहरा", hindiDescription: "आश्विन, शुक्ल दशमी" },
  { id: "papankusha-ekadashi-2027-10-11", title: "Papankusha Ekadashi", date: "2027-10-11", type: "vrat", description: "Ashwina, Shukla Ekadashi", hindiTitle: "पापांकुशा एकादशी", hindiDescription: "आश्विन, शुक्ल एकादशी" },
  { id: "kojagara-puja-2027-10-14", title: "Kojagara Puja", date: "2027-10-14", type: "utsav", description: "Ashwina, Shukla Purnima", hindiTitle: "कोजागरा पूजा", hindiDescription: "आश्विन, शुक्ल पूर्णिमा" },
  { id: "sharad-purnima-2027-10-14", title: "Sharad Purnima", date: "2027-10-14", type: "vrat", description: "Ashwina, Shukla Purnima", hindiTitle: "शरद पूर्णिमा", hindiDescription: "आश्विन, शुक्ल पूर्णिमा" },
  { id: "ashwina-purnima-2027-10-15", title: "Ashwina Purnima", date: "2027-10-15", type: "vrat", description: "Ashwina, Shukla Purnima", hindiTitle: "आश्विन पूर्णिमा", hindiDescription: "आश्विन, शुक्ल पूर्णिमा" },
  { id: "karwa-chauth-2027-10-18", title: "Karwa Chauth", date: "2027-10-18", type: "vrat", description: "Kartika, Krishna Chaturthi", hindiTitle: "करवा चौथ", hindiDescription: "कार्तिक, कृष्ण चतुर्थी" },
  { id: "tula-sankranti-2027-10-18", title: "Tula Sankranti", date: "2027-10-18", type: "utsav", description: "Kanya to Tula transit of Sun", hindiTitle: "तुला संक्रांति", hindiDescription: "सूर्य का कन्या से तुला राशि में प्रवेश" },
  { id: "ahoi-ashtami-2027-10-22", title: "Ahoi Ashtami", date: "2027-10-22", type: "vrat", description: "Kartika, Krishna Ashtami", hindiTitle: "अहोई अष्टमी", hindiDescription: "कार्तिक, कृष्ण अष्टमी" },
  { id: "rama-ekadashi-2027-10-25", title: "Rama Ekadashi", date: "2027-10-25", type: "vrat", description: "Kartika, Krishna Ekadashi", hindiTitle: "रमा एकादशी", hindiDescription: "कार्तिक, कृष्ण एकादशी" },
  { id: "govatsa-dwadashi-2027-10-26", title: "Govatsa Dwadashi", date: "2027-10-26", type: "utsav", description: "Kartika, Krishna Dwadashi", hindiTitle: "गोवत्स द्वादशी", hindiDescription: "कार्तिक, कृष्ण द्वादशी" },
  { id: "dhanteras-2027-10-27", title: "Dhanteras", date: "2027-10-27", type: "utsav", description: "Kartika, Krishna Trayodashi", hindiTitle: "धनतेरस", hindiDescription: "कार्तिक, कृष्ण त्रयोदशी" },
  { id: "kali-chaudas-2027-10-27", title: "Kali Chaudas", date: "2027-10-27", type: "utsav", description: "Kartika, Krishna Chaturdashi", hindiTitle: "काली चौदस", hindiDescription: "कार्तिक, कृष्ण चतुर्दशी" },
  { id: "narak-chaturdashi-2027-10-28", title: "Narak Chaturdashi", date: "2027-10-28", type: "utsav", description: "Kartika, Krishna Chaturdashi", hindiTitle: "नरक चतुर्दशी", hindiDescription: "कार्तिक, कृष्ण चतुर्दशी" },
  { id: "lakshmi-puja-2027-10-29", title: "Lakshmi Puja", date: "2027-10-29", type: "utsav", description: "Kartika, Krishna Amavasya", hindiTitle: "लक्ष्मी पूजा", hindiDescription: "कार्तिक, कृष्ण अमावस्या" },
  { id: "diwali-2027-10-29", title: "Diwali", date: "2027-10-29", type: "utsav", description: "Kartika, Krishna Amavasya", hindiTitle: "दीपावली", hindiDescription: "कार्तिक, कृष्ण अमावस्या" },
  { id: "govardhan-puja-2027-10-30", title: "Govardhan Puja", date: "2027-10-30", type: "utsav", description: "Kartika, Shukla Pratipada", hindiTitle: "गोवर्धन पूजा", hindiDescription: "कार्तिक, शुक्ल प्रतिपदा" },
  { id: "bhaiya-dooj-2027-10-31", title: "Bhaiya Dooj", date: "2027-10-31", type: "utsav", description: "Kartika, Shukla Dwitiya", hindiTitle: "भैया दूज", hindiDescription: "कार्तिक, शुक्ल द्वितीया" },
  { id: "chhath-puja-2027-11-04", title: "Chhath Puja", date: "2027-11-04", type: "utsav", description: "Kartika, Shukla Shashthi", hindiTitle: "छठ पूजा", hindiDescription: "कार्तिक, शुक्ल षष्ठी" },
  { id: "devutthana-ekadashi-2027-11-10", title: "Devutthana Ekadashi", date: "2027-11-10", type: "vrat", description: "Kartika, Shukla Ekadashi", hindiTitle: "देवउत्थान एकादशी", hindiDescription: "कार्तिक, शुक्ल एकादशी" },
  { id: "kartika-purnima-2027-11-14", title: "Kartika Purnima", date: "2027-11-14", type: "vrat", description: "Kartika, Shukla Purnima", hindiTitle: "कार्तिक पूर्णिमा", hindiDescription: "कार्तिक, शुक्ल पूर्णिमा" },
  { id: "kalabhairav-jayanti-2027-11-20", title: "Kalabhairav Jayanti", date: "2027-11-20", type: "utsav", description: "Margashirsha, Krishna Ashtami", hindiTitle: "कालभैरव जयंती", hindiDescription: "मार्गशीर्ष, कृष्ण अष्टमी" },
  { id: "kansa-vadh-2027-11-08", title: "Kansa Vadh", date: "2027-11-08", type: "utsav", description: "Kartika, Shukla Dashami", hindiTitle: "कंस वध", hindiDescription: "कार्तिक, शुक्ल दशमी" },
  { id: "tulasi-vivah-2027-11-11", title: "Tulasi Vivah", date: "2027-11-11", type: "utsav", description: "Kartika, Shukla Dwadashi", hindiTitle: "तुलसी विवाह", hindiDescription: "कार्तिक, शुक्ल द्वादशी" },
  { id: "vrishchika-sankranti-2027-11-17", title: "Vrishchika Sankranti", date: "2027-11-17", type: "utsav", description: "Tula to Vrishchika transit of Sun", hindiTitle: "वृश्चिक संक्रांति", hindiDescription: "सूर्य का तुला से वृश्चिक राशि में प्रवेश" },
  { id: "utpanna-ekadashi-2027-11-24", title: "Utpanna Ekadashi", date: "2027-11-24", type: "vrat", description: "Margashirsha, Krishna Ekadashi", hindiTitle: "उत्पन्ना एकादशी", hindiDescription: "मार्गशीर्ष, कृष्ण एकादशी" },
  { id: "vivah-panchami-2027-12-03", title: "Vivah Panchami", date: "2027-12-03", type: "utsav", description: "Margashirsha, Shukla Panchami", hindiTitle: "विवाह पंचमी", hindiDescription: "मार्गशीर्ष, शुक्ल पंचमी" },
  { id: "gita-jayanti-2027-12-09", title: "Gita Jayanti", date: "2027-12-09", type: "utsav", description: "Margashirsha, Shukla Ekadashi", hindiTitle: "गीता जयंती", hindiDescription: "मार्गशीर्ष, शुक्ल एकादशी" },
  { id: "mokshada-ekadashi-2027-12-09", title: "Mokshada Ekadashi", date: "2027-12-09", type: "vrat", description: "Margashirsha, Shukla Ekadashi", hindiTitle: "मोक्षदा एकादशी", hindiDescription: "मार्गशीर्ष, शुक्ल एकादशी" },
  { id: "dattatreya-jayanti-2027-12-13", title: "Dattatreya Jayanti", date: "2027-12-13", type: "utsav", description: "Margashirsha, Shukla Purnima", hindiTitle: "दत्तात्रेय जयंती", hindiDescription: "मार्गशीर्ष, शुक्ल पूर्णिमा" },
  { id: "margashirsha-purnima-2027-12-13", title: "Margashirsha Purnima", date: "2027-12-13", type: "vrat", description: "Margashirsha, Shukla Purnima", hindiTitle: "मार्गशीर्ष पूर्णिमा", hindiDescription: "मार्गशीर्ष, शुक्ल पूर्णिमा" },
  { id: "dhanu-sankranti-2027-12-16", title: "Dhanu Sankranti", date: "2027-12-16", type: "utsav", description: "Vrishchika to Dhanu transit of Sun", hindiTitle: "धनु संक्रांति", hindiDescription: "सूर्य का वृश्चिक से धनु राशि में प्रवेश" },
  { id: "saphala-ekadashi-2027-12-23", title: "Saphala Ekadashi", date: "2027-12-23", type: "vrat", description: "Pausha, Krishna Ekadashi", hindiTitle: "सफला एकादशी", hindiDescription: "पौष, कृष्ण एकादशी" },
  { id: "somavati-amavasya-2027-12-27", title: "Somavati Amavasya", date: "2027-12-27", type: "vrat", description: "Pausha, Krishna Amavasya", hindiTitle: "सोमवती अमावस्या", hindiDescription: "पौष, कृष्ण अमावस्या" },
];

export const hinduEvents2027: CalendarEvent[] = eventRows.map(({ hindiTitle: _hindiTitle, hindiDescription: _hindiDescription, ...event }) => event);

export const hinduEventsHindi: Record<string, { title: string; description: string }> = Object.fromEntries(
  eventRows.map(({ id, hindiTitle, hindiDescription }) => [id, { title: hindiTitle, description: hindiDescription }]),
);

export function getEventsForDate(date: string): CalendarEvent[] {
  return hinduEvents2027.filter((event) => event.date === date);
}

export function getEventsForMonth(month: number, year = 2027): CalendarEvent[] {
  const monthStr = String(month + 1).padStart(2, "0");
  return hinduEvents2027.filter((event) => event.date.startsWith(`${year}-${monthStr}`));
}

export function hasEvents(date: string): { hasVrat: boolean; hasUtsav: boolean } {
  const events = getEventsForDate(date);
  return {
    hasVrat: events.some((event) => event.type === "vrat"),
    hasUtsav: events.some((event) => event.type === "utsav"),
  };
}

export function getLocalizedEventTitle(eventId: string, language: string): string | undefined {
  return language === "hi" ? hinduEventsHindi[eventId]?.title : undefined;
}

export function getLocalizedEventDescription(eventId: string, language: string): string | undefined {
  return language === "hi" ? hinduEventsHindi[eventId]?.description : undefined;
}
