/*
  Static local FAQ for the DEMO chat (/chat).
  This is sample data bundled with the frontend — it is NOT a live AI,
  makes no network calls, and stores nothing.
*/
import type { Lang } from './content'

export interface FaqEntry {
  keywords: string[]
  answer: Record<Lang, string>
}

export const faqSuggestions: Record<Lang, string[]> = {
  vi: [
    'VU AI AGENT CEO là gì?',
    'AI User và AI Builder khác nhau thế nào?',
    'Hiến Pháp Số gồm những gì?',
    'Đội ngũ Agent gồm những ai?',
    'Mục tiêu 40 kết nối là gì?',
    'Angel AI Translator là gì?',
    'Ai khởi xướng dự án này?',
  ],
  en: [
    'What is VU AI AGENT CEO?',
    'How is an AI User different from an AI Builder?',
    'What does the Digital Constitution include?',
    'Who is on the Agent team?',
    'What is the 40-connections goal?',
    'What is Angel AI Translator?',
    'Who initiated this project?',
  ],
}

export const faqEntries: FaqEntry[] = [
  {
    keywords: ['vu ai agent ceo', 'du an nay la gi', 'what is vu', 'gioi thieu du an'],
    answer: {
      vi: 'VU AI AGENT CEO là dự án do Quang Vũ — thành viên LoveHUB & FUN Ecosystem — khởi xướng dưới sự dẫn dắt của Founder Camly Dương. Dự án giúp hành trình chuyển từ AI User (người dùng AI) thành AI Builder (người kiến tạo AI), xây dựng những AI Agent trung thực, dịu ấm và phụng sự con người theo tinh thần Chân – Thiện – Mỹ. Website này đang ở giai đoạn Frontend MVP (demo).',
      en: 'VU AI AGENT CEO is a project initiated by Quang Vũ — a member of LoveHUB & FUN Ecosystem — under the guidance of Founder Camly Dương. It supports the journey from AI User to AI Builder, creating honest, warm AI Agents that serve people in the spirit of Truth – Goodness – Beauty. This website is currently a Frontend MVP (demo).',
    },
  },
  {
    keywords: ['ai user', 'ai builder', 'khac nhau', 'different'],
    answer: {
      vi: 'AI User chủ yếu hỏi AI để nhận câu trả lời có sẵn và phụ thuộc vào công cụ của người khác. AI Builder hiểu cách hệ thống vận hành, thiết kế Agent phục vụ một cộng đồng cụ thể, kiểm chứng nguồn thông tin và chia sẻ giá trị lại cho cộng đồng. Bạn xem bảng so sánh chi tiết ở trang Tầm nhìn nhé.',
      en: 'An AI User mainly asks AI for ready-made answers and depends on other people’s tools. An AI Builder understands how the system works, designs Agents for a specific community, verifies sources, and shares value back. See the detailed comparison on the Vision page.',
    },
  },
  {
    keywords: ['hien phap', 'constitution', 'quan tri', 'governance'],
    answer: {
      vi: 'Hiến Pháp Số FUN AI Agent (v1.0 – 19/12/2026) gồm 7 Điều, 12 Chân lý nền tảng, 10 Nguyên tắc vũ trụ, 8 Câu khẳng định ánh sáng và 8 Nguyên tắc vận hành AI. Ví dụ thực tế: Agent trung thực khi không biết, nhận lỗi và sửa, bảo vệ quyền riêng tư, và việc tài chính/quà tặng luôn chờ con người phê duyệt. Nội dung chi tiết sẽ được nạp từ văn bản chính thức ở giai đoạn sau.',
      en: 'The FUN AI Agent Digital Constitution (v1.0 – 19 Dec 2026) includes 7 Articles, 12 Foundational Truths, 10 Universal Principles, 8 Affirmations of Light, and 8 AI Operating Principles. In practice: the Agent is honest when it does not know, admits and fixes mistakes, protects privacy, and finance/gifting always wait for human approval. Detailed content will be loaded from the official text in a later phase.',
    },
  },
  {
    keywords: ['doi ngu', 'team', 'agent gom', 'research agent', 'connector', 'creative agent'],
    answer: {
      vi: 'Mô hình đội ngũ (demo): Con người (Founder & đồng sáng tạo) dẫn dắt → VU AI Agent CEO điều phối → 4 Agent chuyên môn: Research (nghiên cứu & kiểm chứng), Connector (kết nối & chào đón), Creative (sáng tạo nội dung/học liệu), Support & Compliance (hỗ trợ, kiểm quyền & rủi ro). Quyền quyết định cuối cùng luôn thuộc về con người.',
      en: 'The team model (demo): Humans (Founder & Co-Creators) lead → VU AI Agent CEO coordinates → 4 specialist Agents: Research (research & verification), Connector (connection & welcoming), Creative (content & learning materials), Support & Compliance (support, permissions & risk). Final decisions always belong to humans.',
    },
  },
  {
    keywords: ['40 ket noi', '40 connections', 'muc tieu', 'goal'],
    answer: {
      vi: '40 kết nối có ý nghĩa và tự nguyện là mục tiêu khởi đầu của giai đoạn đầu — ghi rõ là mục tiêu đang hướng tới, chưa phải kết quả đã đạt. Dự án coi trọng chất lượng của từng mối quan hệ hơn tốc độ, và mọi kết nối đều hoàn toàn tự nguyện.',
      en: '40 meaningful, voluntary connections is the initial goal for the first phase — clearly a goal we are working toward, not a result already achieved. The project values the quality of each relationship over speed, and every connection is fully voluntary.',
    },
  },
  {
    keywords: ['angel ai translator', 'translator', 'dich', 'urantia', 'zoom'],
    answer: {
      vi: 'Angel AI Translator hỗ trợ kết nối Anh ↔ Việt cho các buổi học The Urantia Book trên Zoom, giúp bạn bè quốc tế và cộng đồng Việt Nam hiểu nhau qua phụ đề và bản dịch. Đây là ví dụ thực tế cho triết lý của dự án: AI gỡ bỏ rào cản ngôn ngữ để con người đến gần nhau hơn.',
      en: 'Angel AI Translator supports English ↔ Vietnamese connection for The Urantia Book study sessions on Zoom, helping international friends and the Vietnamese community understand each other through captions and translation. It is a real example of the project’s philosophy: AI removes language barriers so people can come closer.',
    },
  },
  {
    keywords: ['ai khoi xuong', 'quang vu', 'camly', 'founder', 'who initiated', 'who founded'],
    answer: {
      vi: 'Dự án do Quang Vũ (Huế, Việt Nam — đang học tập tại Malaysia), thành viên LoveHUB & FUN Ecosystem, khởi xướng dưới sự dẫn dắt của Founder Camly Dương. Bạn có thể đọc thêm ở trang Giới thiệu.',
      en: 'The project was initiated by Quang Vũ (Huế, Vietnam — currently studying in Malaysia), a member of LoveHUB & FUN Ecosystem, under the guidance of Founder Camly Dương. You can read more on the About page.',
    },
  },
  {
    keywords: ['lumo'],
    answer: {
      vi: 'LUMO là dự án AI Agent đi trước, đóng vai trò “phòng thí nghiệm sống”: kết nối bạn bè quốc tế (như Mỹ, Uganda, Ethiopia, Cameroon, Nigeria), hướng dẫn FUN Profile, chia sẻ lịch học The Urantia Book và kết nối Telegram bot cùng Angel AI Translator. Chi tiết ở trang Hành trình.',
      en: 'LUMO is the earlier AI Agent project that served as a “living laboratory”: connecting international friends (such as the USA, Uganda, Ethiopia, Cameroon, and Nigeria), guiding FUN Profile, sharing The Urantia Book study schedule, and connecting a Telegram bot and Angel AI Translator. See the Journey page for details.',
    },
  },
  {
    keywords: ['chan thien my', 'truth goodness beauty', 'gia tri cot loi', 'core values'],
    answer: {
      vi: 'Ba giá trị cốt lõi của dự án là Chân (Truth) — trung thực với sự thật; Thiện (Goodness) — hướng thiện, tôn trọng tự do lựa chọn; và Mỹ (Beauty) — đẹp trong cách làm, dịu ấm trong trải nghiệm.',
      en: 'The project’s three core values are Truth — honesty about what is known and unknown; Goodness — serving people while respecting free choice; and Beauty — warmth and care in how everything is made.',
    },
  },
  {
    keywords: ['demo', 'ai truc tiep', 'live ai', 'that khong', 'real ai'],
    answer: {
      vi: 'Khung trò chuyện này là DEMO: mình trả lời bằng bộ FAQ tĩnh ngay trong trình duyệt của bạn, chưa kết nối AI trực tiếp, không gửi và không lưu dữ liệu. AI trực tiếp thuộc giai đoạn sau, khi có phê duyệt.',
      en: 'This chat frame is a DEMO: I answer from a static FAQ inside your browser, with no live AI connection, and nothing is sent or stored. Live AI belongs to a later phase, pending approval.',
    },
  },
]

/** Lowercase + strip Vietnamese diacritics so keyword matching is forgiving. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
}

export function answerFaq(question: string, lang: Lang): string | null {
  const q = normalize(question)
  let best: FaqEntry | null = null
  let bestScore = 0
  for (const entry of faqEntries) {
    let score = 0
    for (const kw of entry.keywords) {
      if (q.includes(normalize(kw))) score += kw.length
    }
    if (score > bestScore) {
      bestScore = score
      best = entry
    }
  }
  return best ? best.answer[lang] : null
}
