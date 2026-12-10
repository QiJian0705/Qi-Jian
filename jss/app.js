const STORAGE_KEYS = {
  lang: "rhythm_studio_lang_v2",
  instructors: "rhythm_studio_instructors_v2",
  classes: "rhythm_studio_classes_v2",
  bookings: "rhythm_studio_bookings_v2",
  adminSession: "rhythm_studio_admin_session_v2"
};

const ADMIN_CREDENTIALS = {
  id: "admin",
  pw: "rhythm2026"
};

const DEFAULT_INSTRUCTORS = [
  {
    id: "inst-1",
    name: "Minji Kang",
    style: "K-Pop",
    instagram: "@minji.moves",
    bio: "Performance choreographer specializing in high-precision K-Pop stage formations."
  },
  {
    id: "inst-2",
    name: "Joonho Park",
    style: "Hip-hop",
    instagram: "@joonho.groove",
    bio: "Busan street-dance battle finalist focusing on bounce, isolation, and foundation."
  },
  {
    id: "inst-3",
    name: "Sora Han",
    style: "Choreo",
    instagram: "@sora.choreolab",
    bio: "Lyrical and dynamic musicality director crafting expressive contemporary routines."
  },
  {
    id: "inst-4",
    name: "Taehyun Lee",
    style: "Urban",
    instagram: "@taehyun.urban",
    bio: "Seoul & Busan guest director blending sharp textures with high-tempo footwork."
  }
];

const DEFAULT_CLASSES = [
  {
    id: "cls-1",
    title: "K-Pop Idol Point Choreography",
    style: "K-Pop",
    level: "Beginner",
    instructor: "Minji Kang",
    schedule: "Tue · 19:00 - 20:15",
    room: "Studio A (Neon Hall)"
  },
  {
    id: "cls-2",
    title: "Hip-hop Groove & Foundation",
    style: "Hip-hop",
    level: "Beginner",
    instructor: "Joonho Park",
    schedule: "Wed · 18:30 - 19:45",
    room: "Studio B (Pulse Room)"
  },
  {
    id: "cls-3",
    title: "Dynamic Musicality & Textures",
    style: "Choreo",
    level: "Intermediate",
    instructor: "Sora Han",
    schedule: "Fri · 20:00 - 21:15",
    room: "Studio A (Neon Hall)"
  },
  {
    id: "cls-4",
    title: "High-Speed Urban Footwork",
    style: "Urban",
    level: "Intermediate",
    instructor: "Taehyun Lee",
    schedule: "Sat · 15:00 - 16:15",
    room: "Studio C (Sky Deck)"
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: "bk-sample-1",
    studentName: "Jihoon Kim",
    phone: "010-1234 5678",
    classId: "cls-1",
    status: "Approved",
    createdAt: "2026-12-06"
  }
];

