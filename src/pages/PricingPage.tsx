import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      desc: "Dành cho SME mới bắt đầu xây dựng kênh.",
      price: "5.000.000đ",
      features: ["Quản trị 1 Fanpage", "12 bài post/tháng", "Thiết kế ảnh cơ bản", "Báo cáo hàng tháng"]
    },
    {
      name: "Professional",
      desc: "Tối ưu hóa chuyển đổi và chạy Ads.",
      price: "12.000.000đ",
      features: ["Quản trị 2 Fanpage", "20 bài post/tháng", "Quay dựng 2 Video Tiktok", "Quản lý ngân sách Ads 30M", "Báo cáo chi tiết"]
    },
    {
      name: "Enterprise (AI Auto)",
      desc: "Giải pháp tự động hóa toàn diện bằng AI.",
      price: "Liên hệ",
      features: ["Xây dựng hệ thống n8n Automation", "AI tự động viết bài chuẩn SEO", "Tự động phân phối đa kênh", "Tích hợp Chatbot CRM", "Support 24/7"]
    }
  ];

  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-black text-brand-blue mb-6 uppercase tracking-wide">
            BẢNG GIÁ DỊCH VỤ
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-zinc-600">
            Minh bạch, rõ ràng, không phát sinh chi phí ẩn. Chọn gói dịch vụ phù hợp nhất với quy mô doanh nghiệp của bạn.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white rounded-3xl p-8 border ${idx === 1 ? 'border-brand-orange shadow-xl relative' : 'border-zinc-200 shadow-sm'}`}
            >
              {idx === 1 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  PHỔ BIẾN NHẤT
                </div>
              )}
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
              <p className="text-zinc-500 mb-6 text-sm min-h-[40px]">{plan.desc}</p>
              <div className="text-4xl font-black text-brand-blue mb-8">{plan.price}<span className="text-base font-normal text-zinc-500">/tháng</span></div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex gap-3 text-zinc-600 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-colors ${idx === 1 ? 'bg-brand-orange text-white hover:bg-orange-600' : 'bg-blue-50 text-brand-blue hover:bg-blue-100'}`}>
                Đăng ký ngay
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
