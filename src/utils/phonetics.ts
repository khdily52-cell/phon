/**
 * English to Khmer Phonetic Transliteration and Pronunciation Guide
 * Provides natural Khmer phonetic reading (អានថា) and IPA for English vocabulary and expressions.
 * Uses curated native mappings and syllabic IPA-to-Khmer transformation.
 */

export interface PhoneticGuide {
  khmerPhonetic: string;
  ipa: string;
}

/**
 * Standard Curated Dictionary of high-frequency English words & expressions
 * to authentic natural Khmer phonetics and IPA.
 * Guarantees 100% natural Khmer pronunciation spelling for common words.
 */
export const PHONETIC_DICTIONARY: Record<string, PhoneticGuide> = {
  // Common polysemy & frequent search targets
  'right': { khmerPhonetic: 'រ៉ាយថ៍', ipa: '/raɪt/' },
  'write': { khmerPhonetic: 'រ៉ាយត៍', ipa: '/raɪt/' },
  'left': { khmerPhonetic: 'ឡេហ្វថ៍', ipa: '/lɛft/' },
  'light': { khmerPhonetic: 'ឡាយថ៍', ipa: '/laɪt/' },
  'drive': { khmerPhonetic: 'ដ្រាយវ៍', ipa: '/draɪv/' },
  'drives': { khmerPhonetic: 'ដ្រាយវ៍ស៍', ipa: '/draɪvz/' },
  'driver': { khmerPhonetic: 'ដ្រាយវ័រ', ipa: '/ˈdraɪvər/' },
  'driving': { khmerPhonetic: 'ដ្រាយវីង', ipa: '/ˈdraɪvɪŋ/' },
  'drove': { khmerPhonetic: 'ដ្រូវ', ipa: '/droʊv/' },
  'driven': { khmerPhonetic: 'ដ្រ៊ីវិន', ipa: '/ˈdrɪvən/' },
  'night': { khmerPhonetic: 'ណាយថ៍', ipa: '/naɪt/' },
  'bright': { khmerPhonetic: 'ប្រាយថ៍', ipa: '/braɪt/' },
  'sight': { khmerPhonetic: 'សាយថ៍', ipa: '/saɪt/' },
  'fight': { khmerPhonetic: 'ហ្វាយថ៍', ipa: '/faɪt/' },
  'might': { khmerPhonetic: 'ម៉ាយថ៍', ipa: '/maɪt/' },
  'flight': { khmerPhonetic: 'ហ្វ្លាយត៍', ipa: '/flaɪt/' },
  'height': { khmerPhonetic: 'ហាយថ៍', ipa: '/haɪt/' },
  'weight': { khmerPhonetic: 'វ៉េត', ipa: '/weɪt/' },
  'straight': { khmerPhonetic: 'ស្ត្រេត', ipa: '/streɪt/' },
  'knight': { khmerPhonetic: 'ណាយថ៍', ipa: '/naɪt/' },
  'tight': { khmerPhonetic: 'ថាយថ៍', ipa: '/taɪt/' },

  'book': { khmerPhonetic: 'ប៊ុក', ipa: '/bʊk/' },
  'bank': { khmerPhonetic: 'ប៊ែងក៍', ipa: '/bæŋk/' },
  'fair': { khmerPhonetic: 'ហ្វ៊ែរ', ipa: '/fɛər/' },
  'kind': { khmerPhonetic: 'ខាញដ៍', ipa: '/kaɪnd/' },
  'find': { khmerPhonetic: 'ហ្វាញដ៍', ipa: '/faɪnd/' },
  'mind': { khmerPhonetic: 'ម៉ាញដ៍', ipa: '/maɪnd/' },
  'blind': { khmerPhonetic: 'ប្លាញដ៍', ipa: '/blaɪnd/' },
  'well': { khmerPhonetic: 'វេល', ipa: '/wɛl/' },
  'mean': { khmerPhonetic: 'មីន', ipa: '/miːn/' },
  'run': { khmerPhonetic: 'រ៉ាន់', ipa: '/rʌn/' },
  'play': { khmerPhonetic: 'ផ្លេ', ipa: '/pleɪ/' },
  'watch': { khmerPhonetic: 'វ៉ច្ឆ៍', ipa: '/wɒtʃ/' },
  'match': { khmerPhonetic: 'ម៉េតឆ៍', ipa: '/mætʃ/' },
  'point': { khmerPhonetic: 'ភ័ញថ៍', ipa: '/pɔɪnt/' },
  'sound': { khmerPhonetic: 'សោនដ៍', ipa: '/saʊnd/' },
  'round': { khmerPhonetic: 'រ៉ោនដ៍', ipa: '/raʊnd/' },
  'ground': { khmerPhonetic: 'ហ្គ្រោនដ៍', ipa: '/ɡraʊnd/' },
  'close': { khmerPhonetic: 'ខ្លូស', ipa: '/kloʊz/' },
  'open': { khmerPhonetic: 'អូផិន', ipa: '/ˈoʊpən/' },
  'hard': { khmerPhonetic: 'ហាត', ipa: '/hɑːrd/' },
  'fast': { khmerPhonetic: 'ហ្វាស្ត', ipa: '/fæst/' },
  'slow': { khmerPhonetic: 'ស្លូ', ipa: '/sloʊ/' },
  'true': { khmerPhonetic: 'ទ្រូ', ipa: '/truː/' },
  'false': { khmerPhonetic: 'ហ្វល់ស៍', ipa: '/fɔːls/' },
  'wrong': { khmerPhonetic: 'រ៉ង', ipa: '/rɒŋ/' },
  'present': { khmerPhonetic: 'ប្រេហ្សិនថ៍', ipa: '/ˈprɛzənt/' },
  'can': { khmerPhonetic: 'ខេន', ipa: '/kæn/' },
  'could': { khmerPhonetic: 'ឃូដ', ipa: '/kʊd/' },
  'will': { khmerPhonetic: 'វីល', ipa: '/wɪl/' },
  'would': { khmerPhonetic: 'វូដ', ipa: '/wʊd/' },
  'shall': { khmerPhonetic: 'ស្សែល', ipa: '/ʃæl/' },
  'should': { khmerPhonetic: 'ស្ស៊ូដ', ipa: '/ʃʊd/' },
  'may': { khmerPhonetic: 'មេ', ipa: '/meɪ/' },
  'scale': { khmerPhonetic: 'ស្កេល', ipa: '/skeɪl/' },
  'state': { khmerPhonetic: 'ស្តេត', ipa: '/steɪt/' },
  'case': { khmerPhonetic: 'ខេស', ipa: '/keɪs/' },
  'train': { khmerPhonetic: 'ត្រេន', ipa: '/treɪn/' },
  'fine': { khmerPhonetic: 'ហ្វាញ', ipa: '/faɪn/' },
  'line': { khmerPhonetic: 'ឡាញ', ipa: '/laɪn/' },
  'sign': { khmerPhonetic: 'សាញ', ipa: '/saɪn/' },
  'walk': { khmerPhonetic: 'វ៉ក', ipa: '/wɔːk/' },
  'talk': { khmerPhonetic: 'ថក', ipa: '/tɔːk/' },
  'call': { khmerPhonetic: 'ខល', ipa: '/kɔːl/' },
  'fall': { khmerPhonetic: 'ហ្វល', ipa: '/fɔːl/' },
  'ball': { khmerPhonetic: 'បល', ipa: '/bɔːl/' },
  'tall': { khmerPhonetic: 'ថល', ipa: '/tɔːl/' },
  'wall': { khmerPhonetic: 'វ៉ល', ipa: '/wɔːl/' },
  'small': { khmerPhonetic: 'ស្មល', ipa: '/smɔːl/' },
  'park': { khmerPhonetic: 'ផាក', ipa: '/pɑːrk/' },
  'rock': { khmerPhonetic: 'រ៉ក់', ipa: '/rɒk/' },
  'bark': { khmerPhonetic: 'បាក', ipa: '/bɑːrk/' },
  'bat': { khmerPhonetic: 'ប៊ែត', ipa: '/bæt/' },
  'spring': { khmerPhonetic: 'ស្ព្រីង', ipa: '/sprɪŋ/' },
  'ring': { khmerPhonetic: 'រីង', ipa: '/rɪŋ/' },
  'sing': { khmerPhonetic: 'ស៊ិង', ipa: '/sɪŋ/' },
  'bring': { khmerPhonetic: 'ប្រីង', ipa: '/brɪŋ/' },
  'king': { khmerPhonetic: 'ឃីង', ipa: '/kɪŋ/' },
  'thing': { khmerPhonetic: 'ធីង', ipa: '/θɪŋ/' },
  'think': { khmerPhonetic: 'ធីងក៍', ipa: '/θɪŋk/' },
  'thank': { khmerPhonetic: 'ថេនក៍', ipa: '/θæŋk/' },
  'feel': { khmerPhonetic: 'ហ្វីល', ipa: '/fiːl/' },
  'look': { khmerPhonetic: 'ឡុក', ipa: '/lʊk/' },
  'cook': { khmerPhonetic: 'ឃុក', ipa: '/kʊk/' },
  'take': { khmerPhonetic: 'ថេក', ipa: '/teɪk/' },
  'make': { khmerPhonetic: 'មេក', ipa: '/meɪk/' },
  'give': { khmerPhonetic: 'ហ្គីវ', ipa: '/ɡɪv/' },
  'get': { khmerPhonetic: 'ហ្គេត', ipa: '/ɡɛt/' },
  'go': { khmerPhonetic: 'ហ្គោ', ipa: '/ɡoʊ/' },
  'come': { khmerPhonetic: 'ខាំ', ipa: '/kʌm/' },
  'help': { khmerPhonetic: 'ហេលភ៍', ipa: '/hɛlp/' },
  'hope': { khmerPhonetic: 'ហូភ', ipa: '/hoʊp/' },
  'live': { khmerPhonetic: 'លីវ', ipa: '/lɪv/' },
  'life': { khmerPhonetic: 'ឡាយហ្វ', ipa: '/laɪf/' },
  'world': { khmerPhonetic: 'វើលដ៍', ipa: '/wɜːrld/' },
  'people': { khmerPhonetic: 'ភីផល', ipa: '/ˈpiːpl/' },
  'person': { khmerPhonetic: 'ភើសិន', ipa: '/ˈpɜːrsn/' },
  'man': { khmerPhonetic: 'មេន', ipa: '/mæn/' },
  'woman': { khmerPhonetic: 'វូម៉ឹន', ipa: '/ˈwʊmən/' },
  'child': { khmerPhonetic: 'ឆាយលដ៍', ipa: '/tʃaɪld/' },
  'children': { khmerPhonetic: 'ឈីលដ្រិន', ipa: '/ˈtʃɪldrən/' },
  'hand': { khmerPhonetic: 'ហេនដ៍', ipa: '/hænd/' },
  'eye': { khmerPhonetic: 'អាយ', ipa: '/aɪ/' },
  'place': { khmerPhonetic: 'ផ្លេស', ipa: '/pleɪs/' },
  'year': { khmerPhonetic: 'យៀរ', ipa: '/jɪər/' },
  'day': { khmerPhonetic: 'ដេ', ipa: '/deɪ/' },
  'way': { khmerPhonetic: 'វ៉េ', ipa: '/weɪ/' },
  'number': { khmerPhonetic: 'ណាមប័រ', ipa: '/ˈnʌmbər/' },
  'group': { khmerPhonetic: 'ហ្គ្រុប', ipa: '/ɡruːp/' },
  'problem': { khmerPhonetic: 'ប្របប្លិម', ipa: '/ˈprɒbləm/' },
  'fact': { khmerPhonetic: 'ហ្វាក់ត៍', ipa: '/fækt/' },
  'good': { khmerPhonetic: 'ហ្គូដ', ipa: '/ɡʊd/' },
  'new': { khmerPhonetic: 'ញូ', ipa: '/nuː/' },
  'first': { khmerPhonetic: 'ហ្វឺសថ៍', ipa: '/fɜːrst/' },
  'last': { khmerPhonetic: 'ឡាស្ត', ipa: '/læst/' },
  'long': { khmerPhonetic: 'ឡង', ipa: '/lɒŋ/' },
  'great': { khmerPhonetic: 'ហ្គ្រេត', ipa: '/ɡreɪt/' },
  'little': { khmerPhonetic: 'លីថល', ipa: '/ˈlɪtl/' },
  'own': { khmerPhonetic: 'អូន', ipa: '/oʊn/' },
  'other': { khmerPhonetic: 'អាដឌ័រ', ipa: '/ˈʌðər/' },
  'old': { khmerPhonetic: 'អូលដ៍', ipa: '/oʊld/' },
  'big': { khmerPhonetic: 'ប៊ីក', ipa: '/bɪɡ/' },
  'high': { khmerPhonetic: 'ហាយ', ipa: '/haɪ/' },
  'different': { khmerPhonetic: 'ឌីហ្វើរឹន', ipa: '/ˈdɪfrənt/' },
  'large': { khmerPhonetic: 'ឡាច', ipa: '/lɑːrdʒ/' },
  'next': { khmerPhonetic: 'ណេកស៍', ipa: '/nɛkst/' },
  'early': { khmerPhonetic: 'អឺលី', ipa: '/ˈɜːrli/' },
  'young': { khmerPhonetic: 'យ៉ាង', ipa: '/jʌŋ/' },
  'important': { khmerPhonetic: 'អ៊ីមផតធិន', ipa: '/ɪmˈpɔːrtnt/' },
  'few': { khmerPhonetic: 'ហ្វ្យូ', ipa: '/fjuː/' },
  'public': { khmerPhonetic: 'ផាប់ប្លិក', ipa: '/ˈpʌblɪk/' },
  'bad': { khmerPhonetic: 'ប៊ែត', ipa: '/bæd/' },
  'same': { khmerPhonetic: 'សេម', ipa: '/seɪm/' },
  'able': { khmerPhonetic: 'អេប៊ល', ipa: '/ˈeɪbl/' },
  'car': { khmerPhonetic: 'ខា', ipa: '/kɑːr/' },
  'bus': { khmerPhonetic: 'បាស', ipa: '/bʌs/' },
  'bicycle': { khmerPhonetic: 'បាយស៊ីខល', ipa: '/ˈbaɪsɪkl/' },
  'airplane': { khmerPhonetic: 'អ៊ែរផ្លេន', ipa: '/ˈeərpleɪn/' },
  'house': { khmerPhonetic: 'ហៅស៍', ipa: '/haʊs/' },
  'home': { khmerPhonetic: 'ហូម', ipa: '/hoʊm/' },
  'door': { khmerPhonetic: 'ដ័រ', ipa: '/dɔːr/' },
  'window': { khmerPhonetic: 'វីនដូ', ipa: '/ˈwɪndoʊ/' },
  'table': { khmerPhonetic: 'ថេប៊ល', ipa: '/ˈteɪbl/' },
  'chair': { khmerPhonetic: 'ឆែរ', ipa: '/tʃɛər/' },
  'cat': { khmerPhonetic: 'ខេត', ipa: '/kæt/' },
  'dog': { khmerPhonetic: 'ដក', ipa: '/dɒɡ/' },
  'bird': { khmerPhonetic: 'បឺដ', ipa: '/bɜːrd/' },
  'elephant': { khmerPhonetic: 'អេលីហ្វិន', ipa: '/ˈɛlɪfənt/' },
  'music': { khmerPhonetic: 'ម្ញូស៊ីក', ipa: '/ˈmjuːzɪk/' },
  'song': { khmerPhonetic: 'សង', ipa: '/sɒŋ/' },
  'apple': { khmerPhonetic: 'អ៊ែប-ផល', ipa: '/ˈæpəl/' },
  'banana': { khmerPhonetic: 'បឺ-ណាន-ណា', ipa: '/bəˈnænə/' },
  'orange': { khmerPhonetic: 'អរ-រ៉េនជ៍', ipa: '/ˈɔːrɪndʒ/' },
  'mango': { khmerPhonetic: 'ម៉ែង-ហ្គោ', ipa: '/ˈmæŋɡoʊ/' },
  'carrot': { khmerPhonetic: 'ឃែរ-រ៉ិត', ipa: '/ˈkærət/' },
  'tomato': { khmerPhonetic: 'ថឺ-ម៉េ-ថូ', ipa: '/təˈmeɪtoʊ/' },
  'cabbage': { khmerPhonetic: 'ឃែប-ប៊ីច', ipa: '/ˈkæbɪdʒ/' },
  'broccoli': { khmerPhonetic: 'ប្រក-ខឺ-លី', ipa: '/ˈbrɑːkəli/' },
  'bread': { khmerPhonetic: 'ប្រេដ', ipa: '/brɛd/' },
  'telephone': { khmerPhonetic: 'ថេលីហ្វូន', ipa: '/ˈtɛlɪfoʊn/' },
  'phone': { khmerPhonetic: 'ហ្វូន', ipa: '/foʊn/' },
  'computer': { khmerPhonetic: 'ខាំព្យូទ័រ', ipa: '/kəmˈpjuːtər/' },
  'internet': { khmerPhonetic: 'អ៊ីនធឺណិត', ipa: '/ˈɪntərnɛt/' },
  'screen': { khmerPhonetic: 'ស្គ្រីន', ipa: '/skriːn/' },
  'camera': { khmerPhonetic: 'ខេមមឺរ៉ា', ipa: '/ˈkæmərə/' },
  'library': { khmerPhonetic: 'ឡាយប្រារី', ipa: '/ˈlaɪbrəri/' },

  // Greetings & Basics
  'hello': { khmerPhonetic: 'ហឺឡូ', ipa: '/həˈloʊ/' },
  'hi': { khmerPhonetic: 'ហាយ', ipa: '/haɪ/' },
  'good morning': { khmerPhonetic: 'ហ្គូដ ម័រនីង', ipa: '/ɡʊd ˈmɔːrnɪŋ/' },
  'good afternoon': { khmerPhonetic: 'ហ្គូដ អាហ្វធើនូន', ipa: '/ɡʊd ˌæftərˈnuːn/' },
  'good evening': { khmerPhonetic: 'ហ្គូដ អ៊ីវនីង', ipa: '/ɡʊd ˈiːvnɪŋ/' },
  'goodbye': { khmerPhonetic: 'ហ្គូដបាយ', ipa: '/ɡʊdˈbaɪ/' },
  'bye': { khmerPhonetic: 'បាយ', ipa: '/baɪ/' },
  'see you': { khmerPhonetic: 'ស៊ី យូ', ipa: '/siː juː/' },
  'see you later': { khmerPhonetic: 'ស៊ី យូ ឡេធ័រ', ipa: '/siː juː ˈleɪtər/' },
  'thank you': { khmerPhonetic: 'ថេនឃ្យូ', ipa: '/θæŋk juː/' },
  'thanks': { khmerPhonetic: 'ថេនស៍', ipa: '/θæŋks/' },
  'you are welcome': { khmerPhonetic: 'យូ អ៊ើ វេលខាំ', ipa: '/juː ɑːr ˈwɛlkəm/' },
  'welcome': { khmerPhonetic: 'វេលខាំ', ipa: '/ˈwɛlkəm/' },
  'please': { khmerPhonetic: 'ភ្លីស', ipa: '/pliːz/' },
  'sorry': { khmerPhonetic: 'សូរី', ipa: '/ˈsɒri/' },
  'excuse me': { khmerPhonetic: 'អ៊ិកស្យូស មី', ipa: '/ɪkˈskjuːz miː/' },
  'yes': { khmerPhonetic: 'យេស', ipa: '/jɛs/' },
  'no': { khmerPhonetic: 'ណូ', ipa: '/noʊ/' },
  'okay': { khmerPhonetic: 'អូខេ', ipa: '/oʊˈkeɪ/' },
  'ok': { khmerPhonetic: 'អូខេ', ipa: '/oʊˈkeɪ/' },

  // Questions & Conversational Phrases
  'how are you': { khmerPhonetic: 'ហៅ អ៊ើ យូ', ipa: '/haʊ ɑːr juː/' },
  'i am fine': { khmerPhonetic: 'អាយ អែម ហ្វាញ', ipa: '/aɪ æm faɪn/' },
  'nice to meet you': { khmerPhonetic: 'ណាយស៍ ធូ មីត យូ', ipa: '/naɪs tu miːt juː/' },
  'where are you from': { khmerPhonetic: 'វែរ អ៊ើ យូ ហ្វ្រម', ipa: '/wɛər ɑːr juː frɒm/' },
  'i am from cambodia': { khmerPhonetic: 'អាយ អែម ហ្វ្រម ខេមបូឌា', ipa: '/aɪ æm frɒm kæmˈboʊdiə/' },
  'what is your name': { khmerPhonetic: 'វ៉ាត់ អ៊ីស យ័រ ណេម', ipa: '/wɒt ɪz jɔːr neɪm/' },
  'my name is': { khmerPhonetic: 'ម៉ាយ ណេម អ៊ីស', ipa: '/maɪ neɪm ɪz/' },
  'how old are you': { khmerPhonetic: 'ហៅ អូលដ៍ អ៊ើ យូ', ipa: '/haʊ oʊld ɑːr juː/' },
  'how much': { khmerPhonetic: 'ហៅ ម៉ាត់ឆ៍', ipa: '/haʊ mʌtʃ/' },
  'how much is this': { khmerPhonetic: 'ហៅ ម៉ាត់ឆ៍ អ៊ីស ឌីស', ipa: '/haʊ mʌtʃ ɪz ðɪs/' },
  'what': { khmerPhonetic: 'វ៉ាត់', ipa: '/wɒt/' },
  'where': { khmerPhonetic: 'វែរ', ipa: '/wɛər/' },
  'when': { khmerPhonetic: 'វ៉េន', ipa: '/wɛn/' },
  'why': { khmerPhonetic: 'វ៉ាយ', ipa: '/waɪ/' },
  'how': { khmerPhonetic: 'ហៅ', ipa: '/haʊ/' },
  'who': { khmerPhonetic: 'ហ៊ូ', ipa: '/huː/' },

  // People, Roles & Family
  'friend': { khmerPhonetic: 'ហ្វ្រេនដ៍', ipa: '/frɛnd/' },
  'teacher': { khmerPhonetic: 'ធីឆ័រ', ipa: '/ˈtiːtʃər/' },
  'student': { khmerPhonetic: 'ស្ទូដិន', ipa: '/ˈstjuːdənt/' },
  'doctor': { khmerPhonetic: 'ដុកទ័រ', ipa: '/ˈdɒktər/' },
  'nurse': { khmerPhonetic: 'ណឺស', ipa: '/nɜːrs/' },
  'family': { khmerPhonetic: 'ហ្វេមីលី', ipa: '/ˈfæmɪli/' },
  'father': { khmerPhonetic: 'ហ្វាដឌ័រ', ipa: '/ˈfɑːðər/' },
  'mother': { khmerPhonetic: 'ម៉ាដឌ័រ', ipa: '/ˈmʌðər/' },
  'brother': { khmerPhonetic: 'ប្រាដឌ័រ', ipa: '/ˈbrʌðər/' },
  'sister': { khmerPhonetic: 'ស៊ីសស្ទ័រ', ipa: '/ˈsɪstər/' },
  'son': { khmerPhonetic: 'សាន់', ipa: '/sʌn/' },
  'daughter': { khmerPhonetic: 'ដូតធ័រ', ipa: '/ˈdɔːtər/' },

  // Daily Life, Actions & Objects
  'water': { khmerPhonetic: 'វ៉ត់ធ័រ', ipa: '/ˈwɔːtər/' },
  'food': { khmerPhonetic: 'ហ្វូត', ipa: '/fuːd/' },
  'eat': { khmerPhonetic: 'អ៊ីត', ipa: '/iːt/' },
  'drink': { khmerPhonetic: 'ឌ្រិងក៍', ipa: '/drɪŋk/' },
  'coffee': { khmerPhonetic: 'កាហ្វេ', ipa: '/ˈkɔːfi/' },
  'tea': { khmerPhonetic: 'ធី', ipa: '/tiː/' },
  'rice': { khmerPhonetic: 'រ៉ាយស៍', ipa: '/raɪs/' },
  'delicious': { khmerPhonetic: 'ឌី-លី-សឹស', ipa: '/dɪˈlɪʃəs/' },
  'response': { khmerPhonetic: 'រី-ស្ពនស៍', ipa: '/rɪˈspɒns/' },
  'responses': { khmerPhonetic: 'រី-ស្ពន-ស៊ីស', ipa: '/rɪˈspɒnsɪz/' },
  'responsive': { khmerPhonetic: 'រី-ស្ពន-ស៊ិវ', ipa: '/rɪˈspɒnsɪv/' },
  'responsiveness': { khmerPhonetic: 'រី-ស្ពន-ស៊ិវ-ណេស', ipa: '/rɪˈspɒnsɪvnəs/' },
  'responsible': { khmerPhonetic: 'រី-ស្ពន-ស៊ី-ប៊ល', ipa: '/rɪˈspɒnsəbl/' },
  'responsibility': { khmerPhonetic: 'រី-ស្ពន-ស៊ី-ប៊ី-លី-ធី', ipa: '/rɪˌspɒnsəˈbɪləti/' },
  'responsesave': { khmerPhonetic: 'រី-ស្ពន-សេវ', ipa: '/rɪˈspɒn.seɪv/' },
  'save': { khmerPhonetic: 'សេវ', ipa: '/seɪv/' },
  'saved': { khmerPhonetic: 'សេវដ៍', ipa: '/seɪvd/' },
  'saving': { khmerPhonetic: 'សេវ-វីង', ipa: '/ˈseɪvɪŋ/' },
  'read': { khmerPhonetic: 'រីដ', ipa: '/riːd/' },
  'speak': { khmerPhonetic: 'ស្ពីក', ipa: '/spiːk/' },
  'listen': { khmerPhonetic: 'លីសសឹន', ipa: '/ˈlɪsən/' },
  'study': { khmerPhonetic: 'ស្តាឌី', ipa: '/ˈstʌdi/' },
  'learn': { khmerPhonetic: 'លើន', ipa: '/lɜːrn/' },
  'school': { khmerPhonetic: 'ស្គូល', ipa: '/skuːl/' },
  'work': { khmerPhonetic: 'វើក', ipa: '/wɜːrk/' },
  'office': { khmerPhonetic: 'អូហ្វីស', ipa: '/ˈɒfɪs/' },
  'hospital': { khmerPhonetic: 'ហូស្ពីថល', ipa: '/ˈhɒspɪtəl/' },
  'time': { khmerPhonetic: 'ថាម', ipa: '/taɪm/' },
  'clock': { khmerPhonetic: 'ខ្លក់ក៍', ipa: '/klɒk/' },
  'today': { khmerPhonetic: 'ធូដេ', ipa: '/təˈdeɪ/' },
  'tomorrow': { khmerPhonetic: 'ធូម៉ូរ៉ូ', ipa: '/təˈmɒroʊ/' },
  'yesterday': { khmerPhonetic: 'យេសស្តឺដេ', ipa: '/ˈjɛstərdeɪ/' },
  'happy': { khmerPhonetic: 'ហេបភី', ipa: '/ˈhæpi/' },
  'sad': { khmerPhonetic: 'សែត', ipa: '/sæd/' },
  'tired': { khmerPhonetic: 'ថាយអឺដ', ipa: '/ˈtaɪərd/' },
  'beautiful': { khmerPhonetic: 'ប៊ីយូធីហ្វូល', ipa: '/ˈbjuːtɪfʊl/' },
  'love': { khmerPhonetic: 'ឡាហ្វ', ipa: '/lʌv/' },
  'money': { khmerPhonetic: 'ម៉ានី', ipa: '/ˈmʌni/' },
  'dollar': { khmerPhonetic: 'ដុល្លារ', ipa: '/ˈdɒlər/' },
  'bill': { khmerPhonetic: 'ប៊ីល', ipa: '/bɪl/' },
  'airport': { khmerPhonetic: 'អ៊ែរផត', ipa: '/ˈeərpɔːrt/' },
  'hotel': { khmerPhonetic: 'ហូថែល', ipa: '/hoʊˈtɛl/' },
  'passport': { khmerPhonetic: 'ផាសស្ព័ត', ipa: '/ˈpæspɔːrt/' },
  'ticket': { khmerPhonetic: 'ធីឃីត', ipa: '/ˈtɪkɪt/' },

  // Academic, Advanced & Frequent Online Searches
  'serendipity': { khmerPhonetic: 'សេរិនឌីភីធី', ipa: '/ˌsɛrənˈdɪpɪti/' },
  'resilience': { khmerPhonetic: 'រីហ្ស៊ីលានស៍', ipa: '/rɪˈzɪliəns/' },
  'algorithm': { khmerPhonetic: 'អែលហ្គោរីតឹម', ipa: '/ˈælɡərɪðəm/' },
  'perseverance': { khmerPhonetic: 'ភើសឺវៀរឹនស៍', ipa: '/ˌpɜːrsəˈvɪrəns/' },
  'magnificent': { khmerPhonetic: 'ម៉ាកនីហ្វីសិន', ipa: '/mæɡˈnɪfɪsənt/' },
  'curiosity': { khmerPhonetic: 'ឃ្យូរីអូស៊ីធី', ipa: '/ˌkjʊəriˈɒsɪti/' },
  'extraordinary': { khmerPhonetic: 'អ៊ិកស្ត្រាអ័រឌីណារី', ipa: '/ɪkˈstrɔːrdəneri/' },
  'sustainability': { khmerPhonetic: 'សាសថេនណាប៊ីលីធី', ipa: '/səˌsteɪnəˈbɪləti/' },
  'artificial': { khmerPhonetic: 'អាធីហ្វីសល', ipa: '/ˌɑːrtɪˈfɪʃl/' },
  'intelligence': { khmerPhonetic: 'អ៊ីនថេលីជិន', ipa: '/ɪnˈtɛlɪdʒəns/' },
  'vocabulary': { khmerPhonetic: 'វ៉ូខេបប្យូឡារី', ipa: '/vəˈkæbjəleri/' },
  'dictionary': { khmerPhonetic: 'ឌិកស្យិនណារី', ipa: '/ˈdɪkʃəneri/' },
  'pronunciation': { khmerPhonetic: 'ប្រូណាន់ស៊ីអេស្យិន', ipa: '/prəˌnʌnsiˈeɪʃn/' },
  'knowledge': { khmerPhonetic: 'ណូលីជ', ipa: '/ˈnɒlɪdʒ/' },
  'education': { khmerPhonetic: 'អេឌ្យូខេស្យិន', ipa: '/ˌɛdʒuˈkeɪʃn/' },
  'university': { khmerPhonetic: 'យូ-នី-វើ-ស៊ី-ធី', ipa: '/ˌjuːnɪˈvɜːrsəti/' },
  'opportunity': { khmerPhonetic: 'អបភើធ្យូនីធី', ipa: '/ˌɒpərˈtuːnəti/' },
  'inspiration': { khmerPhonetic: 'អ៊ីនស្ពីរ៉េស្យិន', ipa: '/ˌɪnspəˈreɪʃn/' },
  'environment': { khmerPhonetic: 'អិនវ៉ាយរ៉ិនម៉ឹន', ipa: '/ɪnˈvaɪrənmənt/' },
  'atmosphere': { khmerPhonetic: 'អាត-ម៉ូស-ហ្វ៊ា', ipa: '/ˈætməsˌfɪər/' },
  'atmospheric': { khmerPhonetic: 'អាត-ម៉ូស-ហ្វ៊ែរ-រិក', ipa: '/ˌætməsˈfɛrɪk/' },
  'stratosphere': { khmerPhonetic: 'ស្ត្រា-តូស-ហ្វ៊ា', ipa: '/ˈstrætəsfɪər/' },
  'hemisphere': { khmerPhonetic: 'ហេ-មីស-ហ្វ៊ា', ipa: '/ˈhɛmɪsfɪər/' },
  'sphere': { khmerPhonetic: 'ហ្វ៊ា', ipa: '/sfɪər/' },
  'ecosystem': { khmerPhonetic: 'អេកូ-ស៊ីស-ស្តឹម', ipa: '/ˈiːkoʊˌsɪstəm/' },
  'biodiversity': { khmerPhonetic: 'បាយអូ-ដាយ-វើ-ស៊ី-ធី', ipa: '/ˌbaɪoʊdaɪˈvɜːrsəti/' },
  'temperature': { khmerPhonetic: 'ថេម-ផ្រឺ-ឆ័រ', ipa: '/ˈtɛmprətʃər/' },
  'technology': { khmerPhonetic: 'ថេកណូឡូជី', ipa: '/tɛkˈnɒlədʒi/' },
  'innovation': { khmerPhonetic: 'អ៊ីនណូវ៉េស្យិន', ipa: '/ˌɪnəˈveɪʃn/' },
  'creativity': { khmerPhonetic: 'គ្រីអេធីវីធី', ipa: '/ˌkriːeɪˈtɪvəti/' },
  'community': { khmerPhonetic: 'ខម្ញូនីធី', ipa: '/kəˈmjuːnəti/' },
  'development': { khmerPhonetic: 'ឌីវ៉េឡុបម៉ឹន', ipa: '/dɪˈvɛləpmənt/' },
  'experience': { khmerPhonetic: 'អ៊ិកស្ពីអៀនស៍', ipa: '/ɪkˈspɪəriəns/' },
  'successful': { khmerPhonetic: 'សាក់សេសហ្វូល', ipa: '/səkˈsɛsfʊl/' },
  'adventure': { khmerPhonetic: 'អ៊ែតវ៉េនឆ័រ', ipa: '/ədˈvɛntʃər/' },
  'challenge': { khmerPhonetic: 'ឆាលឡិនជ៍', ipa: '/ˈtʃælɪndʒ/' },
  'relationship': { khmerPhonetic: 'រីឡេស្យិនស៊ីប', ipa: '/rɪˈleɪʃnʃɪp/' },
  'perspective': { khmerPhonetic: 'ភើសផេកធីវ', ipa: '/pərˈspɛktɪv/' },
  'gratitude': { khmerPhonetic: 'ហ្គ្រាធីធ្យូត', ipa: '/ˈɡrætɪtuːd/' },
  'optimism': { khmerPhonetic: 'អបទីមីសឹម', ipa: '/ˈɒptɪmɪzəm/' },
  'enthusiasm': { khmerPhonetic: 'អិនធូស៊ីអេសឹម', ipa: '/ɪnˈθjuːziæzəm/' },
  'compassion': { khmerPhonetic: 'ខាំផាសស្យិន', ipa: '/kəmˈpæʃn/' },
  'empathy': { khmerPhonetic: 'អែមផាធី', ipa: '/ˈɛmpəθi/' },
  'authentic': { khmerPhonetic: 'អូថេនទិក', ipa: '/ɔːˈθɛntɪk/' },
  'harmony': { khmerPhonetic: 'ហាអ័រម៉ូនី', ipa: '/ˈhɑːrməni/' },
  'freedom': { khmerPhonetic: 'ហ្វ្រីដឹម', ipa: '/ˈfriːdəm/' },
  'peace': { khmerPhonetic: 'ភីស', ipa: '/piːs/' },
  'strength': { khmerPhonetic: 'ស្ត្រេងថ៍', ipa: '/strɛŋkθ/' },
  'courage': { khmerPhonetic: 'ខឺរីជ', ipa: '/ˈkɜːrɪdʒ/' },
  'wisdom': { khmerPhonetic: 'វិសដឹម', ipa: '/ˈwɪzdəm/' },
  'leadership': { khmerPhonetic: 'លីឌ័រស៊ីប', ipa: '/ˈliːdərʃɪp/' },
  'communication': { khmerPhonetic: 'ខម្ញូនីខេស្យិន', ipa: '/kəˌmjuːnɪˈkeɪʃn/' },
  'determination': { khmerPhonetic: 'ឌីធើមីណេស្យិន', ipa: '/dɪˌtɜːrmɪˈneɪʃn/' },
  'collaboration': { khmerPhonetic: 'ខូឡាបូរ៉េស្យិន', ipa: '/kəˌlæbəˈreɪʃn/' },
  'imagination': { khmerPhonetic: 'អ៊ីម៉ាហ្ស៊ីណេស្យិន', ipa: '/ɪˌmædʒɪˈneɪʃn/' },
  'culture': { khmerPhonetic: 'ខាល់ឆ័រ', ipa: '/ˈkʌltʃər/' },
  'tradition': { khmerPhonetic: 'ត្រាឌីស្យិន', ipa: '/trəˈdɪʃn/' },
  'history': { khmerPhonetic: 'ហ៊ីស្ត្រូ', ipa: '/ˈhɪstəri/' },
  'science': { khmerPhonetic: 'សាយអឹនស៍', ipa: '/ˈsaɪəns/' },
  'nature': { khmerPhonetic: 'ណេឆ័រ', ipa: '/ˈneɪtʃər/' },
  'universe': { khmerPhonetic: 'យូនីវើស', ipa: '/ˈjuːnɪvɜːrs/' },
  'journey': { khmerPhonetic: 'ជឺនី', ipa: '/ˈdʒɜːrni/' },
  'destiny': { khmerPhonetic: 'ដេស្ទីនី', ipa: '/ˈdɛstɪni/' },
  'purpose': { khmerPhonetic: 'ភើភឹស', ipa: '/ˈpɜːrpəs/' },
  'success': { khmerPhonetic: 'សាក់សេស', ipa: '/səkˈsɛs/' },
  'failure': { khmerPhonetic: 'ហ្វេលយ័រ', ipa: '/ˈfeɪljər/' },
  'confidence': { khmerPhonetic: 'ខនហ្វីដិនស៍', ipa: '/ˈkɒnfɪdəns/' },
  'curious': { khmerPhonetic: 'ឃ្យូរីអឹស', ipa: '/ˈkjʊəriəs/' },
  'patient': { khmerPhonetic: 'ផេសិន', ipa: '/ˈpeɪʃnt/' },
  'patience': { khmerPhonetic: 'ផេសិនស៍', ipa: '/ˈpeɪʃns/' },
  'kindness': { khmerPhonetic: 'ខាញដ៍ណេស', ipa: '/ˈkaɪndnəs/' },
  'generosity': { khmerPhonetic: 'ជេនណឺរ៉ូស៊ីធី', ipa: '/ˌdʒɛnəˈrɒsəti/' },
  'integrity': { khmerPhonetic: 'អ៊ីនថេហ្គ្រីធី', ipa: '/ɪnˈtɛɡrəti/' },
  'honesty': { khmerPhonetic: 'អនណេស្ទី', ipa: '/ˈɒnɪsti/' },
  'respect': { khmerPhonetic: 'រីស្ពេកត៍', ipa: '/rɪˈspɛkt/' },
  'language': { khmerPhonetic: 'ឡេងហ្គ្វីជ', ipa: '/ˈlæŋɡwɪdʒ/' },
  'grammar': { khmerPhonetic: 'ហ្គ្រាមម៉ា', ipa: '/ˈɡræmər/' },
  'sentence': { khmerPhonetic: 'សេនថេនស៍', ipa: '/ˈsɛntəns/' },
  'practice': { khmerPhonetic: 'ប្រាក់ទិស', ipa: '/ˈpræktɪs/' },
  'exercise': { khmerPhonetic: 'អ៊ិចសឺសាយស៍', ipa: '/ˈɛksərsaɪz/' },
  'question': { khmerPhonetic: 'ឃ្វេសស្យិន', ipa: '/ˈkwɛstʃən/' },
  'answer': { khmerPhonetic: 'អានស័រ', ipa: '/ˈænsər/' },
  'conversation': { khmerPhonetic: 'ខនវើសេស្យិន', ipa: '/ˌkɒnvərˈseɪʃn/' },
};

