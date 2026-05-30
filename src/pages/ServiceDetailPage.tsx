import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function ServiceDetailPage() {
  const { id } = useParams();

  // Mock data for services based on ID
  const serviceData: any = {
    'marketing-tong-the': {
      title: 'Marketing Tổng Thể',
      desc: 'Giải pháp toàn diện giúp doanh nghiệp xây dựng thương hiệu và thúc đẩy doanh số bền vững trên đa nền tảng.',
      features: ['Nghiên cứu thị trường & Đối thủ', 'Xây dựng chiến lược nội dung 3 tháng', 'Triển khai đa kênh (FB, Tiktok, Website)', 'Tối ưu tỷ lệ chuyển đổi (CRO)'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    'seo-tong-the': {
      title: 'SEO Tổng Thể Auto',
      desc: 'Chiếm lĩnh TOP 1 Google bền vững bằng hệ thống content AI tự động, xây dựng ma trận hàng ngàn từ khóa ngách.',
      features: ['Audit kỹ thuật Website', 'Nghiên cứu bộ 5000+ từ khóa', 'Hệ thống Auto Post bằng AI', 'Xây dựng Backlink chất lượng cao'],
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    'performance-ads': {
      title: 'Performance Ads',
      desc: 'Tối ưu hóa chiến dịch quảng cáo, cam kết KPI rõ ràng, mang lại Lead chất lượng với chi phí thấp nhất.',
      features: ['Lên Camp FB/Tiktok Ads', 'Thiết kế media (Ảnh/Video Ads)', 'A/B Testing liên tục', 'Cài đặt Tracking Pixel/GTM'],
      img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
  };

  const data = serviceData[id as string] || serviceData['marketing-tong-the'];

  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <Link to="/" className="inline-flex items-center text-sm font-semibold text-zinc-500 hover:text-brand-blue mb-8">
          <ArrowLeft className="mr-2 w-4 h-4" /> Về Trang chủ
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-black text-brand-blue mb-6 leading-tight">{data.title}</h1>
            <p className="text-xl text-zinc-600 mb-8 leading-relaxed">{data.desc}</p>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Bạn nhận được gì?</h3>
              <ul className="space-y-4 mb-8">
                {data.features.map((feat: string, idx: number) => (
                  <li key={idx} className="flex gap-4 items-center">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="font-semibold text-slate-700">{feat}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30">
                Nhận tư vấn & Báo giá
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-fit sticky top-32"
          >
            <img src={data.img} alt={data.title} className="w-full h-auto aspect-square object-cover" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
