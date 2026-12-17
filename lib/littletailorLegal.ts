// Shared by the English-first and Korean-first support and privacy pages.
// Keep #delete and #choices stable for the stores and check against the app's
// docs/release/privacy-answers.md whenever the SDKs or their settings change.
import type { Block, Lang, LegalDoc } from "@/lib/tinyspaLegal";

export type { Block, Lang, LegalDoc };

export const LITTLETAILOR = {
  base: "/littletailor/",
  name: { en: "Little Tailor", ko: "Little Tailor" },
  supportEmail: "support@miuustudio.com",
  // the same publisher as Tiny Us and Tiny Spa (lib/tinyus.ts TINYUS.legal)
  who: { en: "Miuu Studio, a sole proprietorship in Ontario, Canada", ko: "미우 스튜디오(캐나다 온타리오주 개인사업자)" },
  updated: { en: "December 16, 2026", ko: "2026년 12월 16일" },
} as const;

const email = LITTLETAILOR.supportEmail;

// ---------------------------------------------------------------- Privacy Policy

const PRIVACY_EN: LegalDoc = {
  title: "Privacy Policy",
  updated: LITTLETAILOR.updated.en,
  intro: [
    `This policy explains what Miuu’s Little Tailor (“Little Tailor”) collects, why, who handles it for us, and the choices you have. Little Tailor is made by ${LITTLETAILOR.who.en} (“we”, “us”), which is responsible for your personal information. Questions or privacy requests: ${email}.`,
  ],
  sections: [
    {
      h: "The short version",
      blocks: [
        [
          "You never need to sign in to play. Your shop is saved on your phone.",
          "The game also keeps a backup of your shop in the cloud, under an anonymous account it makes for you (a random ID, no name or email). If you sign in with Apple or Google, you can bring your shop back on a new phone.",
          "We see how the game is played and when it crashes, using Google Firebase. That data uses random IDs, never your name.",
          "Where available, you can buy decorations and cat outfits or choose to watch an ad for a ribbon. You can play without doing either.",
          "To delete your cloud account, open Settings → Cloud save → Delete my cloud save. For ad controls, see “Your choices about ads” below.",
        ],
      ],
    },
    {
      h: "What we collect",
      blocks: [
        "Your game:",
        [
          "Your save includes your shop and its progress, coins, the looks and ribbons you have, and your settings (such as the energy reminder). It’s kept on your phone, and a copy is kept in the cloud (see “Cloud save”).",
          "Messages you send us, for example a support email, and the support code you include.",
        ],
        "Your account, for cloud save:",
        [
          "An anonymous account: the first time the game starts, it makes a random user ID for you. It has no name, email or password.",
          "If you sign in with Apple or Google: the email address Apple or Google gives us (Apple may give a private relay address instead of your real one), the ID Apple or Google uses for you, and your name and profile picture if that account shares them. We use these only to sign you in and to find your account if you ask us for help. The game never shows your name or picture.",
          "With each cloud save: a few details about it (chapter, step, coins, how many looks you have, the save and game versions, iPhone or Android), a random ID the game makes for your phone when it’s installed (not an advertising ID), so two phones don’t overwrite each other’s shop, and a short support code made from your account ID.",
        ],
        "Collected automatically:",
        [
          "Game activity (Firebase Analytics), such as deliveries, progress, cloud saves, offers viewed, looks tried, purchases and ribbon rewards. This may include product, price, currency, game day, chapter, a random app ID, device and app details, language and approximate location inferred from IP. We disable advertising ID collection in Firebase Analytics. Google’s advertising software has separate controls, described below.",
          "Crash reports (Firebase Crashlytics): when the game crashes or hits an error, what went wrong and where, the last few game events before it, a random installation ID, device model, operating system, game version, and details such as free memory and storage.",
        ],
        "We don’t collect your precise location, contacts, photos, microphone or health information.",
      ],
    },
    {
      h: "Cloud save",
      id: "cloud",
      blocks: [
        "Your shop is saved on your phone, and the phone’s copy is always the one you play. To keep it safe, the game also copies it to Google Cloud Firestore when you leave the game (at most every couple of minutes, and only if something changed) and after important moments, over an encrypted connection.",
        [
          "We keep the latest copy and one copy for each of the last 7 days, so a shop that something went wrong with can be brought back. Each daily copy is deleted after 7 days.",
          "If you sign in with Apple or Google, you can load your shop on another phone, or after reinstalling the game.",
          "We don’t give your cloud save to other players or use it for advertising.",
          "Each account has a short support code made from its account ID. Include it when you email us, so we can find your save.",
        ],
        "Open Settings → Cloud save to check the backup, find your support code, sign in or delete your cloud save.",
      ],
    },
    {
      h: "How we use it",
      blocks: [
        [
          "To run Little Tailor: save your shop, back it up, and bring it back when you ask.",
          "To understand how the game is played and what to improve, for example where new players get stuck, and to find and fix crashes.",
          "To deliver and restore purchases, offer optional ribbon ads, measure their performance and detect fraud.",
          "To answer you when you contact us.",
          "To keep the game working, prevent abuse and follow the law.",
        ],
        "We don’t make decisions about you based only on automated processing that have legal or similarly significant effects.",
      ],
    },
    {
      h: "Who handles it",
      blocks: [
        "The companies that help us run Little Tailor:",
        [
          "Google (Firebase Authentication and Cloud Firestore): your account, sign-in with Apple or Google, and your cloud save. Google stores them for us and doesn’t use them for its own purposes.",
          "Google (Firebase Analytics and Firebase Crashlytics): game activity and crash reports, processed for us. Sharing Analytics data with other Google products is turned off.",
          "Google AdMob and its ad partners, for consent, ad delivery, measurement, personalization where allowed, security and fraud prevention. Google describes its practices at policies.google.com/technologies/partner-sites. Where Google shows a consent form, open the partner list to see who may receive data.",
          "Apple and Google handle sign-in when you choose it. The App Store or Google Play processes purchases under its own privacy policy (apple.com/legal/privacy or policies.google.com/privacy).",
        ],
        "We may also share information if the law requires it, to protect people’s safety or our rights, or as part of a merger or sale of the business (we’ll tell you first if this policy would change).",
        "We don’t sell your information for money. Some US states consider sharing identifiers and activity for targeted advertising a sale or sharing. See the choices below to opt out.",
      ],
    },
    {
      h: "Optional purchases",
      blocks: [
        "In versions with purchases, the store checks what you own when the game connects. It gives the game product IDs, purchase status and transaction details to unlock or restore your items. We don’t receive your card number. Your save records the items you own.",
        "When analytics is enabled, Firebase may record purchase events and revenue. On iPhone the game passes a new purchase’s transaction ID to Firebase for this purpose. Restore purchases from Settings using the same store account.",
      ],
    },
    {
      h: "Ribbon ads and consent",
      blocks: [
        "In versions with ads, the game checks with Google at launch to see which privacy choices apply. Google’s consent service can use your IP address, device and app details, and saved choices for this check. The game can preload an ad before you tap if your settings allow it. A video plays only when you choose to watch one.",
        "When an ad loads or plays, Google AdMob and its partners may receive your IP address and approximate location, device or app identifiers, app and device details, ad views and taps, and diagnostics such as crashes and load times. These identifiers may include the Android advertising ID or, if you allow tracking, the iPhone advertising ID.",
        "Where permitted, ad partners can combine these signals with activity across other companies’ apps and websites to personalize and measure ads. Non-personalized ads can still use information such as your approximate location and device data for delivery, frequency limits, measurement and fraud prevention.",
      ],
    },
    {
      h: "Your choices about ads",
      id: "choices",
      blocks: [
        "You can skip ads and still play. Declining tracking does not reduce the ribbon reward for a completed ad. Ad availability can vary.",
        [
          "Where Google asks for consent, including the EEA, UK and Switzerland, choose “Consent”, “Do not consent” or “Manage options”. Where available, reopen the form in Settings → Privacy choices to withdraw consent or object to a partner’s use of data.",
          "On iPhone, use Settings → Privacy & Security → Tracking to change whether Little Tailor may track activity across companies’ apps and sites. If you decline, the game requests non-personalized ads.",
          "On Android, search your phone’s Settings for “Ads” to manage or delete your advertising ID. The path depends on your Android version.",
          `You can also adjust Google’s ad settings at myadcenter.google.com or contact ${email} for help with a privacy request.`,
        ],
      ],
    },
    {
      h: "How long we keep it",
      blocks: [
        [
          "Your save on your phone: until you delete the game. It may also be in your phone’s own backup (iCloud or Google), which you control.",
          "Your account and cloud save: until you delete them or ask us to. Daily copies: 7 days.",
          "Game activity (Firebase Analytics): up to 14 months.",
          "Crash reports (Firebase Crashlytics): 90 days.",
          "The items you own stay in your save. The stores keep their own transaction records. Google and its partners retain advertising data according to their policies and the purposes above. See policies.google.com/technologies/retention and the partner list in the consent form.",
          "Support emails: as long as we need them to help you, and no longer than 3 years.",
        ],
      ],
    },
    {
      h: "Deleting your data",
      id: "delete",
      blocks: [
        `Email ${email} with the subject “Delete my Little Tailor data”. Include your support code if you have it, or the email address of the Apple or Google account you signed in with. We’ll delete your account, your cloud save and its daily copies within 30 days (10 days in Korea) and tell you when it’s done.`,
        "Your shop stays on your phone. You can keep playing. Backups stop until you link an account again. Deleting the game from your phone deletes the save on it.",
        "You can also delete it directly in Settings → Cloud save → Delete my cloud save. This does not cancel or refund purchases, erase store records or delete data held independently by ad partners.",
        "Game activity and crash reports use random IDs. We can’t look them up by email. They expire on the schedule above. The game gets new random IDs if you install it again.",
      ],
    },
    {
      h: "Your rights",
      blocks: [
        `Depending on where you live, you may have the right to access, correct, download or delete your personal information, to object to or limit some uses, and to withdraw consent. Email ${email} and we’ll help. We’ll answer within one month, or sooner where your local law requires (for example, 10 days in Korea and 15 days in Brazil), and we may extend this where the law allows. We may need to confirm it’s you first. We won’t treat you differently for using these rights.`,
        "EEA, UK and Switzerland. Here’s the legal basis for each way we use your information:",
        [
          "We use your account and save to provide the game and fulfil purchases you request (contract).",
          "Where required, we ask for consent to store or read information on your device, use analytics, and personalize and measure ads. Withdrawing consent does not affect previous processing.",
          "We rely on our legitimate interests in fixing crashes, securing the game, preventing fraud and answering support requests. You can object by emailing us.",
        ],
        "You can also ask for a copy of your information in a portable format, and you can complain to your local data protection authority.",
        "United States. Depending on your state, you can ask what personal information we collect, use and disclose; get a copy, and correct or delete it. You may also opt out of sale, sharing or targeted advertising using the controls above or by contacting us. You can use an authorized agent. If we turn down your request, you can appeal by replying to our answer with “Appeal”, and if you’re still not happy you can contact your state attorney general.",
        "Canada. We handle personal information under Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and, for people in Quebec, Quebec’s private-sector privacy law. If you’re not happy with our answer, you can complain to the Office of the Privacy Commissioner of Canada (priv.gc.ca) or, in Quebec, the Commission d’accès à l’information (cai.gouv.qc.ca).",
        "Korea. The Korean version of this policy (한국어) sets out what Korea’s Personal Information Protection Act asks for, and applies if you live in Korea.",
        "Japan. Cloud saves are stored in the United States. Our providers are bound by contract to protect it to the standard of Japanese law, and we’ll give you details on request.",
        "Brazil. Our data protection contact (encarregado) is our Privacy Officer (see below).",
      ],
    },
    {
      h: "Children",
      blocks: [
        "Little Tailor isn’t directed at children under 13 (under 14 in Korea), and we don’t knowingly collect personal information from them. If you think a child has signed in or sent us personal information, email us and we’ll delete it.",
      ],
    },
    {
      h: "Security and where data is stored",
      blocks: [
        "Google stores cloud saves in the United States. Other data, including ad and purchase information, may be processed in the United States and other countries where our providers operate. Data is encrypted in transit. Google encrypts cloud saves at rest. At Miuu Studio, access is limited to those who need it. No system is perfectly secure, so please keep your Apple or Google account safe.",
        "We’re based in Canada. If you live in Canada, this means your information is stored and used outside your province and outside Canada, and it may be accessed there by courts, law enforcement and national security authorities under US law. Where the law requires, we use safeguards such as standard contractual clauses for transfers.",
      ],
    },
    {
      h: "Changes",
      blocks: ["If we change this policy, we’ll update the date at the top. If the change is significant, we’ll also tell you in the game."],
    },
    {
      h: "Privacy Officer",
      blocks: [
        `The owner of Miuu Studio is responsible for protecting personal information at Little Tailor (in Quebec: the person in charge of the protection of personal information; in Brazil: the encarregado). Contact: ${email}.`,
      ],
    },
    {
      h: "Contact",
      blocks: [`${LITTLETAILOR.who.en}. Email ${email}. We’re happy to help. Our mailing address is available on request.`],
    },
  ],
};

