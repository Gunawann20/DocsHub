'use client';

import { Box } from '@mui/material';
import TopNavBar from '@/components/TopNavBar';
import HeroSection from '@/components/HeroSection';
import DocumentationGrid from '@/components/DocumentationGrid';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <TopNavBar />
      <Box component="main" sx={{ pt: 8, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <HeroSection />
        <Box sx={{ flexGrow: 1 }}>
          <DocumentationGrid />
        </Box>
        <CallToAction />
      </Box>
      <Footer />
    </>
  );
}
