import type { Language } from '../types/hospitality.ts';

export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'am', label: 'አማርኛ' },
  { code: 'om', label: 'Afaan Oromoo' },
  { code: 'ti', label: 'ትግርኛ' },
];

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    nav: {
      home: string;
      hotels: string;
      rooms: string;
      dining: string;
      experiences: string;
      meetings: string;
      offers: string;
      services: string;
      about: string;
      contact: string;
      admin: string;
      bookNow: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
    };
    booking: {
      title: string;
      selectHotel: string;
      allProperties: string;
      checkIn: string;
      checkOut: string;
      adults: string;
      children: string;
      rooms: string;
      search: string;
      pmsNote: string;
    };
    sections: {
      hotelsEyebrow: string;
      hotelsTitle: string;
      hotelsDesc: string;
      exploreHotel: string;
      bookHotel: string;
      expEyebrow: string;
      expTitle: string;
      offersEyebrow: string;
      offersTitle: string;
      directEyebrow: string;
      directTitle: string;
      directDesc: string;
      footerNewsletterTitle: string;
      footerNewsletterPlaceholder: string;
      subscribe: string;
      subscribed: string;
    };
    concierge: {
      title: string;
      subtitle: string;
      placeholder: string;
      send: string;
      greeting: string;
    };
  }
