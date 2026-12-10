// Nội dung trang /tham-gia — trang bán hàng dạng VSL (video + đăng ký), bố cục
// theo thứ tự các phần của một trang VSL dài: Hero video → Bên trong có gì →
// Dành cho ai → Giá trị → Hai lựa chọn → Ưu đãi → Kết quả → Câu chuyện → FAQ.
//
// QUY TẮC: mọi giá trị `null` là thông tin THẬT còn thiếu (giá, số suất, hạn chót,
// video, cảm nhận học viên, câu chuyện người sáng lập, điều khoản hoàn tiền).
// Khi còn `null`, trang hiển thị khung "[CẦN ĐIỀN]" thay vì bịa số liệu —
// xem docs/PROGRESS.md §Deliberately not built. Điền giá trị thật vào đây là xong,
// không cần sửa code giao diện.

export const vslContent = {
  hero: {
    badge: "Dành cho những người đàn ông đã chán phải bắt đầu lại",
    // Mỗi phần tử là một đoạn của tiêu đề; `highlight: true` sẽ tô màu vàng.
    headline: [
      { text: "Cài đặt ", highlight: false },
      { text: "kỷ luật không cần động lực", highlight: true },
      { text: ", ", highlight: false },
      { text: "một cơ thể giữ lời", highlight: true },
      { text: " và ", highlight: false },
      { text: "sự điềm tĩnh không lay chuyển", highlight: true },
      { text: " — trong 90 ngày", highlight: false },
    ],
    subheadline:
      "Bạn chưa bao giờ thiếu thông tin. Thứ bạn thiếu là sự cài đặt: trình tự đúng, môi trường đúng, và một nhóm đàn ông giữ cùng một tiêu chuẩn với bạn.",
    videoStep: "Bước 1 — Xem toàn bộ video bên dưới",
    // Link nhúng video (YouTube: https://www.youtube.com/embed/VIDEO_ID). null = hiện khung chờ.
    videoEmbedUrl: null as string | null,
    videoPlaceholder: "Video giới thiệu (VSL) — dán link nhúng vào videoEmbedUrl",
  },

  // Hạn chót THẬT của đợt tuyển (ISO, ví dụ "2027-01-15T23:59:00+07:00").
  // null = ẩn đồng hồ đếm ngược. Không dùng đồng hồ giả tự reset.
  enrollmentDeadline: null as string | null,
  countdownLabel: "Đợt tuyển sinh hiện tại đóng sau:",
  countdownEnded: "Đợt tuyển sinh này đã đóng — đăng ký để vào danh sách chờ đợt sau.",

  inside: {
    eyebrow: "Bên trong",
    title: "CHARISMA CODE có gì?",
    highlightLine:
      "90 ngày · 4 Trụ Cột · 3 Giai Đoạn · Nhóm nhỏ 4–6 người · Hỏi đáp trực tiếp với người sáng lập",
    subline: "Mọi thứ cần thiết để biến điều bạn đã biết thành điều bạn thực sự làm mỗi ngày.",
    // Trụ cột 1–4 lấy mô tả từ src/content/method.ts. Hai mục dưới đây bổ sung.
    extraModules: [
      {
        label: "Mô-đun 5",
        title: "Nhóm Nhỏ & Huynh Đệ",
        description: "Đủ lớn để là một tập thể, đủ nhỏ để sự vắng mặt của bạn bị nhận ra.",
        bullets: [
          "Nhóm trách nhiệm (pod) 4–6 người nằm trong cả khoá (cohort).",
          "Cộng đồng riêng tư của khoá — hoạt động suốt 90 ngày và một thời gian sau đó.",
          "Một tuần tệ hại được chặn lại trước khi nó thành một quý tệ hại.",
          "Mạng lưới cựu học viên sau chương trình.",
        ],
      },
      {
        label: "Mô-đun 6",
        title: "Cài Đặt Ba Giai Đoạn",
        description: "Một trình tự có cấu trúc — không phải một đống bài học tung ra cùng lúc.",
        bullets: [
          "DETOX (ngày 1–30): dọn môi trường sống, dựng nền tảng không thể thương lượng.",
          "INSTALL (ngày 31–60): lồng bốn Trụ Cột thành quy trình cố định hằng ngày/hằng tuần.",
          "COMPOUND (ngày 61–90): gỡ giàn giáo, thử hệ thống dưới áp lực thật.",
          "Mỗi giai đoạn chỉ mở khi giai đoạn trước đã chạy ổn.",
        ],
      },
    ],
    imagePlaceholder: "Ảnh minh hoạ",
  },

  forYou: {
    title: "CHARISMA CODE dành cho bạn nếu:",
    items: [
      "Bạn đã nói “Thứ Hai tôi sẽ bắt đầu” quá nhiều lần",
      "Bạn biết mình có thể làm được nhiều hơn thế",
      "Bạn tập theo cảm hứng, không theo lịch",
      "Buổi sáng của bạn bắt đầu bằng một cuộc thương lượng với nút báo lại",
      "Bạn đã đọc, đã xem đủ — nhưng vẫn chưa làm được",
      "Xung quanh bạn không ai giữ bạn đúng tiêu chuẩn",
      "Bạn có người phụ thuộc vào mình và muốn trở thành chỗ dựa vững hơn",
      "Bạn sẵn sàng đầu tư nghiêm túc vào bản thân",
    ],
  },

  value: {
    title: "Giá trị bên trong",
    // `value`: giá trị quy đổi THẬT (ví dụ "5.000.000đ"); null = hiện [CẦN ĐIỀN].
    items: [
      {
        icon: "⚙️",
        name: "Chương trình cài đặt 90 ngày",
        description: "Toàn bộ 4 Trụ Cột, mở theo trình tự DETOX → INSTALL → COMPOUND.",
        value: null as string | null,
      },
      {
        icon: "🛡️",
        name: "Nhóm trách nhiệm 4–6 người",
        description: "Những người nhận ra ngay khi bạn bắt đầu trượt.",
        value: null as string | null,
      },
      {
        icon: "🎙️",
        name: "Hỏi đáp trực tiếp với người sáng lập",
        description: "Mang vấn đề thật của bạn đến, nhận câu trả lời thật.",
        value: null as string | null,
      },
      {
        icon: "📋",
        name: "Bộ mẫu theo dõi & đánh giá",
        description: "Biến tiêu chuẩn thành thứ nhìn thấy được trên giấy.",
        value: null as string | null,
      },
      {
        icon: "🗣️",
        name: "Kịch bản cho những cuộc nói chuyện khó",
        description: "Công cụ cho Trụ Cột Giao Tiếp — nói điều cần nói, đúng cách.",
        value: null as string | null,
      },
      {
        icon: "🤝",
        name: "Cộng đồng huynh đệ của khoá",
        description: "Những người đàn ông cùng sứ mệnh. Tiêu chuẩn cao, không ngoại lệ.",
        value: "Vô giá",
      },
    ],
    totalLabel: "Tổng giá trị:",
    totalValue: null as string | null,
    priceLabel: "Bạn nhận tất cả hôm nay với giá",
    // Giá gốc (gạch ngang) và giá hiện tại. null = hiện [CẦN ĐIỀN].
    priceBefore: null as string | null,
    priceNow: null as string | null,
    bonusTitle: "Đăng ký trong đợt này để nhận thêm",
    bonuses: [
      "Các mô-đun bonus chỉ dành cho đợt đầu — đóng lại khi đợt tuyển kết thúc",
      "Ưu tiên vào các khoá tái khởi động (recommission) dành cho cựu học viên",
      "Quyền truy cập mạng lưới cựu học viên",
    ],
  },

  choices: {
    title: "Bạn có hai lựa chọn…",
    stay: {
      title: "Giữ nguyên như cũ",
      items: [
        "Tiếp tục hứa “Thứ Hai sẽ bắt đầu” — và tin chính mình ít hơn sau mỗi lần.",
        "Tiếp tục tập từng đợt vì cảm giác tội lỗi rồi bỏ dở.",
        "Tiếp tục để nút báo lại thắng cuộc thương lượng mỗi sáng.",
        "Tiếp tục một mình, không ai nhận ra tiêu chuẩn của bạn đang tụt dốc.",
        "Tiếp tục với tiếng nói “sao mình không thể kiên định được nhỉ”.",
      ],
      buttonLabel: "Tiếp tục cuộn",
      buttonSub: "Tôi chấp nhận Sự Trôi Dạt",
    },
    join: {
      title: "Tham gia CHARISMA CODE",
      items: [
        "Lời hứa với bản thân coi như đã hoàn thành.",
        "Tập theo lịch, không theo tâm trạng — cơ thể là bằng chứng đầu tiên.",
        "Buổi sáng là lời hứa đầu tiên được giữ trong ngày.",
        "Được giữ đúng tiêu chuẩn bởi những người cũng đang giữ tiêu chuẩn của họ.",
        "“Đây đơn giản là việc mình làm bây giờ.”",
      ],
      buttonLabel: "Thay đổi thật sự",
      buttonSub: "Cài đặt hệ điều hành mới",
    },
    afterTitle: "Sau khi tham gia:",
    after: [
      "Bạn biết chính xác mỗi ngày cần làm gì — không phải đoán, không phải thương lượng.",
      "Bạn có một trình tự rõ ràng thay vì một đống lời khuyên mâu thuẫn.",
      "Bạn có một nhóm nhỏ nhận ra ngay khi bạn trượt, và kéo bạn về.",
      "Sau 90 ngày, hệ thống vận hành mà bạn không cần nghĩ tới nữa.",
    ],
    closing: "Đây không phải một khoá học xem xong rồi quên. Đây là một sự cài đặt.",
  },

  offer: {
    title: "Tham gia",
    subtitle:
      "Một chương trình theo khoá, cho những người đàn ông nghiêm túc muốn cài đặt lại cách mình sống mỗi ngày.",
    // Số suất THẬT. null = ẩn dòng số suất.
    spotsFilled: null as number | null,
    spotsTotal: null as number | null,
    spotsNote: "Số chỗ bị giới hạn bởi năng lực huấn luyện, không phải chiêu trò marketing.",
    ctaLabel: "Tôi đã sẵn sàng",
    ctaSub: "Gửi đơn đăng ký — mất chưa tới 2 phút",
    privacy: "Chúng tôi tôn trọng quyền riêng tư và thông tin của bạn.",
    everythingTitle: "Đây là mọi thứ bạn nhận được:",
    everything: [
      "Chương trình cài đặt 90 ngày qua 4 Trụ Cột",
      "Lộ trình 3 giai đoạn: DETOX → INSTALL → COMPOUND",
      "Nhóm trách nhiệm 4–6 người",
      "Hỏi đáp trực tiếp với người sáng lập",
      "Bộ mẫu theo dõi & đánh giá",
      "Kịch bản cho những cuộc nói chuyện khó",
      "Cộng đồng riêng tư của khoá + mạng lưới cựu học viên",
    ],
    guaranteeTitle: "Cam kết hoàn tiền",
    // Điều khoản hoàn tiền THẬT. null = hiện [CẦN ĐIỀN].
    guaranteeText: null as string | null,
    urgencyLine: "Khi đợt tuyển này đóng, các mô-đun bonus của đợt đầu cũng đóng theo.",
  },

  ctaBanner: {
    label: "Kích hoạt CHARISMA CODE ngay",
    sub: "Bắt đầu 90 ngày cài đặt lại kỷ luật, cơ thể và sự điềm tĩnh",
  },

  results: {
    title: "Kết quả từ những người đã cài đặt",
    // Cảm nhận THẬT: tên, tuổi, nơi sống, kết quả cụ thể. Mảng rỗng = hiện 3 khung chờ.
    testimonials: [] as { name: string; detail: string; quote: string; videoEmbedUrl?: string }[],
    placeholderCount: 3,
  },

  story: {
    eyebrow: "Từ chính Sự Trôi Dạt đến người đàn ông hôm nay:",
    title: "Câu chuyện người sáng lập",
    subtitle:
      "Vì sao hệ thống này tồn tại — từ một người từng mắc kẹt trong đúng vòng lặp bạn đang ở.",
    // Các đoạn văn THẬT của người sáng lập (ngôi thứ nhất). Mảng rỗng = hiện khung gợi ý.
    paragraphs: [] as string[],
    prompts: [
      "Bạn từng mắc kẹt ở đâu? (thời điểm, hoàn cảnh cụ thể)",
      "Khoảnh khắc chạm đáy / quyết định thay đổi",
      "Bạn đã thử những gì mà không hiệu quả",
      "Điều gì cuối cùng đã thay đổi (trình tự, môi trường, những người xung quanh)",
      "Cuộc sống của bạn bây giờ — cụ thể, có thể kiểm chứng",
      "Vì sao bạn xây CHARISMA CODE",
    ],
    closing: "Đây là hệ thống sẽ cài đặt lại 90 ngày tới của bạn.",
  },

  finalCta: {
    stillScrolling: "Vẫn đang cuộn?",
    label: "Được rồi, bắt đầu thôi",
    sub: "Một đơn đăng ký. Một khoá. Một phiên bản của bạn, được quyết định bởi điều xảy ra tiếp theo.",
  },
} as const;
