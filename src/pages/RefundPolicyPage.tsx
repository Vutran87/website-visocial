import { motion } from 'motion/react';
import { RefreshCcw } from 'lucide-react';

export default function RefundPolicyPage() {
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
              <RefreshCcw size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-brand-blue">Chính Sách Bảo Hành & Hoàn Tiền</h1>
              <p className="text-zinc-500 mt-2">Cập nhật lần cuối: Tháng 5/2026</p>
            </div>
          </div>

          <div className="prose prose-blue max-w-none text-zinc-700 space-y-6">
            <p>
              Tại Visocial, chúng tôi cam kết chất lượng dịch vụ và kết quả thực thi theo KPI. 
              Dưới đây là các chính sách bảo hành và hoàn tiền áp dụng cho dịch vụ của chúng tôi.
            </p>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">1. Chính sách bảo hành dịch vụ</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Chúng tôi cam kết hỗ trợ khách hàng xuyên suốt thời gian triển khai hợp đồng.</li>
              <li>Đối với các dự án lỗi do hệ thống của Visocial, chúng tôi sẽ bảo hành và khắc phục miễn phí 100%.</li>
              <li>Sau khi bàn giao, chúng tôi sẽ hỗ trợ sửa lỗi kỹ thuật trong vòng 30 ngày.</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">2. Điều kiện hoàn tiền</h3>
            <p>Khách hàng có thể yêu cầu hoàn tiền trong các trường hợp sau:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Visocial không thực hiện đúng các hạng mục đã cam kết trong hợp đồng/báo giá.</li>
              <li>Dịch vụ bị gián đoạn vượt quá thời gian quy định do lỗi từ phía chúng tôi mà không có phương án khắc phục.</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">3. Trường hợp không được hoàn tiền</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Khách hàng tự ý thay đổi yêu cầu hoặc thông số kỹ thuật đã được chốt từ đầu.</li>
              <li>Lỗi phát sinh do bên thứ 3 (nhà cung cấp hosting, thay đổi thuật toán của Facebook/Google/Tiktok,...).</li>
              <li>Khách hàng vi phạm điều khoản sử dụng hoặc ngừng hợp tác giữa chừng không lý do chính đáng.</li>
            </ul>

            <h3 className="text-xl font-bold text-brand-blue mt-8 mb-4">4. Quy trình xử lý hoàn tiền</h3>
            <p>
              Mọi yêu cầu hoàn tiền cần được gửi qua email: <strong>contact@visocial.vn</strong>. 
              Chúng tôi sẽ tiếp nhận, đối soát hợp đồng và phản hồi phương án xử lý trong vòng 3-5 ngày làm việc.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
