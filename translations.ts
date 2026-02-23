import { ToneType, DocType } from "./types";

export const translations = {
  vi: {
    appTitle: "Edubit AI For Work",
    appSubtitle: "Trợ lý soạn thảo văn bản hành chính 4.0",
    decree: "Nghị định 30/2020/NĐ-CP",
    minto: "Minto Pyramid",
    
    // Form
    requestTitle: "Yêu cầu soạn thảo",
    requestDesc: "Mô tả nội dung bạn cần viết. Càng chi tiết, bản thảo càng chính xác.",
    placeholder: "Ví dụ: Soạn công văn gửi Sở Kế hoạch Đầu tư về việc xin gia hạn nộp báo cáo...",
    docTypeLabel: "LOẠI VĂN BẢN",
    toneLabel: "GIỌNG ĐIỆU (TONE)",
    quickTemplates: "Mẫu gợi ý nhanh",
    submitBtn: "Bắt đầu soạn thảo",
    loadingBtn: "Đang phân tích & soạn thảo...",

    // Result
    emptyTitle: "Kết quả soạn thảo sẽ hiển thị ở đây",
    emptyDesc: "Sẵn sàng hỗ trợ bạn soạn thảo văn bản chuẩn mực.",
    copyBtn: "Sao chép",
    copySuccess: "Đã sao chép nội dung vào bộ nhớ tạm!",
    errorPrefix: "Đã xảy ra lỗi: ",
    
    // Select Options
    tones: {
      [ToneType.AUTO]: 'Tự động (AI quyết định)',
      [ToneType.FORMAL]: 'Trang trọng (Hành chính)',
      [ToneType.DIPLOMATIC]: 'Ngoại giao (Khéo léo)',
      [ToneType.EMPATHETIC]: 'Thấu cảm (Chia sẻ)'
    },
    docTypes: {
      [DocType.AUTO]: 'Tự động (AI quyết định)',
      [DocType.EMAIL]: 'Email Doanh nghiệp',
      [DocType.OFFICIAL_LETTER]: 'Công văn / Tờ trình',
      [DocType.ANNOUNCEMENT]: 'Thông báo nội bộ',
      [DocType.REPORT]: 'Báo cáo'
    },

    templates: [
       { label: "Xin nghỉ phép", prompt: "Viết email xin nghỉ phép 2 ngày vì lý do cá nhân, cam kết bàn giao công việc." },
       { label: "Từ chối báo giá", prompt: "Viết email từ chối báo giá của đối tác vì giá cao, nhưng muốn giữ quan hệ." },
       { label: "Thông báo họp", prompt: "Soạn thông báo họp toàn công ty về việc triển khai kế hoạch Quý 3." },
       { label: "Nhắc thanh toán", prompt: "Viết email nhắc đối tác thanh toán công nợ quá hạn một cách khéo léo." },
       { label: "Thư mời hợp tác", prompt: "Soạn thư mời hợp tác gửi đến đối tác tiềm năng về việc phân phối sản phẩm mới." }
    ]
  },
  en: {
    appTitle: "Edubit AI For Work",
    appSubtitle: "Administrative Document Drafting Assistant",
    decree: "Decree 30/2020/ND-CP",
    minto: "Minto Pyramid",

    // Form
    requestTitle: "Drafting Request",
    requestDesc: "Describe what you need. The more detailed, the better the result.",
    placeholder: "Ex: Draft an official letter to the Department of Planning and Investment regarding extension of report submission...",
    docTypeLabel: "DOCUMENT TYPE",
    toneLabel: "TONE OF VOICE",
    quickTemplates: "Quick Templates",
    submitBtn: "Start Drafting",
    loadingBtn: "Analyzing & Drafting...",

    // Result
    emptyTitle: "Drafting result will appear here",
    emptyDesc: "Ready to assist you with professional document drafting.",
    copyBtn: "Copy",
    copySuccess: "Copied to clipboard!",
    errorPrefix: "Error: ",

    // Select Options
    tones: {
      [ToneType.AUTO]: 'Auto (AI decided)',
      [ToneType.FORMAL]: 'Formal (Administrative)',
      [ToneType.DIPLOMATIC]: 'Diplomatic (Tactful)',
      [ToneType.EMPATHETIC]: 'Empathetic (Sharing)'
    },
    docTypes: {
      [DocType.AUTO]: 'Auto (AI decided)',
      [DocType.EMAIL]: 'Business Email',
      [DocType.OFFICIAL_LETTER]: 'Official Letter / Proposal',
      [DocType.ANNOUNCEMENT]: 'Internal Announcement',
      [DocType.REPORT]: 'Report'
    },

    templates: [
       { label: "Leave Request", prompt: "Write an email requesting 2 days of leave for personal reasons, committing to handover work." },
       { label: "Decline Quote", prompt: "Write an email declining a partner's quote due to high price, but maintaining the relationship." },
       { label: "Meeting Notice", prompt: "Draft a company-wide meeting notice regarding the implementation of the Q3 plan." },
       { label: "Payment Reminder", prompt: "Write an email tactfully reminding a partner of an overdue payment." },
       { label: "Collaboration Invite", prompt: "Draft an invitation letter to a potential partner regarding the distribution of a new product." }
    ]
  }
};
