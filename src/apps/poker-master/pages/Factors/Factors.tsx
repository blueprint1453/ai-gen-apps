import { useState } from 'react';
import { factors, factorCategories, getFactorsByCategory, getRelatedFactors, Factor } from '@poker-master/data/factors';
import './Factors.css';

const Factors = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFactor, setSelectedFactor] = useState<Factor | null>(null);

  const displayFactors = selectedCategory === 'all' 
    ? factors 
    : getFactorsByCategory(selectedCategory);

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high':
        return 'high';
      case 'medium':
        return 'medium';
      case 'low':
        return 'low';
      default:
        return 'medium';
    }
  };

  const getImportanceText = (importance: string) => {
    switch (importance) {
      case 'high':
        return '高';
      case 'medium':
        return '中';
      case 'low':
        return '低';
      default:
        return '中';
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = factorCategories.find((c) => c.id === categoryId);
    return category ? category.name : categoryId;
  };

  return (
    <div className="factors">
      <div className="factors-header">
        <h1>影响因素分析</h1>
        <p className="page-description">
          了解影响德州扑克决策的关键因素，提升你的游戏水平
        </p>
      </div>

      {/* 类别筛选 */}
      <div className="category-filter card">
        <button
          className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          全部 ({factors.length})
        </button>
        {factorCategories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.icon} {category.name} ({getFactorsByCategory(category.id).length})
          </button>
        ))}
      </div>

      {/* 因素列表 */}
      <div className="factors-grid">
        {displayFactors.map((factor) => (
          <div
            key={factor.id}
            className="factor-card card"
            onClick={() => setSelectedFactor(factor)}
          >
            <div className="factor-header">
              <h3>{factor.name}</h3>
              <span className={`importance-badge ${getImportanceColor(factor.importance)}`}>
                重要性: {getImportanceText(factor.importance)}
              </span>
            </div>
            <div className="factor-category">
              {getCategoryName(factor.category)}
            </div>
            <p className="factor-description">{factor.description}</p>
            <div className="factor-footer">
              <span className="view-detail">查看详情 →</span>
            </div>
          </div>
        ))}
      </div>

      {/* 详情弹窗 */}
      {selectedFactor && (
        <div className="modal-overlay" onClick={() => setSelectedFactor(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedFactor(null)}>
              ×
            </button>
            
            <div className="modal-header">
              <h2>{selectedFactor.name}</h2>
              <div className="modal-meta">
                <span className="modal-category">
                  {getCategoryName(selectedFactor.category)}
                </span>
                <span className={`importance-badge ${getImportanceColor(selectedFactor.importance)}`}>
                  重要性: {getImportanceText(selectedFactor.importance)}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <section className="modal-section">
                <h3>📝 详细说明</h3>
                <p>{selectedFactor.description}</p>
              </section>

              <section className="modal-section">
                <h3>💡 实战案例</h3>
                <ul className="examples-list">
                  {selectedFactor.examples.map((example, index) => (
                    <li key={index}>{example}</li>
                  ))}
                </ul>
              </section>

              <section className="modal-section">
                <h3>🚀 提升方法</h3>
                <ul className="improvements-list">
                  {selectedFactor.improvements.map((improvement, index) => (
                    <li key={index}>{improvement}</li>
                  ))}
                </ul>
              </section>

              {selectedFactor.relatedFactors && selectedFactor.relatedFactors.length > 0 && (
                <section className="modal-section">
                  <h3>🔗 相关因素</h3>
                  <div className="related-factors">
                    {getRelatedFactors(selectedFactor.id).map((relatedFactor) => (
                      <button
                        key={relatedFactor.id}
                        className="related-factor-btn"
                        onClick={() => setSelectedFactor(relatedFactor)}
                      >
                        {relatedFactor.name}
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 使用提示 */}
      <div className="factors-tips card">
        <h3>💡 学习建议</h3>
        <ul>
          <li>按类别系统学习，先掌握位置因素和筹码因素</li>
          <li>重点关注"高"重要性的因素，这些对决策影响最大</li>
          <li>结合实战案例理解每个因素的应用场景</li>
          <li>注意因素之间的相互关系，综合考虑多个因素</li>
          <li>定期复习，将理论知识转化为实战技能</li>
        </ul>
      </div>
    </div>
  );
};

export default Factors;