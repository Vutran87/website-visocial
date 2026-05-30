import { motion } from 'motion/react';
import { Target, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black text-brand-blue mb-6 uppercase tracking-wide">
            VỀ VISOCIAL
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-zinc-600 leading-relaxed">
            Visocial là agency tiên phong trong việc ứng dụng công nghệ AI Agent vào Digital Marketing. Chúng tôi giúp các doanh nghiệp SME tối ưu hóa chi phí, tự động hóa quy trình và bứt phá doanh thu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Team" className="w-full h-auto" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Tầm Nhìn & Sứ Mệnh</h2>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              Sứ mệnh của chúng tôi là dân chủ hóa các công nghệ Marketing cao cấp, mang những giải pháp chỉ dành cho các tập đoàn lớn đến tận tay các doanh nghiệp nhỏ và vừa (SME) tại Việt Nam với mức giá hợp lý nhất.
            </p>
            <ul className="space-y-4">
              {[
                { icon: Target, title: 'Chiến lược thực chiến', desc: 'Đo lường bằng doanh thu, không cam kết ảo.' },
                { icon: Zap, title: 'Công nghệ AI Auto', desc: 'Hệ thống tự động hóa Marketing tiết kiệm 80% thời gian.' },
                { icon: Users, title: 'Đội ngũ chuyên gia', desc: 'Thực thi bởi những con người am hiểu thị trường sâu sắc.' }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-sm text-zinc-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
