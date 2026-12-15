# embow profile ♡ — trang bio-link cá nhân

Trang profile kiểu guns.lol: nền GIF Totoro, card kính mờ baby blue / trắng / đen,
sticker mèo, nhạc ILLIT + NewJeans phát qua YouTube, link Instagram / Facebook / Threads.

## Sửa thông tin

Mọi thứ nằm trong **`src/data/profileConfig.js`**: tên, username, bio, avatar,
link mạng xã hội, bài nhạc (YouTube ID) và các mini-widget
(about me, birthday, hobbies, fav games... — điền vào `value`, để trống là tự ẩn).

Ảnh nằm trong **`public/`**:
- `public/bg.jpg` — ảnh nền toàn màn hình (muốn đổi nền thì thay file này, giữ nguyên tên)
- `public/avatar.jpg` — ảnh đại diện
- `public/meo1.png` … `meo4.png` — sticker mèo

## Chạy thử ở máy

```bash
npm install
npm run dev
```

## Đưa lên Vercel để có link công khai

Cách 1 — qua GitHub (khuyên dùng, sửa code là web tự cập nhật):
1. Tạo repo mới trên GitHub, đẩy toàn bộ thư mục này lên (không đẩy `node_modules`).
2. Vào https://vercel.com/new → **Import** repo vừa tạo.
3. Vercel tự nhận framework **Vite**, giữ nguyên mặc định → bấm **Deploy**.
4. Xong sẽ có link dạng `https://ten-du-an.vercel.app` — gửi cho ai cũng mở được.
   Muốn link đẹp thì đổi tên project trong Vercel (Settings → General → Project Name).

Cách 2 — không cần GitHub:
1. Cài Vercel CLI: `npm i -g vercel`
2. Trong thư mục này chạy `vercel` rồi làm theo hướng dẫn, sau đó `vercel --prod`.

## Ghi chú

- Nhạc chỉ bắt đầu sau cú click "click to enter" — trình duyệt chặn autoplay
  có tiếng nếu người dùng chưa tương tác, trang nào cũng vậy.
- Tên bài 2 trong config đang để "OMG / Ditto — NewJeans"; khi phát, trang tự
  lấy tên thật từ YouTube để hiển thị.
