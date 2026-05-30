import { Outlet, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src="/visocial_logo.png" alt="Visocial Logo" className="h-10 object-contain" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <Link to="/ve-chung-toi" className="text-sm font-bold text-zinc-500 hover:text-brand-blue transition-colors">Về chúng tôi</Link>
              <Link to="/dich-vu/marketing-tong-the" className="text-sm font-bold text-zinc-500 hover:text-brand-blue transition-colors">Dịch vụ</Link>
              <Link to="/bang-gia" className="text-sm font-bold text-zinc-500 hover:text-brand-blue transition-colors">Bảng giá</Link>
              <Link to="/tin-tuc" className="text-sm font-bold text-zinc-500 hover:text-brand-blue transition-colors">Tin tức</Link>
              <button className="bg-brand-blue hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:shadow-lg hover:shadow-brand-blue/30 flex items-center gap-2">
                Liên hệ <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-zinc-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-100 absolute w-full left-0">
            <div className="px-6 py-6 space-y-6 flex flex-col">
              <Link to="/ve-chung-toi" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800">Về chúng tôi</Link>
              <Link to="/dich-vu/marketing-tong-the" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800">Dịch vụ</Link>
              <Link to="/bang-gia" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800">Bảng giá</Link>
              <Link to="/tin-tuc" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800">Tin tức</Link>
              <button className="bg-brand-blue text-white w-full py-4 rounded-xl font-bold flex justify-center items-center gap-2">
                Nhận tư vấn ngay
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10 border-t-4 border-brand-orange">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Col 1: Info & Map */}
            <div>
              <Link to="/" className="inline-block mb-6 bg-white p-2 rounded-xl">
                <img src="/visocial_logo.png" alt="Visocial Logo" className="h-10 object-contain" />
              </Link>
              <ul className="space-y-3 text-slate-300 text-sm mb-6">
                <li className="flex items-start gap-2">
                  <span className="font-bold shrink-0 text-white">Hotline:</span> 
                  <a href="tel:0978888466" className="hover:text-brand-orange transition">097.888.8466</a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold shrink-0 text-white">Email:</span> 
                  <a href="mailto:contact@visocial.vn" className="hover:text-brand-orange transition">contact@visocial.vn</a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold shrink-0 text-white">Địa chỉ:</span> 
                  <span>143 Nguyễn Tuân, Thanh Xuân, Hà Nội</span>
                </li>
              </ul>
              {/* Maps */}
              <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-700">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.8193077759367!2d105.7981503750005!3d20.99987828877546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ac094c4da867%3A0xcda67c69a7c3ce21!2sVISOCIAL!5e0!3m2!1sen!2s!4v1716912345678!5m2!1sen!2s" 
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
            </div>

            {/* Col 2: Products & Services */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-brand-orange after:rounded-full">Sản phẩm dịch vụ</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link to="/dich-vu/zalo" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Marketing & Bán Hàng Zalo</Link></li>
                <li><Link to="/dich-vu/fanpage-video" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Phủ Sóng Video & Fanpage</Link></li>
                <li><Link to="/dich-vu/seeding-maps" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Seeding & Google Maps</Link></li>
                <li><Link to="/dich-vu/xay-kenh-ai" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Xây Kênh TikTok AI</Link></li>
                <li><Link to="/dich-vu/marketing-tong-the" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Marketing Tổng Thể SME</Link></li>
              </ul>
            </div>

            {/* Col 3: Policies */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-brand-orange after:rounded-full">Điều khoản & Chính sách</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><Link to="/chinh-sach-bao-mat" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Chính Sách Bảo Mật</Link></li>
                <li><Link to="/dieu-khoan-su-dung" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Điều Khoản Sử Dụng</Link></li>
                <li><Link to="/chinh-sach-hoan-tien" className="hover:text-brand-orange transition-colors flex items-center gap-2"><ArrowRight size={14}/> Chính Sách Bảo Hành & Hoàn Tiền</Link></li>
              </ul>
            </div>

            {/* Col 4: Connections & Newsletter */}
            <div>
              <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-brand-orange after:rounded-full">Kết nối với chúng tôi</h4>
              <div className="flex gap-4 mb-8">
                <a href="https://www.facebook.com/visocialvietnam/" target="_blank" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all shadow-lg text-slate-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.youtube.com/@ViSocial-GiapPhapMarketing" target="_blank" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-lg text-slate-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@visocial.marketing" target="_blank" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-lg text-slate-400">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                <a href="http://zalo.me/0978888466" target="_blank" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all shadow-lg text-slate-400 font-bold text-xs">
                  Zalo
                </a>
              </div>
              <h4 className="text-sm font-bold mb-4 text-slate-300">Đăng ký nhận tin</h4>
              <form className="flex">
                <input type="email" placeholder="Email của bạn..." className="bg-slate-800 text-white text-sm rounded-l-lg px-4 py-3 w-full focus:outline-none focus:ring-1 focus:ring-brand-orange" />
                <button type="button" className="bg-brand-orange hover:bg-brand-orange-hover text-white px-4 rounded-r-lg font-bold transition">Gửi</button>
              </form>
            </div>

          </div>

          <div className="border-t border-slate-800 pt-6 text-center">
            <p className="text-slate-500 text-sm">© 2026 Bản quyền thuộc về Visocial. Nghiêm cấm sao chép dưới mọi hình thức.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