const PRIVACY_KO: LegalDoc = {
  title: "개인정보처리방침",
  updated: LITTLETAILOR.updated.ko,
  intro: [
    `${LITTLETAILOR.who.ko}(이하 “회사”)는 Miuu’s Little Tailor(이하 “게임”) 이용자의 개인정보를 「개인정보 보호법」 등 관련 법령에 따라 처리합니다. 이 방침은 회사가 어떤 개인정보를 왜 처리하는지, 누구에게 처리를 맡기는지, 이용자가 무엇을 선택할 수 있는지 알려 드립니다. 문의: ${email}`,
  ],
  sections: [
    {
      h: "한눈에 보기",
      blocks: [
        [
          "게임은 로그인 없이 할 수 있습니다. 가게는 휴대폰에 저장됩니다.",
          "게임은 가게를 클라우드에도 백업합니다. 이때 게임이 자동으로 만드는 익명 계정(무작위 ID, 이름·이메일 없음)을 씁니다. Apple 또는 Google로 로그인하면 새 휴대폰에서도 가게를 불러올 수 있습니다.",
          "게임 이용 현황과 오류는 Google Firebase로 확인합니다. 이 정보에는 이름이 아닌 무작위 ID만 쓰입니다.",
          "기능이 제공되는 버전에서는 가게 장식과 고양이 의상을 구매하거나 광고를 보고 리본을 받을 수 있습니다. 구매하거나 광고를 보지 않아도 게임을 즐길 수 있습니다.",
          `설정 → 클라우드 저장 → 클라우드 저장 데이터 삭제에서 계정과 백업을 삭제하거나 ${email}로 삭제를 요청할 수 있습니다.`,
        ],
      ],
    },
    {
      h: "1. 처리하는 개인정보 항목과 수집 방법",
      blocks: [
        "게임 이용 정보 (게임이 직접 생성):",
        [
          "저장 데이터: 가게와 진행 상황, 코인, 보유한 룩과 리본, 설정(에너지 충전 알림 등). 휴대폰에 저장되고, 사본이 클라우드에 저장됩니다.",
          "구매 기능이 있는 버전에서는 게임이 스토어에 연결될 때 보유 상품을 확인합니다. 게임은 App Store 또는 Google Play에서 상품 ID, 구매 상태, 거래 정보를 받아 상품을 지급하거나 복원합니다. 결제는 스토어가 처리하며 회사는 카드 번호를 받지 않습니다. 보유 상품은 게임에 저장됩니다.",
          "분석 기능이 켜져 있으면 Firebase에 구매 내역과 매출이 기록될 수 있습니다. iPhone에서는 새로 구매한 상품의 거래 ID를 이 목적으로 Firebase에 전달합니다.",
          "문의 정보: 이용자가 보낸 이메일 주소, 문의 내용, 지원 코드.",
        ],
        "클라우드 저장을 위한 계정:",
        [
          "익명 계정: 게임을 처음 실행할 때 자동으로 만드는 무작위 사용자 ID. 이름·이메일·비밀번호는 없습니다.",
          "Apple 또는 Google로 로그인한 경우(선택): Apple 또는 Google이 제공하는 이메일 주소(Apple은 실제 주소 대신 비공개 전달 주소를 줄 수 있습니다), Apple·Google의 사용자 식별자, 해당 계정이 제공하는 경우 이름과 프로필 사진. 로그인과 이용자 문의 시 계정 확인에만 쓰며, 게임에 이름이나 사진을 보여주지 않습니다.",
          "클라우드 저장 시: 저장 요약(챕터, 단계, 코인, 보유한 룩 수, 저장·게임 버전, iPhone/Android 구분), 설치할 때 만드는 무작위 기기 ID(광고 식별자가 아닙니다. 두 휴대폰이 서로의 가게를 덮어쓰지 않게 하는 데 씁니다), 계정 ID로 만든 짧은 지원 코드.",
        ],
        "자동으로 수집되는 정보:",
        [
          "게임 이용 기록(Firebase 애널리틱스)에는 배달, 게임 진행, 클라우드 저장, 상품 보기, 꾸미기 미리 보기, 구매 및 리본 지급 내역이 포함될 수 있습니다. 상품, 가격, 통화, 챕터, 게임 내 날짜, 무작위 앱 ID, 기기·앱 정보, 언어, IP 주소로 추정한 대략적인 위치가 함께 기록될 수 있습니다. Firebase 애널리틱스의 광고 식별자 수집 기능은 꺼져 있습니다. 동의가 필요한 지역에서는 기기 정보의 저장과 접근, 이용 분석, 맞춤형 광고 및 광고 효과 측정에 관한 선택이 적용됩니다. Google의 광고 서비스가 처리하는 정보는 8항에서 설명합니다.",
          "오류 기록(Firebase Crashlytics): 게임이 멈추거나 오류가 났을 때 무엇이 어디서 잘못됐는지, 직전의 게임 기록 몇 건, 무작위 설치 ID, 기기 모델, 운영체제, 게임 버전, 남은 메모리·저장 공간 등.",
        ],
        "정확한 위치, 연락처, 사진, 마이크, 건강 정보, 주민등록번호는 수집하지 않습니다.",
      ],
    },
    {
      h: "2. 처리 목적",
      blocks: [
        [
          "게임 제공: 가게 저장·백업, 이용자가 요청할 때 가게 복원",
          "게임 이용 분석과 개선(새 이용자가 어디서 막히는지 등), 오류 확인과 수정",
          "구매 상품의 지급 및 복원, 선택형 리본 광고의 제공과 성과 측정, 허용된 경우 맞춤형 광고 제공",
          "문의 응대",
          "서비스 안정성 유지, 부정 이용 방지, 법령 준수",
        ],
        "회사는 이용자에게 법적 효력이나 그에 준하는 중대한 영향을 미치는 결정을 자동화된 처리만으로 하지 않습니다.",
      ],
    },
    {
      h: "3. 보유 및 이용 기간",
      blocks: [
        [
          "휴대폰의 저장 데이터: 게임을 삭제할 때까지. 이용자가 관리하는 휴대폰 백업(iCloud, Google)에 포함될 수 있습니다.",
          "계정과 클라우드 저장: 직접 삭제하거나 삭제를 요청할 때까지. 일별 사본은 7일.",
          "게임 이용 기록(Firebase 애널리틱스): 최대 14개월",
          "오류 기록(Firebase Crashlytics): 90일",
          "보유 상품은 저장 데이터와 같은 기간 동안 보관합니다. 각 스토어는 자체 방침에 따라 거래 기록을 보관합니다.",
          "Google과 광고 파트너는 아래 8항의 목적과 각자의 개인정보처리방침에 따라 광고 정보를 보관합니다. Google의 보유 기준은 policies.google.com/technologies/retention 에서, 광고 파트너별 방침은 동의 화면의 파트너 목록에서 확인할 수 있습니다.",
          "문의 이메일: 응대에 필요한 기간, 최대 3년",
        ],
        "다른 법령에서 보관을 요구하는 경우에는 그 기간 동안 보관합니다.",
      ],
    },
    {
      h: "4. 파기 절차 및 방법",
      blocks: [
        "보유 기간이 끝나거나 처리 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제하며, 종이 문서는 만들지 않습니다.",
      ],
    },
    {
      h: "5. 개인정보의 제3자 제공",
      blocks: [
        "결제는 Apple 또는 Google이 처리합니다. 각 스토어의 개인정보 처리에 관한 사항은 apple.com/legal/privacy 및 policies.google.com/privacy 에서 확인할 수 있습니다.",
        "광고 기능이 있는 버전에서는 Google LLC(AdMob)와 광고 파트너가 아래 8항의 정보를 기기에서 직접 수집하거나 서로 공유할 수 있습니다. Google 동의 화면이 표시되는 경우 파트너 목록에서 각 업체와 처리 목적을 확인하고 선택할 수 있습니다. 회사는 클라우드에 저장된 가게 데이터를 광고용으로 제공하지 않습니다.",
        "이 밖에 법령에서 요구하는 경우 관계 기관에 정보를 제공할 수 있습니다.",
      ],
    },
    {
      h: "6. 개인정보 처리 위탁",
      blocks: [
        "회사는 게임 운영을 위해 다음과 같이 개인정보 처리를 위탁합니다. 수탁자가 개인정보를 안전하게 처리하도록 계약으로 정하고 관리합니다.",
        [
          "Google LLC — Firebase Authentication(계정, Apple·Google 로그인), Cloud Firestore(클라우드 저장), Firebase 애널리틱스(게임 이용 분석), Firebase Crashlytics(오류 분석)",
        ],
      ],
    },
    {
      h: "7. 개인정보의 국외 이전",
      blocks: [
        "게임 제공을 위해 계정과 저장 데이터를 Google에 위탁해 국외에 보관합니다. Firebase 서비스에 전송되는 정보는 다음과 같습니다.",
        [
          "이전받는 자: Google LLC (개인정보 문의: support.google.com/policies/contact/general_privacy_form)",
          "이전 국가: 미국 (Cloud Firestore는 Google의 nam5 멀티 리전)",
          "이전 일시와 방법: 게임을 이용할 때 수시로, 암호화된 네트워크를 통해 전송",
          "이전 항목: 익명 계정 ID, 로그인한 경우 이메일 주소·Apple/Google 사용자 식별자·이름·프로필 사진, 저장 데이터와 저장 요약, 기기 ID, 지원 코드, 게임 이용 기록(분석이 켜져 있으면 구매·광고 보상 내역과 iPhone의 신규 구매 거래 ID 포함), 오류 기록, 기기·앱 정보, IP 주소",
          "이전 목적: 계정과 클라우드 저장 보관, 게임 이용 분석, 오류 분석",
          "보유 기간: ‘3. 보유 및 이용 기간’과 같음",
        ],
        "국외 이전을 거부하려면 게임 이용을 중단하거나, 클라우드 저장 삭제를 요청하면 됩니다. 클라우드 저장을 삭제해도 휴대폰에서는 계속 게임할 수 있지만, 가게를 새 휴대폰으로 옮길 수 없습니다. 게임을 실행하면 오류 정보 등이 전송될 수 있습니다. 국외 이전에 관한 문의나 처리 정지 요청은 아래 개인정보 보호책임자에게 보내 주세요.",
        "결제 및 광고 정보는 각 스토어, Google과 광고 파트너가 미국 등 서비스를 운영하는 국가에서 처리할 수 있습니다. 각 업체의 방침과 선택 방법은 5항과 8항을 참고해 주세요.",
      ],
    },
    {
      h: "8. 리본 광고와 개인정보 선택",
      id: "choices",
      blocks: [
        "광고를 보지 않아도 게임을 계속할 수 있습니다. 추적을 거부해도 광고를 끝까지 봤을 때 받는 리본 수는 같습니다. 상황에 따라 광고가 제공되지 않을 수 있습니다.",
        [
          "유럽경제지역(EEA), 영국, 스위스 등에서 Google 동의 화면이 영어로 표시되면 ‘Consent’는 동의, ‘Do not consent’는 거부, ‘Manage options’는 항목별 설정입니다. 설정 → 개인정보 선택 메뉴가 표시되는 경우 여기서 동의를 철회하거나 파트너의 정보 처리에 이의를 제기할 수 있습니다.",
          "iPhone에서는 설정 → 개인정보 보호 및 보안 → 추적에서 Little Tailor의 추적 권한을 변경할 수 있습니다. 추적을 거부하면 게임은 맞춤형이 아닌 광고를 요청합니다.",
          "Android에서는 휴대폰 설정에서 ‘광고’를 검색해 광고 ID를 관리하거나 삭제할 수 있습니다. 버전에 따라 경로가 다를 수 있습니다.",
          `Google 광고 설정은 myadcenter.google.com 에서도 변경할 수 있습니다. 도움이 필요하면 ${email}로 문의해 주세요.`,
        ],
        "광고 기능이 있는 버전은 실행 시 어떤 동의 절차가 필요한지 Google에 확인합니다. 이때 IP 주소, 기기·앱 정보, 이전 선택 내역을 사용할 수 있습니다. 설정에 따라 광고를 미리 불러올 수 있지만, 영상은 이용자가 보기를 선택해야 재생됩니다.",
        "광고를 불러오거나 재생할 때 Google AdMob과 광고 파트너는 IP 주소와 대략적인 위치, 기기 또는 앱 식별자, 기기·앱 정보, 광고 시청·클릭 기록 등 행태정보, 오류와 로딩 시간 등 진단 정보를 처리할 수 있습니다. 식별자에는 Android 광고 ID와 추적을 허용한 경우의 iPhone 광고 식별자가 포함될 수 있습니다.",
        "허용된 경우 다른 회사의 앱과 웹사이트에서 이루어진 활동과 이 정보를 결합해 맞춤형 광고를 제공하고 효과를 측정할 수 있습니다. 맞춤형 광고를 거절해도 광고 전송, 노출 횟수 제한, 효과 측정, 부정 이용 방지를 위해 대략적인 위치와 기기 정보 등을 사용할 수 있습니다. 자세한 내용은 policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다.",
      ],
    },
    {
      h: "9. 이용자의 권리와 행사 방법",
      blocks: [
        `이용자(만 14세 미만은 법정대리인)는 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요구하거나 동의를 철회할 수 있습니다. ${email}로 요청하시면 본인임을 확인한 뒤 10일 안에 답변하고 조치합니다. 대리인을 통해 요청할 수도 있습니다.`,
      ],
    },
    {
      h: "10. 계정과 클라우드 저장 삭제",
      id: "delete",
      blocks: [
        `${email}로 제목을 “Little Tailor 데이터 삭제”로 하고, 지원 코드가 있으면 지원 코드를, 없으면 로그인에 쓴 Apple 또는 Google 계정의 이메일 주소를 함께 보내 주세요. 10일 안에 계정, 클라우드 저장, 일별 사본을 삭제하고 알려 드립니다.`,
        "휴대폰의 가게는 그대로 남아 계속 게임할 수 있고, 백업은 멈춥니다. 게임을 삭제하면 휴대폰의 저장 데이터가 삭제됩니다.",
        "게임에서도 설정 → 클라우드 저장 → 클라우드 저장 데이터 삭제를 눌러 직접 삭제할 수 있습니다. 이 작업은 구매를 취소하거나 환불하지 않으며 스토어의 거래 기록이나 광고 파트너가 별도로 보유한 정보를 삭제하지 않습니다. 같은 스토어 계정으로 설정 → 구매 복원에서 상품을 다시 받을 수 있습니다.",
        "게임 이용 기록과 오류 기록은 계정이 아닌 무작위 ID에 연결되어 있어 이메일로 찾을 수 없으며, 보유 기간이 지나면 삭제됩니다. 게임을 다시 설치하면 새 무작위 ID가 만들어집니다.",
      ],
    },
    {
      h: "11. 안전성 확보 조치",
      blocks: [
        [
          "전송 구간 암호화, 저장 시 암호화(Google 기본 제공)",
          "개인정보에 접근할 수 있는 사람을 필요한 인원으로 제한",
          "수탁자(Google)의 보안 통제 활용",
        ],
      ],
    },
    {
      h: "12. 만 14세 미만 아동",
      blocks: [
        "게임은 만 14세 미만 아동을 대상으로 하지 않으며, 회사는 만 14세 미만 아동의 개인정보를 알면서 수집하지 않습니다. 아동이 로그인했거나 개인정보를 보냈다고 생각되면 알려 주세요. 바로 삭제합니다.",
      ],
    },
    {
      h: "13. 개인정보 보호책임자",
      blocks: [`개인정보 보호책임자: 미우 스튜디오 대표 · ${email}`],
    },
    {
      h: "14. 권익 침해 구제 방법",
      blocks: [
        "개인정보 침해에 대한 상담이나 피해 구제가 필요하면 다음 기관에 문의할 수 있습니다.",
        [
          "개인정보분쟁조정위원회: kopico.go.kr, 1833-6972",
          "개인정보침해신고센터(한국인터넷진흥원): privacy.kisa.or.kr, 국번 없이 118",
          "대검찰청: spo.go.kr, 국번 없이 1301",
          "경찰청: ecrm.police.go.kr, 국번 없이 182",
        ],
      ],
    },
    {
      h: "15. 방침의 변경",
      blocks: [
        `이 방침은 ${LITTLETAILOR.updated.ko}부터 적용됩니다. 내용이 바뀌면 위의 날짜를 고치고, 중요한 변경은 게임 안에서도 알려 드립니다.`,
      ],
    },
  ],
};

