import { styleTemplates } from '../../globals';
import Navbar from '../../components/Navbar';
import { notFound } from 'next/navigation';
import PortfolioParent from '../../components/PortfolioParent';
import Footer from '../../components/Footer';
import ScrollToTop from '../../components/ScrollToTop';

const PortfolioLink = ({ isPrimary, href }) => {
    return (
        <a
            className={
                isPrimary
                    ? styleTemplates.buttonPrimary
                    : styleTemplates.buttonSecondary
            }
            href={href}>
            {isPrimary ? (
                <svg
                    className='size-[10px] lg:size-[20px]'
                    height='20px'
                    width='20px'
                    stroke='currentColor'
                    fill='currentColor'
                    strokeWidth='0'
                    viewBox='0 0 512 512'
                    xmlns='http://w3.org/2000/svg'>
                    <path d='M371.7 238l-176-107c-15.8-8.8-35.7 2.5-35.7 21v208c0 18.4 19.8 29.8 35.7 21l176-101c16.4-9.1 16.4-32.8 0-42zM504 256C504 119 393 8 256 8S8 119 8 256s111 248 248 248 248-111 248-248zm-448 0c0-110.5 89.5-200 200-200s200 89.5 200 200-89.5 200-200 200S56 366.5 56 256z'></path>
                </svg>
            ) : (
                <svg
                    className='size-[10px] lg:size-[20px]'
                    width='20px'
                    height='20px'
                    stroke='currentColor'
                    fill='currentColor'
                    strokeWidth='0'
                    viewBox='0 0 640 512'
                    xmlns='http://w3.org/2000/svg'>
                    <path d='M278.9 511.5l-61-17.7c-6.4-1.8-10-8.5-8.2-14.9L346.2 8.7c1.8-6.4 8.5-10 14.9-8.2l61 17.7c6.4 1.8 10 8.5 8.2 14.9L293.8 503.3c-1.9 6.4-8.5 10.1-14.9 8.2zm-114-112.2l43.5-46.4c4.6-4.9 4.3-12.7-.8-17.2L117 256l90.6-79.7c5.1-4.5 5.5-12.3.8-17.2l-43.5-46.4c-4.5-4.8-12.1-5.1-17-.5L3.8 247.2c-5.1 4.7-5.1 12.8 0 17.5l144.1 135.1c4.9 4.6 12.5 4.4 17-.5zm327.2.6l144.1-135.1c5.1-4.7 5.1-12.8 0-17.5L492.1 112.1c-4.8-4.5-12.4-4.3-17 .5L431.6 159c-4.6 4.9-4.3 12.7.8 17.2L523 256l-90.6 79.7c-5.1 4.5-5.5 12.3-.8 17.2l43.5 46.4c4.5 4.9 12.1 5.1 17 .6z'></path>
                </svg>
            )}
            {isPrimary ? 'Online Demo' : 'Source Code'}
        </a>
    );
};

