import { Outlet } from 'react-router-dom';
import { LayoutDashboard, PenTool, Image, Users, Settings, Database, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const menuItems = [
    { name: 'Bảng Điều Khiển', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Quản Lý Leads', icon: <Database size={20} />, path: '/admin/leads' },
    { name: 'Quản Lý Nội Dung', icon: <PenTool size={20} />, path: '/admin/content' },
    { name: 'Giao Diện & Banner', icon: <Image size={20} />, path: '/admin/appearance' },
    { name: 'Phân Quyền', icon: <Users size={20} />, path: '/admin/users' },
    { name: 'Cấu Hình Hệ Thống', icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-20">
        <div className="p-6">
          <div className="text-2xl font-bold tracking-tighter">
            <span>Vi</span><span className="text-primary-400">social</span>
            <span className="text-xs ml-2 font-normal text-slate-400">Admin</span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item, idx) => (
            <a key={idx} href={item.path} className="flex items-center px-4 py-3 text-sm font-medium rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center px-4 py-2 w-full text-sm font-medium text-slate-400 hover:text-white transition-colors">
            <LogOut size={20} className="mr-3" />
            Đăng Xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 shrink-0">
          <h2 className="text-lg font-semibold text-slate-800">Hệ Thống Quản Trị Visocial</h2>
          <div className="flex items-center space-x-4">
            <a href="/" target="_blank" className="text-sm text-primary-600 hover:underline">Xem trang chủ</a>
            <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
              AD
            </div>
          </div>
        </header>
        
        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-auto p-8 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
