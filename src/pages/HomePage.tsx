import { Zap, Megaphone, TrendingUp, Users, ArrowRight, ShieldCheck, CheckCircle2, Building2, Link as LinkIcon, Headset, Puzzle, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import newsData from '../data/newsData.json';

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative flex items-center overflow-hidden bg-gradient-to-b from-blue-50/80 to-white pb-6 lg:min-h-[600px] pt-12">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text */}
            <div className="max-w-2xl relative z-20">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 text-4xl font-bold leading-tight text-brand-blue lg:text-5xl xl:text-6xl"
              >
                <span className="bg-gradient-to-r from-brand-blue to-brand-orange bg-clip-text text-transparent">Cỗ Máy Tăng Trưởng</span><br/>
                Cho Doanh Nghiệp SME
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-8 max-w-lg text-lg font-medium leading-relaxed text-zinc-600 xl:text-xl"
              >
                Tự động hoá Marketing, tăng trưởng doanh số đa kênh, và xây dựng thương hiệu bền vững — không cần tự xây đội ngũ in-house.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8 flex flex-wrap gap-4"
              >
                <a href="#tu-van" className="rounded-lg bg-brand-blue px-8 py-4 font-bold text-white shadow-lg shadow-brand-blue/20 transition hover:bg-blue-800">
                  Tư vấn chiến lược
                </a>
                <a href="#dich-vu" className="flex items-center gap-2 rounded-lg bg-brand-orange px-8 py-4 font-bold text-white shadow-lg shadow-brand-orange/20 transition hover:bg-brand-orange-hover">
                  Xem bảng giá <ArrowRight size={20} />
                </a>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-10 flex flex-wrap items-center gap-6 text-sm font-semibold text-zinc-700"
              >
                <div className="flex items-center gap-2"><ShieldCheck className="text-brand-blue" size={20} /><span>Cam kết KPI</span></div>
                <div className="flex items-center gap-2"><Puzzle className="text-brand-blue" size={20} /><span>Hệ sinh thái trọn gói</span></div>
                <div className="flex items-center gap-2"><Briefcase className="text-brand-blue" size={20} /><span>Phù hợp mọi ngành nghề</span></div>
              </motion.div>
            </div>

            {/* Right Column: Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative hidden lg:block"
            >
              <img src="/hero_img_nobg.png" alt="Marketing Dashboard Illustration" className="w-full h-auto object-contain drop-shadow-2xl hover:-translate-y-2 transition-transform duration-500" />
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full hidden lg:block opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-blue/30 rounded-l-full blur-3xl"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 -mt-12 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-8 divide-x-2 divide-zinc-100 rounded-2xl border border-zinc-100 bg-white p-8 shadow-xl shadow-slate-200/50 md:grid-cols-4">
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
              <Building2 className="text-5xl text-brand-blue w-12 h-12" />
              <div className="text-center md:text-left">
                <div className="text-4xl font-black text-brand-blue">500+</div>
                <div className="text-sm font-semibold tracking-wide text-zinc-500">Doanh nghiệp</div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
              <LinkIcon className="text-5xl text-brand-blue w-12 h-12" />
              <div className="text-center md:text-left">
                <div className="text-4xl font-black text-brand-blue">100+</div>
                <div className="text-sm font-semibold tracking-wide text-zinc-500">Chiến dịch</div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
              <TrendingUp className="text-5xl text-brand-blue w-12 h-12" />
              <div className="text-center md:text-left">
                <div className="text-4xl font-black text-brand-blue">300%</div>
                <div className="text-sm font-semibold tracking-wide text-zinc-500">Tăng trưởng</div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
              <Headset className="text-5xl text-brand-blue w-12 h-12" />
              <div className="text-center md:text-left">
                <div className="text-4xl font-black text-brand-blue">24/7</div>
                <div className="text-sm font-semibold tracking-wide text-zinc-500">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="bg-zinc-50 py-20" id="giai-phap">
        <div className="container mx-auto px-6 text-center max-w-6xl">
          <h2 className="mb-12 text-3xl font-bold text-brand-blue md:text-4xl">Hệ Sinh Thái Giải Pháp</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { 
                title: 'DỊCH VỤ MARKETING TỔNG THỂ', 
                desc: 'Gói giải pháp trọn vẹn từ chiến lược đến thực thi. Phù hợp cho SME muốn outsource hoàn toàn phòng Marketing.',
                icon: (
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#E0F2FE"/>
                    <path d="M15.5 8.5L10 14L8.5 12.5" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="6" stroke="#1E40AF" strokeWidth="2" strokeDasharray="2 2"/>
                  </svg>
                )
              },
              { 
                title: 'SETUP PHÒNG MARKETING', 
                desc: 'Tư vấn, tuyển dụng và đào tạo quy trình để doanh nghiệp tự vận hành đội ngũ in-house chuyên nghiệp.',
                icon: (
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="18" height="16" rx="2" fill="#FFEDD5"/>
                    <path d="M8 9H16M8 13H13M3 10L12 15L21 10" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )
              },
              { 
                title: 'CÔNG NGHỆ AUTO MARKETING', 
                desc: 'Cung cấp hệ thống nuôi kênh, viết bài SEO tự động bằng AI giúp giảm thiểu 80% nhân sự thủ công.',
                icon: (
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#F3E8FF"/>
                    <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )
              }
            ].map((sol, i) => (
              <motion.article 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-brand-blue/30 group"
              >
                <div className="h-48 bg-slate-50 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-grid-slate-100/[0.2] bg-[size:20px_20px]"></div>
                   <div className="w-24 h-24 rounded-2xl bg-white shadow-lg border border-zinc-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 z-10">
                     {sol.icon}
                   </div>
                </div>
                <div className="flex flex-1 flex-col items-center justify-between p-8">
                  <h3 className="mb-4 text-xl font-black text-brand-blue">{sol.title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-zinc-600">{sol.desc}</p>
                  <a className="rounded-lg bg-brand-blue px-8 py-3 font-semibold text-white transition hover:bg-blue-800" href="#tu-van">Xem chi tiết</a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Services/Products Section */}
      <section className="relative bg-gradient-to-b from-white to-zinc-50/50 py-24" id="dich-vu">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black text-brand-blue md:text-4xl">CÁC GÓI <span className="text-brand-orange">DỊCH VỤ</span> CỐT LÕI</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-600 md:text-lg">Tinh gọn thành 3 nhóm chiến lược, thiết kế chuyên biệt cho doanh nghiệp SME Việt Nam.</p>
          </div>
          
          {/* Group A: Cộng Đồng & Zalo */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center"><Users className="w-6 h-6 text-green-600" /></div>
              <h3 className="text-2xl font-black text-brand-blue">Nhóm Tăng Trưởng Bán Hàng</h3>
              <span className="text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full">CỘNG ĐỒNG & ZALO</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: '"Hiệu Ứng Chim Mồi"',
                  desc: 'Bơm member Zalo ảo tạo uy tín ban đầu cho nhóm. Thu hút khách hàng thật tham gia.',
                  features: ['200 mem ảo: 600.000đ', '500 mem ảo: 1.500.000đ', '1000 mem ảo: 3.000.000đ'],
                  icon: <Zap className="w-10 h-10 text-green-500" />
                },
                {
                  title: '"Cộng Đồng Tinh Hoa"',
                  desc: 'Xây dựng group khách hàng thật & VIP chất lượng cao, tương tác mạnh.',
                  features: ['200 mem VIP: 3.000.000đ', '500 mem VIP: 10.000.000đ', '1000 mem VIP: 25.000.000đ'],
                  icon: <Users className="w-10 h-10 text-green-500" />
                },
                {
                  title: '"Giữ Chân & Kích Mua Lại"',
                  desc: 'Chăm sóc nhóm Zalo duy trì tương tác, nuôi dưỡng tệp khách hàng trung thành.',
                  features: ['Gói duy trì: 3.000.000đ/tháng', 'Content chăm sóc hàng ngày', 'Kịch bản tương tác tự động'],
                  icon: <Headset className="w-10 h-10 text-green-500" />
                },
                {
                  title: '"Auto Mess Zalo"',
                  desc: 'Gửi tin nhắn hàng loạt theo tệp SĐT hoặc nhóm chỉ định. Tiếp cận nhanh, chốt đơn tức thì.',
                  features: ['Dưới 1.000 tin: 1.200đ/ZNS', '1.001-5.000 tin: 1.000đ/ZNS', 'Trên 10.000 tin: Liên hệ'],
                  icon: <Megaphone className="w-10 h-10 text-green-500" />
                },
                {
                  title: '"Cộng Đồng Có Sẵn Theo Ngành"',
                  desc: 'Group Zalo có sẵn hàng nghìn thành viên theo ngành nghề của bạn. Bán hàng ngay.',
                  features: ['Giá tùy từng nhóm cụ thể', 'Khách hàng thật 100%', 'Phù hợp mọi ngành nghề'],
                  icon: <Briefcase className="w-10 h-10 text-green-500" />
                }
              ].map((srv, idx) => (
                <motion.article 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-green-400/40 hover:shadow-2xl"
                >
                  <div className="relative h-32 overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center">
                    <div className="group-hover:scale-110 transition-transform duration-700 ease-out">
                      {srv.icon}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="mb-2 text-lg font-bold text-brand-blue">{srv.title}</h4>
                    <p className="mb-4 text-sm text-zinc-600 leading-relaxed">{srv.desc}</p>
                    <ul className="mb-6 flex-1 space-y-2 text-sm text-zinc-700">
                      {srv.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-x-2">
                          <CheckCircle2 className="mt-0.5 shrink-0 w-4 h-4 text-green-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <a className="inline-flex w-max items-center rounded-md border border-brand-orange text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white px-4 py-2" href="#bao-gia">Nhận Báo Giá</a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Group B: Phủ Sóng & Content */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center"><TrendingUp className="w-6 h-6 text-brand-blue" /></div>
              <h3 className="text-2xl font-black text-brand-blue">Nhóm Xây Dựng Thương Hiệu</h3>
              <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">PHỦ SÓNG & CONTENT</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: '"Ma Trận Phủ Sóng Video"',
                  desc: 'Sản xuất Video ngắn đa nền tảng TikTok/Shorts. Phủ sóng thương hiệu triệu view.',
                  features: ['10 Video trải nghiệm: 1.500.000đ', '60 Video phủ sóng: 5.000.000đ'],
                  icon: <Zap className="w-10 h-10 text-brand-blue" />
                },
                {
                  title: '"Hệ Sinh Thái Vệ Tinh"',
                  desc: 'Xây hàng loạt Fanpage bao vây từ khóa Search Facebook. Cam kết top 10.',
                  features: ['10 Page: 8.000.000đ (5 từ khóa)', '20 Page: 12.000.000đ (10 từ khóa)', '50 Page: 20.000.000đ (30 từ khóa)'],
                  icon: <LinkIcon className="w-10 h-10 text-brand-blue" />
                },
                {
                  title: '"Quản Gia Fanpage"',
                  desc: 'Chăm sóc & vận hành page tổng thể. Từ nội dung đến quảng cáo trọn gói.',
                  features: ['Cơ bản: 2.000.000đ/tháng', 'Chuyên nghiệp: 12.000.000đ/tháng', 'Premium: 18.000.000đ/tháng'],
                  icon: <ShieldCheck className="w-10 h-10 text-brand-blue" />
                },
                {
                  title: '"Nuôi Group Facebook"',
                  desc: 'Nuôi Group FB với 150 bài/tháng, cam kết 10-15 tương tác/bài, tối thiểu 15k mem.',
                  features: ['1 Group: 10.000.000đ/tháng', '150 bài viết mỗi tháng', 'Cam kết 15k+ members'],
                  icon: <Users className="w-10 h-10 text-brand-blue" />
                }
              ].map((srv, idx) => (
                <motion.article 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-blue/40 hover:shadow-2xl"
                >
                  <div className="relative h-32 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
                    <div className="group-hover:scale-110 transition-transform duration-700 ease-out">
                      {srv.icon}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="mb-2 text-lg font-bold text-brand-blue">{srv.title}</h4>
                    <p className="mb-4 text-sm text-zinc-600 leading-relaxed">{srv.desc}</p>
                    <ul className="mb-6 flex-1 space-y-2 text-sm text-zinc-700">
                      {srv.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-x-2">
                          <CheckCircle2 className="mt-0.5 shrink-0 w-4 h-4 text-brand-blue" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <a className="inline-flex w-max items-center rounded-md border border-brand-orange text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white px-4 py-2" href="#bao-gia">Nhận Báo Giá</a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Group C: Niềm Tin & Local */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center"><Building2 className="w-6 h-6 text-brand-orange" /></div>
              <h3 className="text-2xl font-black text-brand-blue">Nhóm Địa Phương & Niềm Tin</h3>
              <span className="text-xs font-bold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">SEEDING & GOOGLE MAPS</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: '"Bùng Nổ Livestream TikTok"',
                  desc: 'Comment chim mồi chốt đơn. Tạo hiệu ứng đám đông cho phiên Live.',
                  features: ['200 cmt: 600.000đ', '500 cmt: 1.200.000đ', '1000 cmt: 2.500.000đ'],
                  icon: <Megaphone className="w-10 h-10 text-brand-orange" />
                },
                {
                  title: '"5 Sao Uy Tín"',
                  desc: 'Tăng đánh giá review Google Maps. Nâng cao uy tín cơ sở kinh doanh.',
                  features: ['10 Reviews: 1.000.000đ', '30 Reviews: 2.500.000đ', '50 Reviews: 4.000.000đ'],
                  icon: <ShieldCheck className="w-10 h-10 text-brand-orange" />
                },
                {
                  title: '"Lên Bản Đồ, Có Mặt Ngay"',
                  desc: 'Khởi tạo & Tối ưu Google Maps Local. Giúp khách hàng tìm thấy bạn nhanh nhất.',
                  features: ['Phí khởi tạo: 3.000.000đ', 'Tối ưu SEO Local', 'Hiển thị top Google Maps'],
                  icon: <Building2 className="w-10 h-10 text-brand-orange" />
                },
                {
                  title: '"Định Hướng Dư Luận & Seeding"',
                  desc: 'Hệ thống seeding từ khóa, topic đa nền tảng. Cam kết tương tác thật.',
                  features: ['5 topic: từ 6.000.000đ', '10 topic: từ 10.000.000đ', 'Cam kết 100 like + 50 cmt/topic'],
                  icon: <TrendingUp className="w-10 h-10 text-brand-orange" />
                }
              ].map((srv, idx) => (
                <motion.article 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-brand-orange/40 hover:shadow-2xl"
                >
                  <div className="relative h-32 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center">
                    <div className="group-hover:scale-110 transition-transform duration-700 ease-out">
                      {srv.icon}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h4 className="mb-2 text-lg font-bold text-brand-blue">{srv.title}</h4>
                    <p className="mb-4 text-sm text-zinc-600 leading-relaxed">{srv.desc}</p>
                    <ul className="mb-6 flex-1 space-y-2 text-sm text-zinc-700">
                      {srv.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-x-2">
                          <CheckCircle2 className="mt-0.5 shrink-0 w-4 h-4 text-brand-orange" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <a className="inline-flex w-max items-center rounded-md border border-brand-orange text-sm font-semibold text-brand-orange transition hover:bg-brand-orange hover:text-white px-4 py-2" href="#bao-gia">Nhận Báo Giá</a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="bg-zinc-50 py-24" id="tin-tuc">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black text-brand-blue md:text-4xl uppercase tracking-wide">TIN TỨC & BÁO CHÍ</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-600 md:text-lg">Cập nhật những xu hướng Digital Marketing mới nhất và các hoạt động nổi bật từ Visocial.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {newsData.slice(0, 3).map((news: any, idx: number) => (
              <motion.article 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-xl"
              >
                <Link to={`/tin-tuc/${news.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold text-brand-orange uppercase mb-2">{news.category}</span>
                  <Link to={`/tin-tuc/${news.slug}`}>
                    <h3 className="mb-3 text-lg font-bold leading-snug text-brand-blue transition group-hover:text-brand-orange line-clamp-2">{news.title}</h3>
                  </Link>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-600 line-clamp-3">{news.desc}</p>
                  <Link to={`/tin-tuc/${news.slug}`} className="inline-flex items-center text-sm font-semibold text-brand-blue hover:text-brand-orange transition-colors">
                    Xem thêm <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-blue py-20 relative overflow-hidden" id="bao-gia">
        <div className="absolute inset-0 bg-[url('https://viai.vn/assets/bg-pattern.png')] opacity-10"></div>
        <div className="container mx-auto px-6 text-center relative z-10 max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Sẵn Sàng Bứt Phá Doanh Thu?</h2>
            <p className="text-blue-100 text-lg mb-10">Đội ngũ chuyên gia của Visocial sẽ phân tích miễn phí dự án của bạn và đề xuất lộ trình phù hợp nhất.</p>
            
            <div className="bg-white rounded-2xl p-8 shadow-2xl text-left max-w-xl mx-auto">
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Tên Doanh Nghiệp / Cửa Hàng</label>
                        <input type="text" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/50" placeholder="Nhập tên doanh nghiệp..." />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Số điện thoại Zalo</label>
                        <input type="tel" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/50" placeholder="09xxxx..." />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Bạn đang quan tâm dịch vụ nào?</label>
                        <select className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 bg-white">
                            <option>Phòng Marketing Thuê Ngoài</option>
                            <option>Quảng Cáo Chuyển Đổi</option>
                            <option>Xây Kênh Thương Hiệu</option>
                            <option>SEO Tổng Thể</option>
                        </select>
                    </div>
                    <button type="button" onClick={() => alert('Đã gửi thông tin cho chuyên gia tư vấn!')} className="w-full bg-brand-orange text-white rounded-lg px-4 py-4 font-bold text-lg hover:bg-brand-orange-hover transition-colors shadow-lg shadow-brand-orange/30">
                        Nhận Tư Vấn Miễn Phí
                    </button>
                </form>
            </div>
        </div>
      </section>
    </div>
  );
}
