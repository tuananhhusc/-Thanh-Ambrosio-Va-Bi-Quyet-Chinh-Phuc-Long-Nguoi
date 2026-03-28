"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="app-error-page">
      <p className="app-error-kicker">Lỗi</p>
      <h1 className="app-error-title">Đã xảy ra sự cố</h1>
      <p className="app-error-text">
        Không thể tải nội dung đúng cách. Bạn có thể thử tải lại trang.
      </p>
      <div className="app-error-actions">
        <button type="button" onClick={reset} className="app-error-button">
          Thử lại
        </button>
        <Link href="/" className="app-error-link app-error-link-secondary">
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}