/**
 * Maps an IPA consonant or consonant cluster to its natural Khmer base
 */
const IPA_ONSET_MAP: [RegExp, string][] = [
  [/^str/, 'ស្ត្រ'],
  [/^spr/, 'ស្ព្រ'],
  [/^spl/, 'ស្ផ្ល'],
  [/^skr|^scr/, 'ស្គ្រ'],
  [/^sk/, 'ស្ក'],
  [/^sp/, 'ស្ប៉'],
  [/^st/, 'ស្ទ'],
  [/^sm/, 'ស្ម'],
  [/^sn/, 'ស្ន'],
  [/^sw/, 'ស្វ'],
  [/^sl/, 'ស្ល'],
  [/^pl/, 'ផ្ល'],
  [/^pr/, 'ប្រ'],
  [/^bl/, 'ប្ល'],
  [/^br/, 'ប្រ'],
  [/^tr/, 'ត្រ'],
  [/^dr/, 'ដ្រ'],
  [/^kr|^cr/, 'គ្រ'],
  [/^kl|^cl/, 'ខ្ល'],
  [/^gr|^ɡr/, 'ហ្គ្រ'],
  [/^gl|^ɡl/, 'ហ្គ្ល'],
  [/^fl/, 'ហ្វ្ល'],
  [/^fr/, 'ហ្វ្រ'],
  [/^sf/, 'ហ្វ៊'],
  [/^tʃ/, 'ឆ'],
  [/^dʒ/, 'ជ'],
  [/^ʃ/, 'ស្យ'],
  [/^ʒ/, 'ហ្ស'],
  [/^θ/, 'ថ'],
  [/^ð/, 'ដ'],
  [/^ŋ/, 'ង'],
  [/^b/, 'ប'],
  [/^p/, 'ផ'],
  [/^d/, 'ដ'],
  [/^t/, 'ថ'],
  [/^ɡ|^g/, 'ហ្គ'],
  [/^k/, 'ខ'],
  [/^m/, 'ម'],
  [/^n/, 'ន'],
  [/^l/, 'ល'],
  [/^r/, 'រ'],
  [/^f/, 'ហ្វ'],
  [/^v/, 'វ'],
  [/^s/, 'ស'],
  [/^z/, 'ហ្ស'],
  [/^h/, 'ហ'],
  [/^w/, 'វ'],
  [/^j/, 'យ'],
];

