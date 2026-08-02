import type { Destination, DestinationLanguage } from './types';
import { delhiContent } from './content/delhi';
import { kolkataContent } from './content/kolkata';
import { maharashtraContent } from './content/maharashtra';
import { andhraPradeshContent } from './content/andhra-pradesh';
import { keralaContent } from './content/kerala';
import { odishaContent } from './content/odisha';
import { assamContent } from './content/assam';
import { gujaratContent } from './content/gujarat';
import { punjabContent } from './content/punjab';
import { rajasthanContent } from './content/rajasthan';
import { uttarPradeshContent } from './content/uttar-pradesh';
import { cuttackContent } from './content/cuttack';
import { bengaluruContent } from './content/bengaluru';
import { chennaiContent } from './content/chennai';
import { thiruvananthapuramContent } from './content/thiruvananthapuram';
import {
  hindiEmergency, bengaliEmergency, marathiEmergency, tamilEmergency,
  teluguEmergency, kannadaEmergency, malayalamEmergency, gujaratiEmergency,
  punjabiEmergency, odiaEmergency, assameseEmergency,
} from './content/emergency';

// Maps a destination's primary (human-readable) language to a ready-made
// emergency-phrase pack, so every place with a supported language gets the same
// ten SOS phrases + audio on the Emergency page — exactly like Delhi & Kolkata.
const EMERGENCY_BY_LANGUAGE: Record<string, DestinationLanguage> = {
  Hindi: hindiEmergency,
  Bengali: bengaliEmergency,
  Marathi: marathiEmergency,
  Tamil: tamilEmergency,
  Telugu: teluguEmergency,
  Kannada: kannadaEmergency,
  Malayalam: malayalamEmergency,
  Gujarati: gujaratiEmergency,
  Punjabi: punjabiEmergency,
  Odia: odiaEmergency,
  Assamese: assameseEmergency,
};

function emergencyFor(primary: string[]): DestinationLanguage[] {
  for (const lang of primary) {
    const pack = EMERGENCY_BY_LANGUAGE[lang];
    if (pack) return [pack];
  }
  return [];
}

// Full catalog: every state/UT + major cities are listed so the structure is
// visible everywhere. Only destinations with a `content` array have real
// modules today; the rest render as "content coming soon".

