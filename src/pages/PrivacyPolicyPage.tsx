import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-zinc-100"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-8">
            <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-brand-blue">Chính Sách Bảo Mật</h1>
              <p className="text-zinc-500 mt-2">Cập nhật lần cuối: Tháng 5/2026</p>
            </div>
          </div>

          <div className="prose prose-blue max-w-none text-zinc-700 space-y-6">
            <p>
              Chào mừng bạn đến với Visocial. Chúng tôi hiểu rằng quyền riêng tư của bạn là vô cùng quan trọng. 
              Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn 
              khi sử dụng các dịch vụ và nền tảng của chúng tôi.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Thông tin chúng tôi thu thập</h3>
            <p>Chúng tôi có thể thu thập các thông tin sau từ bạn:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Thông tin liên hệ (Họ tên, email, số điện thoại, địa chỉ)</li>
              <li>Thông tin dự án và yêu cầu tư vấn</li>
              <li>Dữ liệu sử dụng website (Cookie, IP, thiết bị truy cập)</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Mục đích sử dụng thông tin</h3>
            <p>Thông tin thu thập được sẽ được chúng tôi sử dụng để:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Tư vấn và cung cấp các giải pháp Marketing phù hợp.</li>
              <li>Cải thiện chất lượng dịch vụ và trải nghiệm người dùng trên website.</li>
              <li>Gửi thông báo về các bản cập nhật, khuyến mãi hoặc thay đổi về dịch vụ (nếu bạn đồng ý nhận).</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Bảo mật dữ liệu</h3>
            <p>
              Chúng tôi cam kết không bán, trao đổi hoặc chia sẻ thông tin cá nhân của bạn cho bất kỳ bên thứ ba nào 
              nếu không có sự đồng ý của bạn, ngoại trừ các trường hợp bắt buộc theo quy định của pháp luật.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Quyền lợi của bạn</h3>
            <p>
              Bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin cá nhân của mình bất kỳ lúc nào bằng cách 
              liên hệ với chúng tôi qua email: <strong>contact@visocial.vn</strong>.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