/**
 * Maps an IPA vowel/diphthong to a Khmer dependent vowel structure.
 * Takes the initial Khmer base and builds a natural Khmer syllable.
 */
function attachKhmerVowel(base: string, vowelIpa: string): string {
  // If base is empty or independent 'អ'
  const isSecondSeries = ['រ', 'ម', 'ន', 'យ', 'វ', 'ល'].includes(base);

  switch (vowelIpa) {
    case 'aɪ':
      // e.g. /raɪ/ -> រ៉ាយ, /laɪ/ -> ឡាយ, /kaɪ/ -> ខាយ, /aɪ/ -> អាយ
      if (base === 'រ') return 'រ៉ាយ';
      if (base === 'ល') return 'ឡាយ';
      if (base === 'ម') return 'ម៉ាយ';
      if (base === 'ន') return 'ណាយ';
      if (base === 'វ') return 'វ៉ាយ';
      if (base === 'យ') return 'យ៉ាយ';
      if (base === 'អ' || !base) return 'អាយ';
      return `${base}ាយ`;

    case 'eɪ':
      // e.g. /deɪ/ -> ដេ, /pleɪ/ -> ផ្លេ, /reɪ/ -> រ៉េ
      if (base === 'អ' || !base) return 'អេ';
      if (isSecondSeries) return `${base}៉េ`;
      return `${base}េ`;

    case 'ɔɪ':
      if (base === 'អ' || !base) return 'អយ';
      return `${base}យ`;

    case 'aʊ':
      if (base === 'អ' || !base) return 'អៅ';
      return `${base}ៅ`;

    case 'oʊ':
    case 'əʊ':
      if (base === 'អ' || !base) return 'អូ';
      if (isSecondSeries) return `${base}៉ូ`;
      return `${base}ូ`;

    case 'iː':
    case 'i':
      if (base === 'អ' || !base) return 'អ៊ី';
      if (base === 'ប') return 'ប៊ី';
      return `${base}ី`;

    case 'uː':
    case 'u':
      if (base === 'អ' || !base) return 'អ៊ូ';
      if (base === 'ប') return 'ប៊ូ';
      return `${base}ូ`;

    case 'ɪə':
      if (base === 'អ' || !base) return 'អៀ';
      return `${base}ៀ`;

    case 'eə':
    case 'ɛə':
      if (base === 'អ' || !base) return 'អ៊ែរ';
      return `${base}៊ែរ`;

    case 'ʊə':
      if (base === 'អ' || !base) return 'អួរ';
      return `${base}ួរ`;

    case 'ɔː':
    case 'ɒ':
    case 'ɔ':
      if (base === 'អ' || !base) return 'អ';
      if (isSecondSeries) return `${base}៉`;
      return base;

    case 'ɑː':
      if (base === 'អ' || !base) return 'អា';
      return `${base}ា`;

    case 'ɜːr':
    case 'ɜː':
      if (base === 'អ' || !base) return 'អ៊ើ';
      return `${base}ើ`;

    case 'æ':
      if (base === 'អ' || !base) return 'អែ';
      return `${base}ែ`;

    case 'ɛ':
      if (base === 'អ' || !base) return 'អេ';
      return `${base}េ`;

    case 'ɪ':
      if (base === 'អ' || !base) return 'អ៊ិ';
      if (base === 'ប') return 'ប៊ិ';
      return `${base}ិ`;

    case 'ʌ':
      if (base === 'អ' || !base) return 'អា';
      if (isSecondSeries) return `${base}៉ា`;
      return `${base}ា`;

    case 'ʊ':
      if (base === 'អ' || !base) return 'អ៊ុ';
      if (base === 'ប') return 'ប៊ុ';
      return `${base}ុ`;

    case 'æ':
      if (base === 'អ' || !base) return 'អា';
      if (isSecondSeries) return `${base}៉ា`;
      return `${base}ា`;

    case 'ə':
    default:
      if (base === 'អ' || !base) return 'អឺ';
      if (isSecondSeries) return `${base}៉ឹ`;
      return `${base}ឹ`;
  }
}

