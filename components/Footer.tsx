const REPORT_VERSION = "1.0.0";
const CONTENT_UPDATED = "Tháng 3 năm 2026";

export default function Footer() {
  const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-ornament">✦ ✝ ✦</div>

        <p className="footer-title">Thánh Ambrôsiô Thành Milan</p>

        <p className="footer-quote">
          &ldquo;Lối sống của người lãnh đạo phải chính là bài hùng biện thuyết phục nhất.&rdquo;
        </p>

        <dl className="footer-academic-meta">
          <div className="footer-academic-row">
            <dt>Phiên bản nội dung</dt>
            <dd>{REPORT_VERSION}</dd>
          </div>
          <div className="footer-academic-row">
            <dt>Cập nhật lần cuối</dt>
            <dd>{CONTENT_UPDATED}</dd>
          </div>
        </dl>

        {contact && (
          <p className="footer-contact">
            <a href={`mailto:${contact}`} className="footer-contact-link">
              Liên hệ nội dung
            </a>
          </p>
        )}

        <div className="footer-meta">
          <p className="footer-copyright">Bản quyền thuộc về © {new Date().getFullYear()}</p>
          <p className="footer-source">
            Nguồn tài liệu từ Wikipedia, National Shrine, Catholic Culture và các học giả chuyên ngành.
          </p>
        </div>
      </div>
    </footer>
  );
}