export const PRIVACY: Record<Lang, LegalDoc> = { en: PRIVACY_EN, ko: PRIVACY_KO };

// ---------------------------------------------------------------- Support page (/littletailor/)

export type SupportCopy = {
  title: string;
  body: string;
  emailCta: string;
  emailSubject: string;
  include: string;
  faqTitle: string;
  faq: readonly (readonly [string, string])[];
  deleteTitle: string;
  delete: readonly Block[];
  privacy: string;
};

export const SUPPORT: Record<Lang, SupportCopy> = {
  en: {
    title: "Little Tailor support",
    body: "Miuu’s Little Tailor. Merge the materials your cats collect to help Miuu sew outfits and rebuild the shop. Something not working, or have an idea? Email us. We read every message.",
    emailCta: "Email support",
    emailSubject: "Little Tailor support",
    include: "Please tell us your phone model and the game version (at the bottom of Settings), and your support code if you have it.",
    faqTitle: "Common questions",
    faq: [
      [
        "I got a new phone or reinstalled the game. How do I get my shop back?",
        "If you signed in with Apple or Google on your old phone, sign in with the same account and load your shop. If you didn’t sign in, email us with your support code if you have it, and we’ll see what we can do.",
      ],
      [
        "Can I move between iPhone and Android?",
        "Yes. Sign in with Google on both: Sign in with Apple only works on iPhone.",
      ],
      [
        "Are there ads or things to buy?",
        "Where available, you can choose to watch a video for a ribbon or buy decorations and cat outfits. Both are optional. Restore purchases in Settings with the same store account. For ad choices, see the Privacy Policy.",
      ],
      [
        "Does the game need the internet?",
        "You can play offline. Cloud backups, video ads and store purchases need a connection.",
      ],
    ],
    deleteTitle: "Delete your account and data",
    delete: [
      [
        `Email ${email} with the subject “Delete my Little Tailor data”, and your support code if you have it, or the email address of the Apple or Google account you signed in with. We delete your account, cloud save and its daily copies within 30 days (10 days in Korea) and tell you when it’s done. The shop on your phone stays.`,
        "You can also use Settings → Cloud save → Delete my cloud save. This does not cancel purchases or delete the store’s transaction records.",
      ],
      "Game activity and crash reports use random IDs and are deleted after up to 14 months and 90 days. More in the Privacy Policy.",
    ],
    privacy: "Privacy Policy",
  },
  ko: {
    title: "Little Tailor 고객 지원",
    body: "Miuu’s Little Tailor. 고양이들이 모은 재료를 합치면 미유가 이웃들의 옷을 지어요. 주문을 하나씩 마치며 가게를 다시 꾸며 가요. 잘 안 되는 게 있거나 아이디어가 있다면 메일 주세요. 모든 메일을 꼼꼼히 읽어요.",
    emailCta: "메일 보내기",
    emailSubject: "Little Tailor 문의",
    include: "휴대폰 기종, 게임 버전(설정 맨 아래), 지원 코드가 있다면 지원 코드를 함께 알려 주세요.",
    faqTitle: "자주 묻는 질문",
    faq: [
      [
        "휴대폰을 바꿨거나 게임을 다시 설치했어요. 가게를 되찾으려면요?",
        "예전 휴대폰에서 Apple 또는 Google로 로그인했다면, 같은 계정으로 로그인해 가게를 불러오세요. 로그인하지 않았다면 지원 코드가 있을 경우 메일로 보내 주세요. 할 수 있는 방법을 찾아볼게요.",
      ],
      [
        "iPhone과 Android를 오가며 할 수 있나요?",
        "네. 두 휴대폰 모두 Google로 로그인하세요. Apple로 로그인은 iPhone에서만 돼요.",
      ],
      [
        "광고나 유료 상품이 있나요?",
        "기능이 제공되는 버전에서는 광고를 보고 리본을 받거나 가게 장식과 고양이 의상을 살 수 있어요. 둘 다 선택 사항이에요. 같은 스토어 계정으로 설정 → 구매 복원에서 상품을 다시 받을 수 있어요. 광고 관련 선택 방법은 개인정보처리방침을 확인해 주세요.",
      ],
      [
        "인터넷이 꼭 있어야 하나요?",
        "오프라인에서도 게임을 할 수 있어요. 클라우드 백업, 광고 시청, 상품 구매에는 인터넷 연결이 필요해요.",
      ],
    ],
    deleteTitle: "계정과 데이터 삭제",
    delete: [
      [
        `${email}로 제목을 “Little Tailor 데이터 삭제”로 하고, 지원 코드가 있으면 지원 코드를, 없으면 로그인에 쓴 Apple 또는 Google 계정의 이메일 주소를 보내 주세요. 10일 안에 계정, 클라우드 저장, 일별 사본을 삭제하고 알려 드려요. 휴대폰의 가게는 그대로 남아요.`,
        "게임의 설정 → 클라우드 저장 → 클라우드 저장 데이터 삭제에서도 직접 삭제할 수 있어요. 구매가 취소되거나 스토어의 거래 기록이 지워지지는 않아요.",
      ],
      "게임 이용 기록과 오류 기록은 무작위 ID로 남고 각각 최대 14개월, 90일 뒤 삭제돼요. 자세한 내용은 개인정보처리방침에 있어요.",
    ],
    privacy: "개인정보처리방침",
  },
};
