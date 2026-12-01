window.TOEFL_KNOWLEDGE = {
  overview: {
    sections: [
      {
        name: "Section 1: Listening Comprehension",
        qs: 50,
        mins: 35,
        color: "#0ea5e9",
        parts: "Part A (30 hội thoại ngắn) · Part B (2 hội thoại dài) · Part C (3 bài giảng)",
        tip: "Tập trung 80% vào người nói thứ 2 ở Part A. Nghe câu nào khoanh dứt khoát câu đó, không ngoái lại!"
      },
      {
        name: "Section 2: Structure & Written Expression",
        qs: 40,
        mins: 25,
        color: "#8b5cf6",
        parts: "Part A (1–15: Điền khuyết) · Part B (16–40: Tìm 1 lỗi sai gạch chân)",
        tip: "Phần dễ kéo điểm nhất! Quét 3 bước: (1) Đủ S–V chính → (2) Từ loại & Mạo từ → (3) Hòa hợp, Song song & Bẫy."
      },
      {
        name: "Section 3: Reading Comprehension",
        qs: 50,
        mins: 55,
        color: "#10b981",
        parts: "5 bài đọc học thuật (~10 câu/bài)",
        tip: "Tối đa 11 phút/bài. Làm câu có số dòng (Từ vựng, Từ thay thế, Mục đích, Chi tiết) trước, câu Ý chính làm cuối."
      }
    ],
    formula: "Điểm tổng TOEFL ITP (310–677) = (Điểm quy đổi S1 [31–68] + S2 [31–68] + S3 [31–67]) × 10 ÷ 3",
    golden_rule: "TOEFL ITP KHÔNG trừ điểm câu sai (No guessing penalty) → Tuyệt đối KHÔNG BAO GIỜ bỏ trống! Hết giờ hãy loại trừ và khoanh hết mọi câu còn lại.",
    cefr: [
      { level: "A2", range: "337 – 459", cert: "Giấy chứng nhận", mins: "S1 ≥ 38 · S2 ≥ 32 · S3 ≥ 33", desc: "Sơ cấp cơ bản (Basic User)", color: "#64748b" },
      { level: "B1", range: "460 – 542", cert: "🥉 Bronze (Đồng)", mins: "S1 ≥ 46 · S2 ≥ 43 · S3 ≥ 41", desc: "Trung cấp — Chuẩn đầu ra ĐH phổ biến", color: "#b45309" },
      { level: "B2", range: "543 – 626", cert: "🥈 Silver (Bạc)", mins: "S1 ≥ 55 · S2 ≥ 53 · S3 ≥ 55", desc: "Trung cao cấp — Học bổng & Cao học", color: "#2563eb" },
      { level: "C1", range: "627 – 677", cert: "🥇 Gold (Vàng)", mins: "S1 ≥ 62 · S2 ≥ 64 · S3 ≥ 60", desc: "Cao cấp — Thành thạo học thuật xuất sắc", color: "#d97706" }
    ]
  },
  listening_tips: [
    {
      title: "1. Tập trung 80% vào NGƯỜI NÓI THỨ 2 (Skill 1)",
      badge: "Quy tắc #1",
      summary: "Trong 30 hội thoại ngắn Part A, đáp án đúng gần như luôn nằm ở ý trả lời (hoặc ẩn ý) của người nói thứ 2.",
      examples: [
        "Man: 'Shall we eat out tonight?' — Woman: 'I'm exhausted after work.' → Đáp án: She prefers to stay home."
      ]
    },
    {
      title: "2. Chọn Paraphrase đồng nghĩa, tránh bẫy đồng âm (Skills 2–3)",
      badge: "Bẫy hay gặp",
      summary: "ETS cực hay gài từ phát âm giống từ vừa nghe (ship/sheep, work/walk, plane/plan, dessert/desert). Đáp án đúng luôn diễn đạt bằng từ đồng nghĩa khác hẳn.",
      examples: [
        "Nghe: 'The exam was a piece of cake' → Chọn: The test was very easy (LOẠI ngay đáp án có chữ 'cake')."
      ]
    },
    {
      title: "3. Suy luận WHO / WHAT / WHERE từ từ khóa bối cảnh (Skill 4)",
      badge: "Suy luận nhanh",
      summary: "Nghe các danh từ đặc trưng để đoán nghề nghiệp, hành động hoặc địa điểm đang diễn ra cuộc hội thoại.",
      examples: [
        "overdue, fine, check out, stacks → Thư viện (library) · prescription, refill → Hiệu thuốc (pharmacy)",
        "drop a course, syllabus, tuition, advisor → Phòng đào tạo / Văn phòng trường ĐH"
      ]
    },
    {
      title: "4. Bẫy Đảo Chủ động ↔ Bị động & Nhiều danh từ (Skills 5–6)",
      badge: "Dễ nhầm chủ thể",
      summary: "Nếu băng nói câu bị động, đáp án đúng thường đổi thành chủ động (và ngược lại). Cần chú ý AI làm gì cho AI khi có nhiều người/vật!",
      examples: [
        "Nghe: 'The lab report was reviewed by the teaching assistant.' → Đáp án: The TA checked the report."
      ]
    },
    {
      title: "5. Phủ định kép, Gần phủ định & Phủ định + So sánh (Skills 7–10)",
      badge: "Cực hay ra",
      summary: "Phủ định + Phủ định = Khẳng định mạnh. Từ hardly/barely/scarcely/seldom/rarely = hầu như không. Phủ định + So sánh hơn = SO SÁNH NHẤT!",
      examples: [
        "'It's not uncommon' = Khá phổ biến (common) · 'I couldn't agree more' = Hoàn toàn đồng ý!",
        "'Nobody is smarter than Lisa' = Lisa là người thông minh NHẤT (the smartest)."
      ]
    },
    {
      title: "6. Đồng tình, Gợi ý, Nghi ngờ & Ngạc nhiên (Skills 11–13)",
      badge: "Giao tiếp ĐH Mỹ",
      summary: "Nắm chắc các mẫu câu phản xạ nhanh và ngữ điệu lên giọng nhấn mạnh của sinh viên Mỹ.",
      examples: [
        "Đồng tình (agree): 'I'll say!', 'You can say that again!', 'Tell me about it!' (đề 2002-01 Q2), 'So do I!'",
        "Gợi ý (suggest): 'Why not...?', 'How about...?', 'Let's...' · Ngạc nhiên: 'You finished ALREADY?!'"
      ]
    },
    {
      title: "7. Câu ước (Wish) & Điều kiện trái sự thật (Skills 14–15)",
      badge: "Nghĩa ngược thực tế",
      summary: "Câu ước và câu điều kiện loại 2/3 luôn diễn tả điều TRÁI NGƯỢC với thực tế đang hoặc đã xảy ra.",
      examples: [
        "'I wish I had studied harder' → Thực tế là ĐÃ KHÔNG học chăm.",
        "'If she had known about the lecture, she would have gone' → Thực tế là KHÔNG biết nên đã KHÔNG đi."
      ]
    },
    {
      title: "8. Chiến thuật Part B (Hội thoại dài) & Part C (Bài giảng)",
      badge: "Ăn trọn điểm",
      summary: "Lướt 4 đáp án ngay lúc băng đọc Directions để đoán chủ đề. Câu hỏi luôn đi ĐÚNG THỨ TỰ băng đọc từ đầu đến cuối!",
      examples: [
        "Câu đầu bài nghe = Ý chính (Main Topic) · Câu cuối bài = Dự đoán hành động/bài giảng tiếp theo.",
        "Tập trung cao độ sau các từ chuyển ý: However, The main reason, For example, On the other hand, Next..."
      ]
    }
  ],
  listening_idioms: [
    { expr: "a piece of cake", meaning: "rất dễ (very easy)", ex: "The quiz was a piece of cake." },
    { expr: "hit the books", meaning: "học bài chăm chỉ (study hard)", ex: "I have to hit the books for finals." },
    { expr: "pull an all-nighter", meaning: "thức trắng đêm học/làm bài", ex: "He pulled an all-nighter to finish his paper." },
    { expr: "burn the midnight oil", meaning: "thức khuya học tập/làm việc", ex: "She's been burning the midnight oil all week." },
    { expr: "under the weather", meaning: "bị ốm, không khỏe (sick)", ex: "Tom missed lab; he's feeling under the weather." },
    { expr: "call it a day", meaning: "dừng công việc hôm nay (stop working)", ex: "We've studied 5 hours — let's call it a day." },
    { expr: "tell me about it!", meaning: "đúng quá đi chứ / tôi rất hiểu (agree)", ex: "'Traffic was awful!' — 'Tell me about it!' (2002-01 Q2)" },
    { expr: "out of the blue", meaning: "bất ngờ, không báo trước (unexpectedly)", ex: "The professor gave a pop quiz out of the blue." },
    { expr: "on the same page", meaning: "cùng chung quan điểm (in agreement)", ex: "Let's review so we're all on the same page." },
    { expr: "drop the ball", meaning: "sơ suất, làm hỏng việc (make a mistake)", ex: "I dropped the ball on submitting the form." },
    { expr: "hit the nail on the head", meaning: "nói trúng phóc, rất chính xác", ex: "Your analysis really hit the nail on the head." },
    { expr: "pull someone's leg", meaning: "trêu đùa, nói đùa (joke / tease)", ex: "Are you serious or just pulling my leg?" },
    { expr: "the ball is in your court", meaning: "đến lượt bạn quyết định (your turn)", ex: "I gave you the options; the ball is in your court." },
    { expr: "call off", meaning: "hủy bỏ (cancel)", ex: "The outdoor lecture was called off due to rain." },
    { expr: "put off", meaning: "trì hoãn (postpone / delay)", ex: "They put off the meeting until Tuesday." },
    { expr: "run out of", meaning: "hết sạch (have none left)", ex: "The computer lab ran out of printer paper." },
    { expr: "turn down", meaning: "từ chối (reject) / vặn nhỏ", ex: "She turned down the job offer." },
    { expr: "put up with", meaning: "chịu đựng (tolerate)", ex: "I can't put up with the noise in the dorm." },
    { expr: "figure out / find out", meaning: "giải quyết, hiểu ra / phát hiện ra", ex: "We need to figure out this math problem." },
    { expr: "look into / catch up on", meaning: "điều tra xem xét / làm bù phần bị trễ", ex: "The office will look into the heating issue." }
  ],
  grammar_rules: [
    {
      id: 1,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Chủ ngữ & Động từ chính (S–V Agreement)",
      tag: "Cốt lõi",
      formula: "Chủ ngữ thật + [bỏ cụm giới từ: of / in / with / along with...] + Động từ chia theo S thật",
      explain: "Một câu đơn chỉ có 1 cặp S–V chính. Mọi cụm bắt đầu bằng giới từ (of, in, on, with, as well as, together with) chỉ là phần bổ nghĩa, KHÔNG quyết định số ít/số nhiều của động từ.",
      examples: [
        { ok: true, text: "The federal system [of government] [in Canada] <b>is</b> similar to that of the US." },
        { ok: false, text: "The number of students <s>are</s> → <b>is</b> increasing. (Nhưng: A number of students <b>are</b>...)" }
      ],
      trap: "Each / Every / Either / Neither / Everyone / One of the + N số nhiều / V-ing làm chủ ngữ luôn chia V SỐ ÍT!"
    },
    {
      id: 2,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Đồng vị ngữ (Appositive)",
      tag: "Hay ra Q1–15",
      formula: "S, [Cụm danh từ giải thích — KHÔNG có động từ chia thì], V chính  |  [Cụm N], S + V chính",
      explain: "Cụm danh từ nằm giữa 2 dấu phẩy (hoặc đứng đầu câu trước dấu phẩy) dùng để giải thích thêm cho chủ ngữ — tuyệt đối không chứa động từ chia thì.",
      examples: [
        { ok: true, text: "<b>Toronto</b>, the largest city in Canada, is a major financial center." },
        { ok: true, text: "<b>A pioneer in aviation</b>, Amelia Earhart crossed the Atlantic solo." }
      ],
      trap: "KHÔNG chọn phương án có thêm động từ chia thì (như 'Toronto is') vì câu sẽ bị dư 2 động từ chính!"
    },
    {
      id: 3,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Mệnh đề Quan hệ, Lỗi lặp Tân ngữ & Chủ ngữ giả (It / There)",
      tag: "Cực hay bẫy",
      formula: "whose + N | when (= in which) | the fact/assumption THAT + S + V | There + V (theo N sau)",
      explain: "Phân biệt rõ who/whom/which/whose/where/when. Không lặp lại đại từ tân ngữ trong mệnh đề quan hệ. Câu chẻ dùng 'It is/was + N + who/that'.",
      examples: [
        { ok: false, text: "Norman Rockwell was an artist <s>who</s> → <b>whose</b> paintings portrayed family life (2002-10 Q30)." },
        { ok: false, text: "The food and water that people <s>consume them</s> → <b>consume</b> come from nature (2003-08 Q38)." },
        { ok: false, text: "Fossil records support the assumption <s>which</s> → <b>that</b> microorganisms were first (2003-08 Q26)." }
      ],
      trap: "Không dùng 'that' sau dấu phẩy hoặc sau giới từ (phải dùng 'in which', không dùng 'in that')! 'There are + N số nhiều' chia theo danh từ sau."
    },
    {
      id: 4,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Rút gọn Mệnh đề Quan hệ (V-ing / V3-ed)",
      tag: "Chiếm ~20% đề",
      formula: "Chủ động: N + V-ing  |  Bị động: N + V3/ed  (khi câu đã có 1 động từ chính khác!)",
      explain: "Nếu câu đã có động từ chia thì chính mà xuất hiện động từ thứ 2 bổ nghĩa cho danh từ không có who/which/that → PHẢI rút gọn về V-ing (chủ động) hoặc V3/ed (bị động).",
      examples: [
        { ok: false, text: "Lake trout, fish usually <s>finding</s> → <b>found</b> in deep, cool lakes, are greenish gray (2002-10 Q16)." },
        { ok: false, text: "Rocks <s>form</s> → <b>formed</b> within Earth are called intrusive rocks (2002-10 Q25)." }
      ],
      trap: "Cảnh giác bẫy chọn động từ chia thì (is/was/are) cho chỗ trống khi câu đã có sẵn động từ chính ở cuối!"
    },
    {
      id: 5,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Rút gọn Mệnh đề Trạng ngữ & Chủ ngữ lơ lửng",
      tag: "Hay ra Q1–30",
      formula: "When / While / Although / If / Once / Until + V-ing (chủ động) / V3-ed (bị động), S + V",
      explain: "Chỉ được rút gọn mệnh đề trạng ngữ khi HAI MỆNH ĐỀ CÙNG CHỦ NGỮ. Chủ ngữ ngay sau dấu phẩy phải là đối tượng thực hiện (V-ing) hoặc chịu (V3/ed) hành động đó.",
      examples: [
        { ok: false, text: "When <s>study</s> → <b>studying</b> different cultures, anthropologists focus on marriage (2003-01 Q25)." },
        { ok: true, text: "<b>Although heated</b> to a high temperature, the metal did not melt." }
      ],
      trap: "Lỗi Dangling Modifier: 'When analyzing the data, the computer crashed' → SAI (máy tính không tự phân tích, phải là 'the researcher...')."
    },
    {
      id: 6,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Trật tự từ trong Mệnh đề Danh ngữ (Noun Clause)",
      tag: "Mẹo 3 giây",
      formula: "what / how / where / when / why / whether / that + S + V  (KHÔNG đảo trợ động từ!)",
      explain: "Khi từ để hỏi được lồng trong câu khẳng định làm chủ ngữ hoặc tân ngữ, trật tự từ luôn là S + V bình thường, không đảo do/does/did lên trước.",
      examples: [
        { ok: false, text: "Scientists wonder <s>how did the solar system form</s> → <b>how the solar system formed</b>." },
        { ok: true, text: "Elephants can tell <b>whether it is</b> rough or smooth (2003-01 Q2)." }
      ],
      trap: "Mệnh đề danh ngữ làm chủ ngữ luôn chia động từ chính SỐ ÍT: 'What they discovered IS remarkable.'"
    },
    {
      id: 7,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Liên từ (+ S + V) vs Giới từ (+ Cụm Danh từ)",
      tag: "Cực kỳ phổ biến",
      formula: "Although / Because / While / Whereas + S + V   ≠   Despite / Because of / During + Cụm N / V-ing",
      explain: "Đếm xem phía sau có động từ chia thì hay không: có S+V chọn Liên từ; chỉ có cụm danh từ hoặc V-ing chọn Giới từ.",
      examples: [
        { ok: false, text: "Birds are of enormous value <s>because of</s> → <b>because</b> they eat insects (2003-08 Q18)." },
        { ok: false, text: "<s>During</s> → <b>While</b> she was living in Paris, she wrote three novels." }
      ],
      trap: "TUYỆT ĐỐI KHÔNG viết 'Despite of' (chỉ có 'Despite' hoặc 'In spite of'), 'Although... but...' hay 'Because... so...'!"
    },
    {
      id: 8,
      group: "Nhóm I — Cấu trúc câu & Mệnh đề",
      title: "Đảo ngữ (Inversion) — 4 Dạng ăn điểm cao",
      tag: "Nâng cao",
      formula: "Phủ định + Aux + S + V  |  Cụm nơi chốn + V + S  |  Should/Were/Had + S...  |  than + Aux + S",
      explain: "Gặp ở 4 tình huống: (1) Đầu câu phủ định/giới hạn (Never, Rarely, Not only, Only after...); (2) Cụm nơi chốn đầu câu; (3) Điều kiện bỏ If; (4) Đảo ngữ sau phép so sánh 'than/as'.",
      examples: [
        { ok: true, text: "<b>Among the 450 artworks</b> in the White House <b>is Mary Cassatt's painting</b> (2002-10 Q1)." },
        { ok: true, text: "The Moon is much closer to Earth <b>than is the Sun</b> (2003-01 Q4)." },
        { ok: true, text: "<b>Not only did</b> the Vikings reach North America, but they also built settlements." }
      ],
      trap: "Với 'Only after/when + mệnh đề phụ' đứng đầu câu, ta đảo ngữ ở MỆNH ĐỀ CHÍNH phía sau, không đảo ở mệnh đề phụ!"
    },
    {
      id: 9,
      group: "Nhóm II — Động từ, Danh động từ & Thể",
      title: "Thì Động từ, Hòa hợp thì & Bẫy V2 vs V3",
      tag: "Hay bẫy Q16–40",
      formula: "in 1890 / ago → V2  |  since / for → has/have V3  |  by + năm QK → had V3  |  Chân lý → V hiện tại",
      explain: "Thì động từ phải khớp mốc thời gian và đồng nhất trong câu. Đặc biệt cẩn thận các động từ bất quy tắc dễ nhầm giữa quá khứ đơn (V2) và quá khứ phân từ (V3).",
      examples: [
        { ok: false, text: "While models date back to the 1600's, the 1880's <s>seen</s> → <b>saw</b> the first commercial interest (2003-01 Q21)." },
        { ok: true, text: "By 1881, the newspaper <b>had become</b> the largest evening paper (2003-08 Q27)." }
      ],
      trap: "V3 (seen, done, written, begun, grown, known, broken) KHÔNG BAO GIỜ đứng 1 mình làm động từ chính mà thiếu have/has/had/be!"
    },
    {
      id: 10,
      group: "Nhóm II — Động từ, Danh động từ & Thể",
      title: "Động từ Khuyết thiếu (Modals) & Thể Bị động",
      tag: "Nhìn 2 giây ra ngay",
      formula: "can / could / may / must / will / should + V0 (chủ động)  |  + be + V3/ed (bị động)",
      explain: "Sau động từ khuyết thiếu luôn là V nguyên mẫu không 'to'. Thể bị động bắt buộc có đầy đủ 'be + V3/ed' (thường đi kèm dấu hiệu 'by...').",
      examples: [
        { ok: false, text: "Fog and mist can <s>formed</s> → <b>form / be formed</b> only with dust particles (2002-01 Q16)." },
        { ok: false, text: "Heat exhaustion is <s>causing</s> → <b>caused</b> by excessive loss of body fluids (2003-01 Q29)." }
      ],
      trap: "Kiểm tra ngay: 'be + V-ing' trước 'by' hay 'be + V0' ('are widely use' → 'used', 2005-01 Q18) là lỗi bị động kinh điển!"
    },
    {
      id: 11,
      group: "Nhóm II — Động từ, Danh động từ & Thể",
      title: "Danh động từ (V-ing) vs Động từ nguyên mẫu (to V)",
      tag: "Cực hay ra",
      formula: "Giới từ + V-ing  |  Mục đích: to V0  |  the first/second/last/only + N + to V0",
      explain: "Sau MỌI giới từ luôn dùng V-ing (kể cả 'be used to / look forward to / object to / devoted to + V-ing'). Diễn tả mục đích ('để làm gì') dùng 'to V0', không dùng 'for + V0'.",
      examples: [
        { ok: false, text: "The astronauts chosen <s>for</s> → <b>to</b> fly the first spacecraft were test pilots (2003-08 Q20)." },
        { ok: false, text: "The movement strove to <s>revitalizing</s> → <b>revitalize</b> handicrafts (2003-01 Q27)." },
        { ok: true, text: "Connecticut was <b>the fifth</b> of the original thirteen states <b>to ratify</b> the Constitution (2003-01 Q8)." }
      ],
      trap: "Phân biệt nhanh: 'used to V0' (đã từng làm gì trong quá khứ) ≠ 'be/get used to + V-ing/N' (quen với việc gì)!"
    },
    {
      id: 12,
      group: "Nhóm II — Động từ, Danh động từ & Thể",
      title: "Thức Giả định (Subjunctive) & Động từ Sai khiến",
      tag: "Nâng cao",
      formula: "suggest / recommend / insist / demand / require / essential + that + S + V0 (hoặc be + V3/ed)",
      explain: "Trong câu nhấn mạnh yêu cầu/đề nghị có 'that', động từ theo sau luôn ở dạng nguyên mẫu không chia (kể cả ngôi thứ 3 số ít và thì quá khứ).",
      examples: [
        { ok: true, text: "The committee recommended that the law <b>be</b> revised immediately." },
        { ok: true, text: "Sai khiến: make / let / have + người + <b>V0</b> | get + người + <b>to V</b> | have / get + vật + <b>V3/ed</b>" }
      ],
      trap: "Đừng thấy chủ ngữ số ít 'the law' mà chia 'is' hay 'was' sau 'recommend / require / essential that'!"
    },
    {
      id: 13,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Cấu trúc Song song (Parallel Structure)",
      tag: "Siêu dễ ăn điểm",
      formula: "A and/or/but B  |  both A and B  |  either A or B  |  neither A nor B  |  not only A but also B",
      explain: "Các thành phần nối bởi liên từ đẳng lập hoặc cặp liên từ tương quan bắt buộc phải CÙNG TỪ LOẠI / CÙNG DẠNG NGỮ PHÁP (N–N, Adj–Adj, V-ing–V-ing, cùng thì động từ).",
      examples: [
        { ok: false, text: "Some of it evaporates, some runs off, and some <s>sinking</s> → <b>sinks</b> into the soil (2003-08 Q19)." },
        { ok: false, text: "Candles are made by dipping, by molding, <s>nor</s> → <b>or</b> by pouring wax (2003-01 Q20)." }
      ],
      trap: "KHÔNG dùng 'nor' nếu phía trước không có 'neither'! Cũng nhớ cặp chuẩn: 'both...and', 'from...to', 'between...and'."
    },
    {
      id: 14,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Từ loại (Word Form: N – V – Adj – Adv)",
      tag: "Bẫy nhiều nhất Q16–40",
      formula: "a/an/the + (Adv) + Adj + Noun  |  Verb + Adv  |  Linking Verb (be/seem/become/remain) + Adj",
      explain: "Tính từ luôn đứng TRƯỚC danh từ (không đứng sau như tiếng Việt). Trạng từ (-ly) bổ nghĩa cho động từ, tính từ hoặc cả câu.",
      examples: [
        { ok: false, text: "silicon crystals with <s>circuits electronic</s> → <b>electronic circuits</b> (2005-01 Q17)." },
        { ok: false, text: "The <s>conceptual</s> → <b>concept</b> of musical harmony is traced to the 9th century (2003-01 Q22)." },
        { ok: false, text: "important in the respiratory and <s>nutritionally</s> → <b>nutritional</b> processes (2004-10 Q21)." }
      ],
      trap: "Ngoại lệ tính từ đuôi -ly: friendly, lively, costly, timely, likely, daily, weekly — chúng là TÍNH TỪ, không phải trạng từ!"
    },
    {
      id: 15,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Mạo từ (a / an / the / Ø), Số ít–Nhiều & Danh từ ghép",
      tag: "Bẫy dày đặc Q16–40",
      formula: "the + so sánh nhất / số thứ tự / same  |  one of / among + N-s  |  Danh từ bổ nghĩa (N1 + N2) → N1 SỐ ÍT",
      explain: "Bắt buộc dùng 'the' trước so sánh nhất, số thứ tự (the twelfth century), 'the same', vật duy nhất. Danh từ đứng trước bổ nghĩa cho danh từ khác luôn ở số ít.",
      examples: [
        { ok: false, text: "Lightning often strikes in <s>same</s> → <b>the same</b> place more than once (2003-01 Q24)." },
        { ok: false, text: "wind or <s>waters</s> → <b>water</b> currents (2002-10 Q28) · among the most influential <s>technique</s> → <b>techniques</b> (2003-08 Q35)." },
        { ok: false, text: "By the late <s>twelve</s> → <b>twelfth</b> century (2002-10 Q31) · when he was 18 <s>year</s> → <b>years</b> old (2003-08 Q25)." }
      ],
      trap: "Phân biệt: 'he was 18 years old' (có -s) ≠ 'an 18-year-old composer' (tính từ ghép có gạch nối → KHÔNG thêm -s)!"
    },
    {
      id: 16,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Danh từ Đếm được / Không đếm được & Lượng từ",
      tag: "Dễ mất điểm oan",
      formula: "many / few / fewer / a number of + N-s  |  much / little / less / amount of + N không đếm được",
      explain: "Nhóm danh từ luôn KHÔNG đếm được (cấm -s, cấm a/an): information, equipment, furniture, research, advice, luggage, machinery, evidence, news, jewelry, poetry, traffic.",
      examples: [
        { ok: false, text: "must be alloyed with <s>another</s> → <b>other</b> metals such as aluminum (2002-10 Q34)." },
        { ok: true, text: "<b>Another</b> book (N số ít) · <b>Other</b> books (N số nhiều/KĐĐ) · <b>Others</b> (đứng 1 mình, không có N sau)." }
      ],
      trap: "'Fewer' đi với danh từ đếm được (fewer cars), 'Less' đi với danh từ không đếm được (less water)."
    },
    {
      id: 17,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "So sánh & Thay thế danh từ (that of / those of)",
      tag: "Bẫy kinh điển",
      formula: "The + so sánh hơn + S + V, the + so sánh hơn + S + V  |  that of (số ít) / those of (số nhiều)",
      explain: "Hai đối tượng đem so sánh phải tương đương nhau. Không dùng 'it/they' trước 'of', phải dùng 'that of' / 'those of'.",
      examples: [
        { ok: false, text: "The federal system in Canada is similar to <s>it</s> → <b>that</b> of the United States (2002-01 Q18)." },
        { ok: false, text: "had become the <s>most largest</s> → <b>largest</b> evening newspaper (2003-08 Q27)." },
        { ok: false, text: "account for more advertising dollars than any <s>others</s> → <b>other</b> medium (2003-08 Q24)." }
      ],
      trap: "Cấm tuyệt đối 'more + -er' (more faster) và 'most + -est' (most largest)! Nhớ: 'than any OTHER + N số ít'."
    },
    {
      id: 18,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Đại từ & Tính từ sở hữu (Pronoun Reference)",
      tag: "Hay ra Q16–40",
      formula: "N số ít → it / its / itself  |  N số nhiều → they / them / their / themselves",
      explain: "Thấy đại từ (it, its, their, himself, herself, themselves) gạch chân → quay ngược lại tìm danh từ gốc kiểm tra khớp số ít/nhiều và vai trò chủ ngữ/tân ngữ.",
      examples: [
        { ok: false, text: "...activities to help <u>children</u> enjoy <s>herself</s> → <b>themselves</b> (2003-01 Q16)." },
        { ok: false, text: "Each bird builds <s>their</s> → <b>its</b> own nest." }
      ],
      trap: "Cẩn thận danh từ số nhiều bất quy tắc: children, people, men, women, feet, teeth, bacteria, phenomena, criteria, data."
    },
    {
      id: 19,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "Trật tự So...that / Such...that / Enough / Only",
      tag: "Trật tự từ",
      formula: "so + Adj/Adv + that  |  such + (a/an) + Adj + N + that  |  Adj + enough  |  only + half/twice",
      explain: "'So' đi với tính/trạng từ đứng lẻ; 'Such' đi với cụm danh từ. 'Enough' đứng SAU tính/trạng từ nhưng TRƯỚC danh từ.",
      examples: [
        { ok: false, text: "Titanium weighs <s>half only</s> → <b>only half</b> as much as steel (2003-01 Q17)." },
        { ok: false, text: "having coloration <s>such</s> → <b>so</b> closely matching its habitat (2003-01 Q18)." }
      ],
      trap: "Ngoại lệ: 'so many / so much / so few / so little + N + that' luôn dùng SO (không dùng SUCH)!"
    },
    {
      id: 20,
      group: "Nhóm III — Từ loại, Mạo từ & Bẫy kinh điển",
      title: "12 Cặp Từ & Giới từ Kinh Điển Hay Bẫy",
      tag: "Hay bẫy Q25–40",
      formula: "consist OF · percent OF · in + năm · effect(n) ≠ affect(v) · make ≠ do · rise ≠ raise · like ≠ alike",
      explain: "TOEFL rất thích bỏ thiếu/đổi sai giới từ bắt buộc hoặc đánh tráo cặp từ giống mặt chữ ở 15 câu cuối Part B.",
      examples: [
        { ok: false, text: "the gyroscope <s>consists</s> → <b>consists of</b> a spinning device (2004-10 Q20) · 70.8 percent <s>to</s> → <b>of</b> Earth's surface (2003-08 Q23)." },
        { ok: false, text: "flight took place <s>at</s> → <b>in</b> 1978 (2003-01 Q26) · 20 minutes of exercise is very <s>effect</s> → <b>effective</b> (2002-10 Q23)." },
        { ok: true, text: "<b>two thousand</b> years (có số: không -s) vs <b>thousands of</b> years · <b>most</b> people ≠ <s>almost people</s> (phải là <b>almost all</b>)." }
      ],
      trap: "Nhớ nhanh: reach + O (không có 'at', 2002-10 Q35); between (2) ≠ among (≥3); lie (nằm, không O) ≠ lay + O (đặt); no + N ≠ not + Adj/Adv/a."
    }
  ],
  reading_tips: [
    {
      type: "1. Stated Detail (Chi tiết nêu trong bài)",
      freq: "~33% đề",
      clues: "According to the passage / The passage states that / Which of the following is true...",
      strategy: "Gạch chân từ khóa đặc biệt (tên riêng, năm, thuật ngữ) → quét tìm đúng vị trí trong bài → đọc kỹ 2 câu quanh đó và chọn diễn đạt đồng nghĩa (Paraphrase)."
    },
    {
      type: "2. Vocabulary in Context (Từ vựng theo dòng)",
      freq: "~31% đề",
      clues: 'The word "X" in line Y is closest in meaning to...',
      strategy: "Đọc câu chứa từ đó + câu trước/sau để tìm gợi ý giải thích (dấu phẩy, 'or', 'such as', 'however, unlike'). Thử thay lần lượt 4 đáp án vào câu. Cảnh giác: nghĩa từ điển phổ biến nhất đôi khi SAI trong ngữ cảnh!"
    },
    {
      type: "3. Main Idea (Ý chính toàn bài)",
      freq: "~8% đề",
      clues: "mainly discuss / best title / primary purpose / mainly about",
      strategy: "Ghép ý câu đầu của TẤT CẢ các đoạn văn. Loại đáp án quá hẹp (chỉ nói 1 đoạn) hoặc quá rộng (không có trong bài). Luôn làm câu này CUỐI CÙNG!"
    },
    {
      type: "4. Pronoun Reference (Từ thay thế)",
      freq: "~8% đề",
      clues: 'The word "they / it / this / which / ones" in line Y refers to...',
      strategy: "Luôn nhìn NGƯỢC LÊN PHÍA TRƯỚC trong cùng câu hoặc câu ngay trên. Lọc SỐ ÍT / SỐ NHIỀU trước tiên để loại ngay 2–3 đáp án sai."
    },
    {
      type: "5. Unstated Detail / EXCEPT (Ngoại lệ)",
      freq: "~7% đề",
      clues: "NOT mentioned / NOT true / all of the following EXCEPT",
      strategy: "Dùng phương pháp loại trừ: tìm 3 đáp án ĐÚNG có xuất hiện trong bài rồi gạch bỏ. Đáp án sai sự thật hoặc không nhắc đến chính là đáp án!"
    },
    {
      type: "6. Inference (Suy luận logic)",
      freq: "~7% đề",
      clues: "inferred / implied / most likely / probably / can be concluded",
      strategy: "KHÔNG suy diễn theo kiến thức ngoài đời! Đáp án đúng luôn là hệ quả trực tiếp 1 bước từ câu chữ bài đọc (ví dụ: 'only after 1920' → trước 1920 chưa có)."
    },
    {
      type: "7. Author's Purpose (Mục đích nhắc đến 'X')",
      freq: "~6% đề (45 câu!)",
      clues: 'Why does the author mention "X" in line Y? / The author mentions "X" in order to...',
      strategy: "Đừng chỉ đọc cụm 'X' — hãy đọc CÂU CHỦ ĐỀ NGAY TRƯỚC nó! Tác giả thường nhắc 'X' để minh họa ví dụ (illustrate/example), tương phản (contrast), giải thích (explain) hoặc củng cố luận điểm (support)."
    },
    {
      type: "8. Organization / Tone / Transition (Bố cục & Chuyển đoạn)",
      freq: "Câu nâng cao",
      clues: "How is the passage organized? / author's tone / preceding or following paragraph",
      strategy: "Organization: xem mạch bài (thời gian, nguyên nhân–kết quả, so sánh). Tone: văn học thuật TOEFL thường trung lập/khách quan (objective, informative). Đoạn trước nối câu ĐẦU; đoạn sau nối câu CUỐI."
    }
  ],
  vocab: [
    // 25 Cặp từ đồng nghĩa tủ S3 trích từ 15 đề thật
    { cat: "Đồng nghĩa tủ S3", word: "subsequent (adj)", vn: "= later / following (sau đó, tiếp theo)" },
    { cat: "Đồng nghĩa tủ S3", word: "integral (adj)", vn: "= fundamental / essential (thiết yếu, không thể thiếu)" },
    { cat: "Đồng nghĩa tủ S3", word: "account for (v)", vn: "= explain (giải thích cho) / chiếm tỉ lệ" },
    { cat: "Đồng nghĩa tủ S3", word: "confine (v)", vn: "= restrict / limit (giới hạn, giam hãm)" },
    { cat: "Đồng nghĩa tủ S3", word: "prominent / marked (adj)", vn: "= noticeable / important (nổi bật, đáng chú ý)" },
    { cat: "Đồng nghĩa tủ S3", word: "diverse / distinct (adj)", vn: "= different / separate (đa dạng / riêng biệt)" },
    { cat: "Đồng nghĩa tủ S3", word: "accessible (adj)", vn: "= available / reachable (dễ tiếp cận, sẵn có)" },
    { cat: "Đồng nghĩa tủ S3", word: "attests to (v)", vn: "= gives evidence of (chứng minh, là bằng chứng cho)" },
    { cat: "Đồng nghĩa tủ S3", word: "essence (n)", vn: "= basic nature / core (bản chất cốt lõi)" },
    { cat: "Đồng nghĩa tủ S3", word: "components (n)", vn: "= parts / elements (thành phần, bộ phận)" },
    { cat: "Đồng nghĩa tủ S3", word: "formidable (adj)", vn: "= difficult / impressive (khó khăn, đáng gờm)" },
    { cat: "Đồng nghĩa tủ S3", word: "ultimately (adv)", vn: "= eventually / finally (cuối cùng thì)" },
    { cat: "Đồng nghĩa tủ S3", word: "presumably (adv)", vn: "= probably / supposedly (có lẽ, phỏng đoán là)" },
    { cat: "Đồng nghĩa tủ S3", word: "virtually (adv)", vn: "= almost / nearly (hầu như, gần như)" },
    { cat: "Đồng nghĩa tủ S3", word: "roughly (adv)", vn: "= approximately (xấp xỉ, khoảng chừng)" },
    { cat: "Đồng nghĩa tủ S3", word: "substantially (adv)", vn: "= significantly / considerably (đáng kể, rất nhiều)" },
    { cat: "Đồng nghĩa tủ S3", word: "resumed (v)", vn: "= began again (tiếp tục lại)" },
    { cat: "Đồng nghĩa tủ S3", word: "demise (n)", vn: "= death / end (sự diệt vong, chấm dứt)" },
    { cat: "Đồng nghĩa tủ S3", word: "engaged (adj)", vn: "= hired / involved (được thuê / tham gia)" },
    { cat: "Đồng nghĩa tủ S3", word: "favored (v)", vn: "= preferred (ưa chuộng hơn)" },
    { cat: "Đồng nghĩa tủ S3", word: "emphasize (v)", vn: "= stress / highlight (nhấn mạnh)" },
    { cat: "Đồng nghĩa tủ S3", word: "intent (n)", vn: "= purpose / aim (mục đích, ý định)" },
    { cat: "Đồng nghĩa tủ S3", word: "regardless of (prep)", vn: "= no matter what (bất kể, không màng tới)" },
    { cat: "Đồng nghĩa tủ S3", word: "insignificant (adj)", vn: "= unimportant / trivial (không đáng kể)" },
    { cat: "Đồng nghĩa tủ S3", word: "cluster (n)", vn: "= group / bunch (cụm, nhóm, chùm)" },

    // Khoa học & Tự nhiên
    { cat: "Khoa học", word: "phenomenon (n)", vn: "hiện tượng (số nhiều: phenomena)" },
    { cat: "Khoa học", word: "hypothesis (n)", vn: "giả thuyết khoa học" },
    { cat: "Khoa học", word: "accumulate (v)", vn: "tích tụ, tích lũy dần" },
    { cat: "Khoa học", word: "compose / consist of (v)", vn: "cấu tạo từ, bao gồm" },
    { cat: "Khoa học", word: "evaporate (v)", vn: "bay hơi" },
    { cat: "Khoa học", word: "dissolve (v)", vn: "hòa tan" },
    { cat: "Khoa học", word: "emit / absorb (v)", vn: "phát ra / hấp thụ (ánh sáng, nhiệt, khí)" },
    { cat: "Khoa học", word: "abundant / scarce (adj)", vn: "dồi dào / khan hiếm" },
    { cat: "Khoa học", word: "friction (n)", vn: "ma sát, lực cản" },
    { cat: "Khoa học", word: "dense (adj)", vn: "đậm đặc, dày đặc (density: mật độ)" },

    // Sinh học & Sinh thái
    { cat: "Sinh học", word: "adapt (v)", vn: "thích nghi" },
    { cat: "Sinh học", word: "evolve (v)", vn: "tiến hóa, phát triển dần" },
    { cat: "Sinh học", word: "species (n)", vn: "loài sinh vật (số ít & số nhiều giống nhau)" },
    { cat: "Sinh học", word: "habitat (n)", vn: "môi trường sống tự nhiên" },
    { cat: "Sinh học", word: "predator / prey (n)", vn: "động vật ăn thịt / con mồi" },
    { cat: "Sinh học", word: "migrate (v)", vn: "di cư, di trú" },
    { cat: "Sinh học", word: "thrive / flourish (v)", vn: "phát triển mạnh mẽ, sinh sôi tốt" },
    { cat: "Sinh học", word: "extinct (adj)", vn: "tuyệt chủng" },
    { cat: "Sinh học", word: "nutrient (n)", vn: "chất dinh dưỡng" },
    { cat: "Sinh học", word: "organism / reproduce", vn: "sinh vật sống / sinh sản" },

    // Địa chất & Thiên văn
    { cat: "Địa chất & Thiên văn", word: "crust (n)", vn: "lớp vỏ Trái Đất" },
    { cat: "Địa chất & Thiên văn", word: "sediment (n)", vn: "trầm tích, lớp lắng đọng" },
    { cat: "Địa chất & Thiên văn", word: "erosion (n)", vn: "sự xói mòn" },
    { cat: "Địa chất & Thiên văn", word: "glacier (n)", vn: "sông băng" },
    { cat: "Địa chất & Thiên văn", word: "crater (n)", vn: "miệng núi lửa / hố thiên thạch" },
    { cat: "Địa chất & Thiên văn", word: "orbit (n/v)", vn: "quỹ đạo / quay quanh quỹ đạo" },
    { cat: "Địa chất & Thiên văn", word: "atmosphere (n)", vn: "bầu khí quyển" },
    { cat: "Địa chất & Thiên văn", word: "fossil / mineral (n)", vn: "hóa thạch / khoáng chất" },
    { cat: "Địa chất & Thiên văn", word: "molten / elevation", vn: "nóng chảy (nham thạch) / độ cao" },

    // Lịch sử & Xã hội
    { cat: "Lịch sử & Xã hội", word: "settlement (n)", vn: "khu định cư" },
    { cat: "Lịch sử & Xã hội", word: "indigenous / native (adj)", vn: "bản địa, gốc địa phương" },
    { cat: "Lịch sử & Xã hội", word: "artifact (n)", vn: "cổ vật, hiện vật khảo cổ" },
    { cat: "Lịch sử & Xã hội", word: "excavate (v)", vn: "khai quật" },
    { cat: "Lịch sử & Xã hội", word: "prosperous / decline", vn: "thịnh vượng / suy tàn, giảm sút" },
    { cat: "Lịch sử & Xã hội", word: "reform / legislation (n)", vn: "sự cải cách / luật pháp, đạo luật" },
    { cat: "Lịch sử & Xã hội", word: "commerce / pioneer (n)", vn: "thương mại / người tiên phong" },

    // Nghệ thuật & Kiến trúc
    { cat: "Nghệ thuật", word: "aesthetic (adj)", vn: "thuộc về thẩm mỹ" },
    { cat: "Nghệ thuật", word: "distinctive (adj)", vn: "đặc trưng, dễ phân biệt" },
    { cat: "Nghệ thuật", word: "depict / portray (v)", vn: "miêu tả, khắc họa" },
    { cat: "Nghệ thuật", word: "ornate / utilitarian (adj)", vn: "trang trí cầu kỳ / mang tính thực dụng" },
    { cat: "Nghệ thuật", word: "innovative / masterpiece", vn: "đổi mới sáng tạo / kiệt tác" },
    { cat: "Nghệ thuật", word: "drab / vivid (adj)", vn: "buồn tẻ, xám xịt / sống động, rực rỡ" },

    // Học thuật chung & Từ nối
    { cat: "Học thuật chung", word: "consequently (adv)", vn: "do đó, kết quả là" },
    { cat: "Học thuật chung", word: "nevertheless (adv)", vn: "tuy nhiên, dẫu vậy" },
    { cat: "Học thuật chung", word: "furthermore (adv)", vn: "hơn nữa, thêm vào đó" },
    { cat: "Học thuật chung", word: "primarily (adv)", vn: "chủ yếu, trước hết" },
    { cat: "Học thuật chung", word: "inevitable (adj)", vn: "không thể tránh khỏi" },
    { cat: "Học thuật chung", word: "simultaneously (adv)", vn: "đồng thời, cùng lúc" },
    { cat: "Học thuật chung", word: "trigger / yield (v)", vn: "gây ra, kích hoạt / tạo ra, mang lại" },
    { cat: "Học thuật chung", word: "sustain / fluctuate (v)", vn: "duy trì bền vững / dao động lên xuống" }
  ],
  mini_quiz: [
    // S1 Listening Traps (4 câu)
    {
      sec: "s1",
      q: "[S1 Nghe Part A] Woman: 'Traffic on Highway 9 was backed up for a mile!' — Man: 'Tell me about it! It took me two hours.' → Người đàn ông có ý gì?",
      opts: { A: "Anh ấy muốn nghe kể chi tiết hơn", B: "Anh ấy hoàn toàn đồng cảm vì cũng bị kẹt xe", C: "Anh ấy không đi đường Highway 9", D: "Anh ấy nghĩ đường rất thông thoáng" },
      ans: "B",
      exp: "'Tell me about it!' là thành ngữ đồng tình mạnh (I completely agree / I know from experience) — trích nguyên văn Câu 2 đề 2002-01!"
    },
    {
      sec: "s1",
      q: "[S1 Nghe Part A] Man: 'I think Professor Smith's lecture was the clearest one this semester.' — Woman: 'I couldn't agree more!' → Người phụ nữ nghĩ gì?",
      opts: { A: "Cô ấy hoàn toàn không đồng ý", B: "Cô ấy không thể tham dự bài giảng", C: "Cô ấy hoàn toàn đồng ý với anh ấy", D: "Cô ấy nghĩ bài giảng quá khó hiểu" },
      ans: "C",
      exp: "Bẫy Phủ định + So sánh (Skill 10): 'I couldn't agree more' = Không thể đồng ý hơn nữa = Hoàn toàn đồng ý!"
    },
    {
      sec: "s1",
      q: "[S1 Nghe Part A] Woman: 'Are you coming to the concert tonight?' — Man: 'I'd love to, but I really need to hit the books for tomorrow's exam.' → Người đàn ông sẽ làm gì?",
      opts: { A: "Đi mua sách mới", B: "Ở nhà ôn thi chăm chỉ", C: "Đi nghe hòa nhạc cùng cô ấy", D: "Làm rơi sách ở thư viện" },
      ans: "B",
      exp: "Thành ngữ 'hit the books' = study hard (học chăm chỉ). Tuyệt đối không chọn nghĩa đen về sách!"
    },
    {
      sec: "s1",
      q: "[S1 Nghe Part A] Man: 'Did the committee approve our proposal?' — Woman: 'Not yet — they put off the decision until next Friday.' → Chuyện gì đã xảy ra?",
      opts: { A: "Đề xuất đã bị từ chối hoàn toàn", B: "Hội đồng đã trì hoãn quyết định", C: "Hội đồng đã hủy cuộc họp vĩnh viễn", D: "Đề xuất đã được duyệt thứ Sáu trước" },
      ans: "B",
      exp: "Cụm động từ 'put off' = postpone / delay (trì hoãn). Khác với 'call off' (hủy bỏ) và 'turn down' (từ chối)."
    },

    // S2 Grammar — 12 câu phủ trọn 20 công thức (trích từ đề thật!)
    {
      sec: "s2",
      q: "[S2 Part A] The federal system of government in Canada is similar to _____ of the United States.",
      opts: { A: "it", B: "that", C: "those", D: "them" },
      ans: "B",
      exp: "Công thức #17: Dùng 'that of' thay cho danh từ số ít 'the federal system' trong phép so sánh tương đương (đề 2002-01)."
    },
    {
      sec: "s2",
      q: "[S2 Part A] Among the 450 artworks in the White House art collection _____.",
      opts: { A: "Mary Cassatt's painting is", B: "is Mary Cassatt's painting", C: "which is Mary Cassatt's painting", D: "being Mary Cassatt's painting" },
      ans: "B",
      exp: "Công thức #8 (Đảo ngữ cụm giới từ chỉ nơi chốn đầu câu): Cụm nơi chốn + V (is) + S (Mary Cassatt's painting) — trích đề 2002-10 Q1."
    },
    {
      sec: "s2",
      q: "[S2 Part A] The Moon is much closer to Earth _____ is the Sun, and thus it has greater influence on the tides.",
      opts: { A: "as", B: "than", C: "that", D: "what" },
      ans: "B",
      exp: "Công thức #8 & #17 (Đảo ngữ trong so sánh): 'closer ... than is the Sun' — trích đề 2003-01 Q4."
    },
    {
      sec: "s2",
      q: "[S2 Part A] Connecticut was the fifth of the original thirteen states _____ the Constitution of the United States.",
      opts: { A: "ratified", B: "ratifying", C: "to ratify", D: "was ratified" },
      ans: "C",
      exp: "Công thức #11: Sau số thứ tự 'the first / second / fifth / last / only + N' luôn dùng động từ nguyên mẫu 'to V0' (đề 2003-01 Q8)."
    },
    {
      sec: "s2",
      q: "[S2 Part A] _____ the extreme cold of Antarctica, several species of penguins thrive along its coast.",
      opts: { A: "Although", B: "Even though", C: "Despite", D: "Because" },
      ans: "C",
      exp: "Công thức #7: Phía sau là cụm danh từ 'the extreme cold of Antarctica' (không có V chia thì) → dùng giới từ 'Despite'."
    },
    {
      sec: "s2",
      q: "[S2 Part A] The committee strongly recommended that the safety policy _____ revised immediately.",
      opts: { A: "is", B: "was", C: "be", D: "being" },
      ans: "C",
      exp: "Công thức #12 (Thức giả định Subjunctive): recommend + that + S + V0 / be + V3 (kể cả chủ ngữ số ít và thì quá khứ)."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: When <u>study</u> (A) different cultures and societies, anthropologists often <u>focus on</u> (B) marriage <u>as a</u> (C) contractual <u>agreement</u> (D).",
      opts: { A: "study", B: "focus on", C: "as a", D: "agreement" },
      ans: "A",
      exp: "Công thức #5 (Rút gọn mệnh đề trạng ngữ chủ động): 'When studying' (= When they study) — trích đề 2003-01 Q25."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: While models of automobiles <u>date back</u> (A) as far as the late 1600's, the 1880's <u>seen</u> (B) the first <u>commercial</u> (C) interest <u>in</u> (D) them.",
      opts: { A: "date back", B: "seen", C: "commercial", D: "in" },
      ans: "B",
      exp: "Công thức #9 (Bẫy V2 vs V3): 'seen' là V3 không thể đứng 1 mình làm động từ chính! Phải sửa thành V2 quá khứ đơn 'saw' (đề 2003-01 Q21)."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: Norman Rockwell was a <u>meticulous</u> (A) artist <u>who</u> (B) paintings <u>portrayed</u> (C) family <u>incidents</u> (D).",
      opts: { A: "meticulous", B: "who", C: "portrayed", D: "incidents" },
      ans: "B",
      exp: "Công thức #3 (Đại từ quan hệ sở hữu): Trước danh từ 'paintings' phải dùng 'whose paintings' (đề 2002-10 Q30)."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: Machines need energy <u>to function</u> (A), whether it is animal or <u>human</u> (B) muscle, wind or <u>waters</u> (C) currents, or <u>heat-generated</u> (D) steam.",
      opts: { A: "to function", B: "human", C: "waters", D: "heat-generated" },
      ans: "C",
      exp: "Công thức #15 (Danh từ bổ nghĩa luôn ở số ít): 'water currents', KHÔNG thêm -s vào danh từ đứng trước 'waters' (đề 2002-10 Q28)."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: The food and water that people <u>consume them</u> (A) come from the <u>environment</u> (B), provided <u>either</u> (C) by nature or <u>through</u> (D) farming.",
      opts: { A: "consume them", B: "environment", C: "either", D: "through" },
      ans: "A",
      exp: "Công thức #3 (Lỗi lặp tân ngữ trong mệnh đề quan hệ): 'that' đã thay thế cho 'The food and water' → bỏ 'them' (đề 2003-08 Q38)."
    },
    {
      sec: "s2",
      q: "[S2 Part B] Tìm lỗi sai: Initially introduced in 1852, the gyroscope <u>consists</u> (A) a spinning <u>device</u> (B), usually <u>in the form of</u> (C) a wheel, that <u>exhibits</u> (D) strong momentum.",
      opts: { A: "consists", B: "device", C: "in the form of", D: "exhibits" },
      ans: "A",
      exp: "Công thức #20 (Thiếu giới từ bắt buộc): 'consist of' (bao gồm / cấu tạo từ) — trích đề 2004-10 Q20."
    },

    // S3 Reading Comprehension (4 câu)
    {
      sec: "s3",
      q: "[S3 Đọc — Từ vựng] 'By the late 12th century, stained glass had emerged as an INTEGRAL part of Gothic architecture.' Từ 'integral' gần nghĩa nhất với:",
      opts: { A: "temporary", B: "fundamental", C: "optional", D: "decorative" },
      ans: "B",
      exp: "'integral' = fundamental / essential (thiết yếu, không thể tách rời) — cặp từ tủ xuất hiện trong đề thật!"
    },
    {
      sec: "s3",
      q: "[S3 Đọc — Từ vựng] 'The fossil record ATTESTS TO the rapid evolution of marine organisms during that era.' Cụm 'attests to' gần nghĩa nhất với:",
      opts: { A: "contradicts", B: "gives evidence of", C: "depends on", D: "delays" },
      ans: "B",
      exp: "'attest to' = give evidence of / prove (chứng minh, làm bằng chứng cho) — xuất hiện trực tiếp trong 15 đề TOEFL ITP."
    },
    {
      sec: "s3",
      q: "[S3 Đọc — Từ vựng] 'These rare plants are CONFINED to high-altitude valleys where moisture remains constant.' Từ 'confined' gần nghĩa nhất với:",
      opts: { A: "restricted", B: "exposed", C: "adapted", D: "transported" },
      ans: "A",
      exp: "'confine (to)' = restrict / limit (giới hạn trong phạm vi nào đó) — cặp đồng nghĩa rất hay ra ở S3."
    },
    {
      sec: "s3",
      q: "[S3 Đọc — Chiến thuật] Khi gặp câu hỏi 'Why does the author mention \"dead insects\" in line 23?', cách làm NHANH & CHÍNH XÁC nhất là gì?",
      opts: { A: "Chỉ dịch nghĩa cụm từ 'dead insects'", B: "Đọc câu chủ đề / câu giải thích ngay TRƯỚC dòng 23 để xem nó minh họa cho luận điểm nào", C: "Đọc lại toàn bộ đoạn mở bài từ đầu", D: "Chọn đáp án có chứa từ 'always' hoặc 'only'" },
      ans: "B",
      exp: "Dạng câu hỏi Author's Purpose (45 câu trong 15 đề!): ví dụ luôn phục vụ cho luận điểm ngay trước đó, nên đọc 1–2 câu trước dòng 23 là thấy ngay mục đích tác giả!"
    }
  ]
};