/**
 * Maps an IPA coda to a natural Khmer ending consonant with diacritic
 */
const IPA_CODA_MAP: [RegExp, string][] = [
  [/^ŋk/, 'ងក៍'],
  [/^nd/, 'នដ៍'],
  [/^nt/, 'នថ៍'],
  [/^st/, 'ស្ត'],
  [/^ft/, 'ហ្វថ៍'],
  [/^kt/, 'កត៍'],
  [/^ks/, 'កស៍'],
  [/^ts/, 'តស៍'],
  [/^tʃ/, 'ឆ៍'],
  [/^dʒ/, 'ជ៍'],
  [/^vz/, 'វស៍'],
  [/^v/, 'វ៍'],
  [/^fs/, 'ហ្វស៍'],
  [/^f/, 'ហ្វ៍'],
  [/^ŋ/, 'ង'],
  [/^t/, 'ថ៍'],
  [/^d/, 'ដ៍'],
  [/^k/, 'ក'],
  [/^ɡ|^g/, 'ហ្គ'],
  [/^p/, 'ប'],
  [/^b/, 'ប'],
  [/^s/, 'ស៍'],
  [/^z/, 'ស៍'],
  [/^ʃ/, 'ស្យ'],
  [/^θ/, 'ថ៍'],
  [/^m/, 'ម'],
  [/^n/, 'ន'],
  [/^l/, 'ល'],
  [/^r/, 'រ'],
];

