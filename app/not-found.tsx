import Link from "next/link";

export default function NotFound() {
  return (
    <div className="app-error-page">
      <p className="app-error-kicker">404</p>
      <h1 className="app-error-title">Không tìm thấy trang</h1>
      <p className="app-error-text">
        Đường dẫn bạn yêu cầu không tồn tại hoặc đã được di chuyển.
      </p>
      <Link href="/" className="app-error-link">
        Về trang báo cáo
      </Link>
    </div>
  );
}