const I18N = {
  en: {
    navHome: "Home",
    navInstructors: "Instructors",
    navClasses: "Trial Classes",
    navBookings: "My Bookings",
    navAdmin: "Admin Login",
    heroBadge: "BUSAN · SEOUL DANCE COLLECTIVE",
    heroLine1: "Dance at the Speed",
    heroLine2: "of Rhythm.",
    metric1Label: "First Trial Class (₩31,500)",
    metric2Value: "4 Styles",
    metric2Label: "Hip-hop · K-Pop · Choreo · Urban",
    heroSubtitle: "Step onto the floor with zero pressure. Book your spot in Beginner or Intermediate trial sessions, track approval in real time, and feel every beat.",
    heroCta: "EXPLORE TRIAL SCHEDULE",
    metric3Value: "2 Levels",
    metric3Label: "Beginner & Intermediate",
    instEyebrow: "RESIDENT ARTISTS",
    instTitle: "Meet Our Instructors",
    instDesc: "Train directly with Busan & Seoul active choreographers and check their latest dance reels on Instagram.",
    classEyebrow: "WEEKLY TRIAL SESSIONS",
    classTitle: "Choose Your Trial Class",
    classDesc: "Fixed weekly schedule across 4 signature styles. Standard ₩35,000 — ₩31,500 (10% OFF) for first-time trial students.",
    searchCategoryLabel: "Search Category",
    searchCatAll: "All Categories",
    searchCatInstructor: "Instructor",
    searchCatLevel: "Level",
    searchCatType: "Types of Class",
    searchPlaceholderAll: "Search by instructor, level, or class type...",
    searchPlaceholderInstructor: "Search instructor name (e.g. Minji, Sora)...",
    searchPlaceholderLevel: "Search level (e.g. Beginner, Intermediate)...",
    searchPlaceholderType: "Search class type or title (e.g. K-Pop, Hip-hop, Choreo, Urban)...",
    noMatchingClasses: "No trial classes match your search or selected filters.",
    filterAllStyles: "All Styles",
    filterAllLevels: "All Levels",
    levelBeginner: "Beginner",
    levelIntermediate: "Intermediate",
    bookTrialBtn: "Sign Up for Trial",
    bookEyebrow: "STATUS TRACKER",
    bookTitle: "My Trial Bookings",
    bookDesc: "Enter the 8 digits of your phone number (010-xxxx xxxx) to view your booking and approval status.",
    lookupLabel: "Enter Your Registered Phone Number",
    clearBtn: "Clear",
    lookupHint: "No bookings are shown until all 8 digits of your phone number are entered.",
    lookupFound: "Showing bookings registered under",
    noBookingsForPhone: "No trial bookings found for this phone number yet.",
    statusPending: "Pending Approval",
    statusApproved: "Approved",
    statusRejected: "Rejected",
    noticeTitle: "Booking Approved — Studio Preparation Checklist",
    noticeWater: "Bring your own drinking water bottle.",
    noticeShoes: "Wear clean indoor covered shoes.",
    noticePayment: "Complete your trial payment (₩31,500) at the front desk before class starts.",
    noticeEarly: "Arrive at the studio at least 15 minutes earlier for check-in.",
    pendingNote: "Your request is awaiting admin review. Check back here once approved.",
    rejectedNote: "This trial request was rejected or cancelled by the studio admin.",
    footerTag: "Dance at the speed of rhythm · Busan & Seoul, South Korea",
    footerPay: "Front-desk payment upon arrival · 15 mins early check-in",
    modalEyebrow: "TRIAL CLASS REGISTRATION",
    labelStudentName: "Full Name",
    labelStudentPhone: "Phone Number (010-xxxx xxxx)",
    phoneAutoHint: "Auto-advances to the next digit as you type.",
    submitBookingBtn: "Confirm Trial Sign-Up",
    errNameRequired: "Please enter your full name.",
    errPhoneRequired: "Please complete all 8 digits of your phone number (010-xxxx xxxx).",
    toastBooked: "Trial sign-up submitted! Enter your phone number in My Bookings to track status.",
    adminLoginTitle: "Admin Login",
    labelAdminId: "Admin ID",
    labelAdminPw: "Password",
    adminLoginErr: "Invalid Admin ID or Password.",
    adminEnterBtn: "Enter Admin Console",
    tabApprovals: "Trial Approvals",
    tabInstructors: "Edit Instructors",
    tabClasses: "Edit Trial Classes",
    adminLogout: "Log Out",
    adminApprovalTitle: "Trial Class Sign-Up Approvals",
    adminApprovalSub: "Review student registrations, approve trial spots, reject requests, or cancel previously approved bookings.",
    filterAll: "All",
    thStudent: "Student Name",
    thPhone: "Phone (010-xxxx xxxx)",
    thClass: "Trial Class",
    thSchedule: "Schedule & Studio",
    thStatus: "Status",
    thActions: "Actions",
    approveBtn: "Approve",
    rejectBtn: "Reject",
    cancelApprovalBtn: "Cancel Approval",
    adminInstTitle: "Instructor Directory & Instagram Editor",
    adminInstSub: "Add, update, or remove studio instructors and their public Instagram handles.",
    labelInstName: "Instructor Name",
    labelInstStyle: "Specialty Style",
    labelInstIg: "Instagram Handle",
    labelInstBio: "Short Bio",
    saveInstBtn: "Save Instructor",
    cancelEditBtn: "Cancel Edit",
    editBtn: "Edit",
    deleteBtn: "Delete",
    adminClassTitle: "Trial Class Schedule Editor",
    adminClassSub: "Create, edit, or delete predefined trial classes shown to students.",
    labelClassTitle: "Class Title",
    labelClassStyle: "Dance Style",
    labelClassLevel: "Level",
    labelClassInst: "Instructor",
    labelClassDay: "Day & Time (KST)",
    labelClassRoom: "Studio Room",
    saveClassBtn: "Save Trial Class"
  },
  ko: {
    navHome: "홈",
    navInstructors: "강사진",
    navClasses: "체험 클래스",
    navBookings: "내 예약 조회",
    navAdmin: "관리자 로그인",
    heroBadge: "부산 · 서울 댄스 컬렉티브",
    heroLine1: "Dance at the Speed",
    heroLine2: "of Rhythm.",
    metric1Label: "첫 체험 클래스 10% 할인 (₩31,500)",
    metric2Value: "4가지 장르",
    metric2Label: "Hip-hop · K-Pop · Choreo · Urban",
    heroSubtitle: "부담 없이 플로어 위에 서보세요. 입문(Beginner) 또는 중급(Intermediate) 체험 수업을 신청하고 승인 상태를 실시간으로 확인하세요.",
    heroCta: "체험 시간표 보기",
    metric3Value: "2개 레벨",
    metric3Label: "입문(Beginner) & 중급(Intermediate)",
    instEyebrow: "전속 강사진",
    instTitle: "강사 소개",
    instDesc: "부산과 서울에서 활동하는 안무가들과 함께하고 인스타그램에서 최신 댄스 영상을 확인하세요.",
    classEyebrow: "주간 체험 세션",
    classTitle: "체험 클래스 선택",
    classDesc: "4가지 대표 장르의 고정 시간표입니다. 정가 ₩35,000 → 첫 체험 할인가 ₩31,500 (10% OFF).",
    searchCategoryLabel: "검색 카테고리",
    searchCatAll: "전체 카테고리",
    searchCatInstructor: "강사명",
    searchCatLevel: "난이도 (Level)",
    searchCatType: "클래스 종류 (장르)",
    searchPlaceholderAll: "강사명, 난이도 또는 클래스 종류로 검색...",
    searchPlaceholderInstructor: "강사 이름을 입력하세요 (예: Minji, Sora)...",
    searchPlaceholderLevel: "난이도를 입력하세요 (예: Beginner, 입문, 중급)...",
    searchPlaceholderType: "클래스 종류나 제목을 입력하세요 (예: K-Pop, Hip-hop, Choreo)...",
    noMatchingClasses: "검색어 또는 선택한 필터와 일치하는 체험 클래스가 없습니다.",
    filterAllStyles: "전체 장르",
    filterAllLevels: "전체 레벨",
    levelBeginner: "입문 (Beginner)",
    levelIntermediate: "중급 (Intermediate)",
    bookTrialBtn: "체험 수업 신청",
    bookEyebrow: "예약 상태 조회",
    bookTitle: "내 체험 예약 확인",
    bookDesc: "신청 시 입력한 휴대폰 번호 8자리(010-xxxx xxxx)를 입력해야 예약 및 승인 상태가 표시됩니다.",
    lookupLabel: "등록한 휴대폰 번호 입력",
    clearBtn: "초기화",
    lookupHint: "휴대폰 번호 8자리를 모두 입력하기 전에는 예약 내역이 표시되지 않습니다.",
    lookupFound: "조회된 번호:",
    noBookingsForPhone: "해당 휴대폰 번호로 등록된 체험 예약 내역이 없습니다.",
    statusPending: "승인 대기중",
    statusApproved: "승인 완료",
    statusRejected: "거절 / 취소됨",
    noticeTitle: "예약 승인 완료 — 스튜디오 방문 안내",
    noticeWater: "개인 마실 물(생수)을 꼭 지참해 주세요.",
    noticeShoes: "실내용 운동화(발이 덮이는 신발)를 착용해 주세요.",
    noticePayment: "수업 시작 전 프런트 데스크에서 체험비(₩31,500) 결제를 완료해 주세요.",
    noticeEarly: "원활한 체크인을 위해 수업 시작 15분 전까지 스튜디오에 도착해 주세요.",
    pendingNote: "관리자 승인을 기다리고 있습니다. 승인 후 준비물 안내가 표시됩니다.",
    rejectedNote: "관리자에 의해 거절되었거나 승인이 취소된 예약입니다.",
    footerTag: "Dance at the speed of rhythm · 대한민국 부산 · 서울",
    footerPay: "현장 프런트 결제 · 수업 15분 전 도착 필수",
    modalEyebrow: "체험 클래스 신청",
    labelStudentName: "이름",
    labelStudentPhone: "휴대폰 번호 (010-xxxx xxxx)",
    phoneAutoHint: "숫자를 입력하면 다음 칸으로 자동 이동합니다.",
    submitBookingBtn: "체험 신청 완료",
    errNameRequired: "이름을 입력해 주세요.",
    errPhoneRequired: "휴대폰 번호 8자리(010-xxxx xxxx)를 모두 입력해 주세요.",
    toastBooked: "체험 신청이 접수되었습니다! '내 예약 조회'에서 번호를 입력해 상태를 확인하세요.",
    adminLoginTitle: "관리자 로그인",
    labelAdminId: "관리자 ID",
    labelAdminPw: "비밀번호",
    adminLoginErr: "관리자 ID 또는 비밀번호가 올바르지 않습니다.",
    adminEnterBtn: "관리자 페이지 입장",
    tabApprovals: "체험 신청 승인 관리",
    tabInstructors: "강사 편집",
    tabClasses: "클래스 편집",
    adminLogout: "로그아웃",
    adminApprovalTitle: "체험 클래스 신청 승인 관리",
    adminApprovalSub: "학생 신청 내역을 검토하여 승인, 거절 또는 승인 후 취소를 처리할 수 있습니다.",
    filterAll: "전체",
    thStudent: "신청자 이름",
    thPhone: "연락처 (010-xxxx xxxx)",
    thClass: "신청 클래스",
    thSchedule: "일정 및 스튜디오",
    thStatus: "상태",
    thActions: "승인 관리",
    approveBtn: "승인",
    rejectBtn: "거절",
    cancelApprovalBtn: "승인 취소",
    adminInstTitle: "강사 목록 및 인스타그램 편집",
    adminInstSub: "강사 정보와 인스타그램 아이디를 추가, 수정 또는 삭제합니다.",
    labelInstName: "강사 이름",
    labelInstStyle: "전문 장르",
    labelInstIg: "인스타그램 아이디",
    labelInstBio: "한줄 소개",
    saveInstBtn: "강사 저장",
    cancelEditBtn: "수정 취소",
    editBtn: "수정",
    deleteBtn: "삭제",
    adminClassTitle: "체험 클래스 시간표 편집",
    adminClassSub: "학생들에게 표시되는 고정 체험 클래스를 추가, 수정 또는 삭제합니다.",
    labelClassTitle: "클래스명",
    labelClassStyle: "댄스 장르",
    labelClassLevel: "난이도",
    labelClassInst: "담당 강사",
    labelClassDay: "요일 및 시간 (KST)",
    labelClassRoom: "스튜디오 홀",
    saveClassBtn: "클래스 저장"
  },
  zh: {
    navHome: "首页",
    navInstructors: "导师阵容",
    navClasses: "体验课程",
    navBookings: "我的预约",
    navAdmin: "管理员登录",
    heroBadge: "釜山 · 首尔舞蹈工作室",
    heroLine1: "Dance at the Speed",
    heroLine2: "of Rhythm.",
    metric1Label: "首次体验课 9折 (₩31,500)",
    metric2Value: "4大舞种",
    metric2Label: "Hip-hop · K-Pop · Choreo · Urban",
    heroSubtitle: "零压力踏上舞池。预约初级或中级体验课程，实时追踪审核状态，感受每一个节拍。",
    heroCta: "浏览体验课表",
    metric3Value: "2个级别",
    metric3Label: "初级 (Beginner) & 中级 (Intermediate)",
    instEyebrow: "常驻导师",
    instTitle: "认识我们的导师",
    instDesc: "与釜山及首尔活跃编舞师直接学习，并可通过 Instagram 查看导师最新舞蹈视频。",
    classEyebrow: "每周体验课程",
    classTitle: "选择您的体验课程",
    classDesc: "4大核心舞种固定课表。原价 ₩35,000 — 首次体验立减 10% 仅需 ₩31,500。",
    searchCategoryLabel: "搜索分类",
    searchCatAll: "全部分类",
    searchCatInstructor: "导师",
    searchCatLevel: "级别",
    searchCatType: "课程类型",
    searchPlaceholderAll: "按导师、级别或课程类型搜索...",
    searchPlaceholderInstructor: "输入导师姓名（例如 Minji, Sora）...",
    searchPlaceholderLevel: "输入级别（例如 Beginner, 初级, 中级）...",
    searchPlaceholderType: "输入课程类型或名称（例如 K-Pop, Hip-hop, Choreo）...",
    noMatchingClasses: "没有符合搜索条件或筛选条件的体验课程。",
    filterAllStyles: "全部舞种",
    filterAllLevels: "全部级别",
    levelBeginner: "初级 (Beginner)",
    levelIntermediate: "中级 (Intermediate)",
    bookTrialBtn: "报名体验课",
    bookEyebrow: "预约进度查询",
    bookTitle: "我的体验课预约",
    bookDesc: "请输入您报名时填写的8位手机号码（010-xxxx xxxx）以查看预约与审核状态。",
    lookupLabel: "输入已登记的手机号码",
    clearBtn: "清空",
    lookupHint: "输入完整8位手机号码前，页面不会显示任何预约记录。",
    lookupFound: "当前查询号码：",
    noBookingsForPhone: "暂未查询到该手机号码的体验课预约记录。",
    statusPending: "待审核",
    statusApproved: "已批准",
    statusRejected: "已拒绝 / 已取消",
    noticeTitle: "预约已批准 — 上课准备须知",
    noticeWater: "请自备饮用水。",
    noticeShoes: "请穿着干净的包脚室内运动鞋。",
    noticePayment: "请在课程开始前于前台完成体验课费用（₩31,500）支付。",
    noticeEarly: "请至少提前 15 分钟到达舞蹈室办理签到。",
    pendingNote: "您的申请正在等待管理员审核，通过后将显示上课准备通知。",
    rejectedNote: "该体验课申请已被管理员拒绝或取消批准。",
    footerTag: "Dance at the speed of rhythm · 韩国釜山 · 首尔",
    footerPay: "到店前台支付 · 需提前15分钟到场",
    modalEyebrow: "体验课报名登记",
    labelStudentName: "姓名",
    labelStudentPhone: "手机号码 (010-xxxx xxxx)",
    phoneAutoHint: "输入数字后将自动跳至下一格。",
    submitBookingBtn: "确认提交报名",
    errNameRequired: "请输入您的姓名。",
    errPhoneRequired: "请完整输入8位手机号码 (010-xxxx xxxx)。",
    toastBooked: "体验课报名已提交！请前往“我的预约”输入手机号查看审核状态。",
    adminLoginTitle: "管理员登录",
    labelAdminId: "管理员账号",
    labelAdminPw: "密码",
    adminLoginErr: "账号或密码错误。",
    adminEnterBtn: "进入管理后台",
    tabApprovals: "体验课审核",
    tabInstructors: "编辑导师",
    tabClasses: "编辑课程",
    adminLogout: "退出登录",
    adminApprovalTitle: "体验课报名审核列表",
    adminApprovalSub: "审核学员体验课申请，支持批准、拒绝以及在批准后取消预约。",
    filterAll: "全部",
    thStudent: "学员姓名",
    thPhone: "联系电话 (010-xxxx xxxx)",
    thClass: "体验课程",
    thSchedule: "时间与教室",
    thStatus: "状态",
    thActions: "审核操作",
    approveBtn: "批准",
    rejectBtn: "拒绝",
    cancelApprovalBtn: "取消批准",
    adminInstTitle: "导师信息与 Instagram 编辑",
    adminInstSub: "添加、修改或删除导师资料及公开 Instagram 账号。",
    labelInstName: "导师姓名",
    labelInstStyle: "擅长舞种",
    labelInstIg: "Instagram 账号",
    labelInstBio: "导师简介",
    saveInstBtn: "保存导师",
    cancelEditBtn: "取消编辑",
    editBtn: "编辑",
    deleteBtn: "删除",
    adminClassTitle: "体验课表编辑",
    adminClassSub: "新增、编辑或删除供学员报名的固定体验课程。",
    labelClassTitle: "课程名称",
    labelClassStyle: "舞种",
    labelClassLevel: "级别",
    labelClassInst: "授课导师",
    labelClassDay: "上课时间 (KST)",
    labelClassRoom: "教室",
    saveClassBtn: "保存课程"
  }
};

