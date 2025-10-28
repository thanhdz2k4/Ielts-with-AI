# English AI - Nền tảng Học Tiếng Anh Thông Minh 🚀

Ứng dụng web học tiếng Anh hiện đại với tích hợp AI, được xây dựng bằng React và Tailwind CSS.

![English AI](https://via.placeholder.com/1200x600/0ea5e9/ffffff?text=English+AI+Learning+Platform)

## ✨ Tính năng

### 🤖 AI Chat Assistant
- Trò chuyện với AI thông minh 24/7
- Luyện tập giao tiếp tự nhiên
- Dịch và giải thích từ vựng ngay lập tức
- Gợi ý câu trả lời và chủ đề

### 📚 Học từ vựng
- Flashcards thông minh với hệ thống lặp lại ngắt quãng
- Hơn 1000+ từ vựng được phân loại theo chủ đề
- Phát âm chuẩn native speaker
- Ví dụ câu thực tế và từ đồng nghĩa

### 🎤 Luyện phát âm
- AI nhận diện giọng nói và chấm điểm
- Phân tích âm tiết chi tiết
- Luyện tập từ khó phát âm
- Theo dõi tiến bộ theo thời gian

### 📊 Dashboard theo dõi
- Thống kê thời gian học tập
- Biểu đồ tiến độ hàng tuần
- Hệ thống thành tích và phần thưởng
- Mục tiêu học tập cá nhân

### 🎯 Luyện tập & Quiz
- Nhiều dạng bài tập đa dạng
- Quiz ngữ pháp, từ vựng, đọc hiểu
- Bảng xếp hạng cạnh tranh
- Chế độ luyện thi IELTS, TOEIC

## 🎨 Công nghệ sử dụng

- **Frontend Framework:** React 18
- **Styling:** Tailwind CSS 3
- **Build Tool:** Vite
- **Routing:** React Router DOM 6
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State Management:** React Hooks

## 🚀 Hướng dẫn cài đặt

### Yêu cầu
- Node.js >= 16.0.0
- npm hoặc yarn

### Các bước cài đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd Frontend
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Chạy development server**
```bash
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

4. **Build cho production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📁 Cấu trúc thư mục

```
Frontend/
├── src/
│   ├── components/
│   │   └── Layout/
│   │       ├── Navbar.jsx        # Navigation bar
│   │       └── Footer.jsx        # Footer component
│   ├── pages/
│   │   ├── Home.jsx              # Trang chủ
│   │   ├── AIChat.jsx            # Trang chat với AI
│   │   ├── Dashboard.jsx         # Dashboard theo dõi
│   │   ├── Vocabulary.jsx        # Học từ vựng
│   │   ├── Pronunciation.jsx     # Luyện phát âm
│   │   └── Practice.jsx          # Luyện tập & Quiz
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── public/                       # Static files
├── index.html                    # HTML template
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Dependencies
```

## 🎨 Thiết kế & UI/UX

### Màu sắc chính
- **Primary:** Blue (#0ea5e9 - Cyan 500)
- **Secondary:** Purple (#a855f7)
- **Success:** Green (#10b981)
- **Warning:** Orange (#f59e0b)
- **Danger:** Red (#ef4444)

### Đặc điểm thiết kế
- ✅ Responsive design - tương thích mọi thiết bị
- ✅ Modern gradient backgrounds
- ✅ Smooth animations và transitions
- ✅ Card-based layout
- ✅ Intuitive navigation
- ✅ Accessible và user-friendly

## 📱 Screenshots

### Trang chủ
- Hero section ấn tượng với gradient background
- Thống kê số liệu nổi bật
- Giới thiệu tính năng
- Testimonials từ học viên

### AI Chat
- Giao diện chat hiện đại
- Tin nhắn với avatar và bubble
- Quick actions và topics
- Translation và suggestions

### Dashboard
- Biểu đồ tiến độ tuần
- Stats cards với icons
- Recent activities
- Learning goals tracker
- Achievement badges

### Vocabulary
- Interactive flashcards với flip animation
- Categories grid
- Progress tracking
- Audio pronunciation
- Synonyms và examples

### Pronunciation
- Recording interface
- Phonetic breakdown
- Difficulty levels
- Score history
- Practice tips

### Practice
- Quiz categories grid
- Multiple choice questions
- Real-time feedback
- Score calculation
- Leaderboard

## 🔧 Tùy chỉnh

### Thay đổi màu sắc
Chỉnh sửa file `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Thêm animations
Thêm vào `tailwind.config.js`:
```javascript
animation: {
  'your-animation': 'your-keyframe 1s ease-in-out infinite',
}
```

## 🌟 Tính năng sắp tới

- [ ] Tích hợp backend API thật
- [ ] Xác thực người dùng (Login/Register)
- [ ] Lưu trữ tiến độ học tập
- [ ] Voice recognition thật với Web Speech API
- [ ] Multiplayer quiz rooms
- [ ] Mobile app (React Native)
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Social features (friends, chat)
- [ ] Payment integration

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Vui lòng:

1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Dự án này được phát hành dưới MIT License.

## 👨‍💻 Tác giả

**English AI Team**
- Website: [englishai.com](https://englishai.com)
- Email: contact@englishai.com

## 🙏 Lời cảm ơn

- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/)

---

⭐ Nếu bạn thấy project hữu ích, hãy cho chúng tôi một star nhé! ⭐
