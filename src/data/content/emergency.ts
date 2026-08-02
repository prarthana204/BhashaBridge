import type { DestinationLanguage, EmergencyPhrase, LanguageCode } from '../types';

// Emergency-only language packs. Each one carries the same ten survival phrases
// used for Delhi (Hindi) and Kolkata (Bengali), translated into the primary
// language of the destination it is attached to. These packs have no learning
// modules yet (`modules: []`) — they exist so the Emergency page can offer a
// tab, and the audio button, for many more states and cities.
//
// The ten phrases are always in this order so every tab looks identical:
//   1 help  2 police  3 doctor  4 lost  5 hospital
//   6 please help  7 don't understand  8 speak slowly  9 ambulance  10 emergency

function emergencyPack(
  code: LanguageCode,
  scriptClass: string,
  speechLang: string,
  emergency: EmergencyPhrase[],
): DestinationLanguage {
  return { code, scriptClass, speechLang, emergency, modules: [] };
}

// --- Hindi (reused for Hindi-speaking states & cities beyond Delhi) ---------
export const hindiEmergency = emergencyPack('hi', 'script-hi', 'hi-IN', [
  { english: 'I need help.', native: 'मुझे मदद चाहिए।', roman: 'Mujhe madad chahiye.' },
  { english: 'Call the police.', native: 'पुलिस को बुलाओ।', roman: 'Police ko bulao.' },
  { english: 'I need a doctor.', native: 'मुझे डॉक्टर चाहिए।', roman: 'Mujhe doctor chahiye.' },
  { english: 'I am lost.', native: 'मैं रास्ता भटक गया हूँ।', roman: 'Main raasta bhatak gaya hoon.' },
  { english: 'Where is the hospital?', native: 'अस्पताल कहाँ है?', roman: 'Aspataal kahaan hai?' },
  { english: 'Please help me.', native: 'कृपया मेरी मदद करें।', roman: 'Kripya meri madad karein.' },
  { english: "I don't understand.", native: 'मुझे समझ नहीं आ रहा।', roman: 'Mujhe samajh nahin aa raha.' },
  { english: 'Please speak slowly.', native: 'कृपया धीरे बोलिए।', roman: 'Kripya dheere boliye.' },
  { english: 'Call an ambulance.', native: 'एम्बुलेंस बुलाओ।', roman: 'Ambulance bulao.' },
  { english: 'It is an emergency.', native: 'यह आपातकाल है।', roman: 'Yeh aapatkaal hai.' },
]);

// --- Bengali (reused for Bengali-speaking places beyond Kolkata) ------------
export const bengaliEmergency = emergencyPack('bn', 'script-bn', 'bn-IN', [
  { english: 'I need help.', native: 'আমার সাহায্য দরকার।', roman: 'Amar sahajyo dorkar.' },
  { english: 'Call the police.', native: 'পুলিশ ডাকুন।', roman: 'Police dakun.' },
  { english: 'I need a doctor.', native: 'আমার ডাক্তার দরকার।', roman: 'Amar daktar dorkar.' },
  { english: 'I am lost.', native: 'আমি পথ হারিয়ে ফেলেছি।', roman: 'Ami poth hariye phelechhi.' },
  { english: 'Where is the hospital?', native: 'হাসপাতাল কোথায়?', roman: 'Haspatal kothay?' },
  { english: 'Please help me.', native: 'দয়া করে আমাকে সাহায্য করুন।', roman: 'Doya kore amake sahajyo korun.' },
  { english: "I don't understand.", native: 'আমি বুঝতে পারছি না।', roman: 'Ami bujhte parchhi na.' },
  { english: 'Please speak slowly.', native: 'দয়া করে আস্তে বলুন।', roman: 'Doya kore aste bolun.' },
  { english: 'Call an ambulance.', native: 'অ্যাম্বুলেন্স ডাকুন।', roman: 'Ambulance dakun.' },
  { english: 'It is an emergency.', native: 'এটা জরুরি অবস্থা।', roman: 'Eta joruri obostha.' },
]);

