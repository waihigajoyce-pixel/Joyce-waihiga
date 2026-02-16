import React, { useState } from 'react';
import { Layout, Zap, BookOpen, Layers, Github } from 'lucide-react';
import ArticleCard from './components/ArticleCard';
import ArticleView from './components/ArticleView';
import ChatWidget from './components/ChatWidget';
import { INITIAL_ARTICLES } from './constants';
import { Article, AppView } from './types';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    setCurrentView(AppView.ARTICLE);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedArticle(null);
    setCurrentView(AppView.HOME);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-solana-green selection:text-black">
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-solana-purple/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-solana-green/10 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={handleBack}>
              <Zap className="h-6 w-6 text-solana-green mr-2" />
              <span className="font-bold text-xl tracking-tight text-white">Solana<span className="text-solana-purple">Nexus</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Fundamentals</a>
              <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Ecosystem</a>
              <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Developers</a>
              <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-all">
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-20">
        {currentView === AppView.HOME ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Hero Section */}
            <div className="text-center py-20 lg:py-32 relative">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                <span className="block text-white mb-2">Build for speed.</span>
                <span className="gradient-text">Scale for the world.</span>
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                Explore the fundamental technologies that make Solana the most performant blockchain in the world.
              </p>
              
              <div className="mt-10 flex justify-center gap-4">
                <button className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                  Start Learning
                </button>
                <button className="px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-colors backdrop-blur-sm">
                  Read Documentation
                </button>
              </div>

              {/* Stats Strip */}
              <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/5 py-8 bg-black/20">
                <div>
                  <div className="text-3xl font-mono font-bold text-solana-green">65k+</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">TPS Capacity</div>
                </div>
                <div>
                  <div className="text-3xl font-mono font-bold text-solana-purple">400ms</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">Block Time</div>
                </div>
                <div>
                  <div className="text-3xl font-mono font-bold text-blue-400">$0.00025</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">Avg. Cost per Tx</div>
                </div>
                <div>
                  <div className="text-3xl font-mono font-bold text-white">2,500+</div>
                  <div className="text-xs uppercase tracking-wider text-gray-500 mt-1">Validator Nodes</div>
                </div>
              </div>
            </div>

            {/* Grid Section */}
            <div className="py-12">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold text-white flex items-center">
                  <Layers className="mr-3 text-solana-purple" />
                  Core Concepts
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {INITIAL_ARTICLES.map((article) => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    onClick={handleArticleClick} 
                  />
                ))}
              </div>
            </div>

            {/* Footer */}
            <footer className="mt-20 border-t border-white/10 pt-10 pb-10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
              <p>© 2024 Solana Nexus. Not affiliated with Solana Foundation.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors"><Github size={18}/></a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Discord</a>
              </div>
            </footer>
          </div>
        ) : (
          selectedArticle && (
            <ArticleView 
              article={selectedArticle} 
              onBack={handleBack} 
            />
          )
        )}
      </main>
      
      <ChatWidget />
    </div>
  );
};

export default App;