import { Metadata } from 'next';
import Programs from '@/components/Programs';
import CTA from '@/components/CTA';

export const metadata: Metadata = {
  title: 'Foundation Programs | Nathan Levinson Foundation | Grants & Scholarships',
  description: 'Explore the Nathan Levinson Foundation programs: Young Founders Grant ($10K-$25K for entrepreneurs 16-25), Future Leaders Scholarship, Community Impact Fund, and Mentorship Network.',
  keywords: 'Nathan Levinson Foundation programs, young founders grant, entrepreneur grants Canada, youth scholarships, community grants, mentorship program, startup funding Toronto',
  openGraph: {
    title: 'Foundation Programs | Nathan Levinson Foundation',
    description: 'Grants up to $25,000 for young entrepreneurs, university scholarships, community funding, and mentorship opportunities.',
    type: 'website',
  },
  alternates: {
    canonical: '/programs',
  },
};

export default function ProgramsPage() {
  return (
    <main>
      <Programs />
      <CTA />
    </main>
  );
}
