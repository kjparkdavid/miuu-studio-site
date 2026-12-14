// Little Tailor's support page and Privacy Policy (miuustudio.com/littletailor), English and Korean.
// Checked against a build with cloud save on and the money switch off (kjparkdavid/miuu-tailor:
// docs/release/privacy-answers.md and docs/release/analytics-setup.md, PR #190, 2026-12-13). Not reviewed by a lawyer.
//
// As Tiny Spa's (lib/tinyspaLegal.ts): every page shows both languages, English first on /littletailor/…, Korean first
// on /ko/littletailor/…, each under its own anchor (#en, #ko), because the stores link one URL for both.
// Google Play's "Delete account URL" is /littletailor/privacy/#delete.
// Change the policy whenever an SDK or a switch in the game changes, together with privacy-answers.md and both store
// forms. In particular:
// - when the player screens ship (miuu-tailor #179): sign-in, the support code and delete move into Settings → Cloud
//   save; rewrite "Cloud save" and "Deleting your data" (and their Korean) to say so, as Tiny Spa's do;
// - when the money switch goes on: ads and purchases come in; take Tiny Spa's sections for AdMob, purchases, ad
//   choices and the Korean 행태정보 section, and add Terms of Use.
//
// Block syntax (as in tinyusLegal.ts): a string is a paragraph, a string[] a bullet list.

import type { Block, Lang, LegalDoc } from "@/lib/tinyspaLegal";

export type { Block, Lang, LegalDoc };

