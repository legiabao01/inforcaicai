// ============================================================
//  SỬA TOÀN BỘ THÔNG TIN TRANG PROFILE Ở FILE NÀY
//  Ảnh để trong thư mục public/ rồi ghi tên file tại đây.
// ============================================================

import { bunnySticker, teddySticker, daisySticker, heartSticker } from './stickers.js'

export const profileConfig = {
  // --- Thông tin chính ---
  displayName: 'Gia Bảo',
  username: '@_embow.10',
  bio: 'welcome to my digital diary ⋆˙⟡♡',
  status: 'online · chilling',
  email: 'lgbao0110@gmail.com',
  avatar: '/avatar.jpg',
  background: '/bg.jpg', // ảnh nền toàn màn hình (public/bg.jpg)

  // Sticker bay quanh nền (ILLIT Magnetic vibe)
  stickers: [
    '/stickers/pig.png', '/stickers/illit-heart.png', '/stickers/bow.png',
    '/stickers/strawberry.png', bunnySticker, teddySticker,
    '/stickers/unicorn.png', daisySticker, heartSticker,
  ],

  // Bộ đếm lượt xem (Abacus API, đổi namespace nếu muốn đếm lại từ đầu)
  counter: { namespace: 'embow-10-profile', key: 'views' },


  // --- Mạng xã hội (chỉ link thật) ---
  socials: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/_embow.10/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/le.gia.bao.359532?locale=vi_VN' },
    { id: 'threads', label: 'Threads', url: 'https://www.threads.com/@_embow.10?hl=vi' },
    // Bỏ comment và điền link thật nếu muốn bật thêm:
    // { id: 'tiktok', label: 'TikTok', url: '' },
    // { id: 'discord', label: 'Discord', url: '' },
    // { id: 'youtube', label: 'YouTube', url: '' },
  ],

  // --- Nhạc phát qua YouTube (chỉ cần video ID) ---
  tracks: [
    { id: 'Vk5-c_v4gMU', title: 'Magnetic', artist: 'ILLIT' },
    { id: 'sVTy_wmn5SU', title: 'OMG / Ditto', artist: 'NewJeans' },
  ],

  // --- Mini-widgets: điền thông tin thật vào đây ---
  // Để trống '' thì widget đó tự ẩn khỏi trang.
  widgets: [
    { label: 'About Me', value: 'sinh viên công nghệ thông tin - chuyên ngành thiết kế đồ họa', color: '#A9DDF5' },        // vd: 'sinh viên IT ⋆˙⟡'
    { label: 'Birthday', value: '01/10', color: '#FFB6D9' },        // vd: '10 / 10'
    { label: 'Hobbies', value: 'có thật là nhìu xiềng', color: '#FFF0A6' },         // vd: 'nghe nhạc, chụp ảnh'
    { label: 'Favorite Games', value: 'thay đổi theo từng giai đoạn', color: '#B8E6C8' },       // vd: 'GTA V'
    { label: 'Favorite Things', value: 'nấu ăn, nghe nhạc', color: '#FFB6D9' },
  ],
}
