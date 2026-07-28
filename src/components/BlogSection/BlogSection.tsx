import React from 'react';
import type { BlogPost } from '../../types/project';
import './BlogSection.css';

interface BlogSectionProps {
  posts: BlogPost[];
}

export const BlogSection: React.FC<BlogSectionProps> = ({ posts }) => {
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
          <article key={post.id} className="blog-card-item">
            <div className="blog-card-meta">
              <span className="blog-card-category">{post.category}</span>
              <time className="blog-card-date">{post.date}</time>
            </div>
            <h3 className="blog-card-h3">{post.title}</h3>
            <p className="blog-card-excerpt">{post.excerpt}</p>
            <div className="blog-card-footer">
              <span className="blog-read-time">⏱ {post.readTime}</span>
              <button type="button" className="blog-read-link">
                Read Report →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