// --- Marathi (Maharashtra, Mumbai, Pune) ------------------------------------
export const marathiEmergency = emergencyPack('mr', 'script-mr', 'mr-IN', [
  { english: 'I need help.', native: 'मला मदत हवी आहे.', roman: 'Mala madat havi aahe.' },
  { english: 'Call the police.', native: 'पोलिसांना बोलवा.', roman: 'Polisanna bolva.' },
  { english: 'I need a doctor.', native: 'मला डॉक्टर हवा आहे.', roman: 'Mala doctor hava aahe.' },
  { english: 'I am lost.', native: 'मी रस्ता चुकलो आहे.', roman: 'Mi rasta chuklo aahe.' },
  { english: 'Where is the hospital?', native: 'हॉस्पिटल कुठे आहे?', roman: 'Hospital kuthe aahe?' },
  { english: 'Please help me.', native: 'कृपया मला मदत करा.', roman: 'Krupaya mala madat kara.' },
  { english: "I don't understand.", native: 'मला समजत नाही.', roman: 'Mala samajat nahi.' },
  { english: 'Please speak slowly.', native: 'कृपया हळू बोला.', roman: 'Krupaya halu bola.' },
  { english: 'Call an ambulance.', native: 'रुग्णवाहिका बोलवा.', roman: 'Rugnavahika bolva.' },
  { english: 'It is an emergency.', native: 'ही आणीबाणी आहे.', roman: 'Hi aanibani aahe.' },
]);

