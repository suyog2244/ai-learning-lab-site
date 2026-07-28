import React, { useState, useEffect } from 'react';
import type { BlogPost } from '../../types/project';
import './BlogSection.css';

interface BlogSectionProps {
  posts: BlogPost[];
}

export const BlogSection: React.FC<BlogSectionProps> = ({ posts }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (activePost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePost]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderFormattedInline = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part.replace(/\*/g, '');
    });
  };

  return (
    <section id="blog" className="blog-root">
      <div className="blog-header">
        <span className="blog-label">Blog & Field Notes</span>
        <h2 className="blog-title">Research Notes & Field Reports</h2>
        <p className="blog-intro">
          Insights, engineering benchmarks, and field reports from deploying AI learning tools across rural India.
        </p>
      </div>

      <div className="blog-grid-layout">
        {posts.map((post) => (
          <article 
            key={post.id} 
            className="blog-card-item"
            onClick={() => setActivePost(post)}
          >
            <div className="blog-card-meta">
              <span className="blog-card-category">{post.category}</span>
              <time className="blog-card-date">{post.date}</time>
            </div>
            <h3 className="blog-card-h3">{post.title}</h3>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <div className="blog-card-footer">
              <span className="blog-read-time">⏱ {post.readTime}</span>
              <button 
                type="button" 
                className="blog-read-link"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePost(post);
                }}
              >
                Read Report →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Blog Report Reader Modal */}
      {activePost && (
        <div 
          className="blog-modal-overlay"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="blog-modal-container" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="blog-modal-header">
              <div className="blog-modal-meta">
                <span className="blog-card-category">{activePost.category}</span>
                <span className="blog-card-date">📅 {activePost.date}</span>
                <span className="blog-read-time">⏱ {activePost.readTime}</span>
              </div>
              <button
                type="button"
                className="blog-modal-close"
                onClick={() => setActivePost(null)}
                aria-label="Close report"
              >
                ✕
              </button>
            </div>

            <div className="blog-modal-content-inner">
              <h2 className="blog-modal-title">{activePost.title}</h2>
              {activePost.author && (
                <p className="blog-modal-author">By <strong>{activePost.author}</strong></p>
              )}

              <div className="blog-modal-body">
                {activePost.content ? (
                  <div className="blog-modal-text">
                    {activePost.content.split('\n\n').map((paragraph, idx) => {
                      if (paragraph.startsWith('## ')) {
                        return <h3 key={idx}>{renderFormattedInline(paragraph.replace('## ', ''))}</h3>;
                      }
                      if (
                        paragraph.startsWith('1. ') || 
                        paragraph.startsWith('- ') || 
                        paragraph.startsWith('* ')
                      ) {
                        const items = paragraph.split('\n');
                        return (
                          <ul key={idx} className="blog-modal-list">
                            {items.map((item, i) => {
                              const cleaned = item.replace(/^[0-9]+\.\s*|^[\-\*]\s*/, '');
                              return <li key={i}>{renderFormattedInline(cleaned)}</li>;
                            })}
                          </ul>
                        );
                      }
                      return <p key={idx}>{renderFormattedInline(paragraph)}</p>;
                    })}
                  </div>
                ) : (
                  <p className="blog-modal-text">{renderFormattedInline(activePost.excerpt)}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
