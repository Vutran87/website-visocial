import { ArrowRight, Search, Tag, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import newsData from '../data/newsData.json';

export default function NewsPage() {
  const categories = ['Tất cả', 'Digital Marketing', 'Kiến thức SEO', 'Quảng cáo', 'Case Study', 'Tin Tức'];
  
  return (
    <div className="w-full bg-zinc-50 min-h-screen pt-20">
      {/* Page Header */}
      <section className="bg-white border-b border-zinc-200 py-16">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-brand-blue mb-6 uppercase tracking-wide"
          >
            TIN TỨC & KIẾN THỨC
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto text-lg text-zinc-600"
          >
            Cập nhật liên tục những xu hướng Digital Marketing, kiến thức chuyên sâu và câu chuyện thành công từ Visocial.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar / Filters */}
            <div className="w-full lg:w-1/4">
              <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm sticky top-32">
                <div className="relative mb-8">
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm bài viết..." 
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/50"
                  />
                  <Search className="absolute left-3 top-3.5 w-4 h-4 text-zinc-400" />
                </div>
                
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-brand-orange" /> Danh mục
                </h3>
                <ul className="space-y-3">
                  {categories.map((cat, idx) => (
                    <li key={idx}>
                      <button className={`w-full text-left text-sm font-medium transition-colors ${idx === 0 ? 'text-brand-blue font-bold' : 'text-zinc-600 hover:text-brand-orange'}`}>
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* News Grid */}
            <div className="w-full lg:w-3/4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {newsData.map((news: any, idx: number) => (
                  <motion.article 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-xl"
                  >
                    <Link to={`/tin-tuc/${news.slug}`} className="relative block aspect-video overflow-hidden bg-slate-100">
                      <img src={news.img} alt={news.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-blue shadow-sm">
                        {news.category}
                      </div>
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="flex items-center text-xs font-semibold text-zinc-400 mb-3 gap-1">
                        <Calendar className="w-3 h-3" /> {news.date}
                      </span>
                      <Link to={`/tin-tuc/${news.slug}`}>
                        <h3 className="mb-3 text-xl font-bold leading-snug text-brand-blue transition group-hover:text-brand-orange line-clamp-2">{news.title}</h3>
                      </Link>
                      <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-600 line-clamp-3">{news.desc}</p>
                      <Link to={`/tin-tuc/${news.slug}`} className="inline-flex items-center text-sm font-semibold text-brand-blue hover:text-brand-orange transition-colors">
                        Đọc tiếp <ArrowRight className="ml-1 w-4 h-4" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
              
              {/* Pagination */}
              {newsData.length > 0 && (
                <div className="mt-12 flex justify-center gap-2">
                  <button className="w-10 h-10 rounded-lg flex items-center justify-center font-bold bg-brand-blue text-white shadow-md">1</button>
                  <button className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-zinc-600 hover:bg-zinc-100 transition-colors">2</button>
                  <button className="px-4 h-10 rounded-lg flex items-center justify-center font-bold text-zinc-600 hover:bg-zinc-100 transition-colors">Tiếp <ArrowRight className="ml-1 w-4 h-4" /></button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
