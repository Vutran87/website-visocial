import { motion } from 'motion/react';
import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-zinc-100"
        >
          <div className="flex items-center gap-4 mb-8 border-b border-zinc-100 pb-8">
            <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange">
              <FileText size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-brand-blue">Điều Khoản Sử Dụng</h1>
              <p className="text-zinc-500 mt-2">Cập nhật lần cuối: Tháng 5/2026</p>
            </div>
          </div>

          <div className="prose prose-blue max-w-none text-zinc-700 space-y-6">
            <p>
              Bằng việc truy cập và sử dụng dịch vụ của Visocial, bạn đồng ý tuân thủ các điều khoản và điều kiện dưới đây. 
              Vui lòng đọc kỹ trước khi sử dụng nền tảng của chúng tôi.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Chấp nhận điều khoản</h3>
            <p>
              Khi bạn đăng ký tài khoản hoặc sử dụng bất kỳ dịch vụ nào do Visocial cung cấp, bạn được coi là đã 
              chấp nhận toàn bộ các điều khoản sử dụng này. Nếu không đồng ý, bạn vui lòng ngưng sử dụng dịch vụ.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Trách nhiệm của người dùng</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Cung cấp thông tin chính xác khi đăng ký tư vấn hoặc sử dụng dịch vụ.</li>
              <li>Không sử dụng các dịch vụ của Visocial vào mục đích vi phạm pháp luật, lừa đảo hoặc gây hại cho người khác.</li>
              <li>Bảo mật thông tin tài khoản và mật khẩu (nếu có) của bạn.</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Sở hữu trí tuệ</h3>
            <p>
              Mọi nội dung, thiết kế, đồ họa và mã nguồn trên website Visocial đều thuộc sở hữu của chúng tôi và 
              được bảo vệ bởi luật sở hữu trí tuệ. Mọi hành vi sao chép không được phép đều bị nghiêm cấm.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Thay đổi điều khoản</h3>
            <p>
              Visocial có quyền cập nhật và thay đổi điều khoản sử dụng vào bất kỳ lúc nào. Những thay đổi sẽ có 
              hiệu lực ngay khi được đăng tải trên website này.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