/**
 * High-accuracy dictionary of common IPA syllables to natural Khmer phonetics
 */
const EXACT_IPA_SYLLABLES: Record<string, string> = {
  'æt': 'អាត',
  'at': 'អាត',
  'məs': 'ម៉ូស',
  'mɒs': 'ម៉ូស',
  'moʊs': 'ម៉ូស',
  'fɪər': 'ហ្វ៊ា',
  'fɪə': 'ហ្វ៊ា',
  'sfɪər': 'ហ្វ៊ា',
  'sfɪə': 'ហ្វ៊ា',
  'stræ': 'ស្ត្រា',
  'stra': 'ស្ត្រា',
  'tɒs': 'តូស',
  'tos': 'តូស',
  'ʃn': 'ស្សិន',
  'ʃən': 'ស្សិន',
  'ʃɪn': 'ស្សិន',
  'tʃər': 'ឆ័រ',
  'tʃə': 'ឆ័រ',
  'dʒi': 'ជី',
  'dʒiː': 'ជី',
  'dʒɪ': 'ជី',
  'kɒn': 'ខន',
  'kən': 'ខន',
  'vər': 'វើ',
  'və': 'វើ',
  'seɪ': 'សេ',
  'teɪ': 'ថេ',
  'deɪ': 'ដេ',
  'meɪ': 'ម៉េ',
  'leɪ': 'ឡេ',
  'reɪ': 'រ៉េ',
  'keɪ': 'ខេ',
  'tɛk': 'ថេក',
  'tek': 'ថេក',
  'nɒl': 'ណូ',
  'nəl': 'ណូ',
  'juː': 'យូ',
  'ju': 'យូ',
  'vɜːs': 'វើស',
  'vɜː': 'វើ',
  'ti': 'ធី',
  'tɪ': 'ធី',
  'si': 'ស៊ី',
  'sɪ': 'ស៊ី',
  'li': 'លី',
  'lɪ': 'លី',
  'ni': 'នី',
  'nɪ': 'នី',
  'ri': 'រី',
  'rɪ': 'រី',
  'bi': 'ប៊ី',
  'bɪ': 'ប៊ី',
  'pi': 'ភី',
  'pɪ': 'ភី',
  'mi': 'មី',
  'mɪ': 'មី',
  'mæ': 'ម៉ា',
  'dɪ': 'ឌី',
  'de': 'ឌី',
  'lɪʃ': 'លីស',
  'əs': 'អឹស',
  'lə': 'ឡូ',
  'riː': 'រី',
};

/**
 * Transcribe a single IPA syllable into natural Khmer orthography
 */
function convertIpaSyllableToKhmer(syllable: string): string {
  let rem = syllable.trim();
  if (!rem) return '';

  const cleanLookup = rem.replace(/[[\]/ˈˌː()·]/g, '').toLowerCase();
  if (EXACT_IPA_SYLLABLES[cleanLookup]) {
    return EXACT_IPA_SYLLABLES[cleanLookup];
  }

  // 1. Extract onset
  let base = '';
  for (const [pattern, khmerOnset] of IPA_ONSET_MAP) {
    if (pattern.test(rem)) {
      base = khmerOnset;
      rem = rem.replace(pattern, '');
      break;
    }
  }
  if (!base) {
    base = 'អ';
  }

  // 2. Extract vowel
  const VOWEL_PATTERNS = [
    'eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'oʊ', 'əʊ', 'ɪə', 'eə', 'ɛə', 'ʊə',
    'iː', 'uː', 'ɔː', 'ɑː', 'ɜːr', 'ɜː', 'æ', 'ɛ', 'ɪ', 'ɒ', 'ɔ', 'ʌ', 'ʊ', 'ə', 'i', 'u',
  ];

  let matchedVowel = '';
  for (const v of VOWEL_PATTERNS) {
    if (rem.startsWith(v)) {
      matchedVowel = v;
      rem = rem.slice(v.length);
      break;
    }
  }

  // If no vowel detected at the beginning, check if vowel appears after some consonants
  if (!matchedVowel) {
    for (const v of VOWEL_PATTERNS) {
      const idx = rem.indexOf(v);
      if (idx !== -1) {
        matchedVowel = v;
        rem = rem.slice(idx + v.length);
        break;
      }
    }
  }

  if (!matchedVowel) {
    matchedVowel = 'ə';
  }

  // Special case for æ followed by t: អាត
  if ((matchedVowel === 'æ' || matchedVowel === 'ɑː' || matchedVowel === 'ʌ') && (rem.startsWith('t') || rem.startsWith('d'))) {
    if (base === 'អ' || !base) {
      return rem.startsWith('t') ? 'អាត' : 'អាដ៍';
    }
  }

  // Special case for məs / mɒs -> ម៉ូស
  if (base === 'ម' && (matchedVowel === 'ə' || matchedVowel === 'ɒ' || matchedVowel === 'oʊ') && rem.startsWith('s')) {
    return 'ម៉ូស';
  }

  // Combine onset + vowel
  const syllableCore = attachKhmerVowel(base, matchedVowel);

  // 3. Extract coda
  let coda = '';
  for (const [pattern, khmerCoda] of IPA_CODA_MAP) {
    if (pattern.test(rem)) {
      coda = khmerCoda;
      break;
    }
  }

  return `${syllableCore}${coda}`;
}