/* ================= STATE HELPERS ================= */
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
let instructors = loadStorage(STORAGE_KEYS.instructors, DEFAULT_INSTRUCTORS);
let classes = loadStorage(STORAGE_KEYS.classes, DEFAULT_CLASSES);
let bookings = loadStorage(STORAGE_KEYS.bookings, DEFAULT_BOOKINGS);

if (!localStorage.getItem(STORAGE_KEYS.instructors)) saveStorage(STORAGE_KEYS.instructors, instructors);
if (!localStorage.getItem(STORAGE_KEYS.classes)) saveStorage(STORAGE_KEYS.classes, classes);
if (!localStorage.getItem(STORAGE_KEYS.bookings)) saveStorage(STORAGE_KEYS.bookings, bookings);

let selectedStyleFilter = "ALL";
let selectedLevelFilter = "ALL";
let searchCategory = "all";
let searchQuery = "";
let adminBookingFilter = "ALL";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add("hidden"), 3400);
}

/* ================= PHONE SEGMENT INPUT (010-xxxx xxxx) ================= */
function setupSegmentedPhoneInputs(selector, onCompleteChange) {
  const inputs = Array.from(document.querySelectorAll(selector));

  inputs.forEach((input, idx) => {
    input.addEventListener("input", (e) => {
      const digitsOnly = e.target.value.replace(/\D/g, "");
      if (!digitsOnly) {
        e.target.value = "";
        if (onCompleteChange) onCompleteChange(getFormattedPhone(inputs));
        return;
      }

      const chars = digitsOnly.split("");
      chars.forEach((ch, offset) => {
        if (inputs[idx + offset]) {
          inputs[idx + offset].value = ch;
        }
      });

      const nextIndex = Math.min(idx + chars.length, inputs.length - 1);
      if (idx + chars.length < inputs.length) {
        inputs[nextIndex].focus();
      } else {
        inputs[inputs.length - 1].blur();
      }

      if (onCompleteChange) onCompleteChange(getFormattedPhone(inputs));
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !e.target.value && idx > 0) {
        inputs[idx - 1].focus();
        inputs[idx - 1].value = "";
        if (onCompleteChange) onCompleteChange(getFormattedPhone(inputs));
      } else if (e.key === "ArrowLeft" && idx > 0) {
        inputs[idx - 1].focus();
      } else if (e.key === "ArrowRight" && idx < inputs.length - 1) {
        inputs[idx + 1].focus();
      }
    });

    input.addEventListener("focus", () => input.select());
  });

  return inputs;
}