// --- Tamil (Tamil Nadu, Chennai, Coimbatore) --------------------------------
export const tamilEmergency = emergencyPack('ta', 'script-ta', 'ta-IN', [
  { english: 'I need help.', native: 'எனக்கு உதவி வேண்டும்.', roman: 'Enakku udhavi vendum.' },
  { english: 'Call the police.', native: 'காவல்துறையை அழையுங்கள்.', roman: 'Kaavalthuraiyai azhaiyungal.' },
  { english: 'I need a doctor.', native: 'எனக்கு மருத்துவர் வேண்டும்.', roman: 'Enakku maruthuvar vendum.' },
  { english: 'I am lost.', native: 'நான் வழி தவறிவிட்டேன்.', roman: 'Naan vazhi thavariviten.' },
  { english: 'Where is the hospital?', native: 'மருத்துவமனை எங்கே?', roman: 'Maruthuvamanai enge?' },
  { english: 'Please help me.', native: 'தயவுசெய்து எனக்கு உதவுங்கள்.', roman: 'Thayavuseidhu enakku udhavungal.' },
  { english: "I don't understand.", native: 'எனக்குப் புரியவில்லை.', roman: 'Enakku puriyavillai.' },
  { english: 'Please speak slowly.', native: 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.', roman: 'Thayavuseidhu medhuvaga pesungal.' },
  { english: 'Call an ambulance.', native: 'ஆம்புலன்ஸை அழையுங்கள்.', roman: 'Ambulance-ai azhaiyungal.' },
  { english: 'It is an emergency.', native: 'இது அவசரநிலை.', roman: 'Idhu avasaranilai.' },
]);

// --- Telugu (Telangana, Andhra Pradesh, Hyderabad, Visakhapatnam) -----------
export const teluguEmergency = emergencyPack('te', 'script-te', 'te-IN', [
  { english: 'I need help.', native: 'నాకు సహాయం కావాలి.', roman: 'Naaku sahaayam kaavaali.' },
  { english: 'Call the police.', native: 'పోలీసులను పిలవండి.', roman: 'Poleesulanu pilavandi.' },
  { english: 'I need a doctor.', native: 'నాకు డాక్టర్ కావాలి.', roman: 'Naaku daktar kaavaali.' },
  { english: 'I am lost.', native: 'నేను దారి తప్పాను.', roman: 'Nenu daari tappaanu.' },
  { english: 'Where is the hospital?', native: 'ఆసుపత్రి ఎక్కడ ఉంది?', roman: 'Aasupatri ekkada undi?' },
  { english: 'Please help me.', native: 'దయచేసి నాకు సహాయం చేయండి.', roman: 'Dayachesi naaku sahaayam cheyandi.' },
  { english: "I don't understand.", native: 'నాకు అర్థం కావడం లేదు.', roman: 'Naaku artham kaavadam ledu.' },
  { english: 'Please speak slowly.', native: 'దయచేసి నెమ్మదిగా మాట్లాడండి.', roman: 'Dayachesi nemmadiga maatlaadandi.' },
  { english: 'Call an ambulance.', native: 'అంబులెన్స్ పిలవండి.', roman: 'Ambulance pilavandi.' },
  { english: 'It is an emergency.', native: 'ఇది అత్యవసర పరిస్థితి.', roman: 'Idi atyavasara paristhithi.' },
]);

// --- Kannada (Karnataka, Bengaluru, Mysuru) ---------------------------------
export const kannadaEmergency = emergencyPack('kn', 'script-kn', 'kn-IN', [
  { english: 'I need help.', native: 'ನನಗೆ ಸಹಾಯ ಬೇಕು.', roman: 'Nanage sahaaya beku.' },
  { english: 'Call the police.', native: 'ಪೊಲೀಸರನ್ನು ಕರೆಯಿರಿ.', roman: 'Poleesarannu kareyiri.' },
  { english: 'I need a doctor.', native: 'ನನಗೆ ವೈದ್ಯರು ಬೇಕು.', roman: 'Nanage vaidyaru beku.' },
  { english: 'I am lost.', native: 'ನಾನು ದಾರಿ ತಪ್ಪಿದ್ದೇನೆ.', roman: 'Naanu daari tappiddene.' },
  { english: 'Where is the hospital?', native: 'ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?', roman: 'Aaspatre ellide?' },
  { english: 'Please help me.', native: 'ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ.', roman: 'Dayavittu nanage sahaaya maadi.' },
  { english: "I don't understand.", native: 'ನನಗೆ ಅರ್ಥವಾಗುತ್ತಿಲ್ಲ.', roman: 'Nanage arthavaguttilla.' },
  { english: 'Please speak slowly.', native: 'ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ.', roman: 'Dayavittu nidhaanavaagi maatanaadi.' },
  { english: 'Call an ambulance.', native: 'ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿರಿ.', roman: 'Ambulance kareyiri.' },
  { english: 'It is an emergency.', native: 'ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿ.', roman: 'Idu turtu paristhiti.' },
]);

// --- Malayalam (Kerala, Kochi, Thiruvananthapuram) --------------------------
export const malayalamEmergency = emergencyPack('ml', 'script-ml', 'ml-IN', [
  { english: 'I need help.', native: 'എനിക്ക് സഹായം വേണം.', roman: 'Enikku sahaayam venam.' },
  { english: 'Call the police.', native: 'പോലീസിനെ വിളിക്കൂ.', roman: 'Poleesine vilikku.' },
  { english: 'I need a doctor.', native: 'എനിക്ക് ഡോക്ടറെ വേണം.', roman: 'Enikku doctare venam.' },
  { english: 'I am lost.', native: 'എനിക്ക് വഴി തെറ്റി.', roman: 'Enikku vazhi thetti.' },
  { english: 'Where is the hospital?', native: 'ആശുപത്രി എവിടെയാണ്?', roman: 'Aashupatri evideyaanu?' },
  { english: 'Please help me.', native: 'ദയവായി എന്നെ സഹായിക്കൂ.', roman: 'Dayavaayi enne sahaayikku.' },
  { english: "I don't understand.", native: 'എനിക്ക് മനസ്സിലാകുന്നില്ല.', roman: 'Enikku manassilaakunnilla.' },
  { english: 'Please speak slowly.', native: 'ദയവായി പതുക്കെ സംസാരിക്കൂ.', roman: 'Dayavaayi pathukke samsaarikku.' },
  { english: 'Call an ambulance.', native: 'ആംബുലൻസ് വിളിക്കൂ.', roman: 'Ambulance vilikku.' },
  { english: 'It is an emergency.', native: 'ഇത് അടിയന്തരാവസ്ഥയാണ്.', roman: 'Ithu adiyantharaavasthayaanu.' },
]);

// --- Gujarati (Gujarat, Ahmedabad, Surat) -----------------------------------
export const gujaratiEmergency = emergencyPack('gu', 'script-gu', 'gu-IN', [
  { english: 'I need help.', native: 'મને મદદ જોઈએ છે.', roman: 'Mane madad joiye chhe.' },
  { english: 'Call the police.', native: 'પોલીસને બોલાવો.', roman: 'Poleesne bolaavo.' },
  { english: 'I need a doctor.', native: 'મને ડૉક્ટરની જરૂર છે.', roman: 'Mane doctorni jarur chhe.' },
  { english: 'I am lost.', native: 'હું રસ્તો ભૂલી ગયો છું.', roman: 'Hu rasto bhuli gayo chhu.' },
  { english: 'Where is the hospital?', native: 'હોસ્પિટલ ક્યાં છે?', roman: 'Hospital kyaan chhe?' },
  { english: 'Please help me.', native: 'કૃપા કરીને મને મદદ કરો.', roman: 'Krupa karine mane madad karo.' },
  { english: "I don't understand.", native: 'મને સમજાતું નથી.', roman: 'Mane samjaatu nathi.' },
  { english: 'Please speak slowly.', native: 'કૃપા કરીને ધીમે બોલો.', roman: 'Krupa karine dhime bolo.' },
  { english: 'Call an ambulance.', native: 'એમ્બ્યુલન્સ બોલાવો.', roman: 'Ambulance bolaavo.' },
  { english: 'It is an emergency.', native: 'આ કટોકટી છે.', roman: 'Aa katokati chhe.' },
]);

// --- Punjabi (Punjab, Chandigarh) -------------------------------------------
export const punjabiEmergency = emergencyPack('pa', 'script-pa', 'pa-IN', [
  { english: 'I need help.', native: 'ਮੈਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ.', roman: 'Mainu madad chahidi hai.' },
  { english: 'Call the police.', native: 'ਪੁਲਿਸ ਨੂੰ ਬੁਲਾਓ.', roman: 'Pulis nu bulao.' },
  { english: 'I need a doctor.', native: 'ਮੈਨੂੰ ਡਾਕਟਰ ਚਾਹੀਦਾ ਹੈ.', roman: 'Mainu daktar chahida hai.' },
  { english: 'I am lost.', native: 'ਮੈਂ ਰਾਹ ਭੁੱਲ ਗਿਆ ਹਾਂ.', roman: 'Main raah bhull gaya haan.' },
  { english: 'Where is the hospital?', native: 'ਹਸਪਤਾਲ ਕਿੱਥੇ ਹੈ?', roman: 'Haspataal kithe hai?' },
  { english: 'Please help me.', native: 'ਕਿਰਪਾ ਕਰਕੇ ਮੇਰੀ ਮਦਦ ਕਰੋ.', roman: 'Kirpa karke meri madad karo.' },
  { english: "I don't understand.", native: 'ਮੈਨੂੰ ਸਮਝ ਨਹੀਂ ਆ ਰਹੀ.', roman: 'Mainu samajh nahin aa rahi.' },
  { english: 'Please speak slowly.', native: 'ਕਿਰਪਾ ਕਰਕੇ ਹੌਲੀ ਬੋਲੋ.', roman: 'Kirpa karke hauli bolo.' },
  { english: 'Call an ambulance.', native: 'ਐਂਬੂਲੈਂਸ ਬੁਲਾਓ.', roman: 'Ambulance bulao.' },
  { english: 'It is an emergency.', native: 'ਇਹ ਐਮਰਜੈਂਸੀ ਹੈ.', roman: 'Ih emergency hai.' },
]);

// --- Odia (Odisha, Bhubaneswar, Cuttack) ------------------------------------
export const odiaEmergency = emergencyPack('or', 'script-or', 'or-IN', [
  { english: 'I need help.', native: 'ମୋତେ ସାହାଯ୍ୟ ଦରକାର।', roman: 'Mote sahajya darkar.' },
  { english: 'Call the police.', native: 'ପୋଲିସ ଡାକନ୍ତୁ।', roman: 'Police dakantu.' },
  { english: 'I need a doctor.', native: 'ମୋତେ ଡାକ୍ତର ଦରକାର।', roman: 'Mote daktar darkar.' },
  { english: 'I am lost.', native: 'ମୁଁ ବାଟ ହଜି ଯାଇଛି।', roman: 'Mun bata haji jaichhi.' },
  { english: 'Where is the hospital?', native: 'ଡାକ୍ତରଖାନା କେଉଁଠି?', roman: 'Daktarkhana keunthi?' },
  { english: 'Please help me.', native: 'ଦୟାକରି ମୋତେ ସାହାଯ୍ୟ କରନ୍ତୁ।', roman: 'Dayakari mote sahajya karantu.' },
  { english: "I don't understand.", native: 'ମୁଁ ବୁଝିପାରୁନାହିଁ।', roman: 'Mun bujhiparunahin.' },
  { english: 'Please speak slowly.', native: 'ଦୟାକରି ଧୀରେ କୁହନ୍ତୁ।', roman: 'Dayakari dhire kuhantu.' },
  { english: 'Call an ambulance.', native: 'ଆମ୍ବୁଲାନ୍ସ ଡାକନ୍ତୁ।', roman: 'Ambulance dakantu.' },
  { english: 'It is an emergency.', native: 'ଏହା ଏକ ଜରୁରୀ ଅବସ୍ଥା।', roman: 'Eha eka jaruri abastha.' },
]);

// --- Assamese (Assam, Guwahati) ---------------------------------------------
export const assameseEmergency = emergencyPack('as', 'script-as', 'as-IN', [
  { english: 'I need help.', native: 'মোক সহায় লাগে।', roman: 'Mok xohai lage.' },
  { english: 'Call the police.', native: 'পুলিচ মাতক।', roman: 'Pulis matok.' },
  { english: 'I need a doctor.', native: 'মোক ডাক্তৰ লাগে।', roman: 'Mok daktar lage.' },
  { english: 'I am lost.', native: 'মই বাট হেৰুৱাইছোঁ।', roman: 'Moi bat heruwaisu.' },
  { english: 'Where is the hospital?', native: 'চিকিৎসালয় ক’ত?', roman: 'Sikitsaloi kot?' },
  { english: 'Please help me.', native: 'অনুগ্ৰহ কৰি মোক সহায় কৰক।', roman: 'Onugroho kori mok xohai korok.' },
  { english: "I don't understand.", native: 'মই বুজি পোৱা নাই।', roman: 'Moi buji puwa nai.' },
  { english: 'Please speak slowly.', native: 'অনুগ্ৰহ কৰি লাহে লাহে কওক।', roman: 'Onugroho kori lahe lahe kowok.' },
  { english: 'Call an ambulance.', native: 'এম্বুলেন্স মাতক।', roman: 'Ambulance matok.' },
  { english: 'It is an emergency.', native: 'এইটো এটা জৰুৰী অৱস্থা।', roman: 'Eito eta jururi obostha.' },
]);
