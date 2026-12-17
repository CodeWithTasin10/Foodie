import React from 'react';
function About() {
  return (
    <section className="about-card">
      <span className="eyebrow">A LITTLE ABOUT THIS PROJECT</span>
      <div className="about-icon">👨‍💻</div>
      <h1>About <span>Me</span></h1>
      <div className="about-details">
        <p><span>Name</span><strong>Mashfek Uddin Tasin</strong></p>
        <p><span>Student ID</span><strong>C253168</strong></p>
        <p><span>Topic</span><strong>Favourite Foods</strong></p>
        <p><span>Course</span><strong>CSE-2340</strong></p>
      </div>
      <p className="about-reason">I chose favourite foods because food brings people together, and I enjoy exploring different dishes and flavours.</p>
    </section>
  );
}

export default About;