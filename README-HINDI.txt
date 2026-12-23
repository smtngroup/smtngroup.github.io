SMTN GROUP — PREMIUM OFFICIAL WEBSITE
====================================
यह पैक smtngroup/smtngroup.github.io (मुख्य website repository) के लिए है।
यह Tarni Studio की अलग repository smtngroup/tarnistudio के लिए नहीं है।

1. ZIP Extract करें। उसके अंदर website/ खोलें।
2. Chrome में https://github.com/smtngroup/smtngroup.github.io खोलें और सही अकाउंट से login करें।
3. Settings > Pages में publishing branch/folder देख लें। अपनी मौजूदा publishing settings न बदलें।
4. Code टैब में उसी branch पर जाएँ। यदि publishing /docs है, तो docs खोलें; अन्यथा root में रहें।
5. Add file > Upload files पर क्लिक करें। ZIP के अंदर website/ की CONTENTS:
   index.html, projects.html, about.html, privacy-policy.html, terms-and-conditions.html,
   contact.html, और पूरा smtn-assets/ folder अपलोड करें।
   बाहर वाली website/ directory को स्वयं upload न करें। ऐसा करने पर नयी साइट /website/ पर जायेगी।
   यदि इनमें से कोई filename पहले से है, तो पहले backup और तुलना करें।
   बाकी की पुरानी files, README, project folders और app-ads.txt delete न करें।
6. Commit message: Add SMTN Group official portfolio website
7. Commit changes; Actions/Pages deployment सफल होने के बाद खोलें:
   https://smtngroup.github.io/
   https://smtngroup.github.io/projects.html
   https://smtngroup.github.io/about.html
   https://smtngroup.github.io/privacy-policy.html
   https://smtngroup.github.io/terms-and-conditions.html
   https://smtngroup.github.io/contact.html

AD MOB: मौजूद root app-ads.txt का संरक्षण
----------------------------------------
इस पैक की website/ directory में app-ads.txt नहीं है। यह जानबूझकर है।
अपनी पहले से verified/working root app-ads.txt को बिल्कुल न हटाएँ या replace करें।
'expected-admob-record.txt' बाहर reference की तरह है, यह नई app-ads.txt नहीं है।
AdMob पर shown authorized seller snippet से मिलाएँ। यदि वर्तमान फाइल में line है तो
कुछ न करें। दूसरे अधिकृत publishers के records भी कायम रखें।
https://smtngroup.github.io/app-ads.txt पर पहले जैसा plain-text record दिखना चाहिए।

प्रत्येक app की Google Play listing में सही domain/website और सही app-specific
Privacy Policy URL verification के लिए रखें। अगर सभी apps का publisher ID
और hostname समान है, तो एक ही root app-ads.txt में वही authorized seller entry
एक बार पर्याप्त है। अलग publisher हों तो उनके असली authorized record आवश्यक होंगे।
AdMob में हर app की green verification status और readiness स्वतंत्र रूप से देखें।
100% query coverage पूर्ण policy approval नहीं है। कोई वेबसाइट AdMob approval
की गारंटी नहीं दे सकती। ऐप की policy, invalid traffic, ads placement आदि अलग विषय हैं।

ईमेल / ऐप वेबसाइट लिंक
-----------------------
smtn-assets/site-config.js खोलें।
supportEmail: "" में बाद में वास्तविक monitor किया जाने वाला सपोर्ट ईमेल लिखें।
Studio के verified policy और website location रखे गये हैं। दूसरे चार प्रोजेक्ट के
website/privacy/terms/support/playStore URLs जानबूझकर खाली हैं; verified links मिलने
पर ही उन्हें भरें। UI खाली link नहीं दिखाती।
Tarni नाम वाली अलग ऐप का काम पुष्टि में नहीं है, इसलिए सिर्फ नाम रखा है।
Tarni Sky, KidsRay और Tarni Panchang के विवरण परियोजना के उद्देश्य बताते हैं,
उन्हें app-store approval या सभी फीचर्स लाइव होने का दावा नहीं माना जाए।
किसी ऐप की वास्तविक privacy policy के बदले मुख्य website की सामान्य privacy policy
न दें। हर ऐप में उसकी अलग policy और सही support contact जोड़ें।
किसी भी Play/AdMob submission से पहले सही संपर्क और app-specific policies पूर्ण करें।

टेक्निकल
--------
6 HTML pages, bilingual EN/HI navigation, responsive CSS, local JS configuration,
local image assets, no third-party scripts, no analytics form, no paid dependencies.
Hero एक concept illustration है, असली app screenshots का दावा नहीं।
Public repository में passwords, keystore, private configuration या user data न डालें।