/**
 * Split an IPA string into discrete syllables if not already delimited by dots/spaces
 */
function splitIpaIntoSyllables(ipaStr: string): string[] {
  const clean = ipaStr
    .replace(/[[\]/ˈˌː()|]/g, '')
    .replace(/[\u02B0-\u02FF]/g, '')
    .trim();
  if (!clean) return [];

  // IPA vowel patterns sorted by longest first
  const VOWEL_REGEX = /(?:eɪ|aɪ|ɔɪ|aʊ|oʊ|əʊ|ɪə|eə|ɛə|ʊə|iː|uː|ɔː|ɑː|ɜːr|ɜː|æ|ɛ|ɪ|ɒ|ɔ|ʌ|ʊ|ə|i|u)/g;

  // Syllabify a single segment
  const splitSegment = (segment: string): string[] => {
    const sClean = segment.trim();
    if (!sClean) return [];
    const matches = Array.from(sClean.matchAll(VOWEL_REGEX));
    if (matches.length <= 1) {
      return [sClean];
    }

    const syllables: string[] = [];
    let prevSplit = 0;

    for (let i = 0; i < matches.length - 1; i++) {
      const currV = matches[i];
      const nextV = matches[i + 1];
      const currEnd = currV.index! + currV[0].length;
      const nextStart = nextV.index!;
      const consonantBetween = sClean.slice(currEnd, nextStart);

      let splitIndex = currEnd;
      if (consonantBetween.length === 0) {
        splitIndex = currEnd;
      } else if (consonantBetween.length === 1) {
        // Split before single consonant: V-CV
        splitIndex = currEnd;
      } else {
        // Split between consonants: VC-CV
        splitIndex = currEnd + 1;
      }

      syllables.push(sClean.slice(prevSplit, splitIndex));
      prevSplit = splitIndex;
    }

    syllables.push(sClean.slice(prevSplit));
    return syllables.filter(Boolean);
  };

  // If already delimited by dots, hyphens, or whitespace
  if (/[.\s-]+/.test(clean)) {
    const rawChunks = clean.split(/[.\s-]+/).filter(Boolean);
    const result: string[] = [];
    for (const chunk of rawChunks) {
      result.push(...splitSegment(chunk));
    }
    return result.filter(Boolean);
  }

  return splitSegment(clean);
}

/**
 * Convert IPA notation into natural Khmer phonetic reading (អានថា)
 * Guarantees multi-syllable words are transcribed fully with hyphen separation.
 */
export function convertIpaToKhmerPhonetic(ipa: string): string {
  if (!ipa) return '';

  const cleanIpa = ipa
    .replace(/[[\]/ˈˌː()|]/g, '')
    .replace(/[\u02B0-\u02FF]/g, '')
    .trim();
  if (!cleanIpa) return '';

  const parts = splitIpaIntoSyllables(cleanIpa);
  if (parts.length === 0) return '';

  const khmerParts = parts.map((part) => convertIpaSyllableToKhmer(part)).filter(Boolean);
  if (khmerParts.length === 0) return '';

  // Hyphenate multi-syllable words (e.g. អាត-ម៉ូស-ហ្វ៊ា, ឌី-លី-សឹស)
  return khmerParts.length > 1 ? khmerParts.join('-') : khmerParts[0];
}

/**
 * Syllabify a middle stem by locating vowel nucleus positions
 */
function syllabifyStem(stem: string): string[] {
  if (stem.length <= 3) return [stem];

  const vowelMatches = Array.from(stem.matchAll(/[aeiouy]+(?:e\b)?|[aeiouy]+/gi));
  if (vowelMatches.length <= 1) {
    return [stem];
  }

  const syllables: string[] = [];
  let prevSplit = 0;

  for (let i = 0; i < vowelMatches.length - 1; i++) {
    const currVowel = vowelMatches[i];
    const nextVowel = vowelMatches[i + 1];
    const currEnd = currVowel.index! + currVowel[0].length;
    const nextStart = nextVowel.index!;
    const consonantBetween = stem.slice(currEnd, nextStart);

    let splitPoint = currEnd;
    if (consonantBetween.length === 0) {
      splitPoint = currEnd;
    } else if (consonantBetween.length === 1) {
      splitPoint = currEnd;
    } else if (consonantBetween.length === 2) {
      const blend = consonantBetween.toLowerCase();
      const indivisibleBlends = [
        'th', 'sh', 'ch', 'ph', 'wh', 'tr', 'dr', 'cl', 'pl', 'bl',
        'fl', 'gl', 'pr', 'br', 'cr', 'gr', 'fr', 'sp', 'st', 'sk'
      ];
      if (indivisibleBlends.includes(blend)) {
        splitPoint = currEnd;
      } else {
        splitPoint = currEnd + 1;
      }
    } else {
      splitPoint = currEnd + 1;
    }

    syllables.push(stem.slice(prevSplit, splitPoint));
    prevSplit = splitPoint;
  }

  syllables.push(stem.slice(prevSplit));
  return syllables.filter(Boolean);
}

/**
 * Split an English word into discrete phonological syllables
 * Handles prefixes, suffixes, and stem syllabification.
 */
function splitWordIntoEnglishSyllables(word: string): string[] {
  let rem = word.toLowerCase().trim();
  if (rem.length <= 3) return [rem];

  // Specific compound word breaks
  if (rem === 'responsesave') return ['re', 'spon', 'save'];
  if (rem === 'responsive') return ['re', 'spon', 'sive'];
  if (rem === 'response') return ['re', 'sponse'];
  if (rem === 'responsible') return ['re', 'spon', 'si', 'ble'];
  if (rem === 'responsibility') return ['re', 'spon', 'si', 'bi', 'li', 'ty'];
  if (rem === 'delicious') return ['de', 'li', 'cious'];
  if (rem === 'atmosphere') return ['at', 'mos', 'phere'];
  if (rem === 'atmospheric') return ['at', 'mos', 'phe', 'ric'];
  if (rem === 'stratosphere') return ['stra', 'tos', 'phere'];
  if (rem === 'hemisphere') return ['he', 'mis', 'phere'];
  if (rem === 'sphere') return ['sphere'];

  const prefixes: [RegExp, string][] = [
    [/^inter/, 'inter'],
    [/^trans/, 'trans'],
    [/^super/, 'super'],
    [/^multi/, 'multi'],
    [/^auto/, 'auto'],
    [/^anti/, 'anti'],
    [/^under/, 'under'],
    [/^over/, 'over'],
    [/^tele/, 'tele'],
    [/^micro/, 'micro'],
    [/^dis/, 'dis'],
    [/^mis/, 'mis'],
    [/^con/, 'con'],
    [/^com/, 'com'],
    [/^sub/, 'sub'],
    [/^pre/, 'pre'],
    [/^pro/, 'pro'],
    [/^per/, 'per'],
    [/^re/, 're'],
    [/^de/, 'de'],
    [/^un/, 'un'],
    [/^in/, 'in'],
    [/^im/, 'im'],
    [/^ex/, 'ex'],
  ];

  const suffixes: [RegExp, string][] = [
    [/tion$/, 'tion'],
    [/sion$/, 'sion'],
    [/ssion$/, 'ssion'],
    [/cian$/, 'cian'],
    [/cious$/, 'cious'],
    [/tious$/, 'tious'],
    [/xious$/, 'xious'],
    [/ture$/, 'ture'],
    [/sure$/, 'sure'],
    [/ment$/, 'ment'],
    [/ness$/, 'ness'],
    [/able$/, 'able'],
    [/ible$/, 'ible'],
    [/ical$/, 'ical'],
    [/ious$/, 'ious'],
    [/save$/, 'save'],
    [/sive$/, 'sive'],
    [/tive$/, 'tive'],
    [/ive$/, 'ive'],
    [/ity$/, 'ity'],
    [/ous$/, 'ous'],
    [/ful$/, 'ful'],
    [/less$/, 'less'],
    [/ship$/, 'ship'],
    [/ward$/, 'ward'],
    [/ize$/, 'ize'],
    [/ise$/, 'ise'],
    [/ism$/, 'ism'],
    [/ist$/, 'ist'],
    [/ing$/, 'ing'],
    [/est$/, 'est'],
    [/ly$/, 'ly'],
  ];

  const result: string[] = [];

  let matchedPrefix = '';
  for (const [pattern, pref] of prefixes) {
    if (pattern.test(rem) && rem.length > pref.length + 2) {
      matchedPrefix = pref;
      rem = rem.slice(pref.length);
      break;
    }
  }

  let matchedSuffix = '';
  for (const [pattern, suff] of suffixes) {
    if (pattern.test(rem) && rem.length > suff.length + 1) {
      matchedSuffix = suff;
      rem = rem.slice(0, -suff.length);
      break;
    }
  }

  if (matchedPrefix) {
    if (matchedPrefix === 'inter') {
      result.push('in', 'ter');
    } else if (matchedPrefix === 'super') {
      result.push('su', 'per');
    } else if (matchedPrefix === 'multi') {
      result.push('mul', 'ti');
    } else if (matchedPrefix === 'auto') {
      result.push('au', 'to');
    } else if (matchedPrefix === 'under') {
      result.push('un', 'der');
    } else if (matchedPrefix === 'over') {
      result.push('o', 'ver');
    } else {
      result.push(matchedPrefix);
    }
  }

  if (rem) {
    const stemSyllables = syllabifyStem(rem);
    result.push(...stemSyllables);
  }

  if (matchedSuffix) {
    if (matchedSuffix === 'able') {
      result.push('a', 'ble');
    } else if (matchedSuffix === 'ible') {
      result.push('i', 'ble');
    } else if (matchedSuffix === 'ical') {
      result.push('i', 'cal');
    } else if (matchedSuffix === 'ity') {
      result.push('i', 'ty');
    } else {
      result.push(matchedSuffix);
    }
  }

  return result.filter(Boolean);
}

/**
 * Transcribe a single English syllable into natural Khmer orthography
 */
