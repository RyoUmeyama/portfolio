export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Ryo Umeyama
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 mb-4">
            Web Application Engineer
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            PHP・TypeScriptを中心としたバックエンド開発が得意です。
            <br />
            大規模ECサイトの運用経験を活かし、パフォーマンスとユーザビリティを両立したシステム開発を行います。
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <a
              href="https://github.com/RyoUmeyama"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Experience Summary */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">
            Experience
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">13+</div>
              <div className="text-slate-600 dark:text-slate-300">Years of Experience</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-2">2012年〜現在</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">100億円+</div>
              <div className="text-slate-600 dark:text-slate-300">EC Site Revenue</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-2">年商規模のサイト運用</div>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">5+</div>
              <div className="text-slate-600 dark:text-slate-300">Years with AWS</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-2">実務経験</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-6 py-16 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">
            Tech Stack
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Backend */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-blue-500 pb-2">
                Backend
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                    PHP
                  </span>
                  <span className="text-xs text-slate-500">10+ years</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                    TypeScript
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                    Python
                  </span>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-3">
                  Laravel, CakePHP, Zend Framework
                </div>
              </div>
            </div>

            {/* Frontend */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-purple-500 pb-2">
                Frontend
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                    Next.js
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                    Vue.js
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium">
                    TypeScript
                  </span>
                </div>
              </div>
            </div>

            {/* Database */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-green-500 pb-2">
                Database
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                    MySQL
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                    PostgreSQL
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                    Redis
                  </span>
                </div>
              </div>
            </div>

            {/* Infrastructure */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-orange-500 pb-2">
                Infrastructure
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-sm font-medium">
                    AWS
                  </span>
                  <span className="text-xs text-slate-500">5+ years</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-sm font-medium">
                    Docker
                  </span>
                </div>
              </div>
            </div>

            {/* Tools */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-pink-500 pb-2">
                Tools
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 rounded-full text-sm font-medium">
                    Git
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 rounded-full text-sm font-medium">
                    GitHub
                  </span>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-3">
                  Backlog, Notion, OpenAPI
                </div>
              </div>
            </div>

            {/* AI Tools */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b-2 border-indigo-500 pb-2">
                AI Development
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-medium">
                    Claude Code
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-medium">
                    Cursor
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">
            Projects & Achievements
          </h2>
          <div className="space-y-6">
            {/* EC Site */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                大規模ECサイトの運用・開発
              </h3>
              <div className="space-y-2 text-slate-600 dark:text-slate-300">
                <p>• 年商100億円超のECサイトにおいて、要件定義から保守運用まで一貫して担当</p>
                <p>• ECサイトのフルリニューアルプロジェクトにてバックエンドAPI開発を主導</p>
                <p>• 高トラフィック環境下でのパフォーマンス最適化を実施し、レスポンス速度の改善を実現</p>
                <p>• ユーザビリティとシステムパフォーマンスのバランスを考慮した技術選定・設計を推進</p>
              </div>
            </div>

            {/* Project Management */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                システム開発プロジェクトマネジメント
              </h3>
              <div className="space-y-2 text-slate-600 dark:text-slate-300">
                <p>• 正社員・フリーランス含む3〜5名のチームマネジメント</p>
                <p>• 商品管理システム領域のプロダクトマネージャーとして、ビジネス要件とシステム要件の橋渡し役を担当</p>
                <p>• 要件定義・設計フェーズにおいて、開発チームとビジネスサイドの調整を主導</p>
              </div>
            </div>

            {/* API Development */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-3">
                API開発の実績
              </h3>
              <div className="space-y-2 text-slate-600 dark:text-slate-300">
                <p>• 大手自動車会社向けシステムのAPI設計・開発</p>
                <p>• ECサイトにおけるマイクロサービス化を見据えたRESTful API設計・実装</p>
                <p>• OpenAPIを活用したAPI仕様の標準化と開発効率の向上</p>
              </div>
            </div>

            {/* WordPress Theme Development */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  WordPressカスタムテーマ開発
                </h3>
                <a
                  href="https://github.com/RyoUmeyama/restaurant-bella-theme"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
                >
                  GitHub
                </a>
              </div>
              <div className="space-y-2 text-slate-600 dark:text-slate-300 mb-4">
                <p>• イタリアンレストラン向けのフルカスタムWordPressテーマを開発</p>
                <p>• カスタム投稿タイプ（メニュー）と価格フィールドの実装</p>
                <p>• レスポンシブデザイン、パフォーマンス最適化、SEO対策を実施</p>
                <p>• PHP、WordPress API、Vanilla CSSを使用したモダンなUI/UX</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                  PHP
                </span>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                  WordPress
                </span>
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm">
                  Custom Post Types
                </span>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                  Responsive Design
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Ryo Umeyama. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
