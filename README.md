# VU AI AGENT CEO

**Từ AI User đến AI Builder — From AI User to AI Builder**

Website giới thiệu dự án **VU AI AGENT CEO**, do **Quang Vũ** (thành viên LoveHUB & FUN Ecosystem, Huế/Malaysia) khởi xướng dưới sự dẫn dắt của Founder **Camly Dương**.

> **Giai đoạn hiện tại: Frontend MVP (Demo / Sandbox).**
> Chỉ gồm giao diện frontend và dữ liệu tĩnh/demo cục bộ.
> Chưa có database, chưa gọi API AI thật, không gắn secret/API key,
> không tích hợp ví/thanh toán/Telegram, chưa deploy/publish chính thức.
> Mọi mục tiêu (ví dụ: 40 kết nối có ý nghĩa và tự nguyện) đều được ghi rõ
> là **mục tiêu khởi đầu**, không phải kết quả đã đạt.

## Tính năng

- **7 trang**: Trang chủ `/`, Tầm nhìn `/vision`, Hiến Pháp Số & Quản trị `/governance`,
  Đội ngũ `/team`, Hành trình `/journey`, Trò chuyện Demo `/chat`, Giới thiệu `/about`.
- **Song ngữ Việt / Anh** (mặc định tiếng Việt), nút chuyển đổi ở header.
- **Sáng / Tối** (Light / Dark), tôn trọng `prefers-reduced-motion`, tương phản hướng tới WCAG AA.
- **Khung trò chuyện Demo** trả lời bằng FAQ tĩnh cục bộ trong trình duyệt,
  gắn nhãn rõ **DEMO / Dữ liệu mẫu tại trình duyệt**; câu hỏi ngoài phạm vi mẫu
  sẽ nhận câu trả lời trung thực rằng demo chưa kết nối AI trực tiếp.
- Responsive cho Desktop (1280px+), Tablet và Mobile (390px).
- Định hướng thẩm mỹ “Ánh sáng – Trí tuệ – Minh bạch – Dịu ấm” (Chân – Thiện – Mỹ),
  tông xanh vũ trụ / sapphire / vàng ánh sáng, không dùng màu đỏ làm màu chính.

## Công nghệ

- React + TypeScript + Vite
- Tailwind CSS (v4) với CSS variables/design tokens trong `src/index.css`
- React Router cho điều hướng đa trang

## Cấu trúc thư mục

```text
├── index.html                  # Entry HTML, fonts, chống nháy theme
├── public/
│   └── favicon.svg             # Biểu tượng ngọn nến
├── src/
│   ├── main.tsx                # Điểm khởi động React
│   ├── App.tsx                 # Router + trạng thái ngôn ngữ/theme
│   ├── context.tsx             # AppContext (lang, theme, nội dung)
│   ├── index.css               # Design tokens + Tailwind + component classes
│   ├── data/
│   │   ├── content.ts          # Toàn bộ nội dung song ngữ VI/EN (tách khỏi UI)
│   │   └── faq.ts              # FAQ tĩnh cho khung trò chuyện Demo
│   ├── components/
│   │   ├── Header.tsx          # Điều hướng, chuyển VI/EN, Sáng/Tối
│   │   ├── Footer.tsx
│   │   └── ui.tsx              # Section, PageHero, GoalCallout, icons
│   └── pages/
│       ├── Home.tsx            # /
│       ├── Vision.tsx          # /vision
│       ├── Governance.tsx      # /governance
│       ├── Team.tsx            # /team
│       ├── Journey.tsx         # /journey
│       ├── Chat.tsx            # /chat (DEMO)
│       └── About.tsx           # /about
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Chạy local

Yêu cầu: Node.js 20+ và npm.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra trong terminal (mặc định <http://localhost:5173>).

Kiểm tra type và build production:

```bash
npm run typecheck
npm run build
npm run preview   # xem thử bản build
```

## Nguyên tắc nội dung & an toàn

- AI là công nghệ hỗ trợ con người; Agent **không** tự xưng thần thánh,
  **không** khẳng định biết chắc Ý Cha Vũ Trụ.
- Tôn trọng tự do lựa chọn và quyền riêng tư; website demo không thu thập dữ liệu người dùng.
- Trung thực số liệu: mục tiêu luôn ghi rõ là mục tiêu.
- Không đưa bất kỳ khóa bí mật (secret/API key) nào vào repository.
  File `.env` và `.env.*` đã được đưa vào `.gitignore`.

## Mốc phát triển giai đoạn sau (chờ phê duyệt)

1. **Tri thức / RAG**: nạp nội dung chi tiết Hiến Pháp Số FUN AI Agent từ văn bản
   chính thức (không tự bịa điều khoản), cơ sở tri thức có kiểm chứng nguồn.
2. **Backend**: Supabase (database, xác thực) khi cần lưu trữ thật,
   với chính sách quyền riêng tư rõ ràng.
3. **AI trực tiếp**: kết nối mô hình AI qua backend an toàn (secret chỉ ở phía server),
   giữ nguyên nhãn minh bạch và cơ chế phê duyệt của con người cho việc quan trọng
   (tài chính, quà tặng, gửi tin ra ngoài).
4. **Triển khai**: Cloudflare (Pages/Workers) sau khi được phê duyệt publish.
5. **Kết nối cộng đồng**: Telegram bot / Angel AI Translator khi người dùng mong muốn,
   luôn dựa trên sự tự nguyện.

---

*Khởi xướng bởi Quang Vũ · LoveHUB & FUN Ecosystem · Founder: Camly Dương*
*Chân – Thiện – Mỹ · Ánh sáng – Trí tuệ – Minh bạch – Dịu ấm*
