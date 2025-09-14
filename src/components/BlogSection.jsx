import React from "react";
import "./BlogSection.css";

// Import images
import tractorImg from "../assets/tractor.png";
import pumpkinImg from "../assets/pumpkin.png";
import fieldImg from "../assets/field.png";

function BlogSection() {
  const blogs = [
    {
      id: 1,
      image: tractorImg,
      date: "14",
      month: "Apr,23",
      category: "Agrul",
      comments: "2 Comments",
      title: "Announcing if the resolution sentiments Possession ye no mr unaffected remarkably"
    },
    {
      id: 2,
      image: pumpkinImg,
      date: "14",
      month: "Apr,23",
      category: "Agrul",
      comments: "2 Comments",
      title: "The Super Soil Organic Farming Strong plants"
    },
    {
      id: 3,
      image: fieldImg,
      date: "20",
      month: "Nov,22",
      category: "Agrul",
      comments: "2 Comments",
      title: "Overcame breeding or concerns removing past"
    }
  ];

  return (
    <div className="blog-section">
      {blogs.map((blog) => (
        <div className="blog-card" key={blog.id}>
          <div className="blog-image">
            <img src={blog.image} alt="blog" />
            <div className="blog-date">
              <span className="date">{blog.date}</span>
              <span className="month">{blog.month}</span>
            </div>
          </div>
          <div className="blog-info">
            <div className="blog-meta">
              <span className="category">🌱 {blog.category}</span>
              <span className="comments">💬 {blog.comments}</span>
            </div>
            <h3 className="blog-title">{blog.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogSection;
