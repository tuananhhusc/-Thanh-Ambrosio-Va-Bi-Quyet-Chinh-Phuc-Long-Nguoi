# Ambrose Report — Báo cáo nghiên cứu Thánh Ambrôsiô Thành Milan

Ứng dụng web tĩnh một trang (single-page article) trình bày **báo cáo nghiên cứu học thuật** bằng tiếng Việt về **Thánh Ambrôsiô (Ambrose) thành Milan**, với giao diện phong cách học thuật (parchment, chữ serif), **mục lục điều hướng**, **chú thích có tooltip**, **chế độ sáng/tối**, và các tối ưu **SEO**, **hiệu năng**, **truy cập** và **in ấn**.

---

## Mục lục tài liệu

1. [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
2. [Cài đặt và chạy dự án](#cài-đặt-và-chạy-dự-án)
3. [Biến môi trường](#biến-môi-trường)
4. [Cấu trúc thư mục](#cấu-trúc-thư-mục)
5. [Tính năng chính](#tính-năng-chính)
6. [Chỉnh sửa nội dung](#chỉnh-sửa-nội-dung)
7. [SEO, metadata và build tĩnh](#seo-metadata-và-build-tĩnh)
8. [GitHub Pages](#github-pages)
9. [In ấn và truy cập (a11y)](#in-ấn-và-truy-cập-a11y)
10. [Xử lý sự cố thường gặp](#xử-lý-sự-cố-thường-gặp)
11. [Phiên bản thư viện](#phiên-bản-thư-viện)

---

## Yêu cầu hệ thống

- **Node.js** 18.18 trở lên (khuyến nghị LTS hiện hành)
- **npm** (đi kèm Node) hoặc **pnpm** / **yarn** nếu bạn tự cấu hình

---

## Cài đặt và chạy dự án

### Cài dependency

```bash
cd ambrose-report
npm install
```

### Môi trường phát triển

```bash
npm run dev
```

Mặc định Next.js phục vụ tại **http://localhost:3000**.

### Build tĩnh (production / GitHub Pages)

```bash
npm run build
```

Kết quả nằm trong **`out/`**. Xem nhanh trên máy:

```bash
npm run preview
```

(mở `http://localhost:3000`; với **`DEPLOY_TARGET=github-pages`** trong `.env.local` khi build thì URL sẽ có tiền tố repo — xem mục GitHub Pages.)

Lệnh **`npm run start`** (Node server) **không** dùng cho bản export tĩnh; ưu tiên `preview` hoặc host `out/` trên Pages / CDN.

### Windows PowerShell

Trên PowerShell phiên bản cũ, toán tử `&&` có thể không dùng được. Hãy chạy từng lệnh hoặc dùng:

```powershell
Set-Location "đường-dẫn\ambrose-report"; npm run dev
```

---

## Biến môi trường

Sao chép `.env.example` thành `.env.local` (file này không nên commit) và điền giá trị thật khi triển khai.

| Biến | Bắt buộc | Mô tả |
|------|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | Khuyến nghị (production) | URL gốc **không** có dấu `/` cuối, ví dụ `https://ten-mien.com`. Dùng cho `metadataBase`, `sitemap.xml`, `robots.txt`, JSON-LD. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Tuỳ chọn | Nếu có, chân trang hiển thị liên kết **Liên hệ nội dung** (`mailto:`). |

**Thứ tự suy ra URL khi không đặt `NEXT_PUBLIC_SITE_URL`:**

1. `NEXT_PUBLIC_SITE_URL`
2. `VERCEL_URL` (môi trường Vercel) → `https://...`
3. `http://localhost:3000`

Chi tiết: `lib/site.ts` — hàm `getSiteUrl()`.

---

## Cấu trúc thư mục

```
ambrose-report/
├── app/
│   ├── layout.tsx          # Shell: font, metadata, skip link, JSON-LD, ThemeProvider
│   ├── page.tsx            # Toàn bộ bài báo cáo (hero + các section)
│   ├── globals.css         # Design system: màu, typography, layout, TOC, citation, print
│   ├── sitemap.ts          # Route /sitemap.xml
│   ├── robots.ts           # Route /robots.txt
│   ├── not-found.tsx       # Trang 404
│   └── error.tsx           # Error boundary (client)
├── components/
│   ├── Navbar.tsx          # Điều hướng + đổi theme
│   ├── Footer.tsx          # Chân trang, meta phiên bản / cập nhật, liên hệ (tuỳ env)
│   ├── StickyTOC.tsx       # Mục lục desktop (sticky) + drawer mobile + focus trap
│   ├── Citation.tsx        # Số chú thích + tooltip (span, tránh div trong <p>)
│   ├── Footnotes.tsx       # Khối nguồn trích dẫn cuối bài
│   ├── ComparisonTable.tsx # Bảng so sánh (Symmachus / Ambrose)
│   ├── ProgressBar.tsx     # Thanh tiến độ đọc
│   ├── BackToTop.tsx       # Nút lên đầu trang
│   └── ArticleJsonLd.tsx   # JSON-LD ScholarlyArticle
├── context/
│   └── ThemeContext.tsx    # Light / dark + lưu localStorage
├── data/
│   └── sources.ts          # Danh sách nguồn (tooltip + footnotes theo số thứ tự)
├── lib/
│   └── site.ts             # getSiteUrl()
├── public/
│   └── st-ambrose-portrait.png   # ảnh hero (next/image)
├── .env.example
├── next.config.ts          # output: export, basePath khi DEPLOY_TARGET=github-pages
├── postcss.config.mjs      # Tailwind v4 PostCSS
├── package.json
├── tsconfig.json
└── README.md
```

---

## Tính năng chính

### Nội dung và đọc

- **Hero**: tiêu đề, phụ đề, thông tin nhanh (năm sinh/mất, vai trò), chỉ số đọc (ước lượng).
- **Bài viết dài**: nhiều `section` có `id` cố định phục vụ anchor và Intersection Observer.
- **Ảnh minh hoạ**: `next/image` với `priority` và `sizes` tối ưu LCP.
- **Bảng so sánh**, **blockquote**, **drop cap** đoạn mở đầu.

### Mục lục (TOC)

- **Desktop (≥ 1100px)**: cột trái rộng, panel sticky, cuộn nội bộ nếu danh sách dài; đồng bộ `--layout-max-width` với navbar.
- **Mobile**: nút FAB mở **drawer**; **Esc** đóng; **Tab** giữ focus trong panel; đóng xong **trả focus** về nút mở.

### Chú thích (Citation)

- Mỗi `<Citation number="n" />` khớp `sources[n - 1]` trong `data/sources.ts`.
- Click số → cuộn mượt tới `#nguon-trich-dan`.
- Hover / **focus-within** hiện tooltip (`role="tooltip"`, `aria-describedby`); markup dùng **`<span>`** để hợp lệ trong `<p>`.
- CSS tooltip **không** kế thừa `max-width: 100%` của `.article-body *` (tránh hộp co thành một cột chữ).

### Giao diện

- **Chế độ sáng / tối**: class `dark-theme` trên `<html>`, biến CSS trong `globals.css`.
- **Font**: EB Garamond (serif + display), Inter (sans) qua `next/font/google`.
- **Tailwind CSS v4**: dependency có trong `package.json` + PostCSS; phần lớn style vẫn nằm trong `globals.css`.

### SEO và chia sẻ

- `metadataBase`, Open Graph, Twitter Card trong `app/layout.tsx`.
- `app/sitemap.ts`, `app/robots.ts`.
- `ArticleJsonLd`: schema **ScholarlyArticle**.

### Khác

- **Skip link** tới `#main-content`.
- **Progress bar** cố định đỉnh viewport.
- **Back to top** sau khi cuộn đủ xa.
- **Trang lỗi**: `not-found`, `error` với UI thống nhất.
- **@media print**: ẩn chrome UI, tối ưu in; URL đầy đủ cho liên kết `http(s)`.

---

## Chỉnh sửa nội dung

### Văn bản và cấu trúc bài

- File chính: **`app/page.tsx`**.
- Mỗi mục lớn nên là `<section id="...">` khớp id trong **`components/StickyTOC.tsx`** (`tocItems`). Nếu đổi id section, **cập nhật cả hai nơi**.

### Nguồn trích dẫn

- **`data/sources.ts`**: mảng `sources` theo thứ tự; số chú thích `1` = phần tử đầu tiên.
- Thêm/sửa nguồn: chỉnh mảng và đảm bảo số `<Citation number="..." />` vẫn đúng chỉ mục.
- Khối cuối bài: **`components/Footnotes.tsx`** (cần đồng bộ với cùng danh sách nếu bạn thay đổi cấu trúc footnote).

### Ảnh tĩnh

- Đặt file trong **`public/`**. Trong code dùng `publicAsset("/ten-file.png")` từ `@/lib/site` (ảnh hero) để đúng tiền tố khi deploy GitHub Pages; các chỗ khác có thể dùng `next/image` với đường dẫn `/...` bình thường khi chạy local.

### Phiên bản / ngày cập nhật (chân trang & JSON-LD)

- **`components/Footer.tsx`**: hằng `REPORT_VERSION`, `CONTENT_UPDATED`.
- **`components/ArticleJsonLd.tsx`**: `PUBLISHED`, `MODIFIED` — nên cập nhật khi phát hành lại nội dung.

---

## SEO, metadata và build tĩnh

Dự án dùng **`output: 'export'`** — `next build` tạo thư mục **`out/`** (HTML/CSS/JS tĩnh), **không** dùng `next start` trên GitHub Pages.

1. Đặt **`NEXT_PUBLIC_SITE_URL`** đúng URL công khai trước khi build (ảnh hưởng `metadataBase`, sitemap, JSON-LD).
2. Sau build, kiểm tra file **`out/sitemap.xml`**, **`out/robots.txt`**.
3. Ảnh OG: metadata ghép với `metadataBase`; trên GitHub Pages cần `NEXT_PUBLIC_SITE_URL` trỏ đúng `https://<user>.github.io/<repo>`.

**Lưu ý:** Header bảo mật HTTP (HSTS, v.v.) không áp dụng khi chỉ host file tĩnh trên GitHub Pages — có thể bổ sung qua CDN hoặc reverse proxy nếu cần.

---

## GitHub Pages

Repo mẫu: [tuananhhusc/-Thanh-Ambrosio-Va-Bi-Quyet-Chinh-Phuc-Long-Nguoi](https://github.com/tuananhhusc/-Thanh-Ambrosio-Va-Bi-Quyet-Chinh-Phuc-Long-Nguoi).

### Cấu hình trong mã

- **`lib/site.ts`**: hằng **`GITHUB_PAGES_REPOSITORY_BASE`** phải trùng đường dẫn repo (`/<tên-repo>`). Khi đổi tên repo, sửa đồng thời file này và workflow bên dưới.
- **`next.config.ts`**: khi **`DEPLOY_TARGET=github-pages`**, bật `basePath` + `output: 'export'`, `images.unoptimized: true`.
- **`.github/workflows/pages.yml`**: build với `DEPLOY_TARGET` và `NEXT_PUBLIC_SITE_URL`, upload thư mục **`out`**.

### Bật Pages trên GitHub

1. **Settings → Pages → Build and deployment**: nguồn **GitHub Actions**.
2. Push nhánh **`main`**: workflow **Deploy GitHub Pages** chạy và đăng site.
3. URL site: `https://tuananhhusc.github.io/-Thanh-Ambrosio-Va-Bi-Quyet-Chinh-Phuc-Long-Nguoi/`

### Push mã lên Git (lần đầu)

```bash
cd ambrose-report
git init
git add .
git commit -m "Initial commit: Ambrose report static site"
git branch -M main
git remote add origin https://github.com/tuananhhusc/-Thanh-Ambrosio-Va-Bi-Quyet-Chinh-Phuc-Long-Nguoi.git
git push -u origin main
```

Nếu remote đã tồn tại: `git remote set-url origin <url>` rồi `git push -u origin main`.

---

## In ấn và truy cập (a11y)

- **In**: class `print-hidden` trên navbar, progress, TOC desktop, FAB, drawer, back-to-top; nội dung bài và chân trang được đơn giản hoá màu nền/chữ.
- **Bàn phím / screen reader**: skip link, `aria-*` trên drawer TOC, nhãn ẩn trên nút theme, focus-visible trên liên kết chú thích và `#main-content`.

---

## Xử lý sự cố thường gặp

| Hiện tượng | Hướng xử lý |
|------------|-------------|
| Tooltip chú thích thành cột một chữ | Đảm bảo trong `globals.css` có override `max-width: none` cho `.citation-wrapper .citation-tooltip` (và con); không xoá khi chỉnh `.article-body *`. |
| Hydration / `<div>` trong `<p>` | `Citation` chỉ dùng `<span>` cho tooltip; không đưa `div` block vào trong đoạn `<p>`. |
| `position: sticky` TOC không bám | `html`/`body` dùng `overflow-x: clip` thay vì `hidden` (tránh phá sticky). |
| PowerShell lỗi `&&` | Dùng `;` hoặc lệnh `Set-Location` rồi `npm run dev` riêng. |
| URL metadata sai | Kiểm tra `NEXT_PUBLIC_SITE_URL` và build lại. |
| Build local ra đường dẫn `/tên-repo/_next/...` | Biến `BASE_PATH` / `NEXT_PUBLIC_BASE_PATH` đang set trong shell (vd. sau khi test Pages). Gỡ: `Remove-Item Env:BASE_PATH, Env:NEXT_PUBLIC_BASE_PATH` (PowerShell) rồi build lại. |

---

## Phiên bản thư viện

Các dependency chính (xem `package.json` để biết chính xác phiên bản tại thời điểm clone):

- **Next.js** 16.x  
- **React** / **React DOM** 19.x  
- **TypeScript** 5.x  

(Style chủ yếu trong **`app/globals.css`**, không dùng Tailwind trong mã nguồn hiện tại.)

---

## Giấy phép và ghi nhận

- Dự án đánh dấu `private: true` trong `package.json`; quyền sử dụng mã nguồn theo quyết định của chủ sở hữu kho.
- Nội dung học thuật và **danh mục nguồn** tham chiếu tới bên thứ ba — khi tái sử dụng hoặc xuất bản, tuân thủ bản quyền và trích dẫn của từng nguồn gốc.

---

*Nếu bạn mở rộng dự án (đa trang, CMS, i18n), nên tách `page.tsx` thành các component theo section và/hoặc nguồn dữ liệu Markdown để dễ bảo trì.*
