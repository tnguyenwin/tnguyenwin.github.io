'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import SectionGeneric, { Row } from '../components/Section';
import Category from '../components/Category';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

export default function Skills() {
    const skillsCategories = [
        {
            category: 'LANGUAGES',
            items: 'HTML--CSS--JS, Node.js, & TS--C#--SQL--Python--Batch, PowerShell, & Bash--WASM--GLSL & C--PHP--Java'
        },
        {
            category: 'WEBSITE BUILDERS',
            items: 'Webflow--Wix--Framer--WordPress--Squarespace--Shopify--Weebly--Google Sites--Canva Sites--Grapes.js',
            subItems: {
                1: 'Classic (editor)--Editor X (editor)--Studio (editor)--Blocks (editor)--Codux (application)',
                3: 'WordPress.org (self-host)--WordPress.com (cloud)--Elementor (plugin)--Gutenberg (plugin)'
            }
        },
        {
            category: 'HOSTING PROVIDERS',
            items: 'Cloudflare Pages--GitHub Pages--SmarterASP.NET--Vercel--HTTPD--Microsoft Azure--Appwrite--Self-Hosting (Node.js, Python, VSC LiveServer extension, etc.)'
        },
        {
            category: 'WEBGL',
            items: 'Three.js--Babylon.js--PlayCanvas--Godot Engine--WebGL--Unity'
        },
        {
            category: 'ASSET CREATION',
            items: 'Blender--Figma--GIMP--Inkscape--Canva--Adobe Illustrator--Adobe Photoshop--Lucidchart--Visual Paradigm Online--UMLetino--Microsoft Paint'
        },
        {
            category: 'IDE',
            items: 'Visual Studio Code--Visual Studio--GitHub Dev--Replit--Android Studio'
        },
        {
            category: 'JS FRAMEWORKS',
            items: 'React--Next.js--React Three Fiber--Create React App--React Native--Expo Go'
        },
        {
            category: 'CSS FRAMEWORKS',
            items: 'Tailwind CSS--Bootstrap--UIKit--Bulma',
            subItems: { 0: 'Node--CDN', 1: 'Node--CDN', 2: 'CDN', 3: 'CDN' }
        },
        {
            category: 'C# FRAMEWORKS',
            items: '.NET',
            subItems: { 0: 'ASP.NET Core--ADO.NET--EF Core--Identity' }
        },
        {
            category: 'DATABASE',
            items: 'MSSQL--SSMS--MySQL--MySQL Workbench'
        },
        {
            category: 'API',
            items: 'GitHub REST API--Google Apps Scripts--Google Maps API--OpenWeatherMap API--Postman--Swagger UI--Fiddler'
        },
        {
            category: 'ANALYTICS',
            items: 'Cloudflare Account & Web Analytics'
        },
        {
            category: 'CYBERSECURITY',
            items: 'Tampermonkey--BurpSuite--OWASP ZAP--Apache JMeter--Cheat Engine'
        },
        {
            category: 'GIT CLIENTS & UI',
            items: 'GitHub Desktop--Git CLI--Visual Studio Code--Visual Studio--GitHub Dev'
        },
        {
            category: 'DEVOPS & CI/CD',
            items: 'GitHub Workflows--GitHub Actions'
        },
        {
            category: 'PACKAGE MANAGERS',
            items: 'Yarn--npm--Bun--pnpm--Pip--NuGet'
        },
        {
            category: 'PROJECT MANAGEMENT',
            items: 'GitHub--Jira'
        },
        {
            category: 'UNIT TESTING',
            items: 'NUnit--xUnit.net'
        },
        {
            category: 'FILE SHARING / DEPLOYMENT',
            items: 'GitHub--Cloudflare Wrangler & CF--FileZilla--FTP & FTPS--Microsoft Web Deploy--SSH--Google Drive--GitLab'
        },
        {
            category: 'DATA VISUALIZATION',
            items: 'Microsoft Excel--Microsoft PowerBI--Google Sheets'
        },
        {
            category: 'PRESENTATION',
            items: 'Microsoft PowerPoint--Google Slides'
        },
        {
            category: 'WORD PROCESSORS',
            items: 'Microsoft Word--Google Docs--LibreOffice Writer'
        },
        {
            category: 'TEXT & MEDIA CONVERTORS',
            items: 'FFmpeg--Pandoc--ImageMagick--Ezgif--PDFsam--Adobe Acrobat'
        },
        {
            category: 'VIDEO CONFERENCING',
            items: 'Microsoft Teams--Google Meet--Zoom--Slack--Discord'
        },
        {
            category: 'SCREEN CAPTURE',
            items: 'OBS Studio--Snipping Tool--PowerPoint--Xbox Gamebar'
        },
        {
            category: 'SOFT SKILLS',
            items: 'Problem Solving--Adaptability--Improvisation--Communication (oral, physical, text, etc.)--Creativity'
        },
        {
            category: 'GENERAL SKILLS',
            items: 'Mathematics--Art--Design',
            subItems: {
                0: 'Calculus 1--Trigonometry',
                1: '2D--3D'
            }
        },
        {
            category: 'OTHER SKILLS',
            items: 'FIS FCM--AJAX--Scaffolding--Markdown--SEO--GEO'
        }
    ];

    return (
        <>
            {/* Navbar */}
            <Navbar />
            {/* Main */}
            <main>
                <SectionGeneric
                    extraClasses='lg:py-16'
                    hasViewportHeight={false}>
                    <Row extraClasses='flex flex-col gap-4 lg:gap-12 items-center size-full'>
                        <div className='m-4 flex items-center gap-4 lg:mt-4 lg:mb-8 lg:text-2xl'>
                            Total Listed Skills:
                            <span className='rounded-lg border border-green-400 bg-green-100 px-1 py-px text-green-600 dark:border-green-600 dark:bg-green-900 dark:text-green-300'>
                                {skillsCategories.reduce(
                                    (sum, obj) =>
                                        sum +
                                        (obj.items
                                            ? obj.items.split('--').length
                                            : 0),
                                    0
                                )}
                            </span>
                        </div>
                        <div className='grid gap-4 lg:grid-cols-3'>
                            {skillsCategories.map((item, i) => (
                                <React.Fragment key={i}>
                                    <Category
                                        category={item.category}
                                        items={item.items}
                                        subItems={item.subItems}
                                    />
                                    <Category />
                                </React.Fragment>
                            ))}
                        </div>
                    </Row>
                </SectionGeneric>
            </main>
            {/* Footer */}
            <Footer />
            {/* Scroll To Top */}
            <ScrollToTop />
        </>
    );
}