const tabsData = [
    {
        category: 'Business',
        projectsParent: [
            // Pawesome Bingo
            {
                projectName: 'Pawesome Bingo',
                projectsChildren: [
                    {
                        title: 'PROJECT MGMT 1 & 2',
                        image: '/pages/portfolio/pb.jpg',
                        imageIsBright: true,
                        body: 'Website for two-term, non-profit fundraising event using Webflow & Cloudflare Pages.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href='https://pawesomebingo.pages.dev'
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/pawesomebingo/pawesomebingo.github.io'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // Oregon Pacific Bank
            {
                projectName: 'Oregon Pacific Bank',
                projectsChildren: [
                    {
                        title: 'CO-OP',
                        image: '/pages/portfolio/opb.jpg',
                        imageIsBright: true,
                        body: 'Web form for Merchant Services using FIS CollabHub SiteDrops and CSS.'
                    }
                ]
            },
            // Advanced Excel
            {
                projectName: 'TOP 10 F500 COMPANIES ',
                projectsChildren: [
                    {
                        title: 'Advanced Excel',
                        image: '/pages/portfolio/excel_f500.jpg',
                        body: 'Presentation slide of top ten Fortune 500 companies from 2017 using Google Sheets & Slides.'
                    }
                ]
            },
            // My Portfolio
            {
                projectName: 'My Portfolio',
                projectsChildren: [
                    {
                        title: 'Personal Portfolio',
                        image: '/global/website.png',
                        body: 'Portfolio website using Next.js & Cloudflare Pages.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={'https://tnguyenwin.pages.dev'}
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/tnguyenwin.github.io'
                                    }
                                />
                            </>
                        )
                    }
                ]
            }
        ]
    },
    {
        category: 'Technology',
        projectsParent: [
            // Waka Daiko
            {
                projectName: 'Waka Daiko',
                projectsChildren: [
                    {
                        title: 'CAPSTONE',
                        image: '/pages/portfolio/capstone.jpg',
                        body: 'Two-term, 12-13 pages team website demo using ASP.NET, Tailwind CSS, & SmarterASP.net.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://projectdesign-001-site6.itempurl.com'
                                    }
                                />
                                <PortfolioLink
                                    isPrimary={false}
                                    href={
                                        'https://github.com/wakadaiko/WakaDaikoApp'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // OCDLA
            {
                projectName: 'OCDLA',
                projectsChildren: [
                    {
                        title: 'CO-OP',
                        image: '/pages/portfolio/ocdla.png',
                        imageIsBright: true,
                        body: 'Reader for Oregon Revised Statutes website using JSX, Tailwind CSS, & GitHub Pages.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={'https://ocdla-hosting.github.io/toc'}
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/ocdla-hosting/ocdla-hosting.github.io'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // GH Replicate
            {
                projectName: 'GH Replicate',
                projectsChildren: [
                    {
                        title: 'INTERMEDIATE MOBILE (JS)',
                        image: '/pages/portfolio/ghr_2.jpg',
                        body: 'Term website demo using React Native, Nativewind, GitHub REST API, & GitHub Pages.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://tnguyenwin.github.io/cs235m-term-project'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/cs235m-term-project'
                                    }
                                />
                            </>
                        )
                    },
                    {
                        title: 'INTERMEDIATE WEB (JS)',
                        image: '/pages/portfolio/ghr_1.jpg',
                        body: 'Term website demo using Plain JavaScript, Bootstrap, & GitHub REST API.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://citstudent.lanecc.edu/~nguyent409/CS233JS/final/term-project'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/cs233js-term-project'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // Blog Posts
            {
                projectName: 'Blog Posts',
                projectsChildren: [
                    {
                        title: 'REACT',
                        image: '/pages/portfolio/blog_posts.jpg',
                        body: 'Term / labs website demo using React, JSON Server, Bootstrap, GitHub Pages, & Vercel.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://tnguyenwin.github.io/cs295r-07-blog-v3'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/cs295r-07-blog-v3'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // Video Game Trading
            {
                projectName: 'Video Game Trading',
                projectsChildren: [
                    {
                        title: 'ASP.NET (V2)',
                        image: '/pages/portfolio/term_2.jpg',
                        body: 'Term website demo using ASP.NET, Tailwind CSS, & SmarterASP.net.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://projectdesign-001-site4.itempurl.com'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/TrungNguyen_CS296N_TermProject'
                                    }
                                />
                            </>
                        )
                    },
                    {
                        title: 'ASP.NET (V1)',
                        image: '/pages/portfolio/term_1.jpg',
                        body: 'Term website demo ASP.NET, Bootstrap, & SmarterASP.net (previously Microsoft Azure).',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://projectdesign-001-site2.itempurl.com'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/TrungNguyen_CS295N_TermProject'
                                    }
                                />
                            </>
                        )
                    }
                ]
            },
            // Popular Game Engines
            {
                projectName: 'Popular Game Engines',
                projectsChildren: [
                    {
                        title: 'ASP.NET (V2)',
                        image: '/pages/portfolio/labs_2.jpg',
                        body: 'Labs website demo using ASP.NET, Tailwind CSS, & SmarterASP.net.',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://projectdesign-001-site3.itempurl.com'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/TrungNguyen_CS296N_Labs'
                                    }
                                />
                            </>
                        )
                    },
                    {
                        title: 'ASP.NET (V1)',
                        image: '/pages/portfolio/labs_1.jpg',
                        body: 'Labs website demo using ASP.NET, Bootstrap, & SmarterASP.net (previously Microsoft Azure).',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://projectdesign-001-site1.itempurl.com'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/TrungNguyen_CS295N_Labs'
                                    }
                                />
                            </>
                        )
                    }
                ]
            }
        ]
    },
    {
        category: 'Game Dev',
        projectsParent: [
            // Unknown FPS
            {
                projectName: 'Unknown FPS',
                projectsChildren: [
                    {
                        title: 'Godot WebGL Demo',
                        image: '/pages/portfolio/ufps.jpg',
                        body: 'Controls are WASD (walk), Left Shift (sprint), Spacebar (jump), Mouse Movement (look).',
                        buttons: (
                            <>
                                <PortfolioLink
                                    isPrimary={true}
                                    href={
                                        'https://tnguyenwin-testing.pages.dev'
                                    }
                                />
                                <PortfolioLink
                                    href={
                                        'https://github.com/tnguyenwin/godot-webgl-demo'
                                    }
                                />
                            </>
                        )
                    }
                ]
            }
        ]
    }
];

export default async function Portfolio({ params }) {
    const { slug } = await params;
    const item = !slug?.length
        ? { category: 'Business', item: 0 }
        : slug.length === 1
          ? tabsData.reduce((acc, tab) => {
                tab.projectsParent.forEach((project, index) => {
                    acc[
                        project.projectName
                            .trim()
                            .toLowerCase()
                            .replaceAll(' ', '-')
                    ] = {
                        category: tab.category,
                        item: index
                    };
                });

                return acc;
            }, {})[slug[0]]
          : null;

    return item ? (
        <>
            <Navbar />
            <PortfolioParent
                initialSelectedTabCategory={item.category}
                initiallySelectedTabItem={item.item}
                tabsData={tabsData}
            />
            <Footer />
            <ScrollToTop />
        </>
    ) : (
        notFound()
    );
}

export function generateStaticParams() {
    return [
        { slug: [] },
        ...tabsData
            .flatMap(tab => tab.projectsParent)
            .map(project => ({
                slug: [
                    project.projectName
                        .trim()
                        .toLowerCase()
                        .replaceAll(' ', '-')
                ]
            }))
    ];
}
