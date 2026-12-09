import { cookies } from 'next/headers';
import { createClient } from '@/utils/supabase/server';
import { isSupabaseConfigured, type PostRow } from '@/lib/supabase/types';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  coverImage: string;
  content: string;
  tags?: string[];
}

function rowToPost(row: PostRow): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    author: row.author,
    date: row.date,
    readTime: row.read_time,
    coverImage: row.cover_image,
    content: row.content,
  };
}

export const staticBlogPosts: BlogPost[] = [
  {
    slug: 'amit-shah-varanasi-visit-december-15-2026',
    title: 'वाराणसी में 15 दिसंबर को अमित शाह का दौरा, 5,506 शक्ति केंद्र संयोजकों के सम्मेलन को करेंगे संबोधित',
    excerpt:
      'अमित शाह 15 दिसंबर 2026 को वाराणसी के जगतपुर इंटर कॉलेज में भाजपा काशी क्षेत्र के 5,506 शक्ति केंद्र संयोजकों के सम्मेलन को संबोधित करेंगे। जानिए कार्यक्रम की पूरी जानकारी।',
    category: 'Politics',
    author: 'Banaras Bulletin Desk',
    date: 'December 9, 2026',
    readTime: 6,
    coverImage: '/images/amit-shah.jpg',
    tags: [
      'Amit Shah Varanasi Visit',
      'Amit Shah Varanasi Visit December 15',
      'अमित शाह वाराणसी दौरा',
      'Amit Shah Kashi Visit 2026',
      '5506 Shakti Kendra Convenors',
      'BJP Kashi Region Conference',
      'Varanasi Political News',
      'Varanasi',
      'Politics',
    ],
    content: `
    <div class="news-stat-box">
      <p style="margin: 0; font-weight: 700; font-size: 1.1rem; color: var(--primary);">मुख्य बिंदु (Key Highlights):</p>
      <ul style="margin: 0.75rem 0 0 0; padding-left: 1.25rem; line-height: 1.8;">
        <li><strong>दौरे की तिथि:</strong> 15 दिसंबर 2026 (पहले 11 दिसंबर को प्रस्तावित था)।</li>
        <li><strong>कार्यक्रम स्थल:</strong> जगतपुर इंटर कॉलेज, वाराणसी।</li>
        <li><strong>सम्मेलन का दायरा:</strong> काशी क्षेत्र के 16 संगठनात्मक जिलों की 71 विधानसभा सीटों के 5,506 शक्ति केंद्र संयोजक।</li>
        <li><strong>अन्य प्रतिभागी:</strong> 337 मंडलों के अध्यक्ष, महामंत्री, मंडल प्रभारी, जिलाध्यक्ष एवं वरिष्ठ पदाधिकारी।</li>
      </ul>
    </div>

    <p>केंद्रीय गृह एवं सहकारिता मंत्री अमित शाह 15 दिसंबर 2026 को वाराणसी पहुंचेंगे। यहां वह भाजपा काशी क्षेत्र के शक्ति केंद्र संयोजकों के सम्मेलन को संबोधित करेंगे। यह सम्मेलन जगतपुर इंटर कॉलेज में आयोजित होगा। इसमें काशी क्षेत्र के 71 विधानसभा क्षेत्रों के 5,506 शक्ति केंद्र संयोजकों के शामिल होने की तैयारी है।</p>

    <figure>
      <img src="/images/amit-shah.jpg" alt="केंद्रीय गृह मंत्री अमित शाह का वाराणसी दौरा 15 दिसंबर 2026" title="Union Home Minister Amit Shah" loading="lazy" />
      <figcaption>केंद्रीय गृह एवं सहकारिता मंत्री अमित शाह। (फाइल फोटो: Wikimedia Commons)</figcaption>
    </figure>

    <h2>कार्यक्रम की तारीख में क्यों हुआ बदलाव?</h2>
    <p>पहले यह सम्मेलन 11 दिसंबर को आयोजित होना प्रस्तावित था। बाद में कार्यक्रम की तारीख बदलकर 15 दिसंबर कर दी गई। मीडिया रिपोर्टों के अनुसार, उत्तर प्रदेश विधानसभा के विशेष सत्र (11–12 दिसंबर) के कारण अमित शाह के उत्तर प्रदेश दौरे के कार्यक्रम में बदलाव किया गया।</p>

    <h2>5,506 शक्ति केंद्र संयोजकों का होगा सम्मेलन</h2>
    <p>सम्मेलन में भाजपा काशी क्षेत्र के 16 संगठनात्मक जिलों की 71 विधानसभा सीटों के 5,506 शक्ति केंद्र संयोजक शामिल होंगे। इनके अलावा 337 मंडलों के अध्यक्ष, महामंत्री और मंडल प्रभारी भी कार्यक्रम में भाग लेंगे। विधानसभा संयोजकों, जिलाध्यक्षों और जिला महामंत्रियों की भागीदारी भी प्रस्तावित है।</p>

    <h2>16 जिलों में तैयारियों की जिम्मेदारी</h2>
    <p>भाजपा काशी क्षेत्र के पदाधिकारियों को सभी 16 संगठनात्मक जिलों में तैयारियों की जिम्मेदारी सौंपी गई है। पदाधिकारी जिला और मंडल स्तर के कार्यकर्ताओं के साथ समन्वय करके सम्मेलन में सहभागिता सुनिश्चित करने की तैयारी कर रहे हैं।</p>

    <h2>संगठनात्मक पदाधिकारियों के साथ अलग बैठक</h2>
    <p>सम्मेलन के अतिरिक्त अमित शाह काशी क्षेत्र कार्यसमिति और वरिष्ठ संगठनात्मक पदाधिकारियों की अलग बैठक को भी संबोधित करेंगे। इसमें क्षेत्रीय कार्यसमिति के सदस्यों, 16 जिलों के जिलाध्यक्षों, जिला प्रभारियों, जिला महामंत्रियों और भाजपा के सातों मोर्चों के पदाधिकारियों के शामिल होने की जानकारी रिपोर्टों में दी गई है।</p>

    <h2>2027 विधानसभा चुनाव की तैयारी से जुड़ा कार्यक्रम</h2>
    <p>यह सम्मेलन उत्तर प्रदेश में 2027 के विधानसभा चुनाव से पहले भाजपा के संगठनात्मक कार्यक्रमों और बूथ स्तर की तैयारियों के संदर्भ में महत्वपूर्ण माना जा रहा है। बैठक में संगठनात्मक समन्वय, कार्यकर्ताओं की सक्रियता और चुनावी तैयारियों से जुड़े विषयों पर चर्चा होने की अपेक्षा है।</p>

    <h2>निष्कर्ष</h2>
    <p>15 दिसंबर को जगतपुर इंटर कॉलेज में होने वाला यह सम्मेलन भाजपा काशी क्षेत्र के संगठनात्मक कार्यक्रमों का प्रमुख हिस्सा होगा। इसमें 16 जिलों के पदाधिकारियों और शक्ति केंद्र संयोजकों की भागीदारी प्रस्तावित है।</p>

    <div style="margin-top: 2rem; padding: 1.25rem; border-radius: 0.75rem; background: var(--surface-container); font-size: 0.875rem;">
      <p style="margin: 0 0 0.5rem 0; font-weight: 700;">स्रोत एवं सत्यापन (Source Attribution):</p>
      <ul style="margin: 0; padding-left: 1.25rem; line-height: 1.7;">
        <li><a href="https://www.jagran.com/uttar-pradesh/varanasi-city-amit-shah-to-address-bjp-kashi-meet-in-varanasi-on-dec-15-40462283.html" target="_blank" rel="noopener noreferrer">Dainik Jagran: Amit Shah to address BJP Kashi meet in Varanasi on Dec 15</a></li>
        <li><a href="https://www.amarujala.com/uttar-pradesh/varanasi/varanasi-date-for-amit-shah-event-changed-he-will-now-arrive-on-december-15-2026-12-08" target="_blank" rel="noopener noreferrer">Amar Ujala: Date for Amit Shah event changed, will arrive on December 15</a></li>
        <li><a href="https://hindi.theprint.in/india/the-bjp-kashi-regions-shakti-kendra-coordinators-conference-will-now-be-held-on-december-15-with-amit-shah-attending-2/1074598/" target="_blank" rel="noopener noreferrer">ThePrint / PTI: BJP Kashi region's Shakti Kendra coordinators conference on Dec 15</a></li>
        <li><a href="https://timesofindia.indiatimes.com/city/varanasi/spl-assembly-session-delays-shahs-3-city-up-tour-bjp-rejigs-meets/articleshow/136568986.cms" target="_blank" rel="noopener noreferrer">The Times of India: Special assembly session delays Shah's 3-city UP tour</a></li>
      </ul>
    </div>
    `,
  },
  {
    slug: 'pm-modi-varanasi-visit-december-23-2026',
    title: 'पीएम मोदी 23 दिसंबर को आ सकते हैं वाराणसी, संपूर्णानंद विश्वविद्यालय में महिलाओं से करेंगे संवाद; कई परियोजनाओं के उद्घाटन की तैयारी',
    excerpt:
      'प्रधानमंत्री नरेंद्र मोदी के 23 दिसंबर को प्रस्तावित वाराणसी दौरे की तैयारी। संपूर्णानंद संस्कृत विश्वविद्यालय में नारी शक्ति वंदन कार्यक्रम, महिला संवाद और गंजारी स्टेडियम के संभावित उद्घाटन की पूरी जानकारी।',
    category: 'Varanasi',
    author: 'Banaras Bulletin Desk',
    date: 'December 8, 2026',
    readTime: 8,
    coverImage: '/images/sampurnanand-university-varanasi.jpg',
    tags: [
      'PM Modi Varanasi Visit',
      'PM Modi Varanasi Visit December 23',
      'PM Modi Kashi Visit 2026',
      'Narendra Modi Varanasi News',
      'Sampurnanand Sanskrit University',
      'Nari Shakti Vandan Varanasi',
      'Ganjari Cricket Stadium Inauguration',
      'Kashi Vishwanath Temple',
      'Varanasi',
      'Politics',
    ],
    content: `
    <div class="news-stat-box">
      <p style="margin: 0; font-weight: 700; font-size: 1.1rem; color: var(--primary);">मुख्य बिंदु (Key Highlights):</p>
      <ul style="margin: 0.75rem 0 0 0; padding-left: 1.25rem; line-height: 1.8;">
        <li><strong>प्रस्तावित तिथि:</strong> 23 दिसंबर 2026 (अंतिम PMO शेड्यूल जारी होना शेष)।</li>
        <li><strong>मुख्य कार्यक्रम स्थल:</strong> संपूर्णानंद संस्कृत विश्वविद्यालय (चौकाघाट) में 'नारी शक्ति वंदन' महिला सम्मेलन प्रस्तावित।</li>
        <li><strong>गंजारी अंतरराष्ट्रीय क्रिकेट स्टेडियम:</strong> उद्घाटन की तैयारी जारी, अंतिम तिथि की आधिकारिक पुष्टि प्रतीक्षित।</li>
        <li><strong>काशी रोपवे व अन्य परियोजनाएं:</strong> कुछ रिपोर्ट्स में दिसंबर में लोकार्पण की संभावना, जबकि टाइम्स ऑफ इंडिया (7 दिसंबर) के अनुसार रोपवे जनवरी में संभावित।</li>
      </ul>
    </div>

    <h2>1. प्रस्तावित 23 दिसंबर के दौरे की ताजा स्थिति</h2>
    <p><strong>वाराणसी:</strong> प्रधानमंत्री नरेंद्र मोदी के अपने संसदीय क्षेत्र वाराणसी में <strong>23 दिसंबर 2026</strong> को प्रस्तावित दौरे को लेकर स्थानीय प्रशासन और राजनीतिक स्तर पर तैयारियां तेज हो गई हैं। विभिन्न मीडिया रिपोर्ट्स के अनुसार यह उनका 12 वर्षों में काशी का 56वां दौरा हो सकता है।</p>
    <p>हालांकि, इस लेख के प्रकाशन तक प्रधानमंत्री कार्यालय (PMO) या पत्र सूचना कार्यालय (PIB) की ओर से 23 दिसंबर के दौरे का अंतिम और मिनट-दर-मिनट आधिकारिक कार्यक्रम जारी नहीं किया गया है। इसलिए अभी इसे <strong>प्रस्तावित दौरा</strong> माना जा रहा है।</p>

    <figure>
      <img src="/images/sampurnanand-university-varanasi.jpg" alt="संपूर्णानंद संस्कृत विश्वविद्यालय, वाराणसी का मुख्य द्वार" title="Sampurnanand Sanskrit University, Varanasi" loading="lazy" />
      <figcaption>संपूर्णानंद संस्कृत विश्वविद्यालय, वाराणसी — जहां 23 दिसंबर को महिला सम्मेलन प्रस्तावित है। (फोटो: Wikimedia Commons)</figcaption>
    </figure>

    <h2>2. संपूर्णानंद संस्कृत विश्वविद्यालय में महिला सम्मेलन</h2>
    <p>अमर उजाला, दैनिक जागरण और UNI India की रिपोर्ट्स के अनुसार, चौकाघाट स्थित <strong>संपूर्णानंद संस्कृत विश्वविद्यालय</strong> के मैदान में 'नारी शक्ति वंदन' कार्यक्रम के तहत विशाल महिला सम्मेलन आयोजित करने की तैयारी की जा रही है।</p>
    <p>प्रशासनिक स्तर पर मैदान के निरीक्षण और मंच व्यवस्था से जुड़ी प्रारंभिक तैयारियां शुरू होने की बात सामने आई है, हालांकि विश्वविद्यालय या जिला प्रशासन की ओर से उपस्थित होने वाली महिलाओं की सटीक संख्या पर कोई आधिकारिक आंकड़ा जारी नहीं किया गया है।</p>

    <h2>3. नारी शक्ति वंदन की पृष्ठभूमि और महिला संवाद</h2>
    <p>संसद से पारित नारी शक्ति वंदन अधिनियम (महिला आरक्षण कानून) के बाद वाराणसी में महिलाओं के साथ यह बड़ा संवाद कार्यक्रम प्रस्तावित किया गया है। राजनीतिक विश्लेषकों और पार्टी सूत्रों के अनुसार, इस कार्यक्रम का उद्देश्य महिलाओं की राजनीतिक भागीदारी और सरकारी योजनाओं की पहुंच को रेखांकित करना है।</p>
    <p>रिपोर्ट्स के मुताबिक, कार्यक्रम के दौरान प्रधानमंत्री के महिला प्रतिभागियों से संवाद करने की भी संभावना जताई जा रही है, हालांकि इसकी अंतिम रूपरेखा PMO के आधिकारिक शेड्यूल के बाद ही स्पष्ट होगी।</p>

    <h2>4. गंजारी अंतरराष्ट्रीय क्रिकेट स्टेडियम: क्या 23 दिसंबर को होगा उद्घाटन?</h2>
    <p>वाराणसी के रिंग रोड फेज-2 के पास गंजारी में लगभग 30 एकड़ से अधिक क्षेत्र में ₹450 करोड़ की अनुमानित लागत से भगवान शिव की थीम पर आधारित अंतरराष्ट्रीय क्रिकेट स्टेडियम तैयार किया गया है। इसमें त्रिशूल के आकार की फ्लडलाइट्स, अर्धचंद्राकार छत और घाटों जैसी सीढ़ीनुमा बैठक व्यवस्था शामिल है।</p>
    <p>TV9 भारतवर्ष और अन्य रिपोर्ट्स में 23 दिसंबर को इसके उद्घाटन की तैयारी की बात कही गई है, लेकिन BCCI या PMO की ओर से उद्घाटन की अंतिम तिथि की औपचारिक पुष्टि अभी प्रतीक्षित है।</p>

    <h2>5. काशी रोपवे: ताजा स्थिति और टाइमलाइन में अंतर</h2>
    <p>वाराणसी कैंट रेलवे स्टेशन से गोदौलिया के बीच बन रहे देश के पहले शहरी पब्लिक ट्रांसपोर्ट <strong>काशी रोपवे</strong> के ट्रायल रन पूरे होने की खबरें हैं।</p>
    <p><strong>रिपोर्ट्स में विरोधाभास:</strong> जहां कुछ मीडिया रिपोर्ट्स में रोपवे को 23 दिसंबर के संभावित लोकार्पण कार्यक्रम से जोड़कर देखा जा रहा है, वहीं <em>द टाइम्स ऑफ इंडिया</em> की 7 दिसंबर की रिपोर्ट के अनुसार काशी रोपवे परियोजना को <strong>जनवरी</strong> में संभावित लोकार्पण कार्यक्रम के हिस्से के रूप में रखा गया है। इसलिए अभी यह स्पष्ट नहीं है कि रोपवे का उद्घाटन 23 दिसंबर को होगा या जनवरी में।</p>

    <h2>6. अन्य अस्पताल और विकास परियोजनाएं</h2>
    <p>विभिन्न रिपोर्ट्स में निम्नलिखित परियोजनाओं का भी उल्लेख किया गया है, जिनकी स्थिति इस प्रकार है:</p>
    <div style="overflow-x: auto; margin: 1.5rem 0;">
      <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
        <thead>
          <tr style="background: var(--surface-container); text-align: left;">
            <th style="padding: 0.75rem; border: 1px solid var(--outline-variant);">परियोजना / कार्यक्रम</th>
            <th style="padding: 0.75rem; border: 1px solid var(--outline-variant);">वर्तमान स्थिति (उपलब्ध रिपोर्ट्स के अनुसार)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">नारी शक्ति वंदन महिला सम्मेलन (संपूर्णानंद विवि)</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">23 दिसंबर के लिए प्रस्तावित, PMO पुष्टि प्रतीक्षित</td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">गंजारी अंतरराष्ट्रीय क्रिकेट स्टेडियम</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">उद्घाटन की तैयारी, अंतिम तिथि की पुष्टि प्रतीक्षित</td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">काशी रोपवे परियोजना</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">TOI (7 दिसंबर) के अनुसार जनवरी में संभावित; दिसंबर पर स्पष्टता नहीं</td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">सद्गुरु अस्पताल / मेदांता अस्पताल / रिंग रोड गंगा ब्रिज / दालमंडी चौड़ीकरण / टैबलेट-स्कूटी वितरण</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">संभावित सूची या प्रशासनिक समीक्षा के रूप में चर्चित; 23 दिसंबर के लिए आधिकारिक पुष्टि नहीं</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>7. जिला प्रशासन की तैयारियां और काशीवासियों के लिए जरूरी जानकारी</h2>
    <p>जिला प्रशासन और पुलिस कमिश्नरेट द्वारा संभावित कार्यक्रम स्थलों के निरीक्षण की प्रक्रिया शुरू होने की जानकारी है। अभी तक किसी भी प्रकार की आधिकारिक ट्रैफिक एडवाइजरी, रूट डायवर्जन या सुरक्षा बलों की तैनाती के आंकड़े जारी नहीं किए गए हैं।</p>
    <p>काशीवासियों को सलाह दी जाती है कि वे यात्रा या कार्यक्रम में शामिल होने से पहले केवल जिला प्रशासन, पुलिस कमिश्नरेट और PIB/PMO की आधिकारिक घोषणाओं पर ही भरोसा करें।</p>

    <h2>8. अक्सर पूछे जाने वाले सवाल (FAQ)</h2>
    <h3>प्र. 1: क्या पीएम मोदी का 23 दिसंबर का वाराणसी दौरा आधिकारिक रूप से कन्फर्म हो चुका है?</h3>
    <p>उ: विभिन्न मीडिया रिपोर्ट्स में 23 दिसंबर 2026 को दौरा प्रस्तावित बताया गया है, लेकिन अभी PMO की ओर से अंतिम आधिकारिक शेड्यूल जारी होना बाकी है।</p>

    <h3>प्र. 2: क्या काशी रोपवे का उद्घाटन 23 दिसंबर को होगा?</h3>
    <p>उ: इस पर रिपोर्ट्स में अलग-अलग जानकारी है। टाइम्स ऑफ इंडिया की 7 दिसंबर की रिपोर्ट में इसे जनवरी में संभावित बताया गया है, इसलिए 23 दिसंबर को इसका लोकार्पण अभी कन्फर्म नहीं है।</p>

    <h3>प्र. 3: महिला सम्मेलन कहां प्रस्तावित है?</h3>
    <p>उ: यह सम्मेलन चौकाघाट स्थित संपूर्णानंद संस्कृत विश्वविद्यालय के मैदान में प्रस्तावित है।</p>

    <div style="margin-top: 2rem; padding: 1.25rem; border-radius: 0.75rem; background: var(--surface-container); font-size: 0.875rem;">
      <p style="margin: 0 0 0.5rem 0; font-weight: 700;">स्रोत एवं सत्यापन (Source Attribution):</p>
      <p style="margin: 0 0 0.5rem 0;">यह रिपोर्ट निम्नलिखित समाचार संस्थानों की प्रकाशित खबरों के तुलनात्मक विश्लेषण पर आधारित है (अंतिम अपडेट: 8 दिसंबर 2026):</p>
      <ul style="margin: 0; padding-left: 1.25rem; line-height: 1.7;">
        <li><a href="https://www.amarujala.com/uttar-pradesh/varanasi/pm-modi-will-visit-varanasi-on-december-23-he-will-address-women-at-sampurnanand-for-assembly-election-2027-2026-12-08" target="_blank" rel="noopener noreferrer">Amar Ujala (8 Dec 2026)</a></li>
        <li><a href="https://www.jagran.com/uttar-pradesh/varanasi-city-pm-modi-to-visit-varanasi-dec-23-after-nari-shakti-bill-pass-40461238.html" target="_blank" rel="noopener noreferrer">Dainik Jagran</a></li>
        <li><a href="https://timesofindia.indiatimes.com/city/varanasi/kashi-braces-for-bjps-project-launch-blitz-by-pm-modi-ahead-of-2027-polls/amp_articleshow/136534298.cms" target="_blank" rel="noopener noreferrer">The Times of India (7 Dec 2026)</a></li>
        <li><a href="https://www.tv9hindi.com/india/pm-modi-kashi-visit-23-december-ganjari-stadium-inauguration-ropeway-addresses-nari-shakti-3986530.html" target="_blank" rel="noopener noreferrer">TV9 Bharatvarsh</a></li>
        <li><a href="https://www.uniindia.com/north-india/event-up-pm-visit/269956" target="_blank" rel="noopener noreferrer">UNI India</a></li>
      </ul>
    </div>
    `,
  },
  {
    slug: 'iit-bhu-placement-2026-1006-job-offers-three-days',
    title: 'IIT-BHU में प्लेसमेंट का रिकॉर्ड, तीन दिनों में 1,000 से ज्यादा जॉब ऑफर',
    excerpt:
      'IIT-BHU Placement 2026-27 में तीसरे दिन तक 1,006 फुल-टाइम जॉब ऑफर दर्ज हुए। जानिए 307 PPO, 503 इंटर्नशिप ऑफर और औसत पैकेज की पूरी जानकारी।',
    category: 'Education',
    author: 'Banaras Bulletin Desk',
    date: 'December 5, 2026',
    readTime: 6,
    coverImage: '/images/iit-bhu-campus.jpg',
    tags: [
      'IIT BHU Placement 2026',
      'IIT BHU placement news',
      'IIT BHU job offers',
      'IIT BHU average package',
      'IIT BHU campus placement 2026',
      'Varanasi education news',
      'IIT BHU PPO',
      'IIT BHU internship offers',
      'Varanasi',
      'Education',
    ],
    content: `
    <div class="news-stat-box">
      <p style="margin: 0; font-weight: 700; font-size: 1.1rem; color: var(--primary);">मुख्य बिंदु (Key Highlights):</p>
      <ul style="margin: 0.75rem 0 0 0; padding-left: 1.25rem; line-height: 1.8;">
        <li><strong>कुल फुल-टाइम जॉब ऑफर:</strong> 1,006 (इसमें 307 प्री-प्लेसमेंट ऑफर यानी PPO शामिल हैं)</li>
        <li><strong>तीसरे दिन के ऑफर:</strong> 249 जॉब ऑफर (28 कंपनियों की भागीदारी)</li>
        <li><strong>औसत वार्षिक पैकेज:</strong> ₹27.60 लाख | <strong>मीडियन पैकेज:</strong> ₹22 लाख</li>
        <li><strong>पेड इंटर्नशिप ऑफर:</strong> प्री-फाइनल ईयर छात्रों के लिए 503 (फुल-टाइम ऑफर से अलग)</li>
        <li><strong>कुल कंपनी प्रोफाइल्स:</strong> 197 प्रोफाइल्स ने प्लेसमेंट ड्राइव में भाग लिया</li>
      </ul>
    </div>

    <h2>वाराणसी में IIT-BHU प्लेसमेंट 2026-27 की तेज शुरुआत</h2>
    <p><strong>वाराणसी, उत्तर प्रदेश:</strong> भारतीय प्रौद्योगिकी संस्थान (IIT-BHU) वाराणसी में शैक्षणिक सत्र 2026-27 के कैंपस प्लेसमेंट ने नया कीर्तिमान स्थापित किया है। द टाइम्स ऑफ इंडिया की 4 दिसंबर 2026 की रिपोर्ट के अनुसार, प्लेसमेंट ड्राइव के महज तीन दिनों के भीतर ही संस्थान ने <strong>1,006 फुल-टाइम जॉब ऑफर</strong> का आंकड़ा पार कर लिया है।</p>
    <p>यह उपलब्धि इसलिए भी खास है क्योंकि पिछले प्लेसमेंट सत्र में संस्थान ने 1,000 ऑफर का आंकड़ा पांचवें दिन छुआ था, जबकि इस बार तीसरे दिन ही यह लक्ष्य हासिल हो गया।</p>

    <figure>
      <img src="/images/iit-bhu-campus.jpg" alt="IIT (BHU) Varanasi campus – placement news 2026" title="IIT (BHU) Varanasi Campus" loading="lazy" />
      <figcaption>IIT (BHU) वाराणसी परिसर। (फोटो: Wikimedia Commons)</figcaption>
    </figure>

    <h2>तीसरे दिन का प्रदर्शन और प्रमुख कंपनियां</h2>
    <p>प्लेसमेंट के तीसरे दिन कुल <strong>28 कंपनियों</strong> ने भर्ती प्रक्रिया में हिस्सा लिया और <strong>249 नए जॉब ऑफर</strong> जारी किए। अब तक पूरे प्लेसमेंट अभियान में कुल <strong>197 कंपनी प्रोफाइल्स</strong> शामिल हो चुकी हैं।</p>
    <p>रिपोर्ट के अनुसार तीसरे दिन भर्ती करने वाली प्रमुख कंपनियों में <strong>Aspect Ratio, Nexus One, OneByZero, Shadowfax, Cognizant, Futures First, Kuku FM, Tiger Analytics, XL Analytics, PharmaACE, Hero MotoCorp, Reliance Industries Limited, Tata Motors, Axtria, L&amp;T Finance, ArcelorMittal, ICICI</strong> और <strong>upGrad</strong> शामिल रहीं।</p>

    <h2>307 PPO और 1,006 ऑफर का सही अंतर समझें</h2>
    <p>उपलब्ध आंकड़ों के अनुसार, कुल <strong>1,006 फुल-टाइम प्लेसमेंट ऑफर</strong> में <strong>307 प्री-प्लेसमेंट ऑफर (PPO)</strong> भी शामिल हैं। यहां यह स्पष्ट करना आवश्यक है कि 1,006 का आंकड़ा कुल प्राप्त <em>जॉब ऑफर्स</em> की संख्या को दर्शाता है, न कि 1,006 अलग-अलग छात्रों के चयन को।</p>
    <p>PPO वे ऑफर होते हैं जो छात्रों को उनकी पिछली इंटर्नशिप के दौरान उत्कृष्ट प्रदर्शन के आधार पर कंपनियों द्वारा फाइनल प्लेसमेंट से पहले ही दे दिए जाते हैं।</p>

    <h2>औसत और मीडियन सैलरी पैकेज</h2>
    <p>द टाइम्स ऑफ इंडिया की रिपोर्ट के मुताबिक, अब तक के प्लेसमेंट में <strong>औसत वार्षिक पैकेज ₹27.60 लाख</strong> और <strong>मीडियन वार्षिक पैकेज ₹22 लाख</strong> दर्ज किया गया है।</p>
    <p><em>नोट:</em> उपलब्ध रिपोर्ट में अब तक का सर्वोच्च पैकेज (Highest Package), ब्रांच-वार प्लेसमेंट आंकड़े, चयनित कुल छात्रों की अलग संख्या या कंपनी-वार सैलरी विवरण सार्वजनिक नहीं किया गया है।</p>

    <h2>प्री-फाइनल ईयर छात्रों के लिए 503 पेड इंटर्नशिप ऑफर</h2>
    <p>फुल-टाइम जॉब ऑफर्स के अलावा, प्री-फाइनल ईयर के छात्रों को अब तक <strong>503 पेड इंटर्नशिप ऑफर</strong> भी प्राप्त हुए हैं। ये 503 इंटर्नशिप ऑफर 1,006 फुल-टाइम प्लेसमेंट ऑफर्स से पूरी तरह अलग हैं और इन्हें कुल जॉब ऑफर्स में नहीं जोड़ा गया है।</p>

    <h2>पिछले सत्र से तुलना और निदेशक की प्रतिक्रिया</h2>
    <p>पिछले प्लेसमेंट सीजन की तुलना में इस वर्ष भर्ती की रफ्तार काफी तेज रही है। जहां पिछले सत्र में पांचवें दिन 1,000 ऑफर पूरे हुए थे, वहीं इस बार तीसरे दिन ही 1,006 ऑफर दर्ज कर लिए गए।</p>
    <p>संस्थान के निदेशक <strong>प्रो. अमित पात्रा</strong> ने इस प्रदर्शन पर संतोष व्यक्त करते हुए इसे छात्रों की मेहनत और उद्योग जगत के साथ संस्थान के मजबूत संबंधों का परिणाम बताया।</p>

    <h2>IIT-BHU प्लेसमेंट 2026-27: प्रमुख आंकड़े एक नजर में</h2>
    <div style="overflow-x: auto; margin: 1.5rem 0;">
      <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
        <thead>
          <tr style="background: var(--surface-container); text-align: left;">
            <th style="padding: 0.75rem; border: 1px solid var(--outline-variant);">विवरण</th>
            <th style="padding: 0.75rem; border: 1px solid var(--outline-variant);">आंकड़ा (4 दिसंबर 2026 तक)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">कुल फुल-टाइम जॉब ऑफर (PPO सहित)</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>1,006</strong></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">प्री-प्लेसमेंट ऑफर (PPO)</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>307</strong></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">तीसरे दिन के ऑफर</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>249</strong> (28 कंपनियों द्वारा)</td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">कुल शामिल कंपनी प्रोफाइल्स</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>197</strong></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">औसत वार्षिक पैकेज</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>₹27.60 लाख</strong></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">मीडियन वार्षिक पैकेज</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>₹22 लाख</strong></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);">पेड इंटर्नशिप ऑफर (प्री-फाइनल ईयर)</td>
            <td style="padding: 0.75rem; border: 1px solid var(--outline-variant);"><strong>503</strong> (अलग से)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>अक्सर पूछे जाने वाले सवाल (FAQ)</h2>
    <h3>प्र. 1: IIT-BHU प्लेसमेंट 2026-27 में तीसरे दिन तक कितने जॉब ऑफर मिले?</h3>
    <p>उ: तीसरे दिन तक कुल 1,006 फुल-टाइम जॉब ऑफर दर्ज किए गए, जिनमें 307 PPO शामिल हैं।</p>

    <h3>प्र. 2: क्या 503 इंटर्नशिप ऑफर 1,006 जॉब ऑफर में शामिल हैं?</h3>
    <p>उ: नहीं, प्री-फाइनल ईयर छात्रों को मिले 503 पेड इंटर्नशिप ऑफर 1,006 फुल-टाइम प्लेसमेंट ऑफर से अलग हैं।</p>

    <h3>प्र. 3: अब तक का औसत और मीडियन पैकेज कितना है?</h3>
    <p>उ: उपलब्ध रिपोर्ट के अनुसार औसत वार्षिक पैकेज ₹27.60 लाख और मीडियन वार्षिक पैकेज ₹22 लाख है।</p>

    <div style="margin-top: 2rem; padding: 1.25rem; border-radius: 0.75rem; background: var(--surface-container); font-size: 0.875rem;">
      <p style="margin: 0 0 0.5rem 0; font-weight: 700;">स्रोत एवं सत्यापन (Source Attribution):</p>
      <ul style="margin: 0; padding-left: 1.25rem; line-height: 1.7;">
        <li><a href="https://timesofindia.indiatimes.com/city/varanasi/iit-bhu-crosses-1000-placement-offers-in-record-three-days/articleshow/136454257.cms" target="_blank" rel="noopener noreferrer">The Times of India (4 Dec 2026): IIT-BHU crosses 1,000 placement offers in record three days</a></li>
        <li><a href="https://timesofindia.indiatimes.com/city/varanasi/iit-bhu-placements-450-job-offers-in-first-two-days/articleshow/136432637.cms" target="_blank" rel="noopener noreferrer">The Times of India: IIT-BHU placements 450 job offers in first two days</a></li>
        <li><a href="https://timesofindia.indiatimes.com/city/varanasi/iit-bhu-students-receive-495-job-offers-in-initial-phase-of-placement-season/articleshow/136388720.cms" target="_blank" rel="noopener noreferrer">The Times of India: IIT-BHU students receive 495 job offers in initial phase</a></li>
      </ul>
    </div>
    `,
  },
  {
    slug: 'kashi-dev-deepawali-grand-celebration-2026',
    title: 'देव दीपावली पर काशी में क्या होगा खास? 11 लाख दीपों से जगमगाएंगे गंगा घाट',
    excerpt:
      'काशी देव दीपावली 2026: 24 नवंबर को वाराणसी के 84 घाटों पर 11 लाख दीपों का महाकुंभ। 500 कर्मचारियों की तैनाती, 34 सेक्टरों में दीप वितरण, लेजर शो, और भव्य गंगा आरती की पूरी जानकारी।',
    category: 'धर्म एवं संस्कृति',
    author: 'विशेष संवाददाता, वाराणसी ब्यूरो',
    date: 'November 21, 2026',
    readTime: 9,
    coverImage: '/images/kashi-dev-deepawali-diyas.jpg',
    tags: [
      'काशी देव दीपावली 2026',
      'वाराणसी देव दीपावली',
      '11 लाख दीप',
      'देव दीपावली की तैयारी',
      'गंगा घाट देव दीपावली',
      'काशी देव दीपावली कब है',
    ],
    content: `
    <div class="news-stat-box">
      <p style="margin: 0; font-weight: 700; font-size: 1.15rem; color: var(--primary);">देव दीपावली पर काशी में इस बार क्या होगा खास? (मुख्य बिंदु):</p>
      <ul style="margin: 0.75rem 0 0 0; padding-left: 1.25rem; line-height: 1.8;">
        <li><strong>11 लाख से अधिक दीयों का प्रज्वलन:</strong> 84 ऐतिहासिक पक्के घाटों, गंगा पार रेती और 100 से अधिक नगर कुंडों पर दीपदान।</li>
        <li><strong>500 विशेष कर्मचारी:</strong> पंचायती राज विभाग और नगर निगम के 500 कर्मियों को दीप वितरण, तेल आपूर्ति और घाट प्रबंधन की कमान।</li>
        <li><strong>34-सेक्टर वितरण प्रणाली:</strong> मुख्य सड़कों पर जाम से बचने के लिए गंगा में बजड़ों और नौकाओं द्वारा सेक्टरवार तेल-दीयों की आपूर्ति।</li>
        <li><strong>गंगा महोत्सव व सांस्कृतिक संगम:</strong> नमो घाट व चेत सिंह घाट पर 3D लेजर प्रोजेक्शन, भव्य ड्रोन शो और दशाश्वमेध पर 21 अर्चकों द्वारा महाआरती।</li>
        <li><strong>त्रिस्तरीय जल व थल सुरक्षा:</strong> नमो घाट से अस्सी तक टू-वे बोट लेन, एनडीआरएफ की 12 रेस्क्यू टीमें और एंटी-ड्रोन सर्विलांस।</li>
      </ul>
    </div>

    <h2>1. प्रस्तावना: काशी में देव दीपावली की पावन पृष्ठभूमि</h2>
    <p>धार्मिक और आध्यात्मिक राजधानी काशी (वाराणसी) में विश्वप्रसिद्ध <strong>काशी देव दीपावली 2026</strong> को लेकर व्यापक तैयारियां प्रशासनिक और सामाजिक स्तर पर पूरी गति से संचालित हैं। सनातन पौराणिक मान्यताओं के अनुसार, कार्तिक पूर्णिमा की पावन तिथि पर भगवान शिव ने त्रिपुरासुर नामक महादैत्य का वध कर देवताओं को भयमुक्त किया था। इसी विजय की प्रसन्नता में 33 कोटि देवी-देवता स्वर्गलोक से उतरकर मोक्षदायिनी काशी के गंगा तट पर दीपदान और महाविजयोत्सव मनाते हैं।</p>
    <p>यही कारण है कि कार्तिक मास की पूर्णिमा को भगवान विश्वनाथ की नगरी में मनाया जाने वाला यह महापर्व 'देव दीपावली' कहलाता है। इस दिन काशी का अर्धचंद्राकार गंगा तट लाखों दीपों की स्वर्णिम आभा से जगमगा उठता है और ऐसा प्रतीत होता है मानो संपूर्ण तारामंडल ही आकाश से उतरकर मां गंगा के पावन आंचल में समा गया हो।</p>

    <figure>
      <img src="/images/kashi-diyas-arranged.jpg" alt="काशी देव दीपावली 2026 के अवसर पर गंगा घाटों की सीढ़ियों पर सजाए गए लाखों मिट्टी के पारंपरिक दीये" loading="lazy" />
      <figcaption>फोटो: काशी के गंगा घाटों पर देव दीपावली 2026 की पूर्व संध्या पर कतारबद्ध किए जा रहे मिट्टी के पारंपरिक दीये।</figcaption>
    </figure>

    <h2>2. काशी देव दीपावली 2026 की तिथि एवं शुभ मुहूर्त</h2>
    <p>पंचांग गणना और काशी विद्वत परिषद के अनुसार, इस वर्ष कार्तिक पूर्णिमा की पावन तिथि <strong>24 नवंबर 2026</strong> को हर्षोल्लास और वैदिक विधि-विधान के साथ मनाई जा रही है।</p>
    <p>प्रशासनिक योजना के अनुसार, 24 नवंबर की संध्या को सूर्यास्त होते ही (लगभग शाम 5:15 बजे) एक साथ सभी घाटों पर शंखनाद और डमरू वादन के साथ दीप प्रज्वलन की शुरुआत होगी। इसके बाद शाम 6:00 बजे से दशाश्वमेध घाट, अस्सी घाट और नमो घाट पर विशेष महाआरती एवं सांस्कृतिक कार्यक्रम प्रारंभ होंगे।</p>

    <h2>3. 11 लाख दीपों का महाकुंभ: गंगा घाटों पर भव्य आयोजन</h2>
    <p>इस वर्ष पर्यटन विभाग और जिला प्रशासन ने जनसहयोग के साथ <strong>11 लाख से अधिक मिट्टी के पारंपरिक दीये</strong> जलाने का पुख्ता लक्ष्य तय किया है:</p>
    <ul>
      <li><strong>84 पक्के ऐतिहासिक घाट:</strong> राजघाट से लेकर रविदास घाट तक सभी 84 पक्के घाटों पर लगभग 8 लाख दीये प्रज्वलित किए जाएंगे।</li>
      <li><strong>गंगा पार रेतीला तट:</strong> गंगा नदी के उस पार रेती क्षेत्र में लगभग 2 लाख दीयों की विशेष श्रृंखला बनाई जाएगी, जो नौका विहार करने वाले श्रद्धालुओं को अद्भुत विहंगम दृश्य प्रस्तुत करेगी।</li>
      <li><strong>प्राचीन कुंड एवं सरोवर:</strong> नगर के 100 से अधिक ऐतिहासिक कुंडों (जैसे पुष्कर तालाब, शंकुलधारा, दुर्गाकुंड, मंदाकिनी, पिशाचमोचन) पर 1 लाख से अधिक दीप जलाए जाएंगे।</li>
    </ul>
    <p>पर्यावरण और स्थानीय आत्मनिर्भरता को बढ़ावा देने के लिए सभी दीये काशी और आसपास के ग्रामीण कुम्हारों से खरीदे गए हैं तथा शुद्ध सरसों और तिल के तेल का उपयोग सुनिश्चित किया गया है।</p>

    <figure>
      <img src="/images/kashi-diyas-night-lamps.jpg" alt="वाराणसी देव दीपावली की रात गंगा तट पर जलती दीपमालाएं" loading="lazy" />
      <figcaption>फोटो: वाराणसी देव दीपावली के अवसर पर जगमगाती स्वर्णिम दीपमालाएं।</figcaption>
    </figure>

    <h2>4. 500 कर्मचारियों की कमान और नोडल जिम्मेदारियां</h2>
    <p>इतने विशाल स्तर पर दीपोत्सव के निष्पादन हेतु जिला प्रशासन ने पंचायती राज विभाग, नगर निगम और नागरिक सुरक्षा संगठन के <strong>500 विशेष कर्मचारियों और अधिकारियों</strong> की तैनाती की है।</p>
    <p>प्रत्येक सेक्टर में नोडल अधिकारी नियुक्त किए गए हैं जिनकी जिम्मेदारी दीयों की गिनती, तेल-बाती का समयबद्ध वितरण, घाटों की पूर्व-सफाई और दीप प्रज्वलन के दौरान स्वयंसेवकों का मार्गदर्शन करना है। इसके साथ ही 1500 से अधिक एनसीसी कैडेट्स, स्काउट गाइड्स और स्वयंसेवी संस्थाओं के कार्यकर्ता कर्मचारियों के सहयोग में तैनात रहेंगे।</p>

    <h2>5. 34-सेक्टर वितरण प्रणाली: नौकाओं से दीप व तेल आपूर्ति</h2>
    <p>शहर के मुख्य मार्गों पर पर्यटकों की भारी भीड़ के मद्देनजर सड़क यातायात को बाधित होने से बचाने के लिए प्रशासन ने नवाचारी 'वॉटरवे लॉजिस्टिक्स प्लान' तैयार किया है। इसके तहत संपूर्ण घाट विस्तार को <strong>34 सेक्टरों</strong> में बांटा गया है:</p>
    <p>राजघाट और रामनगर डिपो से बड़े बजड़ों (कार्गो बोट्स) पर तेल के पीपे, दीये और बत्तियों के पैकेट लोड किए जाएंगे। ये बजड़े जलमार्ग से सीधे 34 सेक्टरों के घाटों पर पहुंचेंगे, जहां सेक्टर प्रभारी सामग्री प्राप्त कर तुरंत सीढ़ियों पर कतारबद्ध कराएंगे। इससे शहर के आंतरिक मार्गों पर रत्ती भर भी माल ढुलाई का दबाव नहीं बनेगा।</p>

    <figure>
      <img src="/images/kashi-varanasi-aarti-ghats.jpg" alt="दशाश्वमेध घाट पर देव दीपावली के अवसर पर भव्य महाआरती और जनसैलाब" loading="lazy" />
      <figcaption>फोटो: दशाश्वमेध घाट पर आयोजित भव्य महाआरती और गंगा तट पर उमड़ा श्रद्धालुओं का जनसमूह।</figcaption>
    </figure>

    <h2>6. जल व थल यातायात प्रबंधन (Transportation Arrangements)</h2>
    <p>लाखों देशी-विदेशी पर्यटकों की सुगम आवाजाही हेतु वाराणसी पुलिस कमिश्नरेट और यातायात पुलिस ने त्रिस्तरीय व्यवस्था लागू की है:</p>
    <ul>
      <li><strong>टू-वे बोट ट्रैफिक सिस्टम:</strong> नमो घाट से अस्सी घाट तक नौकाओं के टकराव को रोकने हेतु गंगा जल में फ्लोटिंग बायो-बॉयज लगाकर अलग-अलग अप-स्ट्रीम और डाउन-स्ट्रीम लेन बनाई गई हैं।</li>
      <li><strong>नाविक सुरक्षा नियम:</strong> प्रत्येक नाव पर लाइफ-जैकेट अनिवार्य है, ओवरलोडिंग पर पूर्ण प्रतिबंध है और नाविकों के लिए अल्कोहल परीक्षण अनिवार्य किया गया है।</li>
      <li><strong>नो-व्हीकल जोन:</strong> गोदौलिया, मैदागिन, सोनारपुरा और भदैनी से घाटों की ओर जाने वाले सभी संपर्क मार्गों को 24 नवंबर दोपहर 12 बजे से पैदल पथ (नो-व्हीकल जोन) घोषित किया गया है।</li>
      <li><strong>पार्किंग व शटल बसें:</strong> शहर के बाहरी प्रवेश द्वारों पर 15 अस्थायी उपग्रह पार्किंग स्थल बनाए गए हैं, जहां से इलेक्ट्रिक शटल बसें श्रद्धालुओं को निकटतम ड्रॉपिंग पॉइंट तक पहुंचाएंगी।</li>
    </ul>

    <h2>7. चार दिवसीय गंगा महोत्सव (Ganga Mahotsav 2026)</h2>
    <p>देव दीपावली के उपलक्ष्य में उत्तर प्रदेश पर्यटन एवं संस्कृति विभाग द्वारा 20 से 23 नवंबर तक नमो घाट और राजघाट पर प्रतिष्ठित <strong>गंगा महोत्सव</strong> का आयोजन किया जा रहा है। इसमें देश के शीर्षस्थ शास्त्रीय संगीत साधक, लोक गायक और नृत्यांगनाएं गंगा की गोद में अपनी कला का अर्पण कर रहे हैं। महोत्सव में बनारस घराने के पारंपरिक वाद्यवृंद और शास्त्रीय गायन की प्रस्तुतियां मुख्य आकर्षण का केंद्र बनी हुई हैं।</p>

    <h2>8. अन्य आधिकारिक तैयारियां: 3D लेजर शो, ड्रोन शो और सुरक्षा घेरा</h2>
    <p>इस वर्ष देव दीपावली में आधुनिक तकनीक और सनातन संस्कृति का अभूतपूर्व संगम देखने को मिलेगा:</p>
    <ul>
      <li><strong>चेत सिंह घाट पर 3D लेजर प्रोजेक्शन मैपिंग:</strong> 18वीं सदी के ऐतिहासिक चेत सिंह किले पर 25 मिनट का 3D लेजर शो प्रदर्शित होगा, जिसमें भगवान शिव के काशी आगमन और गंगा अवतरण की अमर कथा दिखाई जाएगी।</li>
      <li><strong>दशाश्वमेध पर शौर्य सम्मान महाआरती:</strong> गंगोत्री सेवा समिति द्वारा 21 अर्चकों और 42 देव कन्याओं के माध्यम से राष्ट्र की रक्षा में बलिदान देने वाले अमर जवानों को समर्पित विशेष महाआरती होगी।</li>
      <li><strong>आकाश में ड्रोन शो:</strong> दशाश्वमेध और अस्सी घाट के मध्य 500 से अधिक सुसज्जित ड्रोन्स द्वारा आकाश में त्रिशूल, डमरू, नटराज और ॐ की मनोहारी त्रिविमीय आकृतियां बनाई जाएंगी।</li>
      <li><strong>सुरक्षा एवं निगरानी:</strong> एनडीआरएफ की 12 फ्लोटिंग एम्बुलेंस टीमें, जल पुलिस के प्रशिक्षित गोताखोर, घाटों पर 30 वॉच टावर और एआई-संचालित फेस रिकग्निशन सीसीटीवी कैमरे 24 घंटे सतर्क रहेंगे।</li>
    </ul>

    <figure>
      <img src="/images/kashi-dev-deepawali-night-diyas.jpg" alt="देव दीपावली 2026 की रात दीपों की रोशनी से नहाए काशी के ऐतिहासिक घाट" loading="lazy" />
      <figcaption>फोटो: देव दीपावली की रात गंगा के जल में लाखों दीपों का स्वर्णिम प्रतिबिंब।</figcaption>
    </figure>

    <h2>9. अक्सर पूछे जाने वाले सवाल (Frequently Asked Questions)</h2>
    <div class="faq-section" style="margin-top: 1rem;">
      <h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 1.25rem;">प्र. 1: काशी देव दीपावली 2026 की सही तारीख क्या है?</h3>
      <p>उ: काशी देव दीपावली का महापर्व इस वर्ष कार्तिक पूर्णिमा के दिन <strong>24 नवंबर 2026</strong> को मनाया जा रहा है।</p>

      <h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 1.25rem;">प्र. 2: गंगा घाटों पर कितने दीये जलाए जाएंगे?</h3>
      <p>उ: इस वर्ष कुल <strong>11 लाख से अधिक मिट्टी के पारंपरिक दीये</strong> 84 पक्के घाटों, सामने रेती और नगर के 100 से अधिक कुंडों पर प्रज्वलित किए जाएंगे।</p>

      <h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 1.25rem;">प्र. 3: 3D लेजर प्रोजेक्शन शो किस घाट पर होगा?</h3>
      <p>उ: ऐतिहासिक <strong>चेत सिंह घाट</strong> पर 3D लेजर प्रोजेक्शन मैपिंग शो शाम को 6:30 बजे से निरंतर अंतराल पर आयोजित किया जाएगा।</p>

      <h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 1.25rem;">प्र. 4: देव दीपावली देखने का सबसे उत्तम साधन क्या है?</h3>
      <p>उ: गंगा नदी में पूर्व-पंजीकृत नौका या बजड़े से 84 घाटों की एकसमान दीपमाला को देखना सबसे अलौकिक अनुभव माना जाता है। इसके अलावा अस्सी या दशाश्वमेध घाट पर भी पैदल दर्शन सुलभ हैं।</p>
    </div>

    <h2>10. निष्कर्ष: प्रकाश के महासागर में विलीन होती काशी</h2>
    <p>काशी देव दीपावली 2026 केवल दीपों का एक दृश्य पर्व नहीं, बल्कि भारत की आध्यात्मिक चेतना, लोक-आस्था और सामूहिक श्रम का महापर्व है। प्रशासनिक स्तर पर 500 कर्मचारियों की तैनाती, 34 सेक्टरों में सुविचारित वितरण और नागरिकों का उत्साह मिलकर इस आयोजन को अविस्मरणीय बना रहे हैं। यदि आप 24 नवंबर को काशी में उपस्थित हैं, तो मां गंगा के पावन तट पर प्रज्वलित होने वाला प्रत्येक दीप आपके जीवन में शांति, पवित्रता और आध्यात्मिक ऊर्जा का संचार करेगा।</p>
    `,
  },
  {
    slug: 'ransomware-evolution-2026',
    title: 'Ransomware Evolution: The Shift to Encrypted Payloads',
    excerpt:
      'Examining how threat actors are deploying advanced encryption techniques to evade detection and maximize damage.',
    category: 'Threats',
    author: 'Infocus-IT Team',
    date: 'April 15, 2026',
    readTime: 12,
    coverImage: '/images/ransomware-cover.jpg',
    content: `
    <h2>The New Era of Ransomware</h2>
    <p>Ransomware has evolved significantly over the past year. What started as simple file-locking malware has transformed into a sophisticated ecosystem of threat actors employing advanced techniques.</p>
    <h3>Encryption Advancements</h3>
    <p>Modern ransomware variants now utilize military-grade encryption algorithms that are computationally intensive for defenders to crack.</p>
    <h3>Double Extortion Tactics</h3>
    <p>Attackers no longer rely solely on file encryption. They now exfiltrate sensitive data before encryption, threatening to expose it publicly if ransom isn't paid.</p>
    `,
  },
  {
    slug: 'zero-day-exploits-explained',
    title: 'Zero-Day Exploits: Understanding the Critical Threat',
    excerpt:
      'A comprehensive analysis of zero-day vulnerabilities and why they remain the most dangerous type of security flaw.',
    category: 'Security Research',
    author: 'Infocus-IT Team',
    date: 'April 10, 2026',
    readTime: 15,
    coverImage: '/images/zero-day-cover.jpg',
    content: `
    <h2>What Are Zero-Day Exploits?</h2>
    <p>A zero-day vulnerability is a software flaw that is unknown to the vendor and the public.</p>
    <h3>Why Zero-Days Are Dangerous</h3>
    <p>Zero-day exploits are particularly dangerous because no patch exists, leaving organizations completely vulnerable.</p>
    `,
  },
  {
    slug: 'phishing-human-factor',
    title: 'Phishing Attacks: Why Technology Alone Cannot Stop Social Engineering',
    excerpt:
      'Exploring why phishing remains the leading attack vector despite advanced security tools.',
    category: 'How-To',
    author: 'Infocus-IT Team',
    date: 'April 5, 2026',
    readTime: 10,
    coverImage: '/images/phishing-cover.jpg',
    content: `
    <h2>The Persistence of Phishing</h2>
    <p>Despite decades of awareness campaigns and technical defenses, phishing remains the primary entry point for security breaches.</p>
    `,
  },
  {
    slug: 'api-security-vulnerabilities',
    title: 'API Security: Protecting Your Microservices Architecture',
    excerpt:
      'Best practices for securing APIs in modern microservices environments.',
    category: 'How-To',
    author: 'Infocus-IT Team',
    date: 'March 30, 2026',
    readTime: 14,
    coverImage: '/images/api-security-cover.jpg',
    content: `
    <h2>The API Security Crisis</h2>
    <p>As organizations transition to microservices and API-first architectures, API security has become a critical concern.</p>
    `,
  },
  {
    slug: 'supply-chain-attacks',
    title: 'Supply Chain Security: Protecting Against Third-Party Risks',
    excerpt:
      'Understanding supply chain attack vectors and implementing defense strategies across your entire software ecosystem.',
    category: 'Threats',
    author: 'Infocus-IT Team',
    date: 'March 25, 2026',
    readTime: 13,
    coverImage: '/images/supply-chain-cover.jpg',
    content: `
    <h2>The Supply Chain Attack Landscape</h2>
    <p>Supply chain attacks represent one of the most sophisticated and damaging threat vectors in modern cybersecurity.</p>
    `,
  },
  {
    slug: 'quantum-computing-cryptography',
    title: 'Post-Quantum Cryptography: Preparing for the Quantum Threat',
    excerpt:
      'How quantum computing will break current encryption and what organizations need to do to prepare.',
    category: 'Security Research',
    author: 'Infocus-IT Team',
    date: 'March 18, 2026',
    readTime: 16,
    coverImage: '/images/quantum-cover.jpg',
    content: `
    <h2>The Quantum Threat Timeline</h2>
    <p>While cryptographically relevant quantum computers are likely still years away, the threat is real and organizations must begin preparing now.</p>
    `,
  },
];