function getRawDigits(inputs) {
  return inputs.map((el) => el.value.replace(/\D/g, "")).join("");
}

function getFormattedPhone(inputs) {
  const raw = getRawDigits(inputs);
  if (raw.length !== 8) return "";
  return `010-${raw.slice(0, 4)} ${raw.slice(4, 8)}`;
}

function clearPhoneInputs(inputs) {
  inputs.forEach((el) => (el.value = ""));
}

/* ================= TRANSLATION APPLICATION ================= */
function updateSearchPlaceholder() {
  const input = document.getElementById("class-search-input");
  if (!input) return;
  if (searchCategory === "instructor") {
    input.placeholder = t("searchPlaceholderInstructor");
  } else if (searchCategory === "level") {
    input.placeholder = t("searchPlaceholderLevel");
  } else if (searchCategory === "type") {
    input.placeholder = t("searchPlaceholderType");
  } else {
    input.placeholder = t("searchPlaceholderAll");
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_KEYS.lang, lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang] && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  updateSearchPlaceholder();
  renderInstructors();
  renderClasses();
  renderMyBookings();
  renderAdminAll();
}

/* ================= PUBLIC RENDERING ================= */
function normalizeIgHandle(handle) {
  const clean = (handle || "").trim();
  if (!clean) return "@rhythm.studio";
  return clean.startsWith("@") ? clean : `@${clean}`;
}

