import { useState, useMemo } from 'react';
import { Term, TermCategory } from '@poker-master/types/types';
import {
  GLOSSARY_TERMS,
  getTermsByCategory,
  searchTerms,
  getRelatedTerms,
} from '@poker-master/data/glossary';
import './Glossary.css';

const Glossary = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TermCategory | 'all'>('all');
  const [selectedTerm, setSelectedTerm] = useState<Term | null>(null);

  // 类别配置
  const categories = [
    { value: 'all', label: '全部', count: GLOSSARY_TERMS.length },
    { value: TermCategory.BASIC, label: '基础术语', count: getTermsByCategory(TermCategory.BASIC).length },
    { value: TermCategory.BETTING, label: '下注术语', count: getTermsByCategory(TermCategory.BETTING).length },
    { value: TermCategory.POSITION, label: '位置术语', count: getTermsByCategory(TermCategory.POSITION).length },
    { value: TermCategory.STRATEGY, label: '策略术语', count: getTermsByCategory(TermCategory.STRATEGY).length },
    { value: TermCategory.PROBABILITY, label: '概率术语', count: getTermsByCategory(TermCategory.PROBABILITY).length },
    { value: TermCategory.ADVANCED, label: '高级术语', count: getTermsByCategory(TermCategory.ADVANCED).length },
  ];

  // 过滤术语
  const filteredTerms = useMemo(() => {
    let terms = GLOSSARY_TERMS;

    // 按类别过滤
    if (selectedCategory !== 'all') {
      terms = getTermsByCategory(selectedCategory as TermCategory);
    }

    // 按关键词搜索
    if (searchKeyword.trim()) {
      terms = searchTerms(searchKeyword);
      // 如果有选中类别，再次过滤
      if (selectedCategory !== 'all') {
        terms = terms.filter((term) => term.category === selectedCategory);
      }
    }

    return terms;
  }, [searchKeyword, selectedCategory]);

  const handleTermClick = (term: Term) => {
    setSelectedTerm(term);
  };

  const handleRelatedTermClick = (termId: string) => {
    const term = GLOSSARY_TERMS.find((t) => t.id === termId);
    if (term) {
      setSelectedTerm(term);
    }
  };

  const closeModal = () => {
    setSelectedTerm(null);
  };

  return (
    <div className="glossary">
      <div className="glossary-header">
        <h1>术语词典</h1>
        <p className="page-description">
          学习德州扑克的专业术语和概念，掌握游戏语言
        </p>
      </div>

      {/* 搜索栏 */}
      <div className="search-bar card">
        <input
          type="text"
          placeholder="搜索术语（支持中英文）..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="search-input"
        />
        {searchKeyword && (
          <button
            className="clear-btn"
            onClick={() => setSearchKeyword('')}
            aria-label="清除搜索"
          >
            ×
          </button>
        )}
      </div>

      {/* 类别筛选 */}
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`category-btn ${selectedCategory === cat.value ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.value as TermCategory | 'all')}
          >
            {cat.label}
            <span className="count">{cat.count}</span>
          </button>
        ))}
      </div>

      {/* 术语列表 */}
      <div className="terms-list">
        {filteredTerms.length === 0 ? (
          <div className="no-results card">
            <p>未找到匹配的术语</p>
            <button onClick={() => { setSearchKeyword(''); setSelectedCategory('all'); }}>
              清除筛选
            </button>
          </div>
        ) : (
          filteredTerms.map((term) => (
            <div
              key={term.id}
              className="term-item card"
              onClick={() => handleTermClick(term)}
            >
              <div className="term-header">
                <div className="term-names">
                  <h3>{term.name}</h3>
                  <span className="term-en">{term.nameEn}</span>
                  {term.abbreviation && (
                    <span className="term-abbr">{term.abbreviation}</span>
                  )}
                </div>
                <span className="term-category">{getCategoryLabel(term.category)}</span>
              </div>
              <p className="term-definition">{term.definition}</p>
              <button className="view-details-btn">查看详情 →</button>
            </div>
          ))
        )}
      </div>

      {/* 术语详情弹窗 */}
      {selectedTerm && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <div className="modal-header">
              <div className="term-title-group">
                <h2>{selectedTerm.name}</h2>
                <span className="term-en-large">{selectedTerm.nameEn}</span>
                {selectedTerm.abbreviation && (
                  <span className="term-abbr-large">{selectedTerm.abbreviation}</span>
                )}
              </div>
              <span className="term-category-badge">
                {getCategoryLabel(selectedTerm.category)}
              </span>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3>定义</h3>
                <p>{selectedTerm.definition}</p>
              </div>

              <div className="modal-section">
                <h3>使用场景</h3>
                <p>{selectedTerm.usage}</p>
              </div>

              {selectedTerm.examples && selectedTerm.examples.length > 0 && (
                <div className="modal-section">
                  <h3>示例</h3>
                  <ul className="examples-list">
                    {selectedTerm.examples.map((example, index) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedTerm.relatedTerms && selectedTerm.relatedTerms.length > 0 && (
                <div className="modal-section">
                  <h3>相关术语</h3>
                  <div className="related-terms">
                    {getRelatedTerms(selectedTerm.id).map((relatedTerm) => (
                      <button
                        key={relatedTerm.id}
                        className="related-term-btn"
                        onClick={() => handleRelatedTermClick(relatedTerm.id)}
                      >
                        {relatedTerm.name}
                        <span className="related-term-en">{relatedTerm.nameEn}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// 获取类别标签
const getCategoryLabel = (category: TermCategory): string => {
  const labels: Record<TermCategory, string> = {
    [TermCategory.BASIC]: '基础',
    [TermCategory.BETTING]: '下注',
    [TermCategory.POSITION]: '位置',
    [TermCategory.STRATEGY]: '策略',
    [TermCategory.PROBABILITY]: '概率',
    [TermCategory.ADVANCED]: '高级',
  };
  return labels[category];
};

export default Glossary;