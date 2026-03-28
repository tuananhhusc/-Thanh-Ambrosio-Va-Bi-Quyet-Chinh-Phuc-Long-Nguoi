"use client";

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";

interface TocItem {
  id: string;
  label: string;
  level: "h2" | "h3";
}

const tocItems: TocItem[] = [
  { id: "gioi-thieu", label: "Giới Thiệu & Bối Cảnh Lịch Sử", level: "h2" },
  { id: "nen-tang", label: "Nền Tảng Gia Đình & Chính Trị", level: "h2" },
  { id: "su-kien-bau-chon", label: "Sự Kiện Bầu Chọn Kịch Tính", level: "h2" },
  { id: "triet-ly-ngon-tu", label: "Triết Lý Về Ngôn Từ", level: "h2" },
  { id: "nguon-nuoc", label: "Nguồn Nước Hằng Sống", level: "h3" },
  { id: "cicero", label: "Triết Lý Cicero", level: "h3" },
  { id: "mystagogy", label: "Dẫn Nhập Nhiệm Tích", level: "h3" },
  { id: "augustino", label: "Chinh Phục Thánh Augustinô", level: "h2" },
  { id: "don-tiep", label: "Sự Đón Tiếp & Tình Cha Con", level: "h3" },
  { id: "lan-toa", label: "Hiệu Ứng Lan Tỏa Tình Yêu", level: "h3" },
  { id: "doc-nham", label: "Hiện Tượng Đọc Nhẩm", level: "h3" },
  { id: "giai-tru", label: "Giải Trừ Rào Cản Trí Tuệ", level: "h3" },
  { id: "chinh-tri", label: "Chiến Lược Quyền Lực", level: "h2" },
  { id: "symmachus", label: "Tranh Luận Với Symmachus", level: "h3" },
  { id: "justina", label: "Phản Kháng Trước Hoàng Hậu Justina", level: "h3" },
  { id: "theodosius", label: "Khuất Phục Hoàng Đế Theodosius I", level: "h3" },
  { id: "bac-ai", label: "Lòng Bác Ái Tận Hiến", level: "h2" },
  { id: "benh-vien", label: "Tầm Nhìn Bệnh Viện Tâm Linh", level: "h3" },
  { id: "chen-thanh", label: "Phá Vỡ Chén Thánh", level: "h3" },
  { id: "thanh-tich", label: "Khám Phá Thánh Tích", level: "h2" },
  { id: "de-officiis", label: 'Di Sản "De Officiis"', level: "h2" },
  { id: "song-lai", label: "Quan Niệm Sự Sống Lại", level: "h2" },
  { id: "ket-luan", label: "Kết Luận", level: "h2" },
  { id: "nguon-trich-dan", label: "Nguồn Trích Dẫn", level: "h2" },
];

export default function StickyTOC() {
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const sorted = visible.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          setActiveId(sorted[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    tocItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const closeBtn = panelRef.current?.querySelector<HTMLButtonElement>(
      'button[aria-label="Đóng"]'
    );
    closeBtn?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    const getFocusables = () => {
      if (!panel) return [];
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled])'
        )
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const list = getFocusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      fabRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setIsOpen(false);
  };

  return (
    <>
      <aside className="toc-desktop print-hidden" aria-label="Mục lục">
        <div className="toc-desktop-panel">
          <div className="toc-desktop-title">Mục lục</div>
          <nav className="toc-desktop-nav">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`toc-link${item.level === "h3" ? " sub" : ""}${
                  activeId === item.id ? " active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>

      <button
        ref={fabRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Mở mục lục"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "toc-drawer-panel" : undefined}
        className="toc-fab print-hidden"
      >
        <div className="toc-fab-icon" aria-hidden>
          📜
        </div>
        <span className="toc-fab-label">Mục Lục</span>
      </button>

      {isOpen && (
        <div
          className="toc-drawer print-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục bài viết"
        >
          <div
            className="toc-drawer-backdrop"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            id="toc-drawer-panel"
            ref={panelRef}
            className="toc-drawer-panel"
          >
            <div className="toc-drawer-header">
              <span className="toc-drawer-header-title">Mục Lục</span>
              <button type="button" onClick={closeDrawer} aria-label="Đóng">
                ✕
              </button>
            </div>
            <nav aria-label="Mục lục bài viết">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`toc-link${item.level === "h3" ? " sub" : ""}${
                    activeId === item.id ? " active" : ""
                  } toc-drawer-link`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
