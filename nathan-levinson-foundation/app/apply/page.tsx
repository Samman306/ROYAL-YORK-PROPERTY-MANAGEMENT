import { Metadata } from 'next';
import CTA from '@/components/CTA';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Apply for Funding | Royal York Property Management Foundation | Grants & Scholarships',
  description: 'Apply for grants and scholarships from the Royal York Property Management Foundation. Young Founders Grant ($10K-$25K), Future Leaders Scholarship, Community Impact Fund applications open now.',
  keywords: 'apply for grant, Royal York Property Management Foundation application, young entrepreneur grant application, scholarship application Canada, startup funding application',
  openGraph: {
    title: 'Apply for Funding | Royal York Property Management Foundation',
    description: 'Apply for grants up to $25,000, scholarships, and community funding from the Royal York Property Management Foundation.',
    type: 'website',
  },
  alternates: {
    canonical: '/apply',
  },
};

export default function ApplyPage() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.overline}>Apply Now</span>
          <h1>Start Your Application</h1>
          <p>
            Ready to take the next step? Apply for funding, scholarships,
            or mentorship opportunities through the Royal York Property Management Foundation.
          </p>
        </div>
      </section>

      <section className={styles.programsSection}>
        <div className={styles.container}>
          <h2>Choose Your Program</h2>
          <div className={styles.goldLine}></div>

          <div className={styles.programsGrid}>
            <div className={styles.programCard}>
              <span className={styles.programIcon}>🚀</span>
              <h3>Young Founders Grant</h3>
              <p className={styles.programAmount}>$10,000 - $25,000</p>
              <p>Seed funding for entrepreneurs aged 16-25 with innovative business ideas. Includes 12-month mentorship.</p>
              <ul className={styles.eligibility}>
                <li>Ages 16-25</li>
                <li>Original business concept</li>
                <li>Canadian resident or citizen</li>
              </ul>
              <a href="mailto:grants@nathanlevinsonfoundation.com?subject=Young Founders Grant Application" className={styles.applyBtn}>
                Apply Now
              </a>
            </div>

            <div className={styles.programCard}>
              <span className={styles.programIcon}>📚</span>
              <h3>Future Leaders Scholarship</h3>
              <p className={styles.programAmount}>$5,000 - $15,000/year</p>
              <p>University scholarships for exceptional students pursuing business, technology, or entrepreneurship.</p>
              <ul className={styles.eligibility}>
                <li>High school senior or university student</li>
                <li>Minimum 3.5 GPA</li>
                <li>Demonstrated leadership</li>
              </ul>
              <a href="mailto:scholarships@nathanlevinsonfoundation.com?subject=Future Leaders Scholarship Application" className={styles.applyBtn}>
                Apply Now
              </a>
            </div>

            <div className={styles.programCard}>
              <span className={styles.programIcon}>🏘️</span>
              <h3>Community Impact Fund</h3>
              <p className={styles.programAmount}>Up to $50,000</p>
              <p>Grants for nonprofits and community organizations working on housing, business, or infrastructure projects.</p>
              <ul className={styles.eligibility}>
                <li>Registered nonprofit</li>
                <li>Clear community benefit</li>
                <li>Sustainable project plan</li>
              </ul>
              <a href="mailto:community@nathanlevinsonfoundation.com?subject=Community Impact Fund Application" className={styles.applyBtn}>
                Apply Now
              </a>
            </div>

            <div className={styles.programCard}>
              <span className={styles.programIcon}>🤝</span>
              <h3>Mentorship Network</h3>
              <p className={styles.programAmount}>Free</p>
              <p>Connect with experienced entrepreneurs, executives, and industry experts for guidance and career development.</p>
              <ul className={styles.eligibility}>
                <li>Ages 18-30</li>
                <li>Demonstrated ambition</li>
                <li>Interview required</li>
              </ul>
              <a href="mailto:mentorship@nathanlevinsonfoundation.com?subject=Mentorship Network Application" className={styles.applyBtn}>
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.container}>
          <h2>Application Process</h2>
          <div className={styles.goldLine}></div>

          <div className={styles.processSteps}>
            <div className={styles.step}>
              <span className={styles.stepNumber}>1</span>
              <h3>Submit Application</h3>
              <p>Complete the online application form with your personal information, project details, and supporting documents.</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <h3>Initial Review</h3>
              <p>Our team reviews all applications to ensure eligibility requirements are met. This typically takes 2-3 weeks.</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <h3>Interview</h3>
              <p>Shortlisted candidates are invited for a virtual interview with our selection committee.</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>4</span>
              <h3>Decision</h3>
              <p>Final decisions are communicated within 4-6 weeks of the interview. Successful applicants begin onboarding.</p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
