import React, { useEffect, useRef, useState } from 'react';
import SectionTitle from '../shared/SectionTitle';

const PrinciplesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const principles = [
    {
      id: 1,
      icon: '🔓',
      title: 'Accessible & Affordable',
      description: 'We create an accessible and affordable one-stop platform that removes barriers and gives every learner the freedom to grow and realise their full potential.'
    },
    {
      id: 2,
      icon: '👥',
      title: 'Talent Pipeline',
      description: 'We strengthen the talent pipeline through open knowledge and focused skill development that empowers individuals to advance with clarity and confidence.'
    },
    {
      id: 3,
      icon: '💙',
      title: 'Long-term Impact',
      description: 'We drive long-term impact by preparing professionals who elevate patient care, support healthier communities, and shape a better future for the industry.'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="section principles-section" ref={sectionRef}>
      <div className="container">
        <SectionTitle title="Our Principles" />
        <div className="principles-grid">
          {principles.map((principle, index) => (
            <div
              key={principle.id}
              className={`principle-card ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <div className="principle-icon">{principle.icon}</div>
              <p className="principle-text">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;