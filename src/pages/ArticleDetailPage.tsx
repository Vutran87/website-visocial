import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import newsData from '../data/newsData.json';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);

  useEffect(() => {
    // Find the article by slug
    const found = newsData.find((item: any) => item.slug === slug);
    if (found) {
      setArticle(found);
      // Scroll to top when loading new article
      window.scrollTo(0, 0);
    }
  }, [slug]);

  if (!article) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center pt-20">
        <h1 className="text-3xl font-bold text-brand-blue mb-4">Bài viết không tồn tại</h1>
        <Link to="/tin-tuc" className="text-brand-orange hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Quay lại Tin tức
        </Link>
      </div>
    );
  }

  return (
    <article className="w-full bg-zinc-50 min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/tin-tuc" className="inline-flex items-center text-sm font-semibold text-zinc-500 hover:text-brand-blue transition-colors">
            <ArrowLeft className="mr-2 w-4 h-4" /> Trở về danh sách Tin tức
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-blue-100 text-brand-blue text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {article.category}
            </span>
            <span className="flex items-center text-sm font-medium text-zinc-500 gap-1.5">
              <Calendar className="w-4 h-4" /> {article.date}
            </span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-brand-blue leading-tight mb-6"
          >
            {article.title}
          </motion.h1>
          
          {article.desc && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-zinc-600 font-medium leading-relaxed border-l-4 border-brand-orange pl-4"
            >
              {article.desc}
            </motion.p>
          )}
        </header>

        {/* Featured Image (If we want to show it at the top) */}
        {article.img && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-12 rounded-2xl overflow-hidden shadow-xl"
          >
            <img src={article.img} alt={article.title} className="w-full h-auto aspect-video object-cover" />
          </motion.div>
        )}

        {/* Article Content */}
        {/* We use dangerouslySetInnerHTML because the content from Sheet is HTML */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="article-content prose prose-lg max-w-none prose-headings:text-brand-blue prose-a:text-brand-orange hover:prose-a:text-orange-600 prose-img:rounded-xl prose-img:shadow-lg bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-zinc-100"
          dangerouslySetInnerHTML={{ __html: article.content.replace(/<h1[^>]*>.*?<\/h1>/i, '') }}
        />

      </div>
    </article>
  );
}