async function getSupabase() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = await cookies();
  return createClient(cookieStore);
}

let cachedPosts: BlogPost[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 60_000;

function parsePostTimestamp(dateStr: string | undefined): number {
  if (!dateStr) return 0;
  const ts = Date.parse(dateStr);
  return Number.isNaN(ts) ? 0 : ts;
}

function sortPostsDescending(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort(
    (a, b) => parsePostTimestamp(b.date) - parsePostTimestamp(a.date),
  );
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const now = Date.now();
  if (cachedPosts && now - cacheTimestamp < CACHE_TTL_MS) {
    return cachedPosts;
  }

  const supabase = await getSupabase();
  if (!supabase) {
    cachedPosts = sortPostsDescending(staticBlogPosts);
    cacheTimestamp = now;
    return cachedPosts;
  }
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false });
  if (error || !data || data.length === 0) {
    if (error) {
      console.error('[blog-data] Supabase read failed, using static fallback:', error.message);
    }
    cachedPosts = sortPostsDescending(staticBlogPosts);
    cacheTimestamp = now;
    return cachedPosts;
  }
  cachedPosts = sortPostsDescending((data as PostRow[]).map(rowToPost));
  cacheTimestamp = now;
  return cachedPosts;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  const all = await getAllPosts();
  return all.find((p) => p.slug === slug);
}

export async function getFeaturedPost(): Promise<BlogPost> {
  const all = await getAllPosts();
  return all[0];
}