export const DESTINATIONS: Destination[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    kind: 'Union Territory',
    region: 'Delhi NCR',
    emoji: '🏛️',
    primaryLanguages: ['Hindi'],
    widelySpoken: ['Hindi', 'English', 'Punjabi', 'Urdu'],
    englishLevel: 'High',
    tips: [
      'Hindi works almost everywhere; English is common in shops, metro and offices.',
      'Auto and taxi drivers may quote high — insist on the meter or fix a price first.',
      'The Metro is the fastest way around; signage is bilingual (Hindi/English).',
    ],
    content: [delhiContent],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    kind: 'City',
    region: 'West Bengal',
    emoji: '🌉',
    primaryLanguages: ['Bengali'],
    widelySpoken: ['Bengali', 'Hindi', 'English'],
    englishLevel: 'High',
    tips: [
      'A little Bengali earns instant warmth — locals love visitors who try.',
      'Yellow Ambassador taxis are iconic; agree on meter or fare before starting.',
      'Adda (long friendly chats) is a way of life — greetings matter here.',
    ],
    content: [kolkataContent],
  },

  // --- States (structure visible, content coming soon) ---
  st('west-bengal', 'West Bengal', ['Bengali'], ['Bengali', 'Hindi', 'English'], 'Moderate', '🐅'),
  st('karnataka', 'Karnataka', ['Kannada'], ['Kannada', 'English', 'Hindi'], 'High', '🌸'),
  st('maharashtra', 'Maharashtra', ['Marathi'], ['Marathi', 'Hindi', 'English'], 'High', '🚩', 'State', [maharashtraContent]),
  st('tamil-nadu', 'Tamil Nadu', ['Tamil'], ['Tamil', 'English'], 'Moderate', '🌴'),
  st('kerala', 'Kerala', ['Malayalam'], ['Malayalam', 'English', 'Hindi'], 'High', '🥥', 'State', [keralaContent]),
  st('telangana', 'Telangana', ['Telugu'], ['Telugu', 'Hindi', 'Urdu', 'English'], 'High', '🏰'),
  st('andhra-pradesh', 'Andhra Pradesh', ['Telugu'], ['Telugu', 'English'], 'Moderate', '🌾', 'State', [andhraPradeshContent]),
  st('odisha', 'Odisha', ['Odia'], ['Odia', 'Hindi', 'English'], 'Moderate', '🛕', 'State', [odishaContent]),
  st('assam', 'Assam', ['Assamese'], ['Assamese', 'Bengali', 'Hindi', 'English'], 'Moderate', '🦏', 'State', [assamContent]),
  st('gujarat', 'Gujarat', ['Gujarati'], ['Gujarati', 'Hindi', 'English'], 'Moderate', '🦁', 'State', [gujaratContent]),
  st('punjab', 'Punjab', ['Punjabi'], ['Punjabi', 'Hindi', 'English'], 'Moderate', '🌾', 'State', [punjabContent]),
  st('rajasthan', 'Rajasthan', ['Hindi', 'Rajasthani'], ['Hindi', 'English'], 'Moderate', '🐪', 'State', [rajasthanContent]),
  st('uttar-pradesh', 'Uttar Pradesh', ['Hindi'], ['Hindi', 'Urdu', 'English'], 'Moderate', '🕌', 'State', [uttarPradeshContent]),
  st('bihar', 'Bihar', ['Hindi', 'Bhojpuri'], ['Hindi', 'English'], 'Low', '🌾'),
  st('jharkhand', 'Jharkhand', ['Hindi'], ['Hindi', 'English'], 'Low', '⛏️'),
  st('madhya-pradesh', 'Madhya Pradesh', ['Hindi'], ['Hindi', 'English'], 'Moderate', '🐯'),
  st('chhattisgarh', 'Chhattisgarh', ['Hindi', 'Chhattisgarhi'], ['Hindi'], 'Low', '🌳'),
  st('haryana', 'Haryana', ['Hindi', 'Haryanvi'], ['Hindi', 'English'], 'Moderate', '🌾'),
  st('himachal-pradesh', 'Himachal Pradesh', ['Hindi', 'Pahari'], ['Hindi', 'English'], 'Moderate', '🏔️'),
  st('uttarakhand', 'Uttarakhand', ['Hindi', 'Garhwali'], ['Hindi', 'English'], 'Moderate', '🏔️'),
  st('goa', 'Goa', ['Konkani'], ['Konkani', 'English', 'Hindi', 'Marathi'], 'Very High', '🏖️'),
  st('sikkim', 'Sikkim', ['Nepali'], ['Nepali', 'Hindi', 'English'], 'High', '🏔️'),
  st('tripura', 'Tripura', ['Bengali', 'Kokborok'], ['Bengali', 'Hindi', 'English'], 'Moderate', '🌿'),
  st('nagaland', 'Nagaland', ['English', 'Nagamese'], ['English', 'Hindi'], 'Very High', '🌄'),
  st('mizoram', 'Mizoram', ['Mizo'], ['Mizo', 'English', 'Hindi'], 'High', '⛰️'),
  st('manipur', 'Manipur', ['Meitei'], ['Meitei', 'English', 'Hindi'], 'Moderate', '🪷'),
  st('meghalaya', 'Meghalaya', ['Khasi', 'Garo'], ['English', 'Khasi', 'Hindi'], 'Very High', '🌧️'),
  st('arunachal-pradesh', 'Arunachal Pradesh', ['English'], ['English', 'Hindi'], 'High', '🌄'),

  // --- Union Territories ---
  st('jammu-kashmir', 'Jammu & Kashmir', ['Kashmiri', 'Dogri', 'Urdu'], ['Urdu', 'Hindi', 'English'], 'Moderate', '🏔️', 'Union Territory'),
  st('ladakh', 'Ladakh', ['Ladakhi'], ['Ladakhi', 'Hindi', 'English'], 'Moderate', '🏔️', 'Union Territory'),
  st('chandigarh', 'Chandigarh', ['Hindi', 'Punjabi'], ['Hindi', 'Punjabi', 'English'], 'High', '🌷', 'Union Territory'),
  st('puducherry', 'Puducherry', ['Tamil'], ['Tamil', 'French', 'English'], 'High', '🏖️', 'Union Territory'),
  st('andaman-nicobar', 'Andaman & Nicobar', ['Hindi', 'Bengali'], ['Hindi', 'English'], 'Moderate', '🏝️', 'Union Territory'),

  // --- Major cities ---
  city('mumbai', 'Mumbai', 'Maharashtra', ['Marathi', 'Hindi'], ['Hindi', 'Marathi', 'English'], 'High', '🌆'),
  city('pune', 'Pune', 'Maharashtra', ['Marathi'], ['Marathi', 'Hindi', 'English'], 'High', '🎓'),
  city('nagpur', 'Nagpur', 'Maharashtra', ['Marathi', 'Hindi'], ['Marathi', 'Hindi'], 'Moderate', '🍊'),
  city('bengaluru', 'Bengaluru', 'Karnataka', ['Kannada'], ['Kannada', 'English', 'Hindi', 'Tamil'], 'Very High', '💻', [bengaluruContent]),
  city('mysuru', 'Mysuru', 'Karnataka', ['Kannada'], ['Kannada', 'English'], 'Moderate', '👑'),
  city('chennai', 'Chennai', 'Tamil Nadu', ['Tamil'], ['Tamil', 'English'], 'Moderate', '🌊', [chennaiContent]),
  city('coimbatore', 'Coimbatore', 'Tamil Nadu', ['Tamil'], ['Tamil', 'English'], 'Moderate', '🏭'),
  city('hyderabad', 'Hyderabad', 'Telangana', ['Telugu', 'Urdu'], ['Telugu', 'Hindi', 'Urdu', 'English'], 'High', '🏰'),
  city('visakhapatnam', 'Visakhapatnam', 'Andhra Pradesh', ['Telugu'], ['Telugu', 'Hindi', 'English'], 'Moderate', '⚓'),
  city('siliguri', 'Siliguri', 'West Bengal', ['Bengali', 'Nepali', 'Hindi'], ['Bengali', 'Hindi', 'English'], 'Moderate', '🍃'),
  city('bhubaneswar', 'Bhubaneswar', 'Odisha', ['Odia'], ['Odia', 'Hindi', 'English'], 'Moderate', '🛕'),
  city('cuttack', 'Cuttack', 'Odisha', ['Odia'], ['Odia', 'Hindi'], 'Low', '🏺', [cuttackContent]),
  city('guwahati', 'Guwahati', 'Assam', ['Assamese'], ['Assamese', 'Hindi', 'Bengali', 'English'], 'Moderate', '🦏'),
  city('jaipur', 'Jaipur', 'Rajasthan', ['Hindi'], ['Hindi', 'English'], 'Moderate', '🏰'),
  city('ahmedabad', 'Ahmedabad', 'Gujarat', ['Gujarati'], ['Gujarati', 'Hindi', 'English'], 'Moderate', '🧵'),
  city('surat', 'Surat', 'Gujarat', ['Gujarati'], ['Gujarati', 'Hindi'], 'Moderate', '💎'),
  city('lucknow', 'Lucknow', 'Uttar Pradesh', ['Hindi', 'Urdu'], ['Hindi', 'Urdu', 'English'], 'Moderate', '🕌'),
  city('patna', 'Patna', 'Bihar', ['Hindi', 'Bhojpuri'], ['Hindi', 'English'], 'Low', '📿'),
  city('kochi', 'Kochi', 'Kerala', ['Malayalam'], ['Malayalam', 'English', 'Hindi'], 'High', '🛶'),
  city('thiruvananthapuram', 'Thiruvananthapuram', 'Kerala', ['Malayalam'], ['Malayalam', 'English'], 'High', '🌴', [thiruvananthapuramContent]),
  city('shimla', 'Shimla', 'Himachal Pradesh', ['Hindi'], ['Hindi', 'English'], 'Moderate', '🏔️'),
  city('dehradun', 'Dehradun', 'Uttarakhand', ['Hindi'], ['Hindi', 'English'], 'Moderate', '⛰️'),
  city('srinagar', 'Srinagar', 'Jammu & Kashmir', ['Kashmiri', 'Urdu'], ['Urdu', 'Hindi', 'English'], 'Moderate', '🛶'),
  city('leh', 'Leh', 'Ladakh', ['Ladakhi'], ['Ladakhi', 'Hindi', 'English'], 'Moderate', '🏔️'),
  city('gangtok', 'Gangtok', 'Sikkim', ['Nepali'], ['Nepali', 'Hindi', 'English'], 'High', '🏔️'),
];

