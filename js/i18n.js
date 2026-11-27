// Shared, offline language support. English source text remains in the HTML.
(() => {
  const rows = [
    ['Home', 'මුල් පිටුව', '홈'],
    ['About Us', 'අප ගැන', '회사 소개'],
    ['Services', 'සේවාවන්', '서비스'],
    ['Contact', 'අමතන්න', '문의'],
    ['AI Tools Hub', 'AI මෙවලම්', 'AI 도구 모음'],
    ['Launch AI Tools Hub', 'AI මෙවලම් විවෘත කරන්න', 'AI 도구 열기'],
    ['About Our Company', 'අපගේ සමාගම ගැන', '회사 소개'],
    ['Vector Labs AI is an elite engineering enterprise designing production-grade artificial intelligence workflows and custom platforms from Gimhae-si, South Korea.', 'Vector Labs AI යනු දකුණු කොරියාවේ ගිම්හේ නගරයේ සිට ව්‍යාපාර සඳහා කෘත්‍රිම බුද්ධි ක්‍රියාවලි සහ අවශ්‍යතාවයට ගැළපෙන මෘදුකාංග නිර්මාණය කරන ඉංජිනේරු සමාගමකි.', 'Vector Labs AI는 대한민국 김해시를 기반으로 실무용 인공지능 워크플로와 맞춤형 플랫폼을 설계하는 엔지니어링 기업입니다.'],
    ['Our History & Identity', 'අපගේ ඉතිහාසය සහ අනන්‍යතාවය', '연혁과 정체성'],
    ['Founded on May 20, 2026, Vector Labs AI was launched to address the gap between raw computational capability and reliable enterprise software. We recognized that while deep learning structures were advancing rapidly, companies struggled to deploy them in high-concurrency environments safely.', '2026 මැයි 20 දින ආරම්භ කළ Vector Labs AI, පරිගණක හැකියාව සහ විශ්වාසදායක ව්‍යාපාරික මෘදුකාංග අතර පරතරය පිරවීමට කටයුතු කරයි. වේගයෙන් දියුණු වන ගැඹුරු ඉගෙනුම් තාක්ෂණය, එකවර බොහෝ පරිශීලකයන් සිටින පද්ධතිවල ආරක්ෂිතව යෙදවීම සමාගම්වලට අභියෝගයක් බව අපි හඳුනා ගත්තෙමු.', '2026년 5월 20일 설립된 Vector Labs AI는 컴퓨팅 역량과 신뢰할 수 있는 기업용 소프트웨어 사이의 간극을 해소하고자 출범했습니다. 딥러닝 기술의 빠른 발전에도 불구하고 기업들은 동시 접속이 많은 환경에서 이를 안전하게 배포하는 데 어려움을 겪고 있었습니다.'],
    ['Headquartered in the technological hub of Gyeongsangnam-do, Republic of Korea, we operate at the intersection of embedded systems design, neural networks, and high-performance server architectures.', 'දකුණු කොරියාවේ ග්යොංසංනම් පළාතේ පිහිටි අපගේ මූලස්ථානයෙන්, කාවැද්දූ පද්ධති, ස්නායුක ජාල සහ ඉහළ කාර්යසාධන සේවාදායක ව්‍යුහ නිර්මාණය කරන්නෙමු.', '대한민국 경상남도에 본사를 두고 임베디드 시스템 설계, 신경망, 고성능 서버 아키텍처를 결합한 솔루션을 개발합니다.'],
    ['Today, our multi-disciplinary engineering squads design, deploy, and maintain robust systems for global logistics, data analytics providers, and automated digital media workflows.', 'අපගේ විවිධ ක්ෂේත්‍රවල ඉංජිනේරු කණ්ඩායම්, ජාත්‍යන්තර සැපයුම් සේවා, දත්ත විශ්ලේෂණ සහ ස්වයංක්‍රීය ඩිජිටල් මාධ්‍ය ක්‍රියාවලි සඳහා පද්ධති සැලසුම් කර, යොදවා, නඩත්තු කරයි.', '다양한 분야의 엔지니어링 팀이 글로벌 물류, 데이터 분석, 자동화된 디지털 미디어 업무를 위한 안정적인 시스템을 설계·배포·유지보수합니다.'],
    ['Organizational Core Values', 'අපගේ මූලික වටිනාකම්', '핵심 가치'],
    ['Absolute Compliance', 'ප්‍රමිතීන්ට පූර්ණ අනුකූලතාව', '철저한 규정 준수'],
    ['Operating under South Korean corporate law with strict compliance guidelines and zero system vulnerability tolerances.', 'දකුණු කොරියානු සමාගම් නීති සහ දැඩි අනුකූලතා මාර්ගෝපදේශ අනුව ක්‍රියා කරමින් පද්ධති ආරක්ෂාවට ප්‍රමුඛත්වය දෙමු.', '대한민국 기업 관련 법규와 엄격한 준수 지침에 따라 운영하며 시스템 보안을 최우선으로 합니다.'],
    ['High-Density Engineering', 'ඉහළ කාර්යක්ෂම ඉංජිනේරුකරණය', '고효율 엔지니어링'],
    ['Creating optimized systems that target FCP limits under 1.2s and extreme execution throughputs.', 'තත්පර 1.2ට අඩු FCP සහ ඉහළ සැකසුම් ධාරිතාව ඉලක්ක කරගත් ප්‍රශස්ත පද්ධති නිර්මාණය කරමු.', 'FCP 1.2초 미만과 높은 처리량을 목표로 최적화된 시스템을 개발합니다.'],
    ['Client Support SLA', 'පාරිභෝගික සහාය ගිවිසුම්', '고객 지원 SLA'],
    ['Committed to direct support availability around the clock to prevent enterprise system downtime.', 'ව්‍යාපාරික පද්ධති අක්‍රිය වීම වැළැක්වීමට පැය විසිහතර පුරා සහාය සැපයීමට කැපවෙමු.', '기업 시스템의 중단을 예방하기 위해 24시간 직접 지원을 제공합니다.'],
    ['Our Founder', 'අපගේ නිර්මාතෘ', '설립자 소개'],
    ['Meet the founder driving our vision, technology, and innovation.', 'අපගේ දැක්ම, තාක්ෂණය සහ නවෝත්පාදනය මෙහෙයවන නිර්මාතෘ හඳුනාගන්න.', '우리의 비전, 기술, 혁신을 이끄는 설립자를 소개합니다.'],
    ['Founder & CEO', 'නිර්මාතෘ සහ ප්‍රධාන විධායක නිලධාරී', '설립자 및 대표이사'],
    ['Chief Technology Lead', 'ප්‍රධාන තාක්ෂණික නායක', '기술 총괄'],
    ['Leading AI model development, predictive algorithms, product architecture, and technical strategy.', 'AI ආකෘති සංවර්ධනය, පුරෝකථන ඇල්ගොරිතම, නිෂ්පාදන ව්‍යුහය සහ තාක්ෂණික උපායමාර්ග මෙහෙයවයි.', 'AI 모델 개발, 예측 알고리즘, 제품 아키텍처, 기술 전략을 총괄합니다.'],
    ['© 2026 Vector Labs AI. All rights reserved.', '© 2026 Vector Labs AI. සියලු හිමිකම් ඇවිරිණි.', '© 2026 Vector Labs AI. 모든 권리 보유.'],
    ['Contact Our Offices', 'අපගේ කාර්යාල අමතන්න', '사무실 문의'],
    ['Contact us by phone, WhatsApp, or email to discuss your project.', 'ඔබගේ ව්‍යාපෘතිය ගැන කතා කිරීමට දුරකථනයෙන්, WhatsApp හෝ ඊමේල් මගින් අප අමතන්න.', '프로젝트 상담은 전화, WhatsApp 또는 이메일로 문의해 주세요.'],
    ['Get in Touch', 'අප අමතන්න', '문의하기'],
    ['Call, message us on WhatsApp, or email us to discuss your project.', 'ඔබගේ ව්‍යාපෘතිය ගැන කතා කිරීමට දුරකථන ඇමතුමක්, WhatsApp පණිවිඩයක් හෝ ඊමේල් එකක් යොමු කරන්න.', '전화, WhatsApp 메시지 또는 이메일로 프로젝트에 대해 상담하세요.'],
    ['Phone', 'දුරකථනය', '전화'],
    ['Chat on WhatsApp', 'WhatsApp පණිවිඩයක් යවන්න', 'WhatsApp으로 메시지 보내기'],
    ["Let's connect", 'අප හා සම්බන්ධ වන්න', '함께 이야기해요'],
    ['By maintaining a registered legal base in Gyeongsangnam-do, Vector Labs AI ensures direct accountability and SLA security standards for every project.', 'ග්යොංසංනම් පළාතේ ලියාපදිංචි සමාගමක් ලෙස Vector Labs AI, සෑම ව්‍යාපෘතියකටම සෘජු වගකීම සහ සේවා ගිවිසුම්වල ආරක්ෂක ප්‍රමිතීන් තහවුරු කරයි.', '경상남도에 등록된 기업으로서 모든 프로젝트에 직접적인 책임과 SLA 보안 기준을 적용합니다.'],
    ['Physical Office Location Address', 'කාර්යාල ලිපිනය', '사무실 주소'],
    ['12, Garak-ro 64beon-gil, Gimhae-si,', '12, ගරක්-රෝ 64බොන්-ගිල්, ගිම්හේ නගරය,', '경상남도 김해시 가락로64번길 12,'],
    ['Gyeongsangnam-do, 50921, Republic of Korea', 'ග්යොංසංනම් පළාත, 50921, දකුණු කොරියාව', '대한민국, 우편번호 50921'],
    ['Email Address', 'ඊමේල් ලිපිනය', '이메일 주소'],
    ['🛰️ GPS CONNECTED', '🛰️ GPS සම්බන්ධයි', '🛰️ GPS 연결됨'],
    ['TRACKING', 'ස්ථානය නිරීක්ෂණය', '위치 확인'],
    ['Gimhae-si Office Base', 'ගිම්හේ කාර්යාලය', '김해 사무실'],
    ['Request a Consultation', 'උපදේශනයක් ඉල්ලන්න', '상담 요청'],
    ['Name', 'නම', '이름'],
    ['Email', 'ඊමේල්', '이메일'],
    ['Company / Organisation', 'සමාගම / ආයතනය', '회사 / 기관'],
    ['Project Brief', 'ව්‍යාපෘති විස්තර', '프로젝트 개요'],
    ['Send Request', 'ඉල්ලීම යවන්න', '요청 보내기'],
    ['Outline your AI or custom software project needs here...', 'ඔබගේ AI හෝ මෘදුකාංග ව්‍යාපෘතියේ අවශ්‍යතා මෙහි සඳහන් කරන්න...', 'AI 또는 맞춤형 소프트웨어 프로젝트의 요구 사항을 입력하세요...'],
    ['Your request has been sent successfully!', 'ඔබගේ ඉල්ලීම සාර්ථකව යවන ලදී!', '요청이 성공적으로 전송되었습니다!'],
    ['Please fill in all required fields.', 'කරුණාකර අත්‍යවශ්‍ය සියලු තොරතුරු පුරවන්න.', '필수 항목을 모두 입력해 주세요.'],
    ['Please enter a valid email address.', 'කරුණාකර වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න.', '올바른 이메일 주소를 입력해 주세요.'],
    ['Processing...', 'සකසමින්...', '처리 중...'],
    ['Bridging Intelligence & Performance', 'බුද්ධිය සහ කාර්යසාධනය එකට', '지능과 성능을 연결합니다'],
    ['Architecting the Future of Intelligence.', 'බුද්ධියේ අනාගතය නිර්මාණය කරමින්.', '지능의 미래를 설계합니다.'],
    ["From custom machine learning models to seamless IoT integrations, Vector Labs AI delivers cutting-edge, enterprise-grade AI solutions from the heart of South Korea's tech ecosystem.", 'අවශ්‍යතාවයට ගැළපෙන යන්ත්‍ර ඉගෙනුම් ආකෘතිවල සිට IoT ඒකාබද්ධ කිරීම් දක්වා, Vector Labs AI දකුණු කොරියාවේ සිට නවීන ව්‍යාපාරික AI විසඳුම් සපයයි.', '맞춤형 머신러닝 모델부터 원활한 IoT 통합까지, Vector Labs AI는 대한민국 기술 생태계를 기반으로 첨단 기업용 AI 솔루션을 제공합니다.'],
    ['Explore Our Solutions', 'අපගේ විසඳුම් බලන්න', '솔루션 살펴보기'],
    ['Try AI Assistant Hub', 'AI සහායකයන් භාවිත කරන්න', 'AI 도우미 사용하기'],
    ['Introduction', 'හැඳින්වීම', '소개'],
    ['High-Performance AI Engineering base in South Korea', 'දකුණු කොරියාවේ ඉහළ කාර්යසාධන AI ඉංජිනේරු සේවා', '대한민국 기반의 고성능 AI 엔지니어링'],
    ['Founded on May 20, 2026, Vector Labs AI builds highly optimized neural models, cross-platform software architectures, and automated system pipelines to scale global enterprises.', '2026 මැයි 20 දින ආරම්භ කළ Vector Labs AI, ජාත්‍යන්තර ව්‍යාපාර පුළුල් කිරීමට ප්‍රශස්ත ස්නායුක ආකෘති, බහු වේදිකා මෘදුකාංග සහ ස්වයංක්‍රීය පද්ධති නිර්මාණය කරයි.', '2026년 5월 20일 설립된 Vector Labs AI는 글로벌 기업의 성장을 위해 최적화된 신경망 모델, 크로스 플랫폼 소프트웨어, 자동화 파이프라인을 개발합니다.'],
    ['We merge research-grade machine learning with robust software development to build solutions that operate at maximum speeds and structural compliance.', 'පර්යේෂණ මට්ටමේ යන්ත්‍ර ඉගෙනුම සහ ශක්තිමත් මෘදුකාංග සංවර්ධනය එක් කරමින් වේගවත්, ප්‍රමිතීන්ට අනුකූල විසඳුම් නිර්මාණය කරමු.', '연구 수준의 머신러닝과 견고한 소프트웨어 개발을 결합해 빠르고 표준을 준수하는 솔루션을 구축합니다.'],
    ['Learn more about our mission', 'අපගේ මෙහෙවර ගැන වැඩි විස්තර', '우리의 미션 알아보기'],
    ['Enterprise Scalability', 'ව්‍යාපාර සමඟ වර්ධනය වන පද්ධති', '기업 확장성'],
    ['Our modules deploy on decoupled micro-services, ensuring high security (TLS 1.3), low latency, and high-concurrency capabilities.', 'අපගේ මොඩියුල ස්වාධීන ක්ෂුද්‍ර සේවා මත යොදවන අතර TLS 1.3 ආරක්ෂාව, අඩු ප්‍රමාදය සහ එකවර බොහෝ ඉල්ලීම් සැකසීමේ හැකියාව සපයයි.', '독립적인 마이크로서비스로 모듈을 배포하여 TLS 1.3 보안, 낮은 지연 시간, 높은 동시 처리 성능을 제공합니다.'],
    ['Our Specialisations', 'අපගේ විශේෂඥ ක්ෂේත්‍ර', '전문 분야'],
    ['Core Capabilities', 'මූලික හැකියාවන්', '핵심 역량'],
    ['A preview of our engineering services structured to deliver maximum technical efficiency.', 'උපරිම තාක්ෂණික කාර්යක්ෂමතාව සඳහා සැලසුම් කළ අපගේ ඉංජිනේරු සේවා.', '기술 효율성을 극대화하도록 설계된 엔지니어링 서비스를 소개합니다.'],
    ['Core AI & Analytics', 'මූලික AI සහ විශ්ලේෂණ', '핵심 AI 및 분석'],
    ['Bespoke neural pipelines, machine learning algorithms, and advanced data modeling designed for high-concurrency systems.', 'එකවර බොහෝ ඉල්ලීම් සැකසීමට සැලසුම් කළ ස්නායුක ක්‍රියාවලි, යන්ත්‍ර ඉගෙනුම් ඇල්ගොරිතම සහ උසස් දත්ත ආකෘති.', '높은 동시 처리 환경을 위한 맞춤형 신경망 파이프라인, 머신러닝 알고리즘, 고급 데이터 모델링을 제공합니다.'],
    ['View details', 'විස්තර බලන්න', '자세히 보기'],
    ['Smart Systems & Consulting', 'ස්මාර්ට් පද්ධති සහ උපදේශනය', '스마트 시스템 및 컨설팅'],
    ['Securing integrations of hardware components with cloud-hosted AI nodes, alongside tech-stack advisory services.', 'දෘඩාංග සහ වලාකුළු AI පද්ධති ආරක්ෂිතව සම්බන්ධ කිරීම සහ තාක්ෂණික උපදේශන සේවා.', '하드웨어와 클라우드 AI를 안전하게 통합하고 기술 스택 컨설팅을 제공합니다.'],
    ['Custom Software Engineering', 'අවශ්‍යතාවයට ගැළපෙන මෘදුකාංග', '맞춤형 소프트웨어 엔지니어링'],
    ['Engineering high-density web platforms and cross-platform mobile systems built for speed and security compliance.', 'වේගය සහ ආරක්ෂක ප්‍රමිතීන් සඳහා නිර්මාණය කළ වෙබ් වේදිකා සහ බහු වේදිකා ජංගම පද්ධති.', '속도와 보안 기준을 고려한 웹 플랫폼과 크로스 플랫폼 모바일 시스템을 개발합니다.'],
    ['Next-Gen Content & Support', 'නව පරපුරේ අන්තර්ගත සහ සහාය', '차세대 콘텐츠 및 지원'],
    ['Deploying generative media assets paired with 24/7 technical support agreements (SLA) for zero downtime.', 'ජනක AI මාධ්‍ය සහ පැය 24 තාක්ෂණික සේවා ගිවිසුම් මගින් අඛණ්ඩ ක්‍රියාකාරිත්වය සඳහා සහාය දෙමු.', '생성형 미디어와 24시간 기술 지원 SLA를 통해 중단 없는 운영을 지원합니다.'],
    ['Need localized support inside South Korea?', 'දකුණු කොරියාවේදී ඔබේ භාෂාවෙන් සහාය අවශ්‍යද?', '한국에서 모국어 지원이 필요하신가요?'],
    ['We have engineered dedicated, Sri Lankan-localized AI helper applications. Check your visa qualification score or track license exchange documents instantly in Sinhala & English.', 'ශ්‍රී ලාංකිකයන් සඳහා විශේෂ AI සහායක යෙදුම් නිර්මාණය කර ඇත. වීසා සුදුසුකම් ලකුණු හෝ බලපත්‍ර මාරු කිරීමේ ලේඛන සිංහලෙන් සහ ඉංග්‍රීසියෙන් පරීක්ෂා කරන්න.', '스리랑카 사용자를 위한 AI 도우미를 제공합니다. 싱할라어와 영어로 비자 자격 점수와 면허 교환 서류를 확인하세요.'],
    ['Launch Interactive AI Assistants', 'AI සහායකයන් විවෘත කරන්න', '대화형 AI 도우미 열기'],
    ['Our Technical Services', 'අපගේ තාක්ෂණික සේවා', '기술 서비스'],
    ['Vector Labs AI structures its enterprise capabilities into four dedicated units to provide clients with clean integration and unmatched software stability.', 'පහසු ඒකාබද්ධ කිරීම සහ ස්ථාවර මෘදුකාංග ලබාදීමට Vector Labs AI සිය සේවාවන් විශේෂ අංශ හතරක් යටතේ සංවිධානය කර ඇත.', 'Vector Labs AI는 원활한 통합과 안정적인 소프트웨어를 제공하기 위해 네 가지 전문 분야로 서비스를 구성합니다.'],
    ['Building optimized deep neural networks to extract structural intelligence, detect object outlines, and evaluate big data flows.', 'දත්ත රටා හඳුනාගැනීම, වස්තු හඳුනාගැනීම සහ විශාල දත්ත ප්‍රවාහ විශ්ලේෂණය සඳහා ප්‍රශස්ත ගැඹුරු ස්නායුක ජාල නිර්මාණය.', '데이터 구조 분석, 객체 감지, 대규모 데이터 흐름 평가를 위한 최적화된 심층 신경망을 구축합니다.'],
    ['Model Development', 'ආකෘති සංවර්ධනය', '모델 개발'],
    ['Designing Custom Machine Learning & Deep Learning models optimized for serverless architecture or edge devices.', 'සේවාදායක රහිත ව්‍යුහ හෝ අන්ත උපාංග සඳහා යන්ත්‍ර ඉගෙනුම් සහ ගැඹුරු ඉගෙනුම් ආකෘති නිර්මාණය.', '서버리스 아키텍처와 엣지 기기에 최적화된 맞춤형 머신러닝·딥러닝 모델을 설계합니다.'],
    ['Computer Vision', 'පරිගණක දෘෂ්ටිය', '컴퓨터 비전'],
    ['Developing advanced image recognition, segmentation, object tracking, and spatial mapping filters.', 'උසස් රූප හඳුනාගැනීම, කොටස් කිරීම, වස්තු ලුහුබැඳීම සහ අවකාශ සිතියම්කරණය සංවර්ධනය.', '고급 이미지 인식, 분할, 객체 추적, 공간 매핑 기능을 개발합니다.'],
    ['Data Analytics', 'දත්ත විශ්ලේෂණය', '데이터 분석'],
    ['Custom parsing nodes capable of handling petabyte-scale transactions with Redis caches for lightning-fast speeds.', 'Redis හැඹිලි භාවිතයෙන් පෙටාබයිට් මට්ටමේ දත්ත වේගයෙන් හැසිරවිය හැකි සැකසුම් පද්ධති.', 'Redis 캐시를 활용해 페타바이트 규모의 데이터를 빠르게 처리하는 맞춤형 파싱 시스템을 구축합니다.'],
    ['Connecting physical embedded devices with cloud networks, along with expert technical auditing for corporate setups.', 'කාවැද්දූ උපාංග වලාකුළු ජාලවලට සම්බන්ධ කිරීම සහ ආයතන සඳහා තාක්ෂණික විගණන සේවා.', '임베디드 기기를 클라우드 네트워크에 연결하고 기업 환경의 전문 기술 감사를 수행합니다.'],
    ['IoT integrations', 'IoT ඒකාබද්ධ කිරීම්', 'IoT 통합'],
    ['Developing low-latency firmware and secure telemetry tunnels for smart home appliances, logistics sensors, or factory automation.', 'ස්මාර්ට් නිවාස උපාංග, සැපයුම් සංවේදක සහ කර්මාන්තශාලා ස්වයංක්‍රීයකරණය සඳහා අඩු ප්‍රමාද ස්ථිරාංග සහ ආරක්ෂිත දත්ත සම්බන්ධතා.', '스마트 가전, 물류 센서, 공장 자동화를 위한 저지연 펌웨어와 안전한 원격 측정 통신을 개발합니다.'],
    ['Corporate Integration', 'ආයතනික ඒකාබද්ධ කිරීම', '기업 시스템 통합'],
    ['Integrating proprietary AI scripts with legacy ERP/CRM software stacks without causing workflow interruptions.', 'දැනට පවතින ERP/CRM පද්ධතිවලට කාර්ය ප්‍රවාහයට බාධාවක් නොවන ලෙස AI ඒකාබද්ධ කිරීම.', '업무 흐름을 방해하지 않으면서 기존 ERP/CRM 시스템에 맞춤형 AI를 통합합니다.'],
    ['Custom Software', 'අභිරුචි මෘදුකාංග', '맞춤형 소프트웨어'],
    ['Designing high-performance responsive web portals and native iOS/Android applications styled for reliability.', 'විශ්වාසදායක, ඉහළ කාර්යසාධන ප්‍රතිචාරී වෙබ් ද්වාර සහ iOS/Android යෙදුම් නිර්මාණය.', '신뢰성과 고성능을 갖춘 반응형 웹 포털과 네이티브 iOS/Android 앱을 설계합니다.'],
    ['Web Core Platforms', 'මූලික වෙබ් වේදිකා', '웹 핵심 플랫폼'],
    ['Engineering rapid pages featuring complex user-access controls (RBAC) and Bento-grid layouts.', 'භූමිකා අනුව ප්‍රවේශ පාලනය සහ Bento-grid පිරිසැලසුම් සහිත වේගවත් වෙබ් පිටු නිර්මාණය.', '역할 기반 접근 제어(RBAC)와 벤토 그리드 레이아웃을 갖춘 빠른 웹 페이지를 개발합니다.'],
    ['Mobile Applications', 'ජංගම යෙදුම්', '모바일 애플리케이션'],
    ['Developing secure cross-platform or native application bundles targeting seamless responsiveness.', 'සුමට ප්‍රතිචාරයක් ලබාදෙන ආරක්ෂිත බහු වේදිකා හෝ දේශීය ජංගම යෙදුම් සංවර්ධනය.', '원활한 반응성을 갖춘 안전한 크로스 플랫폼 또는 네이티브 앱을 개발합니다.'],
    ['Building content generation pipelines, backed by guaranteed technical assistance contracts (SLA).', 'තාක්ෂණික සහාය ගිවිසුම් සමඟ අන්තර්ගත ජනන ක්‍රියාවලි ගොඩනැගීම.', '기술 지원 SLA로 뒷받침되는 콘텐츠 생성 파이프라인을 구축합니다.'],
    ['Digital Video Production', 'ඩිජිටල් වීඩියෝ නිෂ්පාදනය', '디지털 영상 제작'],
    ['Automated media pipelines processing AI-powered visual assets and localized language synthesis.', 'AI දෘශ්‍ය අන්තර්ගත සහ දේශීය භාෂා හඬ නිර්මාණය සඳහා ස්වයංක්‍රීය මාධ්‍ය ක්‍රියාවලි.', 'AI 시각 자료와 현지 언어 음성 합성을 처리하는 자동화 미디어 파이프라인을 제공합니다.'],
    ['24/7 SLA Support', 'පැය 24 SLA සහාය', '24시간 SLA 지원'],
    ['Guaranteed round-the-clock maintenance blocks monitoring server logs, cache structures, and database query latency.', 'සේවාදායක වාර්තා, හැඹිලි සහ දත්ත සමුදා ප්‍රමාදයන් නිරීක්ෂණය කරන පැය 24 නඩත්තු සේවා.', '서버 로그, 캐시 구조, 데이터베이스 쿼리 지연을 모니터링하는 24시간 유지보수를 제공합니다.'],
    ['Interactive AI Hub', 'අන්තර්ක්‍රියාකාරී AI මෙවලම්', '대화형 AI 허브'],
    ['Exit Hub', 'මුල් පිටුවට', '홈으로'],
    ['Select AI Assistant', 'AI සහායකයා තෝරන්න', 'AI 도우미 선택'],
    ['Visa pathways & checklists', 'වීසා ක්‍රමවේද සහ ලේඛන', '비자 경로 및 준비 서류'],
    ['K-Driving Licence', 'කොරියා රියදුරු බලපත්‍ර', '한국 운전면허'],
    ['License exchange & exams', 'බලපත්‍ර මාරු කිරීම සහ විභාග', '면허 교환 및 시험'],
    ['Interactive Quick Tools', 'ඉක්මන් මෙවලම්', '빠른 대화형 도구'],
    ['Interactive', 'අන්තර්ක්‍රියාකාරී', '대화형'],
    ['Simulate E-9 to E-7-4 point conversion or check student visa transitions.', 'E-9 සිට E-7-4 ලකුණු හෝ ශිෂ්‍ය වීසා මාරු කිරීම් ආදර්ශනය කරන්න.', 'E-9에서 E-7-4로의 점수 전환 또는 학생 비자 변경을 시뮬레이션합니다.'],
    ['Tracker', 'ප්‍රගති පරීක්ෂක', '진행 확인'],
    ['Follow the document checklist parameters to exchange Sri Lankan license.', 'ශ්‍රී ලංකා බලපත්‍රය මාරු කිරීමට අවශ්‍ය ලේඛන ලැයිස්තුව අනුගමනය කරන්න.', '스리랑카 면허 교환에 필요한 서류를 확인하세요.'],
    ['Powered by Vector Labs AI Systems', 'Vector Labs AI පද්ධති මගින් බලගැන්වේ', 'Vector Labs AI 시스템 제공'],
    ['Visa', 'වීසා', '비자'],
    ['Licence', 'බලපත්‍ර', '면허'],
    ['Suggested Queries', 'යෝජිත ප්‍රශ්න', '추천 질문'],
    ['AI Assistant is writing...', 'AI සහායකයා පිළිතුර සකසමින්...', 'AI 도우미가 답변을 작성 중입니다...'],
    ['SYSTEM SPECIFICATIONS', 'පද්ධති පිරිවිතර', '시스템 사양'],
    ['SERVICE API', 'සේවා API', '서비스 API'],
    ['SECURE STORAGE', 'ආරක්ෂිත ගබඩාව', '보안 저장소'],
    ['LOCAL ENVIRONMENT', 'දේශීය පරිසරය', '로컬 환경'],
    ['ONLINE', 'සබැඳියි', '온라인'],
    ['Send', 'යවන්න', '보내기'],
    ['Toggle Navigation Menu', 'සංචාලන මෙනුව විවෘත / වසා දමන්න', '탐색 메뉴 열기 / 닫기'],
    ['💡 Visa Eligibility Calculator', '💡 වීසා සුදුසුකම් ගණකය', '💡 비자 자격 계산기'],
    ['Select Current Status:', 'වත්මන් තත්ත්වය තෝරන්න:', '현재 체류 자격:'],
    ['E-9 Work Visa Holder', 'E-9 සේවා වීසා හිමියෙක්', 'E-9 취업 비자 소지자'],
    ['D-2 Academic Student', 'D-2 විශ්වවිද්‍යාල ශිෂ්‍යයෙක්', 'D-2 유학생'],
    ['D-10 Job Seeker', 'D-10 රැකියා සොයන්නෙක්', 'D-10 구직자'],
    ['Korean Language (TOPIK):', 'කොරියානු භාෂා ප්‍රවීණතාවය (TOPIK):', '한국어 능력(TOPIK):'],
    ['No score / Level 1', 'TOPIK මට්ටම 1 / ලකුණු නැත', '점수 없음 / 1급'],
    ['TOPIK Level 2', 'TOPIK මට්ටම 2', 'TOPIK 2급'],
    ['TOPIK Level 3', 'TOPIK මට්ටම 3', 'TOPIK 3급'],
    ['TOPIK Level 4', 'TOPIK මට්ටම 4', 'TOPIK 4급'],
    ['TOPIK Level 5 or higher', 'TOPIK මට්ටම 5 හෝ ඉහළ', 'TOPIK 5급 이상'],
    ['Work Experience in Korea:', 'කොරියාවේ සේවා කාලය:', '한국 근무 경력:'],
    ['Under 2 years', 'වසර 2 ට අඩු', '2년 미만'],
    ['2 to 4 years', 'වසර 2 - 4 ත් අතර', '2~4년'],
    ['4 years or more', 'වසර 4 ක් හෝ ඊට වැඩි', '4년 이상'],
    ['Evaluate Eligibility', 'සුදුසුකම් ගණනය කරන්න', '자격 평가'],
    ['🚗 Licence Exchange Checklist', '🚗 බලපත්‍ර ලේඛන පරීක්ෂකය', '🚗 면허 교환 준비 서류'],
    ['Check off items as you gather them for your application at the KoROAD office:', 'රියදුරු බලපත්‍ර කාර්යාලයට යාමට පෙර සූදානම් කළ ලියකියවිලි ලකුණු කරන්න:', '운전면허시험장 신청에 필요한 서류를 준비하면서 체크하세요:'],
    ['Original Home Country Licence (Valid)', 'ලංකාවේ වලංගු මුල් රියදුරු බලපත්‍රය', '유효한 본국 운전면허증 원본'],
    ['Embassy Certificate (Verification letter)', 'කොරියාවේ ලංකා තානාපති කාර්යාල ලිපිය', '대사관 확인서'],
    ['Passport (Original & Valid)', 'විදේශ ගමන් බලපත්‍රය (Passport)', '유효한 여권 원본'],
    ['Alien Registration Card (ARC)', 'විදේශික හැඳුනුම්පත (ARC)', '외국인등록증(ARC)'],
    ['Fact Sheet of Entry & Exit (출입국사실증명)', 'ප්‍රවේශ සහ නික්මවීමේ සහතික ලිපිය', '출입국사실증명서'],
    ['3 Photos (3.5 x 4.5 cm)', 'ඡායාරූප 3 ක් (3.5 x 4.5 cm)', '사진 3장(3.5 x 4.5cm)'],
    ['Processing Fee (~15,000 KRW cash/card)', 'අයදුම්පත් ගාස්තුව (වොන් 15,000)', '처리 수수료(약 15,000원, 현금/카드)']
  ];
  const dictionary = new Map(rows.map(([en, si, ko]) => [en, { en, si, ko }]));
  const saved = () => { try { return localStorage.getItem('vl-language'); } catch { return null; } };
  let language = ['en', 'si', 'ko'].includes(saved()) ? saved() : 'en';
  const normalize = text => text.replace(/\s+/g, ' ').trim();
  const originals = new WeakMap();
  function text(value) {
    return dictionary.get(normalize(value))?.[language] ?? value;
  }
  function translate(root, includeManaged = false) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script, style, .language-bar') ||
          (!includeManaged && node.parentElement?.closest('[data-localized]'))) continue;
      const previous = originals.get(node);
      const source = previous && node.nodeValue === previous.applied ? previous.source : node.nodeValue;
      const result = text(source);
      originals.set(node, { source, applied: result });
      if (node.nodeValue !== result) node.nodeValue = result;
    }
    root.querySelectorAll?.('[placeholder], [aria-label]').forEach(element => {
      if (element.closest('.language-bar') || (!includeManaged && element.closest('[data-localized]'))) return;
      ['placeholder', 'aria-label'].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        const key = `original${attribute.replace('-', '')}`;
        element.dataset[key] ??= element.getAttribute(attribute);
        element.setAttribute(attribute, text(element.dataset[key]));
      });
    });
  }
  function setLanguage(next, persist = true) {
    if (!['en', 'si', 'ko'].includes(next)) return;
    language = next;
    document.documentElement.lang = next;
    if (persist) { try { localStorage.setItem('vl-language', next); } catch { /* Private browsing still works. */ } }
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === next));
    });
    translate(document.body);
    const pageTitle = document.title.split(' | ');
    if (!document.documentElement.dataset.englishTitle) document.documentElement.dataset.englishTitle = document.title;
    const englishTitle = document.documentElement.dataset.englishTitle;
    document.title = next === 'en' ? englishTitle : englishTitle.split(' | ').map(part => text(part)).join(' | ');
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { language: next } }));
  }
  window.siteLanguage = { get current() { return language; }, text, translate, setLanguage };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach(button => {
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
    setLanguage(language, false);
  });
})();
