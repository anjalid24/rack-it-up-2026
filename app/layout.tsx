import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Paper Predictor | Evidence-first exam prep',
  description: 'Turn your syllabus and past papers into practice questions and a revision shortlist.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="min-h-screen bg-[#f5f3ea] text-[#172b22] antialiased">{children}</body></html>;
}