function renderInstructors() {
  const grid = document.getElementById("instructors-grid");
  grid.innerHTML = instructors
    .map((inst) => {
      const igHandle = normalizeIgHandle(inst.instagram);
      const igUser = igHandle.replace(/^@/, "");
      const initials = inst.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      return `
        <article class="instructor-card">
          <div>
            <div class="inst-top">
              <div class="inst-avatar">${initials}</div>
              <div>
                <h3 class="inst-name">${escapeHtml(inst.name)}</h3>
                <span class="inst-style-tag">${escapeHtml(inst.style)}</span>
              </div>
            </div>
            <p class="inst-bio" style="margin-top:14px;">${escapeHtml(inst.bio)}</p>
          </div>
          <a class="inst-ig-badge" href="https://instagram.com/${encodeURIComponent(igUser)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram ${escapeHtml(igHandle)}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span>${escapeHtml(igHandle)}</span>
          </a>
        </article>
      `;
    })
    .join("");
}

function matchesClassSearch(cls) {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return true;

  const localizedLevel = cls.level === "Beginner" ? t("levelBeginner") : t("levelIntermediate");
  const levelSearchText = `${cls.level} ${localizedLevel} 입문 초급 중급`.toLowerCase();
  const typeSearchText = `${cls.style} ${cls.title}`.toLowerCase();
  const instructorSearchText = `${cls.instructor}`.toLowerCase();

  if (searchCategory === "instructor") {
    return instructorSearchText.includes(q);
  }
  if (searchCategory === "level") {
    return levelSearchText.includes(q);
  }
  if (searchCategory === "type") {
    return typeSearchText.includes(q);
  }
  return (
    instructorSearchText.includes(q) ||
    levelSearchText.includes(q) ||
    typeSearchText.includes(q)
  );
}

