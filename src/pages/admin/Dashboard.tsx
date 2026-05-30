import { Users, FileText, MousePointerClick, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { title: 'Tổng Traffic', value: '12,543', increase: '+15%', icon: <TrendingUp className="text-primary-500" /> },
    { title: 'Leads Mới', value: '45', increase: '+5%', icon: <Users className="text-accent-500" /> },
    { title: 'Bài Viết Đã Đăng', value: '128', increase: '+12', icon: <FileText className="text-green-500" /> },
    { title: 'Tỷ Lệ Chuyển Đổi', value: '3.2%', increase: '+0.5%', icon: <MousePointerClick className="text-orange-500" /> },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Tổng Quan Hệ Thống</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <p className="text-sm font-medium text-green-500 mt-2">{stat.increase} trong tháng này</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Leads Mới Nhất (Đổ từ Form Trang Chủ)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Khách Hàng</th>
                <th className="px-6 py-4">Số Điện Thoại</th>
                <th className="px-6 py-4">Dịch Vụ Quan Tâm</th>
                <th className="px-6 py-4">Thời Gian</th>
                <th className="px-6 py-4">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">Công ty TNHH Vitech</td>
                <td className="px-6 py-4">0901234567</td>
                <td className="px-6 py-4">Phòng Marketing Thuê Ngoài</td>
                <td className="px-6 py-4 text-slate-500">10 phút trước</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Mới</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">Nguyễn Văn A - CEO XYZ</td>
                <td className="px-6 py-4">0987654321</td>
                <td className="px-6 py-4">SEO Auto Pipeline</td>
                <td className="px-6 py-4 text-slate-500">2 giờ trước</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">Đã gọi</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