function st(
  id: string, name: string, primary: string[], wide: string[],
  english: Destination['englishLevel'], emoji: string,
  kind: Destination['kind'] = 'State', content?: DestinationLanguage[],
): Destination {
  return {
    id, name, kind, region: name, emoji,
    primaryLanguages: primary, widelySpoken: wide, englishLevel: english,
    tips: [
      `${primary[0]} is the primary local language here.`,
      english === 'Low'
        ? 'English is limited outside cities — learn a few local survival phrases.'
        : 'English is understood in most tourist and commercial areas.',
      'Learn greetings and numbers first — they open every other conversation.',
    ],
    content: content ?? emergencyFor(primary),
  };
}

function city(
  id: string, name: string, region: string, primary: string[], wide: string[],
  english: Destination['englishLevel'], emoji: string, content?: DestinationLanguage[],
): Destination {
  return {
    id, name, kind: 'City', region, emoji,
    primaryLanguages: primary, widelySpoken: wide, englishLevel: english,
    tips: [
      `In ${name}, ${primary[0]} is what you'll hear most on the street.`,
      english === 'Low' || english === 'Moderate'
        ? 'Keep key phrases handy — English coverage is patchy outside hubs.'
        : 'English gets you far in ' + name + ', but locals warm up when you try the local tongue.',
      'Fix taxi/auto fares up front and keep small cash for markets.',
    ],
    content: content ?? emergencyFor(primary),
  };
}

export function findDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}
