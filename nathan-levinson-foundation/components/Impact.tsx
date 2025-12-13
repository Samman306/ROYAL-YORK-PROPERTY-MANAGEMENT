'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Impact.module.css';

const stats = [
  { number: 150, suffix: '+', label: 'Scholarships Awarded' },
  { number: 2, prefix: '$', suffix: 'M+', label: 'Grants Distributed' },
  { number: 75, suffix: '', label: 'Startups Funded' },
  { number: 12, suffix: '', label: 'Communities Served' }
];

function AnimatedNumber({ number, prefix = '', suffix = '' }: { number: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = number / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, number]);

  return (
    <span ref={ref} className={styles.statNumber}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Impact() {
  return (
    <section className={styles.impact} id="impact">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.overline}>Our Impact</span>
          <h2 className={styles.title}>Making a Measurable Difference</h2>
          <div className={styles.goldLine}></div>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statItem}>
              <AnimatedNumber number={stat.number} prefix={stat.prefix} suffix={stat.suffix} />
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.testimonial}>
          <blockquote>
            <p>
              &ldquo;The Young Founders Grant didn&apos;t just give me funding — it gave me a community.
              The mentorship I received transformed my approach to business and helped me scale
              my startup from a side project to a company with 15 employees.&rdquo;
            </p>
            <cite>
              <strong>Sarah Chen</strong>
              <span>2022 Grant Recipient, Founder of EcoPackage Solutions</span>
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
