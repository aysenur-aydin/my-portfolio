import React from 'react';
import { CgWorkAlt } from 'react-icons/cg';
import { LuGraduationCap } from 'react-icons/lu';
import myPortfolio from '@/public/my-portfolio-project.png';
import dashboardPageImg from '@/public/pendc_dashboard.png';
import movieWatchlistImg from '@/public/movie-watchlist.png';
import colorSchemeGeneratorImg from '@/public/color-scheme-generator.png';

export const links = [
  {
    name: 'Home',
    hash: '#home',
  },
  {
    name: 'About',
    hash: '#about',
  },
  {
    name: 'Projects',
    hash: '#projects',
  },
  {
    name: 'Skills',
    hash: '#skills',
  },
  {
    name: 'Experience',
    hash: '#experience',
  },
] as const;

export const experiencesData = [
  {
    title: 'Software Engineer',
    location: 'Bursa, Türkiye',
    companyName: 'Elektroteks Mattress Machinery',
    companyLink: '',
    description: 'Building monitoring and dashboard applications.',
    portfolioLink: '',
    detail: '',
    icon: React.createElement(CgWorkAlt),
    date: '04/2026 - Present',
  },
  {
    title: 'Front-End Developer',
    location: 'Bursa, Türkiye',
    companyName: 'END Çözüm',
    companyLink: 'https://endcozum.com/en/home-en/',
    description: `Developed dynamic, interactive, and user-friendly web interfaces for industrial automation and energy management systems using JavaScript, jQuery, and modern frameworks. Designed SCADA, HMI screens, and MES dashboards for manufacturing environments, focusing on performance, reliability, and real-time monitoring.`,
    portfolioLink: 'https://end-portfolio.framer.website/',
    detail: '',
    icon: React.createElement(CgWorkAlt),
    date: '10/2023 - 03/2025',
  },
  {
    title: 'Design & Project Engineer',
    location: 'Bursa, Türkiye',
    companyName: 'Fabricon',
    companyLink: 'https://fabricon.eu/',
    description:
      'Utilized AutoCAD to design architectural projects, to ensure all relevant regulations and standards are met.',
    portfolioLink: '',
    detail: '',
    icon: React.createElement(CgWorkAlt),
    date: '07/2021 - 04/2022',
  },
  {
    title: '(MSc) Energy Systems Engineering',
    location: 'Bursa, Türkiye',
    companyName: 'Bursa Technical University',
    companyLink: 'https://www.btu.edu.tr/en',
    description: 'Master of Science with thesis. Coursework includes Artificial Neural Networks & Deep Learning, Energy Storage Technologies and Electric Vehicle Technologies.',
    portfolioLink: '',
    detail: '',
    icon: React.createElement(LuGraduationCap),
    date: '2026 - Present',
  },
  {
    title: 'Mechanical Engineering',
    location: 'Opole, Poland',
    companyName: 'Opole University of Technology',
    companyLink: 'https://po.edu.pl/?lang=en',
    description: 'Erasmus+ Student Exchange Program',
    portfolioLink: '',
    detail: '',
    icon: React.createElement(LuGraduationCap),
    date: '2018 - 2019',
  },
  {
    title: '(BSc) Energy Systems Engineering',
    location: 'Yalova, Türkiye',
    companyName: 'Yalova University',
    companyLink: 'https://www.yalova.edu.tr/en',
    description: 'English Language Preparatory Program (1 year)',
    portfolioLink: '',
    detail: 'GPA : 3,09/4 (Honours Degree)',
    icon: React.createElement(LuGraduationCap),
    date: '2015 - 2021',
  },
] as const;

export const projectsData = [
  {
    title: 'My Portfolio',
    description: 'I build my portfolio website.',
    tags: [
      'Next.js',
      'TypeScript',
      'React',
      'TailwindCss',
      'react-dom',
      'react-icons',
      'clsx',
      'framer-motion',
      'context API',
    ],
    imageUrl: myPortfolio,
    projectUrl: 'https://aysenuraydin.netlify.app/',
  },
  {
    title: 'PenDC Task',
    description:
      'I completed a task for PenDC that required me to code a login and dashboard page adhering to Figma design.',
    tags: ['React', 'react-dom', 'react-router-dom', 'react-icons', 'Bootstrap'],
    imageUrl: dashboardPageImg,
    projectUrl: 'https://github.com/aysenur-aydin/pendc-task',
  },
  {
    title: 'Movie Watchlist',
    description:
      'I developed a web page that enables users to search for movies and TV series by name and add them to a watchlist. This project is a part of the Scrimba Front-End Developer course.',
    tags: ['API', 'JavaScript', 'HTML', 'CSS'],
    imageUrl: movieWatchlistImg,
    projectUrl: 'https://aysenur-aydin.github.io/Movie-Watchlist/',
  },
  {
    title: 'Color Scheme Generator',
    description:
      'This page allows users to create color schemes by selecting a starting color, and generates complementary, analogous, triadic, and other schemes.',
    tags: ['API', 'JavaScript', 'HTML', 'CSS'],
    imageUrl: colorSchemeGeneratorImg,
    projectUrl: 'https://aysenur-aydin.github.io/Color-Scheme-Generator/',
  },
] as const;

export const skillsData = [
  'HTML',
  'CSS',
  'JavaScript',
  'jQuery',
  'TypeScript',
  'React',
  'Next.js',
  'React Native',
  'Tailwind',
  'Bootstrap',
  'ApexCharts',
  'JointJs',
  'Git',
  'GitHub',
  'Figma',
  'UI/UX',
  'Zod',
  'i18n',
  'Web3',
  'Deep Learning',
] as const;
