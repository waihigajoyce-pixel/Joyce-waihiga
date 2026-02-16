import React from 'react';
import { ArrowRight, Clock, Hash } from 'lucide-react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
      onClick={() => onClick(article)}
      className="group relative overflow-hidden rounded-2xl bg-[#1B1B1F] border border-white/10 hover:border-solana-green/50 transition-all duration-300 cursor-pointer flex flex-col h-full hover:shadow-[0_0_20px_rgba(20,241,149,0.2)]"
    >
      <div className={`h-2 w-full bg-gradient-to-r ${article.imageGradient}`} />
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-solana-green border border-white/10">
            {article.category}
          </span>
          <div className="flex items-center text-gray-400 text-xs">
            <Clock size={12} className="mr-1" />
            {article.readTime}
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-solana-green transition-colors">
          {article.title}
        </h3>
        
        <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-3">
          {article.excerpt}
        </p>

        <div className="flex items-center text-sm font-semibold text-white/80 group-hover:text-white mt-auto">
          Read Article <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-solana-purple to-solana-green opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500" />
    </div>
  );
};

export default ArticleCard;