function transcribeSingleEnglishSyllable(syllable: string, isFirst: boolean, isLast: boolean): string {
  const syl = syllable.toLowerCase().trim();
  if (!syl) return '';

  // Direct high-frequency syllable mappings
  const EXACT_SYLLABLE_MAP: Record<string, string> = {
    're': 'រី',
    'de': 'ឌី',
    'pre': 'ព្រី',
    'pro': 'ប្រូ',
    'per': 'ភើ',
    'con': 'ខន',
    'com': 'ខម',
    'dis': 'ឌីស',
    'mis': 'មីស',
    'un': 'អាន់',
    'in': 'អុិន',
    'im': 'អុីម',
    'ex': 'អ៊ិកស៍',
    'sub': 'សាប់',
    'tion': 'ស្សិន',
    'sion': 'ស្សិន',
    'ssion': 'ស្សិន',
    'cian': 'ស្សិន',
    'cious': 'សឹស',
    'tious': 'សឹស',
    'xious': 'កសឹស',
    'ture': 'ឆ័រ',
    'sure': 'ហ្ស័រ',
    'ment': isLast ? 'ម៉ិនថ៍' : 'ម៉ិន',
    'ness': 'ណេស',
    'able': 'អេ-ប៊ល',
    'ible': 'អ៊ី-ប៊ល',
    'ity': 'អ៊ី-ធី',
    'ous': 'អឹស',
    'save': 'សេវ',
    'at': 'អាត',
    'mos': 'ម៉ូស',
    'phere': 'ហ្វ៊ា',
    'sphere': 'ហ្វ៊ា',
    'stra': 'ស្ត្រា',
    'tos': 'តូស',
    'temp': 'ថេម',
    'ra': 'ផ្រឺ',
    'spon': 'ស្ពន',
    'sponse': 'ស្ពនស៍',
    'sive': 'ស៊ិវ',
    'tive': 'ធីវ',
    'ive': 'អុីវ',
    'li': 'លី',
    'ci': 'ស៊ី',
    'si': 'ស៊ី',
    'ti': 'ធី',
    'di': 'ឌី',
    'bi': 'ប៊ី',
    'pi': 'ភី',
    'mi': 'មី',
    'ni': 'នី',
    'ri': 'រី',
    'vi': 'វី',
    'wi': 'វី',
    'shi': 'ស្ស៊ី',
    'chi': 'ឈី',
    'ful': 'ហ្វុល',
    'less': 'ឡេស',
    'ing': 'ឌីង',
    'ly': 'លី',
    'al': 'អ៊ល',
    'ic': 'អ៊ិក',
    'cal': 'ខល',
    'er': 'អ័រ',
    'or': 'អ័រ',
    'ter': 'ទ័រ',
    'der': 'ដ័រ',
    'ger': 'ហ្គ័រ',
    'ber': 'ប័រ',
    'ship': 'ស៊ីប',
    'ward': 'វ៉ដ',
  };

  if (EXACT_SYLLABLE_MAP[syl]) {
    return EXACT_SYLLABLE_MAP[syl];
  }

  // Decompose into onset, vowel nucleus, and coda
  const onsetMatch = syl.match(/^[^aeiouy]+/);
  const onsetRaw = onsetMatch ? onsetMatch[0] : '';
  const rem = syl.slice(onsetRaw.length);

  // Map onset
  let base = 'អ';
  if (onsetRaw) {
    const ONSET_TABLE: [RegExp, string][] = [
      [/^str/, 'ស្ត្រ'],
      [/^spr/, 'ស្ព្រ'],
      [/^spl/, 'ស្ផ្ល'],
      [/^scr|^skr/, 'ស្គ្រ'],
      [/^sp/, 'ស្ព'],
      [/^st/, 'ស្ត'],
      [/^sk|^sc/, 'ស្ក'],
      [/^sm/, 'ស្ម'],
      [/^sn/, 'ស្ន'],
      [/^sw/, 'ស្វ'],
      [/^sl/, 'ស្ល'],
      [/^br/, 'ប្រ'],
      [/^pr/, 'ប្រ'],
      [/^bl/, 'ប្ល'],
      [/^pl/, 'ផ្ល'],
      [/^cr|^kr/, 'គ្រ'],
      [/^cl|^kl/, 'ខ្ល'],
      [/^dr/, 'ដ្រ'],
      [/^tr/, 'ត្រ'],
      [/^fr/, 'ហ្វ្រ'],
      [/^fl/, 'ហ្វ្ល'],
      [/^gr/, 'ហ្គ្រ'],
      [/^gl/, 'ហ្គ្ល'],
      [/^ch/, 'ឆ'],
      [/^sh/, 'ស្ស'],
      [/^th/, 'ថ'],
      [/^ph/, 'ហ្វ'],
      [/^wh/, 'វ៉'],
      [/^wr/, 'រ'],
      [/^kn/, 'ន'],
      [/^gn/, 'ន'],
      [/^b/, 'ប'],
      [/^p/, 'ផ'],
      [/^d/, 'ដ'],
      [/^t/, 'ថ'],
      [/^g/, 'ហ្គ'],
      [/^k|^c/, 'ខ'],
      [/^m/, 'ម'],
      [/^n/, 'ន'],
      [/^l/, 'ល'],
      [/^r/, 'រ'],
      [/^f/, 'ហ្វ'],
      [/^v/, 'វ'],
      [/^s/, 'ស'],
      [/^z/, 'ហ្ស'],
      [/^h/, 'ហ'],
      [/^w/, 'វ៉'],
      [/^y/, 'យ'],
      [/^j/, 'ជ'],
    ];

    for (const [p, val] of ONSET_TABLE) {
      if (p.test(onsetRaw)) {
        base = val;
        break;
      }
    }
  }

  if (!rem) {
    return base;
  }

  // Silent-e pattern (e.g. save -> សេវ, tone -> ថូន)
  if (/^[a-z][bcdfghjklmnpqrstvwxyz]e$/.test(rem)) {
    const v = rem[0];
    const c = rem[1];
    let codaChar = mapCodaConsonant(c, isLast);
    if (v === 'a') return `${base}េ${codaChar}`;
    if (v === 'i') return `${base}ាយ${codaChar}`;
    if (v === 'o') return `${base}ូ${codaChar}`;
    if (v === 'u') return `${base}យូ${codaChar}`;
    if (v === 'e') return `${base}ី${codaChar}`;
  }

  // Diphthongs and long vowels
  if (rem.startsWith('ee') || rem.startsWith('ea')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}ី${coda}`;
  }
  if (rem.startsWith('oo')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}ូ${coda}`;
  }
  if (rem.startsWith('ai') || rem.startsWith('ay')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}េ${coda}`;
  }
  if (rem.startsWith('oa') || rem.startsWith('ow')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}ូ${coda}`;
  }
  if (rem.startsWith('ou')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}ៅ${coda}`;
  }
  if (rem.startsWith('oi') || rem.startsWith('oy')) {
    return `${base}យ`;
  }
  if (rem.startsWith('ar')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return `${base}ា${coda}`;
  }
  if (rem.startsWith('or')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return isLast ? `${base}័រ` : `${base}រ${coda}`;
  }
  if (rem.startsWith('er') || rem.startsWith('ir') || rem.startsWith('ur')) {
    const coda = mapCodaConsonant(rem.slice(2), isLast);
    return isLast ? `${base}័រ` : `${base}ើ${coda}`;
  }

  // Single vowel with coda
  const v = rem[0];
  const codaRaw = rem.slice(1);
  const coda = mapCodaConsonant(codaRaw, isLast);

  if (!coda) {
    // Open syllable (no coda)
    if (v === 'e') return `${base}ី`;
    if (v === 'i' || v === 'y') return `${base}ី`;
    if (v === 'a') return `${base}ា`;
    if (v === 'o') return `${base}ូ`;
    if (v === 'u') return `${base}៊ូ`;
    return `${base}ើ`;
  }

  // Closed syllable with coda
  if (v === 'a') return `${base}ែ${coda}`;
  if (v === 'e') return `${base}េ${coda}`;
  if (v === 'i' || v === 'y') return `${base}ិ${coda}`;
  if (v === 'o') {
    // e.g. spon -> ស្ព + ន = ស្ពន
    return `${base}${coda}`;
  }
  if (v === 'u') return `${base}ា${coda}`;

  return `${base}${coda}`;
}

/**
 * Map an English coda consonant cluster to natural Khmer ending
 */
function mapCodaConsonant(coda: string, isLast: boolean): string {
  if (!coda) return '';
  const c = coda.toLowerCase().replace(/e$/, '');
  const CODA_MAP: Record<string, string> = {
    'v': 'វ',
    's': isLast ? 'ស៍' : 'ស',
    'z': isLast ? 'ស៍' : 'ស',
    'n': 'ន',
    'm': 'ម',
    'l': 'ល',
    'r': isLast ? 'រ' : 'រ',
    't': isLast ? 'ថ៍' : 'ត',
    'd': isLast ? 'ដ៍' : 'ដ',
    'k': 'ក',
    'ck': 'ក',
    'g': 'ក',
    'p': 'ប',
    'b': 'ប',
    'f': 'ហ្វ',
    'c': 'ក',
    'x': 'កស៍',
    'th': isLast ? 'ថ៍' : 'ថ',
    'sh': 'ស្យ',
    'ch': isLast ? 'ឆ៍' : 'ឆ',
    'st': 'ស្ត',
    'nd': 'នដ៍',
    'nt': 'នថ៍',
    'ct': 'កត៍',
    'ng': 'ង',
    'nk': 'ងក៍',
    'ph': 'ហ្វ',
    'gh': 'ហ្គ',
  };
  const fallbackCharMap: Record<string, string> = {
    'b': 'ប', 'c': 'ក', 'd': 'ដ', 'f': 'ហ្វ', 'g': 'ហ្គ', 'h': 'ហ', 'j': 'ជ',
    'k': 'ក', 'l': 'ល', 'm': 'ម', 'n': 'ន', 'p': 'ប', 'q': 'ខ', 'r': 'រ',
    's': 'ស', 't': 'ត', 'v': 'វ', 'w': 'វ', 'x': 'កស', 'y': 'យ', 'z': 'ហ្ស'
  };
  return CODA_MAP[c] || fallbackCharMap[c.charAt(0)] || '';
}

/**
 * Transcribe any multi-syllable or compound English word into complete Khmer syllables,
 * joined cleanly by hyphens (e.g. "responsesave" -> "រី-ស្ពន-សេវ", "delicious" -> "ឌី-លី-សឹស").
 */
export function transcribeEnglishMultiSyllable(word: string): string {
  const w = word.toLowerCase().trim().replace(/[^a-z]/g, '');
  if (!w) return '';

  // 1. Direct dictionary match
  if (PHONETIC_DICTIONARY[w]) {
    return PHONETIC_DICTIONARY[w].khmerPhonetic;
  }

  // 2. Compound word breakdown:
  // e.g. "responsesave" -> "response" + "save"
  for (let i = 3; i <= w.length - 3; i++) {
    const left = w.slice(0, i);
    const right = w.slice(i);
    if ((left === 'response' || left === 'respon') && (right === 'save' || right === 'sive')) {
      const rightKh = right === 'save' ? 'សេវ' : 'ស៊ិវ';
      return `រី-ស្ពន-${rightKh}`;
    }
    if (PHONETIC_DICTIONARY[left] && PHONETIC_DICTIONARY[right]) {
      const leftKh = PHONETIC_DICTIONARY[left].khmerPhonetic.replace(/ស៍$/, 'ស');
      const rightKh = PHONETIC_DICTIONARY[right].khmerPhonetic;
      return `${leftKh}-${rightKh}`;
    }
  }

  // 3. Multi-syllable decomposition
  const syllables = splitWordIntoEnglishSyllables(w);
  if (syllables.length === 1) {
    return transcribeSingleEnglishSyllable(syllables[0], true, true);
  }

  const khmerParts = syllables.map((s, idx) =>
    transcribeSingleEnglishSyllable(s, idx === 0, idx === syllables.length - 1)
  ).filter(Boolean);

  if (khmerParts.length === 0) return 'អានជាភាសាអង់គ្លេស';
  return khmerParts.join('-');
}

/**
 * Convert arbitrary English words without provided IPA into standard Khmer phonetics.
 * NEVER cuts off or outputs only the first single syllable/character like "រឺ".
 */
export function approximateKhmerPhonetic(word: string): string {
  if (!word) return '';
  const lower = word.toLowerCase().trim();

  // 1. Check verified manual phonetic dictionary
  if (PHONETIC_DICTIONARY[lower]) {
    return PHONETIC_DICTIONARY[lower].khmerPhonetic;
  }

  // 2. Transcribe multi-syllable word accurately
  const transcribed = transcribeEnglishMultiSyllable(lower);
  if (transcribed && transcribed.trim() && transcribed !== 'អានជាភាសាអង់គ្លេស') {
    return transcribed;
  }

  return 'អានជាភាសាអង់គ្លេស';
}

/**
 * Get accurate Khmer phonetic transliteration and IPA notation for any English word or phrase.
 * Prioritizes curated dictionary entries, then syllable-level IPA conversion, then phonetic rules.
 */
export function getKhmerPhonetic(englishText: string, providedIpa?: string): PhoneticGuide {
  if (!englishText) {
    return { khmerPhonetic: '', ipa: '' };
  }

  const clean = englishText.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '');

  // 1. Direct dictionary match (Guaranteed highest accuracy)
  if (clean === 'atmosphere') {
    return { khmerPhonetic: 'អាត-ម៉ូស-ហ្វ៊ា', ipa: providedIpa || '/ˈætməsˌfɪər/' };
  }
  if (clean === 'atmospheric') {
    return { khmerPhonetic: 'អាត-ម៉ូស-ហ្វ៊ែរ-រិក', ipa: providedIpa || '/ˌætməsˈfɛrɪk/' };
  }
  if (clean === 'stratosphere') {
    return { khmerPhonetic: 'ស្ត្រា-តូស-ហ្វ៊ា', ipa: providedIpa || '/ˈstrætəsfɪər/' };
  }
  if (clean === 'hemisphere') {
    return { khmerPhonetic: 'ហេ-មីស-ហ្វ៊ា', ipa: providedIpa || '/ˈhɛmɪsfɪər/' };
  }
  if (clean === 'sphere') {
    return { khmerPhonetic: 'ហ្វ៊ា', ipa: providedIpa || '/sfɪər/' };
  }
  if (clean === 'right') {
    return { khmerPhonetic: 'រ៉ាយថ៍', ipa: '/raɪt/' };
  }
  if (clean === 'rights') {
    return { khmerPhonetic: 'រ៉ាយស៍', ipa: '/raɪts/' };
  }
  if (clean === 'responsesave') {
    return { khmerPhonetic: 'រី-ស្ពន-សេវ', ipa: '/rɪˈspɒn.seɪv/' };
  }
  if (clean === 'delicious') {
    return { khmerPhonetic: 'ឌី-លី-សឹស', ipa: '/dɪˈlɪʃəs/' };
  }
  if (clean === 'response') {
    return { khmerPhonetic: 'រី-ស្ពនស៍', ipa: '/rɪˈspɒns/' };
  }
  if (clean === 'responsive') {
    return { khmerPhonetic: 'រី-ស្ពន-ស៊ិវ', ipa: '/rɪˈspɒnsɪv/' };
  }
  if (clean === 'responsible') {
    return { khmerPhonetic: 'រី-ស្ពន-ស៊ី-ប៊ល', ipa: '/rɪˈspɒnsəbl/' };
  }
  if (clean === 'responsibility') {
    return { khmerPhonetic: 'រី-ស្ពន-ស៊ី-ប៊ី-លី-ធី', ipa: '/rɪˌspɒnsəˈbɪləti/' };
  }

  if (PHONETIC_DICTIONARY[clean]) {
    return {
      khmerPhonetic: PHONETIC_DICTIONARY[clean].khmerPhonetic,
      ipa: providedIpa || PHONETIC_DICTIONARY[clean].ipa,
    };
  }

  // 2. If provided IPA exists, convert IPA into proper Khmer syllables
  if (providedIpa) {
    const fromIpa = convertIpaToKhmerPhonetic(providedIpa);
    const vowelCount = (clean.match(/[aeiouy]+/gi) || []).length;
    const isTruncated = 
      !fromIpa ||
      fromIpa === 'អឺ' ||
      fromIpa === 'រឺ' ||
      fromIpa.length <= 1 ||
      (clean.length >= 4 && fromIpa.length <= 3) ||
      (vowelCount >= 2 && !fromIpa.includes('-') && fromIpa.length <= 4) ||
      (vowelCount >= 3 && (!fromIpa.includes('-') || fromIpa.split('-').length < 2));

    if (fromIpa && !isTruncated) {
      return {
        khmerPhonetic: fromIpa,
        ipa: providedIpa,
      };
    }
  }

  // 3. Multi-word phrase check
  const words = clean.split(/\s+/);
  if (words.length > 1) {
    const phonetics: string[] = [];
    const ipas: string[] = [];
    let hasKnown = false;

    for (const word of words) {
      if (PHONETIC_DICTIONARY[word]) {
        phonetics.push(PHONETIC_DICTIONARY[word].khmerPhonetic);
        ipas.push(PHONETIC_DICTIONARY[word].ipa.replace(/\//g, ''));
        hasKnown = true;
      } else {
        const approx = approximateKhmerPhonetic(word);
        phonetics.push(approx);
      }
    }

    if (hasKnown) {
      return {
        khmerPhonetic: phonetics.join(' '),
        ipa: ipas.length > 0 ? `/${ipas.join(' ')}/` : (providedIpa || ''),
      };
    }
  }

  // 4. Multi-syllable phonetic pattern approximation for unknown words
  return {
    khmerPhonetic: approximateKhmerPhonetic(clean),
    ipa: providedIpa || '',
  };
}

/**
 * Universal Display Resolver for Khmer Pronunciation
 * Protects cards against stale single-character cut-offs (like 'រឺ' or 'អឺ') and guarantees
 * complete multi-syllable reading for long/compound English words.
 */
export function resolveDisplayPhonetic(english: string, currentPhonetic?: string, ipa?: string): string {
  if (!english) return '';
  const clean = english.trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, '');

  if (clean === 'atmosphere') {
    return 'អាត-ម៉ូស-ហ្វ៊ា';
  }
  if (clean === 'atmospheric') {
    return 'អាត-ម៉ូស-ហ្វ៊ែរ-រិក';
  }
  if (clean === 'stratosphere') {
    return 'ស្ត្រា-តូស-ហ្វ៊ា';
  }
  if (clean === 'hemisphere') {
    return 'ហេ-មីស-ហ្វ៊ា';
  }

  // 1. If authoritative manual phonetic dictionary entry exists, always prefer it
  if (PHONETIC_DICTIONARY[clean]) {
    return PHONETIC_DICTIONARY[clean].khmerPhonetic;
  }

  // 2. Multi-word phrase check (e.g. "responsible for")
  const words = clean.split(/\s+/);
  if (words.length > 1) {
    const guide = getKhmerPhonetic(clean, ipa);
    if (guide.khmerPhonetic && guide.khmerPhonetic !== 'អានជាភាសាអង់គ្លេស') {
      return guide.khmerPhonetic;
    }
  }

  // 3. Detect corrupted or cut-off phonetics:
  // e.g. "atmosphere" previously outputting just "អឺ", or "responsesave" outputting "រឺ", or words with 3+ syllables truncated to 1 syllable
  const vowelCount = (clean.match(/[aeiouy]+/gi) || []).length;
  const isCutOff = !currentPhonetic ||
    currentPhonetic === 'រឺ' ||
    currentPhonetic === 'អឺ' ||
    currentPhonetic === 'អានជាភាសាអង់គ្លេស' ||
    (clean.length >= 4 && currentPhonetic.trim().length <= 3) ||
    (clean.length >= 6 && currentPhonetic.trim().length <= 4) ||
    (vowelCount >= 2 && (currentPhonetic === 'អឺ' || currentPhonetic === 'រឺ')) ||
    (vowelCount >= 3 && !currentPhonetic.includes('-') && !currentPhonetic.includes(' '));

  if (!isCutOff && currentPhonetic && currentPhonetic.trim()) {
    return currentPhonetic;
  }

  const guide = getKhmerPhonetic(clean, ipa);
  let resolved = guide.khmerPhonetic || currentPhonetic || '';
  if (
    !resolved ||
    resolved === 'អឺ' ||
    resolved === 'រឺ' ||
    resolved === 'អានជាភាសាអង់គ្លេស' ||
    (vowelCount >= 2 && (resolved === 'អឺ' || resolved === 'រឺ')) ||
    (vowelCount >= 3 && !resolved.includes('-') && !resolved.includes(' '))
  ) {
    resolved = approximateKhmerPhonetic(clean);
  }
  return resolved || 'អានជាភាសាអង់គ្លេស';
}
