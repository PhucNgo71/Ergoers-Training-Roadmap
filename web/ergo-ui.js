(() => {
  const storageKey = 'ergovn.ui.locale.v1';
  const languageEvent = 'ergovn:ui-language';
  const labels = {
  "Choose or add a learner": "Chọn hoặc thêm học viên",
  "Learning progress": "Tiến độ học tập",
  "Finished courses": "Số khóa đã học xong",
  "courses finished": "khóa đã hoàn thành",
  "Ready to learn": "Sẵn sàng học",
  "Review course": "Ôn lại khóa học",
  "Start learning": "Bắt đầu học",
  "Finish any 4 of 6 courses to unlock the academy test. Records are saved in this browser; export backups regularly.": "Hoàn thành 4 trong 6 khóa để mở bài kiểm tra. Kết quả được lưu trên trình duyệt. Hãy xuất bản sao lưu định kỳ.",
  "Academy test": "Bài kiểm tra",
  "Finish 4 courses": "Hoàn thành 4 khóa học",
  "Pending initial pass": "Chờ đạt bài đầu tiên",
  "Academy test history": "Lịch sử kiểm tra",
  "Return to learning path": "Về lộ trình học",
  "Submit academy test": "Nộp bài kiểm tra",
  "20 random questions from your finished courses. At least 14 correct (70%) passes.": "20 câu hỏi ngẫu nhiên từ các khóa đã hoàn thành. Đạt khi trả lời đúng ít nhất 14 câu (70%).",
  "Academy test passed": "Đã đạt bài kiểm tra",
  "Review and try again": "Ôn lại và thử lại",
  "Initial pass recorded": "Đã ghi nhận đạt lần đầu",
  "Retest passed": "Đã đạt bài kiểm tra lại",
  "More practice needed": "Cần luyện tập thêm",
  "Review your feedback below.": "Xem phản hồi bên dưới.",
  "Correct": "Đúng",
  "Incorrect": "Sai",
  "Learning path": "Lộ trình học",
  "Course content": "Nội dung khóa học",
  "Costing & projects": "Tính giá và dự án",
  "Costing &amp; projects": "Tính giá và dự án",
  "Progress": "Tiến độ",
  "Content studio": "Biên tập nội dung",
  "Training pilot": "Đào tạo thử nghiệm",
  "Learn. Apply. Remember.": "Học, thực hành và ghi nhớ.",
  "Ergoers learning pathway · 70% to pass · Retest after six months": "Lộ trình đào tạo Ergovn · Đạt từ 70% · Kiểm tra lại sau sáu tháng",
  "Learning academy": "Đào tạo",
  "Prepare costing → Check target price → Download Excel": "Tính giá → Kiểm tra giá mục tiêu → Tải Excel",
  "Sign out": "Đăng xuất",
  "Sign in with your Ergo work email.": "Đăng nhập bằng email công ty Ergo.",
  "Email sign-in is unavailable while setup is completed.": "Đăng nhập bằng email đang được thiết lập.",
  "Company email": "Email công ty",
  "Send sign-in code": "Gửi mã đăng nhập",
  "I already have a code": "Tôi đã có mã",
  "Email code": "Mã xác thực",
  "Enter code from your email": "Nhập mã từ email",
  "Sign in": "Đăng nhập",
  "Change email": "Đổi email",
  "Send a new code": "Gửi mã mới",
  "Ergo workspaces": "Ứng dụng Ergo",
  "Enter the code sent to your company email.": "Nhập mã đã gửi đến email công ty.",
  "Use your @ergovn.com or @tfw.space email.": "Dùng email @ergovn.com hoặc @tfw.space.",
  "Sending your code…": "Đang gửi mã…",
  "Check your inbox for the sign-in code.": "Kiểm tra hộp thư để lấy mã đăng nhập.",
  "Could not send a code. Please try again.": "Không thể gửi mã. Vui lòng thử lại.",
  "Could not send a code. Please wait a minute and try again.": "Không thể gửi mã. Chờ một phút rồi thử lại.",
  "Please try again.": "Vui lòng thử lại.",
  "Choose a learner": "Chọn học viên",
  "Learner": "Học viên",
  "Learners": "Học viên",
  "Add learner": "Thêm học viên",
  "Correct learner name": "Sửa tên học viên",
  "Full name": "Họ và tên",
  "Create learner": "Tạo học viên",
  "Edit learner name": "Sửa tên học viên",
  "Save name": "Lưu tên",
  "Cancel": "Hủy",
  "Done": "Xong",
  "Finished": "Đã học xong",
  "Finish course": "Hoàn thành khóa học",
  "Returning to the learning path": "Quay lại lộ trình học",
  "Your learning journey": "Hành trình học tập của bạn",
  "Learn at your own pace. Click Finished after each course.": "Học theo tiến độ của bạn. Chọn Đã học xong sau mỗi khóa.",
  "Your academy test": "Bài kiểm tra của bạn",
  "Start test": "Bắt đầu kiểm tra",
  "Start academy test": "Bắt đầu bài kiểm tra",
  "Available to study": "Có thể học",
  "Passed": "Đạt",
  "Failed": "Chưa đạt",
  "Not started": "Chưa bắt đầu",
  "Pending": "Đang chờ",
  "Complete": "Hoàn thành",
  "Incomplete": "Chưa hoàn thành",
  "Completed": "Đã hoàn thành",
  "Attempts": "Lần kiểm tra",
  "Attempt history": "Lịch sử kiểm tra",
  "Initial test": "Kiểm tra lần đầu",
  "initial test": "kiểm tra lần đầu",
  "Six-month retest": "Kiểm tra lại sau sáu tháng",
  "six-month retest": "kiểm tra lại sau sáu tháng",
  "Retest": "Kiểm tra lại",
  "Retest due": "Đến hạn kiểm tra lại",
  "Retest date": "Ngày kiểm tra lại",
  "Initial test passed": "Đã đạt kiểm tra lần đầu",
  "Learning complete · Test ready": "Đã học xong · Có thể kiểm tra",
  "Locked": "Đang khóa",
  "Ready to learn": "Có thể học",
  "Next": "Tiếp theo",
  "Back": "Quay lại",
  "← Back": "← Quay lại",
  "← Course content": "← Nội dung khóa học",
  "Continue": "Tiếp tục",
  "Start learning": "Bắt đầu học",
  "Review course": "Xem lại khóa học",
  "Save": "Lưu",
  "Export backup": "Xuất bản sao lưu",
  "Restore backup": "Khôi phục bản sao lưu",
  "Progress overview": "Tổng quan tiến độ",
  "Local pilot records · initial passes and six-month retests": "Dữ liệu thử nghiệm trên trình duyệt · Lần đầu và kiểm tra lại sau sáu tháng",
  "Browser-local learning and academy test records.": "Dữ liệu học và kiểm tra lưu trên trình duyệt này.",
  "This is a browser-local pilot, not a shared HR database or a secure examination system. Content studio and learner records are accessible to anyone with access to this private pilot.": "Đây là chương trình thử nghiệm lưu trên trình duyệt. Người có quyền vào chương trình có thể mở phần biên tập và xem bản ghi học viên.",
  "Completion": "Hoàn thành",
  "Module": "Học phần",
  "Assessment": "Bài đánh giá",
  "Date": "Ngày",
  "Score": "Điểm",
  "Course": "Khóa học",
  "Courses": "Khóa học",
  "No learners yet. Add a learner on the learning path.": "Chưa có học viên. Thêm học viên trên lộ trình học.",
  "Prepare verified lessons and assessments from your four source decks.": "Soạn bài học và bài đánh giá từ các tài liệu nguồn.",
  "Lesson text": "Nội dung bài học",
  "Question bank (JSON array)": "Ngân hàng câu hỏi (mảng JSON)",
  "At least 30 questions. Each requires a prompt, 2–6 options, an answer index starting at 0, and feedback. Changing a published question bank affects future attempts only.": "Cần ít nhất 30 câu. Mỗi câu có nội dung, 2–6 lựa chọn, chỉ số đáp án từ 0 và phản hồi. Chỉnh sửa chỉ áp dụng cho lần kiểm tra sau.",
  "Question format": "Định dạng câu hỏi",
  "Save module": "Lưu học phần",
  "Content ready": "Nội dung đã sẵn sàng",
  "Course information": "Thông tin khóa học",
  "Course assessment": "Đánh giá khóa học",
  "Corporate Culture": "Văn hóa doanh nghiệp",
  "Operation Process": "Quy trình vận hành",
  "General Market": "Tổng quan thị trường",
  "Costing": "Tính giá",
  "Product Training": "Đào tạo sản phẩm",
  "Project Management": "Quản lý dự án",
  "Your daily costing workbook": "Tệp tính giá hằng ngày",
  "Download Costing template · Excel · Rev00": "Tải mẫu tính giá · Excel · Rev00",
  "Product costing": "Tính giá sản phẩm",
  "Estimate landed cost and target selling price for one product or a complete project package. Confirm live freight, tax and import assumptions before a bid.": "Ước tính giá vốn và giá bán mục tiêu cho sản phẩm hoặc dự án. Kiểm tra cước, thuế và giả định nhập hàng trước khi báo giá.",
  "Costing summary": "Tóm tắt tính giá",
  "COSTING SUMMARY": "TÓM TẮT TÍNH GIÁ",
  "Gross margin at quoted price": "Biên lợi nhuận gộp theo giá báo",
  "12% minimum": "Tối thiểu 12%",
  "Complete calculation inputs": "Hoàn thành thông tin tính giá",
  "Below the 12% margin floor.": "Thấp hơn biên lợi nhuận tối thiểu 12%.",
  "Revise the price before review.": "Điều chỉnh giá trước khi gửi xem xét.",
  "Import VAT cash:": "VAT nhập khẩu phải trả:",
  "Total cash cost:": "Tổng chi phí tiền mặt:",
  "Shipment allocation rounding difference:": "Chênh lệch làm tròn phân bổ chuyến hàng:",
  "Product": "Sản phẩm",
  "Target unit": "Đơn giá mục tiêu",
  "Quote unit": "Đơn giá báo",
  "Quote total": "Tổng báo giá",
  "Costing & Project Preparation": "Tính giá và chuẩn bị dự án",
  "Download Excel": "Tải Excel",
  "Demo": "Ví dụ",
  "Load demo": "Mở ví dụ",
  "Reset": "Đặt lại",
  "Clear": "Xóa",
  "New project": "Dự án mới",
  "Open saved project": "Mở dự án đã lưu",
  "Save project": "Lưu dự án",
  "Save a copy": "Lưu một bản sao",
  "Save draft": "Lưu bản nháp",
  "Project settings": "Thiết lập dự án",
  "Settings": "Thiết lập",
  "Project name": "Tên dự án",
  "Project reference": "Tham chiếu dự án",
  "Project date": "Ngày dự án",
  "Prepared by": "Người lập",
  "Currency": "Tiền tệ",
  "Quote currency": "Tiền tệ báo giá",
  "Supplier": "Nhà cung cấp",
  "Quantity": "Số lượng",
  "Unit": "Đơn vị",
  "Unit price": "Đơn giá",
  "Origin": "Xuất xứ",
  "Country of origin": "Quốc gia xuất xứ",
  "Freight": "Cước vận chuyển",
  "Shipment": "Chuyến hàng",
  "Import duty": "Thuế nhập khẩu",
  "Delivery": "Giao hàng",
  "Discount": "Chiết khấu",
  "Description": "Mô tả",
  "Add product": "Thêm sản phẩm",
  "Remove": "Xóa",
  "Edit": "Sửa",
  "Search": "Tìm kiếm",
  "All learners": "Tất cả học viên",
  "All available learners": "Tất cả học viên hiện có",
  "With recorded tests": "Đã có bài kiểm tra",
  "Test history": "Lịch sử kiểm tra",
  "Retest:": "Kiểm tra lại:",
  "Other": "Khác",
  "Language": "Ngôn ngữ",
  "Roadmap navigation": "Điều hướng Roadmap",
  "Target quotation total": "Tổng báo giá mục tiêu",
  "Landed + extra delivery": "Giá vốn và phí giao hàng bổ sung",
  "Profit after fees · before quote rounding": "Lợi nhuận sau phí · trước khi làm tròn báo giá",
  "Cost build-up": "Cấu thành chi phí",
  "Discounted products": "Sản phẩm sau chiết khấu",
  "Haulage": "Vận tải nội địa",
  "Insurance": "Bảo hiểm",
  "CIF to Ergo": "CIF đến Ergo",
  "CBPG duty": "Thuế chống bán phá giá",
  "Local charges": "Chi phí địa phương",
  "Extra delivery / installation": "Phí giao hàng / lắp đặt bổ sung",
  "Sales before quote rounding": "Doanh thu trước khi làm tròn báo giá",
  "CAF": "CAF",
  "Sending…": "Đang gửi…",
  "Verifying…": "Đang xác thực…",
  "Check the code and try again.": "Kiểm tra mã rồi thử lại.",
  "Enter the code from your email.": "Nhập mã trong email.",
  "Enter a valid verification code.": "Nhập mã xác thực hợp lệ.",
  "Storage failed. Export a backup before closing this page.": "Không lưu được. Xuất bản sao lưu trước khi đóng trang.",
  "Sign-in code expired. Request a new code.": "Mã đăng nhập đã hết hạn. Hãy yêu cầu mã mới.",
  "Browse lessons before starting the assessments. Study any course. Click Finished after learning. Finish any 4 of 6 courses to unlock the academy test.": "Xem bài học trước khi làm bài đánh giá. Học khóa nào cũng được. Chọn Đã học xong khi hoàn tất. Hoàn thành 4 trong 6 khóa để mở bài kiểm tra.",
  "Submit test": "Nộp bài",
  "Submit answers": "Nộp câu trả lời",
  "Correct": "Đúng",
  "Incorrect": "Sai",
  "Choose date": "Chọn ngày"
};
  let language = 'vi';
  try { if (localStorage.getItem(storageKey) === 'en') language = 'en'; } catch {}
  const translate = key => language === 'vi' && Object.hasOwn(labels,key) ? labels[key] : key;
  const dateOptions = {timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',year:'numeric'};
  const calendar = new Intl.DateTimeFormat('en-GB',dateOptions);
  function date(value) {
    if (!value) return '—';
    if (typeof value === 'string') {
      const saved = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (saved) return saved[3]+'/'+saved[2]+'/'+saved[1];
    }
    const parsed = value instanceof Date ? value : new Date(value);
    return Number.isFinite(parsed.getTime()) ? calendar.format(parsed) : '—';
  }

  const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function dateTime(value) {
    if (!value || typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return date(value);
    const local = typeof value === 'string' && value.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)$/);
    const parsed = value instanceof Date ? value : new Date(local ? local[1]+'T'+local[2]+'+07:00' : value);
    return Number.isFinite(parsed.getTime()) ? date(parsed)+' '+clock.format(parsed) : '—';
  }
  function money(value,currency) {
    if (typeof value !== 'number' || !Number.isFinite(value) || !currency) return '—';
    const code = currency.trim().toUpperCase();
    try {
      return new Intl.NumberFormat(language==='vi'?'vi-VN':'en-GB',{
        style:'currency',currency:code,currencyDisplay:code==='VND'?'symbol':'code',
      }).format(value);
    } catch { return '—'; }
  }
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const amount = (value,currency) => typeof value==='number'&&Number.isFinite(value)&&currency
    ? '<span data-ergo-money="'+escapeHtml(currency)+'" data-ergo-amount="'+value+'">'+escapeHtml(money(value,currency))+'</span>' : '—';
  const label = value => '<span data-ergo-text="'+escapeHtml(value)+'">'+escapeHtml(translate(value))+'</span>';
  function translateElement(element) {
    const original = element.getAttribute('data-ergo-text');
    if (original !== null && element.textContent!==translate(original)) element.textContent = translate(original);
    const placeholder = element.getAttribute('data-ergo-placeholder');
    if (placeholder !== null) element.setAttribute('placeholder',translate(placeholder));
    const originalLabel = element.getAttribute('data-ergo-aria-label');
    if (originalLabel !== null) element.setAttribute('aria-label',translate(originalLabel));
    const currency = element.getAttribute('data-ergo-money');
    const rawAmount = element.getAttribute('data-ergo-amount');
    if (currency !== null && rawAmount !== null) {
      const displayed = money(Number(rawAmount),currency);
      if (element.textContent!==displayed) element.textContent = displayed;
    }
  }
  const selector = '[data-ergo-text],[data-ergo-placeholder],[data-ergo-aria-label],[data-ergo-money]';
  function render(root) {
    if (root instanceof Element && root.matches(selector)) translateElement(root);
    root.querySelectorAll?.(selector).forEach(translateElement);
  }
  function update() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ergo-lang]').forEach(button =>
      button.setAttribute('aria-pressed',String(button.dataset.ergoLang===language)));
    render(document);
  }
  document.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-ergo-lang]') : null;
    if (!button) return;
    language = button.dataset.ergoLang === 'en' ? 'en' : 'vi';
    try { localStorage.setItem(storageKey,language); } catch {}
    update();
    window.dispatchEvent(new Event(languageEvent));
  });
  window.addEventListener('storage',event=>{
    if (event.key===storageKey) { language=event.newValue==='en'?'en':'vi'; update(); }
  });
  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if(node instanceof Element) render(node);
    }
  }).observe(document.documentElement,{childList:true,subtree:true});
  globalThis.ErgoRoadmapUI = {translate,label,date,dateTime,money,amount};
  update();
})();