function renderClasses() {
  const grid = document.getElementById("classes-grid");
  const filtered = classes.filter((cls) => {
    const styleMatch = selectedStyleFilter === "ALL" || cls.style === selectedStyleFilter;
    const levelMatch = selectedLevelFilter === "ALL" || cls.level === selectedLevelFilter;
    const searchMatch = matchesClassSearch(cls);
    return styleMatch && levelMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state-box">${t("noMatchingClasses")}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((cls) => {
      const levelText = cls.level === "Beginner" ? t("levelBeginner") : t("levelIntermediate");
      return `
        <article class="class-card">
          <div>
            <div class="class-badges">
              <span class="badge-style">${escapeHtml(cls.style)}</span>
              <span class="badge-level">${escapeHtml(levelText)}</span>
            </div>
            <h3 class="class-title">${escapeHtml(cls.title)}</h3>
          </div>

          <ul class="class-meta">
            <li><strong>Instructor:</strong> ${escapeHtml(cls.instructor)}</li>
            <li><strong>Schedule:</strong> ${escapeHtml(cls.schedule)}</li>
            <li><strong>Studio:</strong> ${escapeHtml(cls.room)}</li>
          </ul>

          <div class="class-price-row">
            <div>
              <span class="price-now">₩31,500</span>
              <span class="price-old">₩35,000</span>
            </div>
            <button type="button" class="primary-btn small open-signup-btn" data-class-id="${cls.id}">
              ${t("bookTrialBtn")}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".open-signup-btn").forEach((btn) => {
    btn.addEventListener("click", () => openSignupModal(btn.dataset.classId));
  });
}

/* ================= MY BOOKINGS (STRICTLY HIDDEN UNTIL 8 DIGITS ENTERED) ================= */
let lookupDigitInputs = [];
let signupDigitInputs = [];

function renderMyBookings() {
  const container = document.getElementById("my-bookings-list");
  const hint = document.getElementById("lookup-status-hint");
  const formattedPhone = getFormattedPhone(lookupDigitInputs);

  if (!formattedPhone) {
    container.innerHTML = "";
    hint.textContent = t("lookupHint");
    return;
  }

  hint.textContent = `${t("lookupFound")} ${formattedPhone}`;
  const matches = bookings.filter((b) => b.phone === formattedPhone);

  if (matches.length === 0) {
    container.innerHTML = `<div class="empty-state-box">${t("noBookingsForPhone")}</div>`;
    return;
  }

  container.innerHTML = matches
    .map((bk) => {
      const cls = classes.find((c) => c.id === bk.classId) || {
        title: bk.classTitle || "Trial Class",
        style: bk.classStyle || "",
        level: bk.classLevel || "",
        schedule: bk.classSchedule || "",
        room: bk.classRoom || ""
      };

      const statusLabel =
        bk.status === "Approved"
          ? t("statusApproved")
          : bk.status === "Rejected"
          ? t("statusRejected")
          : t("statusPending");

      const approvalBox =
        bk.status === "Approved"
          ? `
            <div class="approval-notice">
              <div class="approval-notice-title">${t("noticeTitle")}</div>
              <ul class="approval-checklist">
                <li>${t("noticeWater")}</li>
                <li>${t("noticeShoes")}</li>
                <li>${t("noticePayment")}</li>
                <li>${t("noticeEarly")}</li>
              </ul>
            </div>
          `
          : `<p class="booking-submeta" style="margin-top:12px;">${
              bk.status === "Rejected" ? t("rejectedNote") : t("pendingNote")
            }</p>`;

      return `
        <article class="booking-card ${bk.status === "Approved" ? "approved-card" : ""}">
          <div class="booking-card-top">
            <div>
              <h3 class="booking-class-name">${escapeHtml(cls.title)}</h3>
              <p class="booking-submeta">
                ${escapeHtml(bk.studentName)} · ${escapeHtml(bk.phone)} · ${escapeHtml(cls.schedule)} · ${escapeHtml(cls.room)}
              </p>
            </div>
            <span class="status-pill status-${bk.status}">${statusLabel}</span>
          </div>
          ${approvalBox}
        </article>
      `;
    })
    .join("");
}

/* ================= SIGN-UP MODAL ================= */
function openSignupModal(classId) {
  const cls = classes.find((c) => c.id === classId);
  if (!cls) return;

  document.getElementById("signup-class-id").value = cls.id;
  document.getElementById("modal-class-summary").innerHTML = `
    <strong>${escapeHtml(cls.title)}</strong> (${escapeHtml(cls.style)} · ${escapeHtml(cls.level)})<br/>
    ${escapeHtml(cls.instructor)} · ${escapeHtml(cls.schedule)} · ${escapeHtml(cls.room)}
  `;
  document.getElementById("student-name").value = "";
  clearPhoneInputs(signupDigitInputs);
  document.getElementById("signup-error").classList.add("hidden");
  document.getElementById("signup-modal").classList.remove("hidden");
  document.getElementById("student-name").focus();
}

function closeSignupModal() {
  document.getElementById("signup-modal").classList.add("hidden");
}

/* ================= ADMIN WORKSPACE & EDITORS ================= */
function enterAdminWorkspace() {
  sessionStorage.setItem(STORAGE_KEYS.adminSession, "active");
  document.getElementById("public-site").classList.add("hidden");
  document.getElementById("admin-login-modal").classList.add("hidden");
  document.getElementById("admin-workspace").classList.remove("hidden");
  renderAdminAll();
  window.scrollTo(0, 0);
}

function exitAdminWorkspace() {
  sessionStorage.removeItem(STORAGE_KEYS.adminSession);
  document.getElementById("admin-workspace").classList.add("hidden");
  document.getElementById("public-site").classList.remove("hidden");
  renderInstructors();
  renderClasses();
  renderMyBookings();
}

function renderAdminAll() {
  renderAdminApprovals();
  renderAdminInstructors();
  renderAdminClasses();
  populateClassInstructorSelect();
}

function renderAdminApprovals() {
  const statsEl = document.getElementById("admin-stats");
  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === "Pending").length;
  const approved = bookings.filter((b) => b.status === "Approved").length;
  const rejected = bookings.filter((b) => b.status === "Rejected").length;

  statsEl.innerHTML = `
    <div class="stat-box"><strong>${total}</strong><span>Total</span></div>
    <div class="stat-box"><strong>${pending}</strong><span>Pending</span></div>
    <div class="stat-box"><strong>${approved}</strong><span>Approved</span></div>
    <div class="stat-box"><strong>${rejected}</strong><span>Rejected</span></div>
  `;

  const tbody = document.getElementById("admin-bookings-tbody");
  const filtered = bookings.filter(
    (b) => adminBookingFilter === "ALL" || b.status === adminBookingFilter
  );

  tbody.innerHTML = filtered
    .map((bk) => {
      const cls = classes.find((c) => c.id === bk.classId) || {
        title: bk.classTitle || "Trial Class",
        style: bk.classStyle || "",
        level: bk.classLevel || "",
        schedule: bk.classSchedule || "",
        room: bk.classRoom || ""
      };

      const statusLabel =
        bk.status === "Approved"
          ? t("statusApproved")
          : bk.status === "Rejected"
          ? t("statusRejected")
          : t("statusPending");

      let actionsHtml = "";
      if (bk.status === "Pending") {
        actionsHtml = `
          <button type="button" class="primary-btn small" onclick="updateBookingStatus('${bk.id}', 'Approved')">${t("approveBtn")}</button>
          <button type="button" class="danger-btn small" onclick="updateBookingStatus('${bk.id}', 'Rejected')">${t("rejectBtn")}</button>
        `;
      } else if (bk.status === "Approved") {
        actionsHtml = `
          <button type="button" class="danger-btn small" onclick="updateBookingStatus('${bk.id}', 'Rejected')">${t("cancelApprovalBtn")}</button>
        `;
      } else {
        actionsHtml = `
          <button type="button" class="primary-btn small" onclick="updateBookingStatus('${bk.id}', 'Approved')">${t("approveBtn")}</button>
        `;
      }

      return `
        <tr>
          <td><strong>${escapeHtml(bk.studentName)}</strong></td>
          <td>${escapeHtml(bk.phone)}</td>
          <td>${escapeHtml(cls.title)} <small style="color:var(--text-muted);">(${escapeHtml(cls.style)} · ${escapeHtml(cls.level)})</small></td>
          <td>${escapeHtml(cls.schedule)}<br/><small style="color:var(--text-muted);">${escapeHtml(cls.room)}</small></td>
          <td><span class="status-pill status-${bk.status}">${statusLabel}</span></td>
          <td><div class="action-btn-group">${actionsHtml}</div></td>
        </tr>
      `;
    })
    .join("");
}

window.updateBookingStatus = function (bookingId, newStatus) {
  bookings = bookings.map((bk) =>
    bk.id === bookingId ? { ...bk, status: newStatus } : bk
  );
  saveStorage(STORAGE_KEYS.bookings, bookings);
  renderAdminApprovals();
  renderMyBookings();
  showToast(`Booking status updated to ${newStatus}.`);
};

/* --- Admin Instructor Editor --- */
function renderAdminInstructors() {
  const tbody = document.getElementById("admin-instructors-tbody");
  tbody.innerHTML = instructors
    .map(
      (inst) => `
      <tr>
        <td><strong>${escapeHtml(inst.name)}</strong></td>
        <td>${escapeHtml(inst.style)}</td>
        <td style="color:var(--cyan);font-weight:600;">${escapeHtml(normalizeIgHandle(inst.instagram))}</td>
        <td>${escapeHtml(inst.bio)}</td>
        <td>
          <div class="action-btn-group">
            <button type="button" class="ghost-btn small" onclick="editInstructor('${inst.id}')">${t("editBtn")}</button>
            <button type="button" class="danger-btn small" onclick="deleteInstructor('${inst.id}')">${t("deleteBtn")}</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

window.editInstructor = function (id) {
  const inst = instructors.find((i) => i.id === id);
  if (!inst) return;
  document.getElementById("edit-inst-id").value = inst.id;
  document.getElementById("inst-name-input").value = inst.name;
  document.getElementById("inst-style-input").value = inst.style;
  document.getElementById("inst-ig-input").value = inst.instagram;
  document.getElementById("inst-bio-input").value = inst.bio;
  document.getElementById("cancel-inst-edit-btn").classList.remove("hidden");
};

window.deleteInstructor = function (id) {
  instructors = instructors.filter((i) => i.id !== id);
  saveStorage(STORAGE_KEYS.instructors, instructors);
  renderAdminInstructors();
  populateClassInstructorSelect();
  showToast("Instructor removed.");
};

function resetInstructorForm() {
  document.getElementById("edit-inst-id").value = "";
  document.getElementById("instructor-editor-form").reset();
  document.getElementById("cancel-inst-edit-btn").classList.add("hidden");
}

/* --- Admin Class Editor --- */
function populateClassInstructorSelect() {
  const select = document.getElementById("class-instructor-input");
  if (!select) return;
  select.innerHTML = instructors
    .map((inst) => `<option value="${escapeHtml(inst.name)}">${escapeHtml(inst.name)} (${escapeHtml(inst.style)})</option>`)
    .join("");
}

function renderAdminClasses() {
  const tbody = document.getElementById("admin-classes-tbody");
  tbody.innerHTML = classes
    .map(
      (cls) => `
      <tr>
        <td><strong>${escapeHtml(cls.title)}</strong></td>
        <td>${escapeHtml(cls.style)} · ${escapeHtml(cls.level)}</td>
        <td>${escapeHtml(cls.instructor)}</td>
        <td>${escapeHtml(cls.schedule)}</td>
        <td>${escapeHtml(cls.room)}</td>
        <td>
          <div class="action-btn-group">
            <button type="button" class="ghost-btn small" onclick="editTrialClass('${cls.id}')">${t("editBtn")}</button>
            <button type="button" class="danger-btn small" onclick="deleteTrialClass('${cls.id}')">${t("deleteBtn")}</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

window.editTrialClass = function (id) {
  const cls = classes.find((c) => c.id === id);
  if (!cls) return;
  document.getElementById("edit-class-id").value = cls.id;
  document.getElementById("class-title-input").value = cls.title;
  document.getElementById("class-style-input").value = cls.style;
  document.getElementById("class-level-input").value = cls.level;
  document.getElementById("class-instructor-input").value = cls.instructor;
  document.getElementById("class-day-input").value = cls.schedule;
  document.getElementById("class-room-input").value = cls.room;
  document.getElementById("cancel-class-edit-btn").classList.remove("hidden");
};

window.deleteTrialClass = function (id) {
  classes = classes.filter((c) => c.id !== id);
  saveStorage(STORAGE_KEYS.classes, classes);
  renderAdminClasses();
  showToast("Trial class deleted.");
};

function resetClassForm() {
  document.getElementById("edit-class-id").value = "";
  document.getElementById("class-editor-form").reset();
  document.getElementById("cancel-class-edit-btn").classList.add("hidden");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ================= EVENT LISTENERS ================= */
document.addEventListener("DOMContentLoaded", () => {
  lookupDigitInputs = setupSegmentedPhoneInputs(".lookup-digit", () => {
    renderMyBookings();
  });

  signupDigitInputs = setupSegmentedPhoneInputs(".signup-digit");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Multi-category search bar controls
  const searchCatSelect = document.getElementById("class-search-category");
  const searchTextInput = document.getElementById("class-search-input");
  const clearSearchBtn = document.getElementById("clear-class-search-btn");

  searchCatSelect.addEventListener("change", (e) => {
    searchCategory = e.target.value;
    updateSearchPlaceholder();
    renderClasses();
    searchTextInput.focus();
  });

  searchTextInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", searchQuery.length === 0);
    renderClasses();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchTextInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderClasses();
    searchTextInput.focus();
  });

  // Public class filter chips
  document.querySelectorAll("#style-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#style-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedStyleFilter = chip.dataset.style;
      renderClasses();
    });
  });

  document.querySelectorAll("#level-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#level-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedLevelFilter = chip.dataset.level;
      renderClasses();
    });
  });

  document.getElementById("clear-lookup-btn").addEventListener("click", () => {
    clearPhoneInputs(lookupDigitInputs);
    renderMyBookings();
    lookupDigitInputs[0].focus();
  });

  document.getElementById("close-signup-modal").addEventListener("click", closeSignupModal);
  document.getElementById("signup-modal").addEventListener("click", (e) => {
    if (e.target.id === "signup-modal") closeSignupModal();
  });

  document.getElementById("trial-signup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("signup-error");
    const name = document.getElementById("student-name").value.trim();
    const formattedPhone = getFormattedPhone(signupDigitInputs);
    const classId = document.getElementById("signup-class-id").value;

    if (!name) {
      errorEl.textContent = t("errNameRequired");
      errorEl.classList.remove("hidden");
      return;
    }

    if (!formattedPhone) {
      errorEl.textContent = t("errPhoneRequired");
      errorEl.classList.remove("hidden");
      return;
    }

    const cls = classes.find((c) => c.id === classId);
    const newBooking = {
      id: "bk-" + Date.now(),
      studentName: name,
      phone: formattedPhone,
      classId: cls.id,
      classTitle: cls.title,
      classStyle: cls.style,
      classLevel: cls.level,
      classSchedule: cls.schedule,
      classRoom: cls.room,
      status: "Pending",
      createdAt: new Date().toISOString().slice(0, 10)
    };

    bookings.unshift(newBooking);
    saveStorage(STORAGE_KEYS.bookings, bookings);
    closeSignupModal();
    showToast(t("toastBooked"));
  });

  document.getElementById("open-admin-login-btn").addEventListener("click", () => {
    document.getElementById("admin-login-error").classList.add("hidden");
    document.getElementById("admin-login-form").reset();
    document.getElementById("admin-login-modal").classList.remove("hidden");
    document.getElementById("admin-id-input").focus();
  });

  document.getElementById("close-admin-login-modal").addEventListener("click", () => {
    document.getElementById("admin-login-modal").classList.add("hidden");
  });

  document.getElementById("admin-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("admin-id-input").value.trim();
    const pwVal = document.getElementById("admin-pw-input").value;

    if (idVal === ADMIN_CREDENTIALS.id && pwVal === ADMIN_CREDENTIALS.pw) {
      enterAdminWorkspace();
    } else {
      document.getElementById("admin-login-error").classList.remove("hidden");
    }
  });

  document.getElementById("admin-logout-btn").addEventListener("click", exitAdminWorkspace);

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      const target = tab.dataset.adminTab;
      document.getElementById("admin-panel-approvals").classList.toggle("hidden", target !== "approvals");
      document.getElementById("admin-panel-instructors").classList.toggle("hidden", target !== "instructors");
      document.getElementById("admin-panel-classes").classList.toggle("hidden", target !== "classes");
    });
  });

  document.querySelectorAll("[data-booking-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-booking-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      adminBookingFilter = btn.dataset.bookingFilter;
      renderAdminApprovals();
    });
  });

  document.getElementById("instructor-editor-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("edit-inst-id").value;
    const payload = {
      id: editId || "inst-" + Date.now(),
      name: document.getElementById("inst-name-input").value.trim(),
      style: document.getElementById("inst-style-input").value,
      instagram: normalizeIgHandle(document.getElementById("inst-ig-input").value),
      bio: document.getElementById("inst-bio-input").value.trim()
    };

    if (editId) {
      instructors = instructors.map((i) => (i.id === editId ? payload : i));
    } else {
      instructors.push(payload);
    }

    saveStorage(STORAGE_KEYS.instructors, instructors);
    resetInstructorForm();
    renderAdminInstructors();
    populateClassInstructorSelect();
    showToast("Instructor saved.");
  });

  document.getElementById("cancel-inst-edit-btn").addEventListener("click", resetInstructorForm);

  document.getElementById("class-editor-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("edit-class-id").value;
    const payload = {
      id: editId || "cls-" + Date.now(),
      title: document.getElementById("class-title-input").value.trim(),
      style: document.getElementById("class-style-input").value,
      level: document.getElementById("class-level-input").value,
      instructor: document.getElementById("class-instructor-input").value,
      schedule: document.getElementById("class-day-input").value.trim(),
      room: document.getElementById("class-room-input").value.trim()
    };

    if (editId) {
      classes = classes.map((c) => (c.id === editId ? payload : c));
    } else {
      classes.push(payload);
    }

    saveStorage(STORAGE_KEYS.classes, classes);
    resetClassForm();
    renderAdminClasses();
    showToast("Trial class saved.");
  });

  document.getElementById("cancel-class-edit-btn").addEventListener("click", resetClassForm);

  applyLanguage(currentLang);
  if (sessionStorage.getItem(STORAGE_KEYS.adminSession) === "active") {
    enterAdminWorkspace();
  }
});