> = {
  en: {
    brand: 'ናይል ቪው ሆቴል',
    nav: {
      home: 'Home',
      hotels: 'Our Hotels',
      rooms: 'Rooms & Suites',
      dining: 'Dining',
      experiences: 'Experiences',
      meetings: 'Meetings & Events',
      offers: 'Special Offers',
      services: 'Guest Services',
      about: 'About Us',
      contact: 'Contact',
      admin: 'Admin',
      bookNow: 'Book Now',
    },
    hero: {
      eyebrow: 'Bahir Dar · Gondar · Debre Tabor',
      headline: 'Discover Ethiopia. Experience Exceptional Hospitality.',
      subheadline:
        'Three destinations. One exceptional experience. Discover comfort, elegance, and the warmth of Ethiopian hospitality with Nile View Hotels.',
      primaryCta: 'Explore Our Hotels',
      secondaryCta: 'Book Your Stay',
    },
    booking: {
      title: 'Check Rates & Submit Enquiry',
      selectHotel: 'Property',
      allProperties: 'All Properties',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      adults: 'Adults',
      children: 'Children',
      rooms: 'Rooms',
      search: 'Search Availability',
      pmsNote:
        'Book directly with us for exclusive offers, personalized service, and a seamless reservation experience — such as early check-in/out and shuttle service.',
    },
    sections: {
      hotelsEyebrow: 'Our Three Destinations',
      hotelsTitle: 'Three distinctive destinations across northern Ethiopia.',
      hotelsDesc:
        'Each property is independently managed with its own room inventory, culinary identity, and local team.',
      exploreHotel: 'Explore Hotel',
      bookHotel: 'Book Now',
      expEyebrow: 'Signature Hospitality Experiences',
      expTitle: 'Thoughtfully Crafted Stays for Leisure, Diplomacy & Gatherings',
      offersEyebrow: 'Special Offers',
      offersTitle: 'Direct privileges and seasonal packages.',
      directEyebrow: 'Why Choose Nile View Hotels',
      directTitle: 'Personal assistance from arrival to departure.',
      directDesc:
        'Reserving directly with Nile View Hotels connects your request straight to the property front office with transparent rates and flexible assistance.',
      footerNewsletterTitle: 'Seasonal dispatches & offers',
      footerNewsletterPlaceholder: 'Email address',
      subscribe: 'Subscribe',
      subscribed: 'Subscribed to Nile View Hotels updates.',
    },
    concierge: {
      title: 'AI Hotel Concierge',
      subtitle: 'How can we make your stay exceptional?',
      placeholder: 'Ask about rooms, rates, dining, or destinations...',
      send: 'Send',
      greeting:
        'How can we make your stay exceptional? I can help compare our Bahir Dar, Gondar, and Debre Tabor properties, explain room categories and published rates, or guide your guest service request.',
    },
  },
  am: {
    brand: 'ናይል ቪው ሆቴል',
    nav: {
      home: 'መነሻ',
      hotels: 'ሆቴሎቻችን',
      rooms: 'ክፍሎች እና ስዊቶች',
      dining: 'ምግብ እና መጠጥ',
      experiences: 'ልምዶች',
      meetings: 'ስብሰባ እና ዝግጅቶች',
      offers: 'ልዩ ቅናሾች',
      services: 'የእንግዳ አገልግሎት',
      about: 'ስለ እኛ',
      contact: 'ያግኙን',
      admin: 'አስተዳደር',
      bookNow: 'አሁን ይያዙ',
    },
    hero: {
      eyebrow: 'ባህር ዳር · ጎንደር · ደብረ ታቦር',
      headline: 'ኢትዮጵያን ይጎብኙ። ልዩ መስተንግዶን ይለማመዱ።',
      subheadline:
        'ሦስት መዳረሻዎች። አንድ የላቀ ልምድ። ከናይል ቪው ሆቴሎች ጋር ምቾትን፣ ውበትን እና የኢትዮጵያዊ መስተንግዶን ሙቀት ያግኙ።',
      primaryCta: 'ሆቴሎቻችንን ያስሱ',
      secondaryCta: 'ቆይታዎን ይያዙ',
    },
    booking: {
      title: 'ዋጋዎችን ይመልከቱ እና ጥያቄ ያቅርቡ',
      selectHotel: 'ሆቴል',
      allProperties: 'ሁሉም ሆቴሎች',
      checkIn: 'መግቢያ ቀን',
      checkOut: 'መውጫ ቀን',
      adults: 'አዋቂዎች',
      children: 'ሕፃናት',
      rooms: 'ክፍሎች',
      search: 'ክፍሎችን ፈልግ',
      pmsNote:
        'ልዩ ቅናሾችን፣ የግል አገልግሎትን እና ምቹ የቦኪንግ ልምድን (እንደ ቀድሞ መግባት/ዘግይቶ መውጣት እና የትራንስፖርት አገልግሎት) ለማግኘት በቀጥታ ከእኛ ጋር ይያዙ።',
    },
    sections: {
      hotelsEyebrow: 'ሦስቱ መዳረሻዎቻችን',
      hotelsTitle: 'በሰሜን ኢትዮጵያ የሚገኙ ሦስት ልዩ መዳረሻዎች።',
      hotelsDesc:
        'እያንዳንዱ ሆቴል በራሱ ክፍል ክምችት፣ ዋጋ እና ቡድን የሚተዳደር ነው።',
      exploreHotel: 'ሆቴሉን ይመልከቱ',
      bookHotel: 'አሁን ይያዙ',
      expEyebrow: 'ልዩ የመስተንግዶ አገልግሎቶች',
      expTitle: 'ለመዝናኛ፣ ለስብሰባ እና ለክብረ በዓላት የተዘጋጀ መስተንግዶ።',
      offersEyebrow: 'ልዩ ቅናሾች',
      offersTitle: 'ቀጥተኛ ቅናሾች እና ወቅታዊ ጥቅሎች።',
      directEyebrow: 'ለምን ናይል ቪው ሆቴሎችን ይመርጣሉ',
      directTitle: 'ከመድረስዎ እስከ መውጫዎ ቀጥተኛ የሆቴል ድጋፍ።',
      directDesc:
        'በቀጥታ ከናይል ቪው ሆቴሎች ሲይዙ ጥያቄዎ በቀጥታ ወደሚመለከተው ሆቴል ይደርሳል።',
      footerNewsletterTitle: 'ወቅታዊ መረጃዎች እና ቅናሾች',
      footerNewsletterPlaceholder: 'ኢሜይል አድራሻ',
      subscribe: 'ይመዝገቡ',
      subscribed: 'ለናይል ቪው ሆቴሎች መረጃ ተመዝግበዋል።',
    },
    concierge: {
      title: 'የአይ-አይ ሆቴል ረዳት',
      subtitle: 'ቆይታዎን እንዴት ልዩ ማድረግ እንችላለን?',
      placeholder: 'ስለ ክፍሎች፣ ዋጋዎች ወይም መዳረሻዎች ይጠይቁ...',
      send: 'ላክ',
      greeting:
        'ቆይታዎን እንዴት ልዩ ማድረግ እንችላለሁ? ስለ ባህር ዳር፣ ጎንደር እና ደብረ ታቦር ሆቴሎቻችን፣ ስለ ክፍል ዓይነቶች እና ዋጋዎች ወይም ስለ እንግዳ አገልግሎቶች ልረዳዎ እችላለሁ።',
    },
  },
  om: {
    brand: 'Hoteela Naayil Viiw',
    nav: {
      home: 'Fuula Duraa',
      hotels: 'Hoteelota Keenya',
      rooms: 'Kutaalee fi Iswiitii',
      dining: 'Nyaataa fi Dhugaatii',
      experiences: 'Muuxannoowwan',
      meetings: 'Walgahii fi Taateewwan',
      offers: 'Hir’ina Addaa',
      services: 'Tajaajila Keessummaa',
      about: 'Waa’ee Keenya',
      contact: 'Nu Quunnamaa',
      admin: 'Bulchiinsa',
      bookNow: 'Amma Qabadhaa',
    },
    hero: {
      eyebrow: 'Baahir Daar · Gondar · Dabra Taaboor',
      headline: 'Itoophiyaa Daawwadhaa. Keessummeessuu Addaa Argadhaa.',
      subheadline:
        'Bakkawwan sadii. Muuxannoo addaa tokko. Hoteelota Naayil Viiw waliin mijaa’ina, bareedina fi keessummeessuu Itoophiyaa argadhaa.',
      primaryCta: 'Hoteelota Keenya Daawwadhaa',
      secondaryCta: 'Turtii Keessan Qabadhaa',
    },
    booking: {
      title: 'Gatii Ilaalaa fi Gaaffii Ergaa',
      selectHotel: 'Hoteela',
      allProperties: 'Hoteelota Hunda',
      checkIn: 'Guyyaa Seensaa',
      checkOut: 'Guyyaa Ba’umsaa',
      adults: 'Gurguddoo',
      children: 'Daa’imman',
      rooms: 'Kutaalee',
      search: 'Kutaalee Barbaadi',
      pmsNote:
        'Hir’ina addaa, tajaajila dhuunfaa fi muuxannoo qabannaa mijataa (kan akka dursee seenuu/tursee ba’uu fi tajaajila geejjibaa) argachuuf kallattiin nu biraa qabadhaa.',
    },
    sections: {
      hotelsEyebrow: 'Bakkawwan Keenya Sadii',
      hotelsTitle: 'Bakkawwan addaa sadii kaaba Itoophiyaa keessatti.',
      hotelsDesc:
        'Hoteelli hundi kutaa, gatii fi garee of danda’een bulfama.',
      exploreHotel: 'Hoteela Ilaali',
      bookHotel: 'Amma Qabadhaa',
      expEyebrow: 'Muuxannoowwan Keessummeessuu Addaa',
      expTitle: 'Turtii boqonnaa, walgahii fi ayyaanotaaf qophaa’e.',
      offersEyebrow: 'Hir’ina Addaa',
      offersTitle: 'Hir’ina kallattii fi paakeejiiwwan yeroo.',
      directEyebrow: 'Maaliif Hoteela Naayil Viiw Filattu',
      directTitle: 'Deeggarsa dhuunfaa dhufaatii hanga deebiitti.',
      directDesc:
        'Kallattiin Hoteelota Naayil Viiw waliin yoo qabattan gaaffiin keessan kallattiin gara waajjira fuulduraa hoteelaatti darba.',
      footerNewsletterTitle: 'Odeeffannoo haaraa fi hir’ina addaa',
      footerNewsletterPlaceholder: 'Teessoo imeelii',
      subscribe: 'Galmaa’aa',
      subscribed: 'Odeeffannoo Hoteela Naayil Viiw irratti galmooftaniittu.',
    },
    concierge: {
      title: 'Gargaaraa Hoteelaa AI',
      subtitle: 'Turtii keessan akkamitti adda gochuu dandeenya?',
      placeholder: 'Waa’ee kutaalee, gatii ykn bakka daawwannaa gaafadhaa...',
      send: 'Ergi',
      greeting:
        'Turtii keessan akkamitti adda gochuu dandeenya? Waa’ee hoteelota Baahir Daar, Gondar fi Dabra Taaboor, kutaalee fi gatii isaanii, ykn tajaajila keessummaa isin gargaaruu nan danda’a.',
    },
  },
  ti: {
    brand: 'ናይል ቪው ሆቴል',
    nav: {
      home: 'መበገሲ',
      hotels: 'ሆቴላትና',
      rooms: 'ክፍልታትን ስዊታትን',
      dining: 'መግብን መስተን',
      experiences: 'ተመኩሮታት',
      meetings: 'ኣኼባን መደባትን',
      offers: 'ፍሉይ ቅናሳት',
      services: 'ኣገልግሎት ኣጋይሽ',
      about: 'ብዛዕባና',
      contact: 'ርኸቡና',
      admin: 'ምምሕዳር',
      bookNow: 'ሕጂ ሓዙ',
    },
    hero: {
      eyebrow: 'ባህር ዳር · ጎንደር · ደብረ ታቦር',
      headline: 'ኢትዮጵያ ብጽሑ። ፍሉይ ምእንጋድ ተመኩሩ።',
      subheadline:
        'ሰለስተ መዳረሻታት። ሓደ ፍሉይ ተመኩሮ። ምስ ናይል ቪው ሆቴል ምቾትን ውቁብ ምእንጋድ ኢትዮጵያን ርኸቡ።',
      primaryCta: 'ሆቴላትና ዳህስሱ',
      secondaryCta: 'ጻንሒትኩም ሓዙ',
    },
    booking: {
      title: 'ዋጋታት ርኣዩን ሕቶ ኣቕርቡን',
      selectHotel: 'ሆቴል',
      allProperties: 'ኩሎም ሆቴላት',
      checkIn: 'መእተዊ ዕለት',
      checkOut: 'መውጽኢ ዕለት',
      adults: 'ዓበይቲ',
      children: 'ህጻናት',
      rooms: 'ክፍልታት',
      search: 'ክፍልታት ድለይ',
      pmsNote:
        'ፍሉይ ቅናሳት፣ ውልቃዊ ኣገልግሎትን ቀሊል ምዝገባን (ከም ኣቐዲምካ ምእታው/ምውጻእን ኣገልግሎት ትራንስፖርትን) ንምርካብ ቀጥታ ምሳና ሓዙ።',
    },
    sections: {
      hotelsEyebrow: 'ሰለስተ መዳረሻታትና',
      hotelsTitle: 'ኣብ ሰሜን ኢትዮጵያ ዝርከቡ ሰለስተ ፍሉያት መዳረሻታት።',
      hotelsDesc:
        'ነፍሲ ወከፍ ሆቴል ብናይ ባዕሉ ክፍልታት፣ ዋጋን ጉጅለን ይመሓደር።',
      exploreHotel: 'ሆቴል ርኣዩ',
      bookHotel: 'ሕጂ ሓዙ',
      expEyebrow: 'ፍሉይ ኣገልግሎታት ምእንጋድ',
      expTitle: 'ንዕረፍቲ፣ ኣኼባን በዓላትን ዝተዳለወ ምእንጋድ።',
      offersEyebrow: 'ፍሉይ ቅናሳት',
      offersTitle: 'ቀጥታዊ ቅናሳትን ወቕታዊ ጥቕልታትን።',
      directEyebrow: 'ስለምንታይ ናይል ቪው ሆቴል ትመርጹ',
      directTitle: 'ካብ መእተዊ ክሳብ መውጽኢ ቀጥታዊ ሓገዝ።',
      directDesc:
        'ቀጥታ ምስ ናይል ቪው ሆቴል ክትሓዙ ከለኹም ሕቶኹም ቀጥታ ናብ ሪሴፕሽን ሆቴል ይበጽሕ።',
      footerNewsletterTitle: 'ወቕታዊ ሓበሬታን ቅናሳትን',
      footerNewsletterPlaceholder: 'ኢመይል ኣድራሻ',
      subscribe: 'ተመዝገቡ',
      subscribed: 'ናብ ሓበሬታ ናይል ቪው ሆቴል ተመዝጊብኩም ኣለኹም።',
    },
    concierge: {
      title: 'ናይ AI ሆቴል ሓጋዚ',
      subtitle: 'ጻንሒትኩም ብኸመይ ፍሉይ ክንገብሮ ንኽእል?',
      placeholder: 'ብዛዕባ ክፍልታት፣ ዋጋታት ወይ መዳረሻታት ሕተቱ...',
      send: 'ስደድ',
      greeting:
        'ጻንሒትኩም ብኸመይ ፍሉይ ክንገብሮ ንኽእል? ብዛዕባ ባህር ዳር፣ ጎንደርን ደብረ ታቦርን ሆቴላትና፣ ክፍልታትን ዋጋታትን ክሕግዘኩም እኽእል እየ።',
    },
  },
};
