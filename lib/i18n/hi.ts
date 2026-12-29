/**
 * The whole site in Hindi. The key is the English text, so changing an English
 * sentence without its Hindi fails tests/hindi.test.ts. {0} and {1} are filled in.
 * Papers and offices keep the words people hear at the counter: PAN, PF, nominee, claim.
 */
export const hi: Record<string, string> = {
  // Every page
  "Kadi: when names don’t match, start here": "कड़ी: कागज़ों में नाम न मिले, तो यहाँ से शुरू करें",
  "Compare a family member’s papers, see which name differences can hold up a claim, and what to correct first.":
    "परिवार के सदस्य के कागज़ मिलाएँ, देखें कि नाम का कौन सा फ़र्क़ क्लेम रोक सकता है, और पहले क्या ठीक कराना है।",
  "Skip to the main part": "सीधे मुख्य हिस्से पर जाएँ",
  "Main menu": "मुख्य मेन्यू",
  Example: "उदाहरण",
  "Your papers": "आपके कागज़",
  Privacy: "गोपनीयता",
  "Kadi gives guidance, not legal advice. Steps vary by state and institution.":
    "कड़ी जानकारी देती है, कानूनी सलाह नहीं। हर राज्य और दफ़्तर का तरीका अलग हो सकता है।",
  "Privacy and security": "गोपनीयता और सुरक्षा",
  "Source code": "सोर्स कोड",
  "Made by Tashvi Adhlakha and Bhavesh Lakhmani for CodeSolstice 2026.":
    "CodeSolstice 2026 के लिए Tashvi Adhlakha और Bhavesh Lakhmani ने बनाया।",
  "Something went wrong on this page.": "इस पेज पर कुछ गड़बड़ हो गई।",
  "It is not your fault. Your details were not sent anywhere. You may need to add them again.":
    "इसमें आपकी कोई गलती नहीं है। आपकी जानकारी कहीं नहीं भेजी गई। हो सकता है आपको वह फिर से भरनी पड़े।",
  "Try again": "फिर कोशिश करें",
  "Page not found": "पेज नहीं मिला",
  "This page is not here.": "यह पेज यहाँ नहीं है।",
  "The link may be old or mistyped. Kadi never saves your papers, so none of them are at risk.":
    "हो सकता है लिंक पुराना हो या गलत लिखा गया हो। कड़ी आपके कागज़ कभी सेव नहीं करती, इसलिए उन्हें कोई खतरा नहीं है।",
  "Go to the start": "शुरुआत पर जाएँ",

  // The story
  "His name on four papers": "चार कागज़ों पर उनका नाम",
  "There was a man whose *naam* was written four ways.": "एक आदमी था, जिसका नाम चार तरह से लिखा था।",
  "After someone dies, one wrong letter can hold up the family’s bank or PF claim. Kadi shows what to fix first, where to go and what to take.":
    "किसी के गुज़र जाने के बाद, एक गलत अक्षर भी परिवार का बैंक या PF का क्लेम रोक सकता है। कड़ी बताती है कि पहले क्या ठीक कराना है, कहाँ जाना है और क्या साथ ले जाना है।",
  "Use our own papers": "अपने कागज़ जाँचें",
  "See an example family": "एक उदाहरण देखें",
  "On 4 October, he died.": "4 अक्टूबर को वे चल बसे।",
  "His *chai* was still warm.": "उनकी चाय अभी गरम थी।",
  "Rajesh Kumar Rao and his family are made up. What happens next is not rare.":
    "राजेश कुमार राव और उनका परिवार काल्पनिक है। पर आगे जो होता है, वह कई घरों में होता है।",
  "She took his *kaagaz* from *daftar* to *daftar*.": "वह उनके कागज़ लेकर दफ़्तर-दफ़्तर गई।",
  "Each one wanted to see the same name. No two of his papers had it.":
    "हर दफ़्तर को एक जैसा नाम चाहिए था। उनके किन्हीं दो कागज़ों पर नाम एक जैसा नहीं था।",
  "“This one says Rajash. *Rajesh nahi.*”": "“इसमें तो राजाश लिखा है, राजेश नहीं।”",
  "She had the right man. She had the wrong letter. The claim can stop here.":
    "आदमी सही था। बस एक अक्षर गलत था। क्लेम यहीं रुक सकता है।",
  "That *raat*, she looked under the *naam*.": "उस रात, उसने नाम के नीचे देखा।",
  "Other details on the same papers still matched.": "उन्हीं कागज़ों की बाकी जानकारी अब भी मिल रही थी।",
  "In Hindi, one line along the top joins separate letters into a word. Kadi looks for the line that joins separate papers into one person.":
    "हिन्दी में ऊपर की एक रेखा अलग-अलग अक्षरों को जोड़कर शब्द बनाती है। कड़ी वह रेखा ढूँढती है जो अलग-अलग कागज़ों को एक ही इंसान से जोड़ दे।",
  "Then, one *daftar* at a time.": "फिर, एक-एक करके हर दफ़्तर।",
  "Walk through the Rao family’s papers": "राव परिवार के कागज़ देखें",
  "Some *sawaal* before you start": "शुरू करने से पहले कुछ सवाल",
  "Which papers do I need?": "मुझे कौन से कागज़ चाहिए?",
  "A PAN card, bank passbook, PF record and death certificate. Use the ones you have. It is fine if some are missing.":
    "PAN कार्ड, बैंक पासबुक, PF रिकॉर्ड और मृत्यु प्रमाण पत्र। जो आपके पास हैं, उन्हीं से शुरू करें। कुछ न हों तो भी चलेगा।",
  "Which claims does it cover?": "यह किन क्लेम में मदद करती है?",
  "Bank deposits and employees’ provident fund (PF). Its death certificate steps are for Karnataka only.":
    "बैंक में जमा पैसे और कर्मचारी भविष्य निधि (PF) के क्लेम में। मृत्यु प्रमाण पत्र के कदम केवल कर्नाटक के लिए हैं।",
  "Is my Aadhaar number safe?": "क्या मेरा आधार नंबर सुरक्षित है?",
  "Your photos stay on your phone or computer, and you can black the number out before Kadi reads them. Kadi never asks for an OTP, a password or money.":
    "आपकी फ़ोटो आपके फ़ोन या कंप्यूटर पर ही रहती है, और कड़ी के पढ़ने से पहले आप नंबर को काला करके छिपा सकते हैं। कड़ी कभी OTP, पासवर्ड या पैसे नहीं माँगती।",
  "Will my claim be approved?": "क्या मेरा क्लेम मंज़ूर हो जाएगा?",
  "We cannot promise that. We point out likely problems, and steps vary by state and institution. If there is a dispute, speak to a lawyer. This is guidance, not legal advice.":
    "हम इसका वादा नहीं कर सकते। हम बताते हैं कि कहाँ दिक्कत आ सकती है, और हर राज्य और दफ़्तर का तरीका अलग हो सकता है। कोई विवाद हो तो वकील से बात करें। यह जानकारी है, कानूनी सलाह नहीं।",
  "He was *ek hi insaan*. Let’s help you show it.": "वे एक ही इंसान थे। यह दिखाने में हम आपकी मदद करेंगे।",
  "Start with the papers you have": "जो कागज़ हैं, उनसे शुरू करें",

  // Privacy
  "Your papers stay on your own phone or computer. What Kadi does, and what it cannot protect you from.":
    "आपके कागज़ आपके ही फ़ोन या कंप्यूटर पर रहते हैं। कड़ी क्या करती है, और किससे आपको नहीं बचा सकती।",
  "Your *kaagaz* stay with you.": "आपके कागज़ आपके पास ही रहते हैं।",
  "Kadi reads your photos, compares the names and makes the draft affidavit on your own phone or computer. No photo, name or number is sent to us or to anyone else.":
    "कड़ी आपके ही फ़ोन या कंप्यूटर पर फ़ोटो पढ़ती है, नाम मिलाती है और हलफ़नामे का मसौदा बनाती है। कोई फ़ोटो, नाम या नंबर हमें या किसी और को नहीं भेजा जाता।",
  "What we do not have": "हमारे पास क्या नहीं है",
  "No account, login or database. We could not look up your papers if we tried.":
    "कोई खाता, लॉगिन या डेटाबेस नहीं। हम चाहें तो भी आपके कागज़ नहीं देख सकते।",
  "No adverts, trackers or cookies.": "कोई विज्ञापन, ट्रैकर या कुकी नहीं।",
  "No AI service. A free text reader runs inside your browser.":
    "कोई AI सेवा नहीं। अक्षर पढ़ने वाला एक मुफ़्त प्रोग्राम आपके ब्राउज़र के अंदर ही चलता है।",
  "What does happen": "क्या होता है",
  "Vercel hosts this website. Like any host, it can see your internet address and which page you opened, but not your papers.":
    "यह वेबसाइट Vercel पर चलती है। हर होस्ट की तरह वह आपका इंटरनेट पता और खोला गया पेज देख सकता है, पर आपके कागज़ नहीं।",
  "Your browser keeps a copy of the text reader so it starts faster next time. It holds English letter shapes, not your papers.":
    "अक्षर पढ़ने वाले प्रोग्राम की एक कॉपी आपके ब्राउज़र में रहती है, ताकि अगली बार जल्दी शुरू हो। उसमें अंग्रेज़ी अक्षरों की बनावट है, आपके कागज़ नहीं।",
  "Your photos and details are gone from this page when you close or reload it.":
    "पेज बंद करते ही या दोबारा खोलते ही आपकी फ़ोटो और जानकारी यहाँ से मिट जाती है।",
  "If you download the draft affidavit, that file is yours to look after. It has names in it.":
    "हलफ़नामे का मसौदा डाउनलोड करें तो उस फ़ाइल को सँभालकर रखें। उसमें नाम लिखे होते हैं।",
  "How the site is protected": "वेबसाइट कैसे सुरक्षित है",
  "The connection is encrypted.": "कनेक्शन एन्क्रिप्टेड है, यानी बीच में कोई पढ़ नहीं सकता।",
  "The page can only talk to this website, so a bad script could not send your papers elsewhere.":
    "यह पेज केवल इसी वेबसाइट से जुड़ सकता है, इसलिए कोई गलत प्रोग्राम आपके कागज़ कहीं और नहीं भेज सकता।",
  "Other websites cannot show Kadi inside their own page to trick you.":
    "कोई दूसरी वेबसाइट आपको धोखा देने के लिए कड़ी को अपने पेज के अंदर नहीं दिखा सकती।",
  "Account and PAN numbers are masked on the result, and you can black out an Aadhaar number first.":
    "नतीजे में खाता और PAN नंबर पूरे नहीं दिखते, और आप पहले ही आधार नंबर को काला करके छिपा सकते हैं।",
  "What we cannot protect": "हम किससे नहीं बचा सकते",
  "On a shared or cyber cafe computer, delete the photos and the affidavit when you finish, and close the browser. We cannot protect a phone or computer that already has a virus.":
    "साइबर कैफ़े या किसी और के कंप्यूटर पर काम पूरा होने के बाद फ़ोटो और हलफ़नामा मिटा दें और ब्राउज़र बंद कर दें। जिस फ़ोन या कंप्यूटर में पहले से वायरस है, उसे हम नहीं बचा सकते।",
  "Stay safe from fraud": "धोखे से बचें",
  "Kadi never calls you, and never asks for an Aadhaar number, an OTP, a password or money. If someone does so in our name, do not reply.":
    "कड़ी आपको कभी फ़ोन नहीं करती, और कभी आधार नंबर, OTP, पासवर्ड या पैसे नहीं माँगती। कोई हमारे नाम से माँगे, तो जवाब न दें।",
  "Found a problem?": "कोई गड़बड़ी मिली?",
  "Tell us on GitHub.": "हमें GitHub पर बताएँ।",
  "The page is public, so never include a real name, number or photo.":
    "वह पेज सबको दिखता है, इसलिए वहाँ असली नाम, नंबर या फ़ोटो कभी न डालें।",

  // Example
  "The Rao family’s papers": "राव परिवार के कागज़",
  "Walk through a made-up family’s papers: what differs, what still links them, and what to fix first.":
    "एक काल्पनिक परिवार के कागज़ देखें: क्या अलग है, क्या उन्हें जोड़ता है, और पहले क्या ठीक कराना है।",
  "This is an example. The Rao family and their papers are fictional.":
    "यह एक उदाहरण है। राव परिवार और उनके कागज़ काल्पनिक हैं।",

  // Papers
  "PAN card": "PAN कार्ड",
  "Bank passbook": "बैंक पासबुक",
  "bank passbook": "बैंक पासबुक",
  "PF record": "PF रिकॉर्ड",
  "Death certificate": "मृत्यु प्रमाण पत्र",
  "death certificate": "मृत्यु प्रमाण पत्र",
  Account: "खाता",
  PAN: "PAN",
  Father: "पिता",
  Nominee: "नॉमिनी",
  "account number": "खाता नंबर",
  "father's name": "पिता का नाम",
  "Not added": "नहीं जोड़ा गया",
  "Not on this paper": "इस कागज़ पर नहीं है",
  "Name not readable": "नाम पढ़ा नहीं जा सका",

  // Adding papers
  "Use your own papers": "अपने कागज़ जाँचें",
  "Use your own *kaagaz*": "अपने कागज़ जाँचें",
  "Add photos or type the details. They are read on your own phone or computer, and never sent to us.":
    "फ़ोटो जोड़ें या जानकारी खुद लिखें। सब कुछ आपके ही फ़ोन या कंप्यूटर पर पढ़ा जाता है, हमें कभी नहीं भेजा जाता।",
  "Before you add photos, please read this.": "फ़ोटो जोड़ने से पहले, कृपया इसे पढ़ लें।",
  "Your photos stay on this phone or computer.": "आपकी फ़ोटो इसी फ़ोन या कंप्यूटर पर रहती है।",
  "They are read here, not sent to us or anyone else, and not saved.":
    "वह यहीं पढ़ी जाती है। न हमें भेजी जाती है, न किसी और को, और न ही सेव होती है।",
  "You check every letter.": "हर अक्षर आप खुद जाँचें।",
  "Reading can get letters wrong, so compare each name with the paper.":
    "पढ़ने में अक्षर गलत हो सकते हैं, इसलिए हर नाम को कागज़ से मिला लें।",
  "We never ask for an Aadhaar number, an OTP, a password or money.": "हम कभी आधार नंबर, OTP, पासवर्ड या पैसे नहीं माँगते।",
  "You can black out an Aadhaar number on the next screen.": "अगली स्क्रीन पर आप आधार नंबर को काला करके छिपा सकते हैं।",
  "I understand, and I am allowed to use these papers.": "मैंने यह समझ लिया है, और मुझे ये कागज़ इस्तेमाल करने की अनुमति है।",
  "Add photos": "फ़ोटो जोड़ें",
  "Type the details instead": "जानकारी खुद लिखें",
  "Add the *kaagaz* you have": "जो कागज़ आपके पास हैं, वे जोड़ें",
  "One clear, straight photo of each paper, in good light. It is fine if some are missing.":
    "हर कागज़ की एक साफ़, सीधी फ़ोटो, अच्छी रोशनी में। कुछ कागज़ न हों तो भी चलेगा।",
  "The income tax card": "आयकर विभाग का कार्ड",
  "The first page, with the name and account number": "पहला पन्ना, जिस पर नाम और खाता नंबर है",
  "From the employer or the EPFO website": "कंपनी से या EPFO की वेबसाइट से",
  "From the registrar or municipal office": "रजिस्ट्रार या नगरपालिका के दफ़्तर से",
  "Opening the photo": "फ़ोटो खुल रही है",
  Ready: "तैयार",
  Change: "बदलें",
  "Add photo": "फ़ोटो जोड़ें",
  "of the {0}": "({0})",
  Remove: "हटाएँ",
  "the {0}": "({0})",
  "Read my photos": "मेरी फ़ोटो पढ़ें",
  "Reading your photos": "आपकी फ़ोटो पढ़ी जा रही है",
  "This can take up to a minute the first time.": "पहली बार में एक मिनट तक लग सकता है।",
  "We could not open this file.": "हम यह फ़ाइल नहीं खोल पाए।",
  "We could not open this file. Try a JPG or PNG photo.": "हम यह फ़ाइल नहीं खोल पाए। JPG या PNG फ़ोटो से कोशिश करें।",
  "This photo is too large. Try one smaller than 30 MB.": "यह फ़ोटो बहुत बड़ी है। 30 MB से छोटी फ़ोटो चुनें।",
  "Your browser could not prepare this photo. Try another browser.":
    "आपका ब्राउज़र यह फ़ोटो तैयार नहीं कर पाया। किसी दूसरे ब्राउज़र में कोशिश करें।",
  "We could not prepare this photo.": "हम यह फ़ोटो तैयार नहीं कर पाए।",
  "We could not read this photo. Please type the details.": "हम यह फ़ोटो नहीं पढ़ पाए। कृपया जानकारी खुद लिखें।",
  "Photo reading did not start on this device. Please type the details.":
    "इस फ़ोन या कंप्यूटर पर फ़ोटो पढ़ना शुरू नहीं हुआ। कृपया जानकारी खुद लिखें।",

  // Hiding an Aadhaar number
  "Hide any Aadhaar number": "आधार नंबर छिपाएँ",
  "Drag across the number to cover it in black. If there is no Aadhaar number, go on without a box.":
    "नंबर पर उंगली या माउस खींचकर उसे काला कर दें। अगर आधार नंबर नहीं है, तो ऐसे ही आगे बढ़ें।",
  "Your {0} photo": "आपकी फ़ोटो: {0}",
  "Black box {0}. Arrow keys move it, Shift and arrow keys resize it, Delete removes it.":
    "काला डिब्बा {0}। तीर वाले बटन से खिसकाएँ, Shift और तीर से छोटा-बड़ा करें, Delete से हटाएँ।",
  "Add a box": "काला डिब्बा जोड़ें",
  "Undo last box": "पिछला डिब्बा हटाएँ",
  "Preparing the photo": "फ़ोटो तैयार हो रही है",
  "See the copy": "कॉपी देखें",
  Cancel: "रद्द करें",
  "Check your {0} photo": "फ़ोटो जाँच लें: {0}",
  "This is the copy Kadi will read. Look closely. Can you still read an Aadhaar number anywhere?":
    "कड़ी यही कॉपी पढ़ेगी। ध्यान से देखें। क्या अब भी कहीं आधार नंबर पढ़ा जा सकता है?",
  "Your {0} with the hidden parts in black": "{0}, छिपाए गए हिस्से काले हैं",
  "No, keep this photo": "नहीं, यही फ़ोटो रखें",
  "Yes, hide more": "हाँ, और छिपाना है",

  // Checking the details
  "Check the details, *dhyaan se*": "जानकारी ध्यान से जाँचें",
  "Copy each paper exactly, even if the spelling looks wrong. Leave a paper empty if you do not have it. These details stay on this device. They are not sent to us or saved.":
    "जैसा कागज़ पर लिखा है, बिल्कुल वैसा ही लिखें, चाहे स्पेलिंग गलत लगे। जो कागज़ नहीं है, उसे खाली छोड़ दें। यह जानकारी इसी फ़ोन या कंप्यूटर पर रहती है। न हमें भेजी जाती है, न सेव होती है।",
  "Some letters were hard to read in your photos. Check the marked boxes against the paper, letter by letter.":
    "आपकी फ़ोटो में कुछ अक्षर साफ़ नहीं थे। निशान वाले खानों को कागज़ से एक-एक अक्षर मिलाकर जाँचें।",
  "Name, exactly as written": "नाम, जैसा कागज़ पर लिखा है",
  "Father's name, exactly as written": "पिता का नाम, जैसा कागज़ पर लिखा है",
  "Account number": "खाता नंबर",
  "Please check this. It was hard to read.": "कृपया इसे जाँचें। यह साफ़ नहीं पढ़ा गया।",
  "Is there a nominee on the bank account?": "क्या बैंक खाते में कोई नॉमिनी है?",
  Yes: "हाँ",
  No: "नहीं",
  "Not sure": "पक्का नहीं पता",
  "Add the name from at least two papers, so there is something to compare.":
    "कम से कम दो कागज़ों से नाम लिखें, ताकि मिलान हो सके।",
  "These are right, compare them": "सब सही है, मिलान करें",

  // The question
  "Is this the same *insaan*?": "क्या यह एक ही इंसान है?",
  "What may help:": "इससे मदद मिल सकती है:",
  "{0}.": "{0}।",
  "Same person": "एक ही इंसान",
  "Someone else": "कोई और है",
  "Only say “same person” if you are certain. If you are not, we will not suggest changing the {0}.":
    "“एक ही इंसान” तभी चुनें जब आपको पक्का पता हो। पक्का न हो, तो हम {0} बदलवाने की सलाह नहीं देंगे।",
  "A name is typed wrong. Change the details": "नाम गलत लिखा गया है। जानकारी बदलें",

  // The result
  "We need your help with a *naam* before we can give the full list.": "पूरी सूची देने से पहले एक नाम पर आपकी मदद चाहिए।",
  "We found no name differences between these papers.": "इन कागज़ों के नामों में हमें कोई फ़र्क़ नहीं मिला।",
  "One paper spells the *naam* differently.": "एक कागज़ पर नाम अलग लिखा है।",
  "{0} papers spell the *naam* differently.": "{0} कागज़ों पर नाम अलग लिखा है।",
  Two: "दो",
  Three: "तीन",
  "Start with the {0}.": "{0} से शुरू करें।",
  "Still to answer:": "इनका जवाब बाकी है:",
  "We will not suggest a fix for these until you are sure.": "जब तक आपको पक्का न हो, हम इन्हें ठीक कराने की सलाह नहीं देंगे।",
  "Check the papers again, and ask the office that issued them.": "कागज़ फिर से देखें, और जिस दफ़्तर ने उन्हें बनाया है, वहाँ पूछें।",
  "Left out:": "शामिल नहीं किया:",
  "This may belong to someone else. If you think it is the same person, speak to a lawyer or the office that issued it.":
    "यह किसी और का हो सकता है। अगर आपको लगता है कि इंसान एक ही है, तो वकील से या कागज़ बनाने वाले दफ़्तर से बात करें।",
  "What Kadi cannot do": "कड़ी क्या नहीं कर सकती",
  "Steps vary by state and institution. The death certificate steps here are for Karnataka only. We point out likely problems and cannot promise a claim will be approved. If there is a dispute, speak to a lawyer. This is guidance, not legal advice.":
    "हर राज्य और दफ़्तर का तरीका अलग हो सकता है। यहाँ मृत्यु प्रमाण पत्र के कदम केवल कर्नाटक के लिए हैं। हम बताते हैं कि कहाँ दिक्कत आ सकती है, पर क्लेम मंज़ूर होने का वादा नहीं कर सकते। कोई विवाद हो तो वकील से बात करें। यह जानकारी है, कानूनी सलाह नहीं।",
  "Change my answers": "अपने जवाब बदलें",
  "Change the details": "जानकारी बदलें",

  // The chain
  "What ties the *kaagaz* together": "कागज़ों को क्या जोड़ता है",
  "Shared details help show that these papers belong to one person. Tap a link to see what matches.":
    "एक जैसी जानकारी यह दिखाने में मदद करती है कि ये कागज़ एक ही इंसान के हैं। क्या मिलता है, यह देखने के लिए किसी कड़ी को छुएँ।",
  "This line": "यह लाइन",
  "marks what differs from the {0}.": "दिखाती है कि {0} से क्या अलग है।",
  "Strong link": "मज़बूत कड़ी",
  "Weak link": "कमज़ोर कड़ी",
  "Not proven yet": "अभी साबित नहीं",
  "These do not agree": "ये आपस में नहीं मिलते",
  "The full {0} is not on both papers": "दोनों कागज़ों पर पूरा {0} नहीं है",
  "Same {0} (ending {1})": "एक ही {0} (आख़िर में {1})",
  "Same father's name ({0})": "पिता का एक ही नाम ({0})",
  "The father's name agrees ({0} and {1})": "पिता का नाम मेल खाता है ({0} और {1})",
  "The two papers show a different father's name ({0} and {1})": "दोनों कागज़ों पर पिता का नाम अलग है ({0} और {1})",
  "The two papers show a different {0}": "दोनों कागज़ों पर {0} अलग है",
  "We could not be sure the father's name agrees ({0} and {1})":
    "हम पक्का नहीं कह सकते कि पिता का नाम मेल खाता है ({0} और {1})",
  "There is no {0} on both papers to compare": "मिलाने के लिए दोनों कागज़ों पर {0} नहीं है",
  "Please check the {0}. It was hard to read": "कृपया {0} जाँचें। यह साफ़ नहीं पढ़ा गया",
  "The {0} is missing": "{0} नहीं है",
  "The {0} are missing": "{0} नहीं हैं",

  // Names side by side
  "Look closely at each *naam*": "हर नाम को ध्यान से देखें",
  "Same name": "एक ही नाम",
  "Initials used": "छोटे अक्षर (initials) लिखे हैं",
  "Extra word": "एक शब्द ज़्यादा है",
  "Known spelling difference": "स्पेलिंग का आम फ़र्क़",
  "We could not be sure": "हम पक्का नहीं कह सकते",
  "Looks like a different name": "अलग नाम लगता है",
  "The names are the same.": "नाम एक जैसे हैं।",
  "We could not read a name on one of the papers.": "एक कागज़ पर हम नाम नहीं पढ़ पाए।",
  "One of these names is too long for us to compare.": "इनमें से एक नाम इतना लंबा है कि हम मिलान नहीं कर सकते।",
  "{0} and {1} are different names.": "{0} और {1} अलग-अलग नाम हैं।",
  "{0} and {1} are written in different scripts, so we cannot compare them.":
    "{0} और {1} अलग-अलग लिपि में लिखे हैं, इसलिए हम उन्हें मिला नहीं सकते।",
  "{0} and {1} differ by one letter. That could be a typing mistake or another person.":
    "{0} और {1} में एक अक्षर का फ़र्क़ है। यह लिखने की गलती हो सकती है, या कोई दूसरा इंसान।",
  "{0} and {1} are not the same. That could be one person's name written two ways or another person.":
    "{0} और {1} एक जैसे नहीं हैं। यह एक ही इंसान का नाम दो तरह से लिखा हो सकता है, या कोई दूसरा इंसान।",
  "{0} is on only one paper. That could be a longer form of the name or another person.":
    "{0} केवल एक कागज़ पर है। यह उसी नाम का लंबा रूप हो सकता है, या कोई दूसरा इंसान।",
  "{0} are on only one paper. That could be a longer form of the name or another person.":
    "{0} केवल एक कागज़ पर हैं। यह उसी नाम का लंबा रूप हो सकता है, या कोई दूसरा इंसान।",
  "{0} is on only one paper. This word is often added or left out.":
    "{0} केवल एक कागज़ पर है। यह शब्द अक्सर जोड़ा या छोड़ दिया जाता है।",
  "{0} are on only one paper. This word is often added or left out.":
    "{0} केवल एक कागज़ पर हैं। ऐसे शब्द अक्सर जोड़े या छोड़ दिए जाते हैं।",
  "The initials are in a different order from the full name.": "छोटे अक्षर (initials) पूरे नाम के क्रम में नहीं हैं।",
  "{0} and {1} are two common spellings of one name.": "{0} और {1} एक ही नाम की दो आम स्पेलिंग हैं।",
  "{0} can stand for {1}.": "{0} का मतलब {1} हो सकता है।",
  "The other word matches.": "बाकी शब्द मिलता है।",
  "The other words match.": "बाकी शब्द मिलते हैं।",

  // The steps
  "*Ab kya karein:* what to do, in order": "अब क्या करें, एक-एक करके",
  "Every claim relies on the death certificate, so we suggest starting there. It is not a legal rule. If a deadline is close or you need money urgently, ask the bank or EPFO if they will take the claim while a correction is under way.":
    "हर क्लेम में मृत्यु प्रमाण पत्र लगता है, इसलिए हमारी सलाह है कि वहीं से शुरू करें। यह कोई कानूनी नियम नहीं है। अगर आख़िरी तारीख पास है या पैसों की तुरंत ज़रूरत है, तो बैंक या EPFO से पूछें कि सुधार चलते हुए भी क्या वे क्लेम ले लेंगे।",
  "{0} of {1} done": "{1} में से {0} पूरे",
  "Can hold up the bank and PF claims": "बैंक और PF के क्लेम रोक सकता है",
  "Can hold up the bank claim": "बैंक का क्लेम रोक सकता है",
  "Can hold up the PF claim": "PF का क्लेम रोक सकता है",
  Done: "पूरा हुआ",
  "Where to go": "कहाँ जाना है",
  "What to take": "क्या साथ ले जाना है",
  "Not done yet": "अभी पूरा नहीं हुआ",
  "I have done this": "यह हो गया",
  "I have done this, show the next": "यह हो गया, अगला दिखाएँ",
  "Why? See the rules": "क्यों? नियम देखें",
  "Your ticks are not saved. They clear when you close this page.": "आपके निशान सेव नहीं होते। पेज बंद करने पर मिट जाते हैं।",
  Listen: "सुनें",
  Stop: "रोकें",
  "to step {0}": "(कदम {0})",
  "Step {0}. {1}. Where to go: {2}. What to take: {3}.": "कदम {0}। {1}। कहाँ जाना है: {2}। क्या साथ ले जाना है: {3}।",
  "Correct the name on the death certificate": "मृत्यु प्रमाण पत्र पर नाम ठीक कराएँ",
  "Correct the name on the PF record": "PF रिकॉर्ड में नाम ठीक कराएँ",
  "Show the bank that the names are one person": "बैंक को दिखाएँ कि ये नाम एक ही इंसान के हैं",
  "File the claims": "क्लेम जमा करें",
  "File the claim": "क्लेम जमा करें",
  "The Registrar of Births and Deaths where the death was registered": "जन्म और मृत्यु रजिस्ट्रार का दफ़्तर, जहाँ मृत्यु दर्ज हुई थी",
  "The last employer, or the EPFO office if the employer has closed": "आख़िरी कंपनी, या कंपनी बंद हो गई हो तो EPFO का दफ़्तर",
  "The bank branch": "बैंक की शाखा",
  "The EPFO office": "EPFO का दफ़्तर",
  "The bank branch and the EPFO office": "बैंक की शाखा और EPFO का दफ़्तर",
  "The death certificate": "मृत्यु प्रमाण पत्र",
  "The corrected death certificate": "ठीक कराया हुआ मृत्यु प्रमाण पत्र",
  "The PAN card": "PAN कार्ड",
  "The PF record": "PF रिकॉर्ड",
  "The bank passbook": "बैंक पासबुक",
  "Proof of how you are related": "आपके रिश्ते का सबूत",
  "A declaration by two people who know the facts, in case it is asked for":
    "सच्चाई जानने वाले दो लोगों का लिखित बयान, अगर माँगा जाए",
  "A signed paper Joint Declaration": "दस्तख़त किया हुआ Joint Declaration फ़ॉर्म (कागज़ पर)",
  "The proof chain": "सबूत की कड़ी",
  "The affidavit, once checked and signed": "हलफ़नामा, जाँचने और दस्तख़त होने के बाद",
  "The claim forms": "क्लेम के फ़ॉर्म",
  "The claim form": "क्लेम का फ़ॉर्म",
  "The claimant's identity and address proof": "क्लेम करने वाले की पहचान और पते का सबूत",
  "Preparing the draft": "मसौदा तैयार हो रहा है",
  "Download the draft affidavit": "हलफ़नामे का मसौदा डाउनलोड करें",
  "The draft is in English.": "यह मसौदा अंग्रेज़ी में है। दस्तख़त करने से पहले किसी से पढ़वाकर समझ लें।",
  "We could not prepare the draft. Reload the page and try again.":
    "हम मसौदा तैयार नहीं कर पाए। पेज दोबारा खोलकर फिर कोशिश करें।",

  // The rules. Sources stay in English, as printed on the document.
  "Take care:": "ध्यान दें:",
  "Official document.": "सरकारी या आधिकारिक दस्तावेज़।",
  "Read in a secondary source.": "मूल दस्तावेज़ में नहीं, किसी दूसरे स्रोत में पढ़ा।",
  "Not confirmed. Ask the office.": "पक्का नहीं हुआ। दफ़्तर में पूछें।",
  "Checked {0}.": "{0} को जाँचा।",
  "The Registrar can correct a wrong entry in the death register if there is proof. The old entry stays, with the correction noted beside it.":
    "सबूत होने पर रजिस्ट्रार मृत्यु रजिस्टर की गलत जानकारी ठीक कर सकता है। पुरानी जानकारी बनी रहती है, और उसके पास सुधार लिख दिया जाता है।",
  "Your new certificate may show both spellings. Keep the old one and all the correction papers.":
    "नए प्रमाण पत्र पर दोनों स्पेलिंग दिख सकती हैं। पुराना प्रमाण पत्र और सुधार के सारे कागज़ सँभालकर रखें।",
  "In Karnataka, for a mistake of substance, two trustworthy people who know the facts must sign a declaration. For a simple writing mistake, the rule does not ask for this.":
    "कर्नाटक में, अगर गलती बड़ी हो (तथ्य की), तो सच्चाई जानने वाले दो भरोसेमंद लोगों को लिखित बयान पर दस्तख़त करने होते हैं। लिखने की साधारण गलती के लिए नियम यह नहीं माँगता।",
  "The Registrar decides which kind of mistake it is, so it helps to have the declaration ready. The rules were amended in 2024. We could not find that text, so ask the Registrar if this has changed.":
    "गलती किस तरह की है, यह रजिस्ट्रार तय करता है, इसलिए बयान तैयार रखना अच्छा है। नियम 2024 में बदले गए थे। वह बदलाव हमें नहीं मिला, इसलिए रजिस्ट्रार से पूछें कि क्या इसमें कुछ बदला है।",
  "When a PF member has died, one eligible claimant can sign a paper Joint Declaration to correct the name. It does not have to match Aadhaar.":
    "PF सदस्य की मृत्यु हो जाने पर, क्लेम का हक़ रखने वाला कोई एक व्यक्ति नाम ठीक कराने के लिए कागज़ के Joint Declaration फ़ॉर्म पर दस्तख़त कर सकता है। इसका आधार से मिलना ज़रूरी नहीं है।",
  "This circular is older than the June 2026 PF scheme. We found nothing that replaces it, but we could not confirm it still applies. Ask the EPFO office before you file.":
    "यह सर्कुलर जून 2026 की PF योजना से पुराना है। हमें इसकी जगह लेने वाला कुछ नहीं मिला, पर यह भी पक्का नहीं हुआ कि यह अब भी लागू है। जमा करने से पहले EPFO के दफ़्तर में पूछें।",
  "Give at least two supporting papers from EPFO's list. The employer certifies the form. If the employer has closed, an authorised person attests it and it goes to the EPFO office.":
    "EPFO की सूची में से कम से कम दो कागज़ साथ दें। कंपनी फ़ॉर्म को प्रमाणित करती है। कंपनी बंद हो गई हो, तो कोई अधिकृत व्यक्ति उसे सत्यापित करता है और फ़ॉर्म EPFO के दफ़्तर जाता है।",
  "For a change of full name or first name, the list also mentions a Gazette notice. It does not say if writing out an initial counts. Ask the EPFO office before you file.":
    "पूरा नाम या पहला नाम बदलने के लिए सूची में गज़ट नोटिस का भी ज़िक्र है। यह नहीं लिखा कि छोटे अक्षर (initial) की जगह पूरा नाम लिखना भी इसमें आता है या नहीं। जमा करने से पहले EPFO के दफ़्तर में पूछें।",
  "Ask the EPFO office which death claim form to use now.": "EPFO के दफ़्तर में पूछें कि अब मृत्यु के क्लेम का कौन सा फ़ॉर्म भरना है।",
  "PF schemes changed in June 2026, and we could not confirm the current form. Older guides name one combined death claim form, or Forms 20, 10D and 5IF.":
    "PF की योजनाएँ जून 2026 में बदलीं, और अभी का फ़ॉर्म हम पक्का नहीं कर पाए। पुरानी जानकारी में मृत्यु के क्लेम का एक संयुक्त फ़ॉर्म, या फ़ॉर्म 20, 10D और 5IF बताए गए हैं।",
  "EPFO must pay a complete claim within 20 days of receiving it.":
    "पूरा क्लेम मिलने के 20 दिन के अंदर EPFO को पैसा देना होता है।",
  "The 20 days count from when EPFO gets the claim, not the employer, and only if nothing is missing. If something is missing, EPFO must tell you within 20 days.":
    "20 दिन तब से गिने जाते हैं जब क्लेम EPFO को मिले, कंपनी को नहीं, और तभी जब कुछ कम न हो। कुछ कम हो, तो EPFO को 20 दिन के अंदर बताना होता है।",
  "PF death insurance pays between Rs 2.5 lakh and Rs 7 lakh if the person was employed for the full 12 months before the month they died. With less service, a smaller amount may be due.":
    "अगर व्यक्ति मृत्यु के महीने से पहले पूरे 12 महीने नौकरी में था, तो PF का मृत्यु बीमा ₹2.5 लाख से ₹7 लाख तक देता है। नौकरी कम समय की हो, तो रकम कम हो सकती है।",
  "The death must have happened while in service. A gap of up to 60 days between jobs does not count against you. For deaths before the June 2026 scheme began, the older rules apply.":
    "मृत्यु नौकरी में रहते हुए हुई हो। दो नौकरियों के बीच 60 दिन तक का अंतर हो तो कोई नुकसान नहीं। जून 2026 की योजना शुरू होने से पहले हुई मृत्यु पर पुराने नियम लागू होते हैं।",
  "If the account has a nominee, the bank needs the claim form, the death certificate, and the nominee's identity and address proof. It must not insist on a succession certificate or a bond.":
    "खाते में नॉमिनी हो, तो बैंक को क्लेम फ़ॉर्म, मृत्यु प्रमाण पत्र, और नॉमिनी की पहचान और पते का सबूत चाहिए। बैंक उत्तराधिकार प्रमाण पत्र या बॉन्ड के लिए ज़ोर नहीं दे सकता।",
  "This does not apply if a court order stops the payment. The nominee receives the money on behalf of the legal heirs.":
    "अगर अदालत के आदेश से भुगतान रुका हो, तो यह लागू नहीं होता। नॉमिनी को पैसा कानूनी वारिसों की ओर से मिलता है।",
  "With no nominee, a simpler route applies below Rs 15 lakh, or Rs 5 lakh at an urban co-operative bank. The bank needs the claim form, death certificate, claimants' identity and address proof, an indemnity bond, a no-objection from heirs who are not claiming, and either a legal heir certificate or a declaration by an independent person.":
    "नॉमिनी न हो, तो ₹15 लाख से कम रकम पर (शहरी सहकारी बैंक में ₹5 लाख से कम पर) आसान तरीका लागू होता है। बैंक को ये चाहिए: क्लेम फ़ॉर्म, मृत्यु प्रमाण पत्र, क्लेम करने वालों की पहचान और पते का सबूत, क्षतिपूर्ति बॉन्ड (indemnity bond), जो वारिस क्लेम नहीं कर रहे उनकी अनापत्ति (NOC), और कानूनी वारिस प्रमाण पत्र या किसी निष्पक्ष व्यक्ति का लिखित बयान।",
  "Your bank may set a higher limit, so ask. This route is not for cases with a will, a dispute or a court order.":
    "आपके बैंक की सीमा इससे ज़्यादा हो सकती है, इसलिए पूछ लें। वसीयत, विवाद या अदालत का आदेश हो, तो यह तरीका लागू नहीं होता।",
  "The bank must settle a deposit claim within 15 calendar days of getting every paper it needs. Any branch must accept the claim and give you a receipt.":
    "सारे ज़रूरी कागज़ मिलने के 15 दिन के अंदर (छुट्टियाँ भी गिनकर) बैंक को जमा पैसे का क्लेम निपटाना होता है। कोई भी शाखा क्लेम लेने और रसीद देने से मना नहीं कर सकती।",
  "The 15 days count from the day the bank has every paper. Ask for written confirmation, so you can prove that day. PPF and other government savings schemes are not covered.":
    "15 दिन उस दिन से गिने जाते हैं जब बैंक को सारे कागज़ मिल जाएँ। लिखित में पुष्टि माँगें, ताकि आप वह दिन साबित कर सकें। PPF और दूसरी सरकारी बचत योजनाएँ इसमें नहीं आतीं।",
  "A bank may ask for an affidavit saying that the different spellings are one and the same person.":
    "बैंक ऐसा हलफ़नामा माँग सकता है जिसमें लिखा हो कि अलग-अलग स्पेलिंग एक ही इंसान की हैं।",
  "The RBI rules we read do not mention name differences, so ask your bank. Before you buy stamp paper, ask what wording it accepts and who should sign.":
    "RBI के जो नियम हमने पढ़े, उनमें नाम के फ़र्क़ का ज़िक्र नहीं है, इसलिए अपने बैंक से पूछें। स्टांप पेपर खरीदने से पहले पूछ लें कि बैंक कैसी भाषा मानता है और दस्तख़त किसे करने हैं।",
};