export const LITTLETAILOR = {
  base: "/littletailor/",
  name: { en: "Little Tailor", ko: "Little Tailor" },
  supportEmail: "support@miuustudio.com",
  // the same publisher as Tiny Us and Tiny Spa (lib/tinyus.ts TINYUS.legal)
  who: { en: "Miuu Studio, a sole proprietorship in Ontario, Canada", ko: "미우 스튜디오(캐나다 온타리오주 개인사업자)" },
  updated: { en: "December 13, 2026", ko: "2026년 12월 13일" },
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
          "Little Tailor has no ads and nothing to buy. We don’t use your advertising ID, and we don’t sell your personal information.",
          `You can have your cloud save and account deleted at any time: email ${email} (see “Deleting your data”).`,
        ],
      ],
    },
    {
      h: "What we collect",
      blocks: [
        "Your game:",
        [
          "Your save: your shop and its progress, coins, the looks and ribbons you have, and your settings (such as the full-basket reminder). It’s kept on your phone, and a copy is kept in the cloud (see “Cloud save”).",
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
          "Game activity (Firebase Analytics): for example opening the game, the tutorial, deliveries to the neighbours, shop steps and chapters, the rag basket, and cloud save steps such as signing in, loading or deleting a save, and how far your phone’s clock is from the server’s. Each event comes with a random app ID, device model, operating system, game version, language, and country or region (worked out from your IP address, which isn’t kept). Firebase Analytics never gets your advertising ID: the iPhone game is built without it, and on Android it’s switched off.",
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
          "Your save is never shared with other players and never used for ads.",
          "Each account has a short support code made from its account ID. Include it when you email us, so we can find your save.",
        ],
        "Signing in, seeing your support code and deleting your cloud save from the game’s Settings (Settings → Cloud save) are coming in an update. Until then, email us for any of them.",
      ],
    },
    {
      h: "How we use it",
      blocks: [
        [
          "To run Little Tailor: save your shop, back it up, and bring it back when you ask.",
          "To understand how the game is played and what to improve, for example where new players get stuck, and to find and fix crashes.",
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
          "Apple and Google: sign-in, if you choose it.",
        ],
        "We may also share information if the law requires it, to protect people’s safety or our rights, or as part of a merger or sale of the business (we’ll tell you first if this policy would change).",
        "We don’t sell or share your personal information for advertising.",
      ],
    },
    {
      h: "Ads and purchases",
      blocks: [
        "Little Tailor has no ads and no in-app purchases today, and doesn’t ask to track you. If we add them, we’ll update this policy before they reach the game and tell you in the game.",
      ],
    },
    {
      h: "How long we keep it",
      blocks: [
        [
          "Your save on your phone: until you delete the game. It may also be in your phone’s own backup (iCloud or Google), which you control.",
          "Your account and cloud save: until you ask us to delete them. Daily copies: 7 days.",
          "Game activity (Firebase Analytics): up to 14 months.",
          "Crash reports (Firebase Crashlytics): 90 days.",
          "Support emails: as long as we need them to help you, and no longer than 3 years.",
        ],
      ],
    },
    {
      h: "Deleting your data",
      id: "delete",
      blocks: [
        `Email ${email} with the subject “Delete my Little Tailor data”. Include your support code if you have it, or the email address of the Apple or Google account you signed in with. We’ll delete your account, your cloud save and its daily copies within 30 days and tell you when it’s done.`,
        "The shop on your phone stays, and you can keep playing; the game stops backing it up. Deleting the game from your phone deletes the save on it.",
        "Coming in an update: delete it yourself in the game, from Settings → Cloud save.",
        "Game activity and crash reports are tied to random IDs, not to your account, so we can’t look them up by your email; they’re deleted on the schedule above. The game gets new random IDs if you install it again.",
      ],
    },
    {
      h: "Your rights",
      blocks: [
        `Depending on where you live, you may have the right to access, correct, download or delete your personal information, to object to or limit some uses, and to withdraw consent. Email ${email} and we’ll help. We’ll answer within one month, or sooner where your local law requires (for example, 10 days in Korea and 15 days in Brazil), and we may extend this where the law allows. We may need to confirm it’s you first. We won’t treat you differently for using these rights.`,
        "EEA, UK and Switzerland. Here’s the legal basis for each way we use your information:",
        [
          "Saving and backing up your shop, and your account: to provide the game you asked for (contract).",
          "Game analytics, crash reports, keeping the game safe and answering your messages: our legitimate interests, which we’ve weighed against yours. You can object anytime by emailing us.",
        ],
        "You can also ask for a copy of your information in a portable format, and you can complain to your local data protection authority.",
        "United States. Depending on your state, you can ask what personal information we collect, use and disclose; get a copy; and correct or delete it. We don’t sell or share it for targeted advertising. You can use an authorized agent. If we turn down your request, you can appeal by replying to our answer with “Appeal”, and if you’re still not happy you can contact your state attorney general.",
        "Canada. We handle personal information under Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and, for people in Quebec, Quebec’s private-sector privacy law. If you’re not happy with our answer, you can complain to the Office of the Privacy Commissioner of Canada (priv.gc.ca) or, in Quebec, the Commission d’accès à l’information (cai.gouv.qc.ca).",
        "Korea. The Korean version of this policy (한국어) sets out what Korea’s Personal Information Protection Act asks for, and applies if you live in Korea.",
        "Japan. Your information is stored in the United States. Our providers are bound by contract to protect it to the standard of Japanese law, and we’ll give you details on request.",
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
        "Your account, cloud save, game activity and crash reports are stored by Google in the United States (Cloud Firestore in Google’s nam5 multi-region). They’re encrypted in transit, and Google encrypts them at rest. Only the people at Miuu Studio who need it can see them. No system is perfectly secure, so please keep your Apple or Google account safe.",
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
          "게임에는 광고와 유료 상품이 없습니다. 광고 식별자를 쓰지 않으며, 개인정보를 판매하지 않습니다.",
          `클라우드 저장과 계정은 언제든지 ${email}로 삭제를 요청할 수 있습니다(‘10. 계정과 클라우드 저장 삭제’ 참고).`,
        ],
      ],
    },
    {
      h: "1. 처리하는 개인정보 항목과 수집 방법",
      blocks: [
        "게임 이용 정보 (게임이 직접 생성):",
        [
          "저장 데이터: 가게와 진행 상황, 코인, 보유한 룩과 리본, 설정(바구니 알림 등). 휴대폰에 저장되고, 사본이 클라우드에 저장됩니다.",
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
          "게임 이용 기록(Firebase 애널리틱스): 게임 실행, 튜토리얼, 이웃에게 옷 전달, 가게 단계와 챕터, 자투리 바구니, 로그인·불러오기·삭제 같은 클라우드 저장 단계, 휴대폰 시계와 서버 시간의 차이 등. 각 기록에는 무작위 앱 ID, 기기 모델, 운영체제, 게임 버전, 언어, IP 주소로 추정한 국가·지역이 함께 수집됩니다(IP 주소 자체는 보관하지 않습니다). Firebase 애널리틱스는 광고 식별자를 받지 않습니다. iPhone 게임은 광고 식별자 없이 만들어졌고, Android에서는 꺼져 있습니다.",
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
          "계정과 클라우드 저장: 이용자가 삭제를 요청할 때까지. 일별 사본은 7일.",
          "게임 이용 기록(Firebase 애널리틱스): 최대 14개월",
          "오류 기록(Firebase Crashlytics): 90일",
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
        "회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따라 요구되는 경우에는 예외로 합니다.",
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
        "게임 제공(계약의 이행)을 위해 다음과 같이 개인정보를 국외로 이전합니다.",
        [
          "이전받는 자: Google LLC (개인정보 문의: support.google.com/policies/contact/general_privacy_form)",
          "이전 국가: 미국 (Cloud Firestore는 Google의 nam5 멀티 리전)",
          "이전 일시와 방법: 게임을 이용할 때 수시로, 암호화된 네트워크를 통해 전송",
          "이전 항목: 익명 계정 ID, 로그인한 경우 이메일 주소·Apple/Google 사용자 식별자·이름·프로필 사진, 저장 데이터와 저장 요약, 기기 ID, 지원 코드, 게임 이용 기록, 오류 기록, 기기·앱 정보, IP 주소",
          "이전 목적: 계정과 클라우드 저장 보관, 게임 이용 분석, 오류 분석",
          "보유 기간: ‘3. 보유 및 이용 기간’과 같음",
        ],
        "국외 이전을 거부하려면 게임 이용을 중단하거나, 클라우드 저장 삭제를 요청하면 됩니다. 클라우드 저장을 삭제해도 휴대폰에서는 계속 게임할 수 있지만, 가게를 새 휴대폰으로 옮길 수 없습니다. 게임 이용 기록과 오류 기록은 게임 운영에 필요해, 이 이전을 거부하면 게임을 이용할 수 없습니다.",
      ],
    },
    {
      h: "8. 자동 수집 장치와 행태정보",
      blocks: [
        "게임은 웹 쿠키를 쓰지 않습니다. 대신 위에서 설명한 앱 안의 무작위 ID를 씁니다. 게임에는 광고가 없고, 광고 식별자나 맞춤형 광고를 위한 행태정보를 수집하지 않습니다. 광고나 유료 상품을 추가하게 되면, 게임에 반영하기 전에 이 방침을 고치고 게임 안에서 알려 드립니다.",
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
        "업데이트 예정: 게임의 설정 → 클라우드 저장에서 직접 삭제할 수 있게 됩니다.",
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
    body: "Miuu’s Little Tailor. The cats drop yarn, trims, cloth and dye; merge them, and Miuu sews clothes for the neighbours, one order at a time, to rebuild the shop. Something not working, or have an idea? Email us. We read every message.",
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
        "Not today. If that changes, we’ll update our Privacy Policy first and tell you in the game.",
      ],
      [
        "Does the game need the internet?",
        "No. You can play offline; the game backs up your shop the next time you’re online.",
      ],
    ],
    deleteTitle: "Delete your account and data",
    delete: [
      [
        `Email ${email} with the subject “Delete my Little Tailor data”, and your support code if you have it, or the email address of the Apple or Google account you signed in with. We delete your account, cloud save and its daily copies within 30 days and tell you when it’s done. The shop on your phone stays.`,
        "Coming in an update: delete it yourself in the game, from Settings → Cloud save.",
      ],
      "Game activity and crash reports use random IDs and are deleted after up to 14 months and 90 days. More in the Privacy Policy.",
    ],
    privacy: "Privacy Policy",
  },
  ko: {
    title: "Little Tailor 고객 지원",
    body: "Miuu’s Little Tailor. 고양이들이 떨어뜨린 실, 장식, 천, 염료를 합치면 미유가 이웃들의 옷을 지어요. 주문을 하나씩 마치며 가게를 다시 꾸며 가요. 잘 안 되는 게 있거나 아이디어가 있다면 메일 주세요. 모든 메일을 꼼꼼히 읽어요.",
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
        "지금은 없어요. 바뀌게 되면 개인정보처리방침을 먼저 고치고 게임 안에서 알려 드릴게요.",
      ],
      [
        "인터넷이 꼭 있어야 하나요?",
        "아니요. 오프라인에서도 할 수 있고, 다음에 인터넷에 연결되면 가게를 백업해요.",
      ],
    ],
    deleteTitle: "계정과 데이터 삭제",
    delete: [
      [
        `${email}로 제목을 “Little Tailor 데이터 삭제”로 하고, 지원 코드가 있으면 지원 코드를, 없으면 로그인에 쓴 Apple 또는 Google 계정의 이메일 주소를 보내 주세요. 10일 안에 계정, 클라우드 저장, 일별 사본을 삭제하고 알려 드려요. 휴대폰의 가게는 그대로 남아요.`,
        "업데이트 예정: 게임의 설정 → 클라우드 저장에서 직접 삭제할 수 있게 돼요.",
      ],
      "게임 이용 기록과 오류 기록은 무작위 ID로 남고 각각 최대 14개월, 90일 뒤 삭제돼요. 자세한 내용은 개인정보처리방침에 있어요.",
    ],
    privacy: "개인정보처리방침",
  },
};
