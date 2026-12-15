'use client';

import { styleDefaults, styleTemplates } from '../globals';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import SectionGeneric, { Row } from '../components/Section';
import Image from 'next/image';

export default function PortfolioParent({
    tabsData,
    initialSelectedTabCategory,
    initiallySelectedTabItem
}) {
    const router = useRouter();
    const PortfolioTab = ({
        id,
        isCategory,
        title,
        href,
        selectedTabCategory,
        selectedTabItem
    }) => {
        const categoryProjects = tabsData.find(
            tab => tab.category === title
        )?.projectsParent;
        const handleTab = () =>
            isCategory && categoryProjects?.length
                ? (setSelectedTabCategory(title),
                  setSelectedTabItem(0),
                  router.push(
                      `/portfolio/${categoryProjects[0].projectName
                          .trim()
                          .toLowerCase()
                          .replaceAll(' ', '-')}`
                  ))
                : null;

        return (
            <li>
                {isCategory ? (
                    <button
                        className={`flex !w-full gap-2 whitespace-nowrap ${
                            title === selectedTabCategory
                                ? styleTemplates.buttonPrimary
                                : styleTemplates.buttonSecondary
                        } cursor-pointer`}
                        onClick={handleTab}>
                        {title}
                    </button>
                ) : (
                    <Link
                        href={href}
                        className={`flex !w-full gap-2 whitespace-nowrap ${
                            id === selectedTabItem
                                ? styleTemplates.buttonPrimary
                                : styleTemplates.buttonSecondary
                        }`}>
                        {title}
                    </Link>
                )}
            </li>
        );
    };
    const [selectedTabCategory, setSelectedTabCategory] = useState(
        initialSelectedTabCategory
    );
    const [selectedTabItem, setSelectedTabItem] = useState(
        initiallySelectedTabItem
    );
    const projectsChildren = tabsData.find(
        tab => tab.category === selectedTabCategory
    )?.projectsParent[selectedTabItem].projectsChildren;

    return (
        <main>
            <SectionGeneric
                extraClasses='flex-col !gap-8 !justify-start !items-center lg:!items-start lg:!justify-start'
                hasViewportHeight={false}>
                <Row
                    extraClasses={`${styleDefaults.backgroundColor} gap-4 flex-col lg:flex-row size-full flex`}>
                    {/* Tabs - Categories */}
                    <ul
                        className={`${styleDefaults.backgroundColor} p-4 shadow-md not-last:gap-2 lg:not-last:gap-4 dark:shadow-lg ${styleDefaults.shadowColor} flex flex-col flex-wrap rounded-[0.5rem] border lg:w-max ${styleDefaults.borderColor}`}>
                        {tabsData.map((t, i) => (
                            <PortfolioTab
                                key={i}
                                id={i}
                                isCategory
                                title={t.category}
                                selectedTabCategory={selectedTabCategory}
                                setSelectedTabCategory={setSelectedTabCategory}
                                selectedTabItem={selectedTabItem}
                                setSelectedTabItem={setSelectedTabItem}
                            />
                        ))}
                        <li
                            className={`hidden lg:-mx-4 lg:block lg:border-t ${styleDefaults.borderColor}`}></li>
                    </ul>
                    <div className='flex flex-col gap-4'>
                        {/* Tabs - Projects */}
                        <ul
                            className={`${styleDefaults.backgroundColor} shadow-md not-last:gap-2 lg:not-last:gap-4 dark:shadow-lg ${styleDefaults.shadowColor} ${styleDefaults.borderColor} grid size-full rounded-[0.5rem] border p-4 lg:grid-cols-3`}>
                            {tabsData
                                .find(
                                    tab => tab.category === selectedTabCategory
                                )

                                .projectsParent.map((t, i) => (
                                    <PortfolioTab
                                        key={i}
                                        id={i}
                                        title={t.projectName}
                                        href={`/portfolio/${t.projectName
                                            .trim()
                                            .toLowerCase()
                                            .replaceAll(' ', '-')}`}
                                        selectedTabCategory={
                                            selectedTabCategory
                                        }
                                        setSelectedTabCategory={
                                            setSelectedTabCategory
                                        }
                                        selectedTabItem={selectedTabItem}
                                        setSelectedTabItem={setSelectedTabItem}
                                    />
                                ))}
                        </ul>
                        {/* Project - Content */}
                        <div
                            className={`grid size-full gap-4 lg:grid-cols-${
                                projectsChildren.length
                            }`}>
                            {projectsChildren.map((p, i) => (
                                <div
                                    key={i}
                                    className={`${styleDefaults.backgroundColor} shadow-md dark:shadow-lg ${styleDefaults.shadowColor} flex size-full flex-col gap-4 rounded-[0.5rem] border p-4 lg:gap-8 lg:p-8 ${styleDefaults.borderColor}`}>
                                    {/* Project - Title */}
                                    <h1
                                        className={`text-center text-2xl font-black ${projectsChildren.length === 1 ? 'lg:text-6xl' : 'lg:text-4xl'}`}>
                                        {p.title.toUpperCase()}
                                    </h1>
                                    {/* Project - Body */}
                                    <div
                                        className={`text-sm ${styleDefaults.textColorSecondary} flex items-center justify-center text-center ${projectsChildren.length === 1 ? 'lg:text-xl' : 'lg:text-lg'}`}>
                                        <span className='lg:w-2/3'>
                                            {p.body}
                                        </span>
                                    </div>
                                    {/* Project - Buttons */}
                                    {p.buttons ? (
                                        <div
                                            className={`mt-2 flex w-full flex-col flex-wrap justify-center gap-2 lg:mx-0 lg:flex-row lg:gap-4 ${styleDefaults.backgroundColor}`}>
                                            {p.buttons}
                                        </div>
                                    ) : null}
                                    {/* Project - Image */}
                                    <a
                                        className={`group !aspect-auto !border-0 lg:!border-8 ${styleTemplates.threeCanvas} !size-full lg:!rounded-[0.5rem]`}
                                        href={p.image}
                                        target='_blank'>
                                        <div
                                            className={`relative overflow-hidden lg:p-8`}>
                                            <Image
                                                className='aspect-video w-full object-cover transition duration-400 ease-in-out group-hover:blur-lg group-hover:saturate-25 lg:rounded-[0.5rem]'
                                                src={p.image}
                                                alt='Portfolio Image'
                                                width='1024'
                                                height='1024'
                                                priority
                                            />
                                            <svg
                                                className={`absolute top-1/2 left-1/2 -translate-1/2 opacity-0 transition-opacity duration-400 ease-in-out group-hover:opacity-100 ${p.imageIsBright ? 'text-black' : 'text-white'}`}
                                                stroke='currentColor'
                                                fill='currentColor'
                                                strokeWidth='16'
                                                viewBox='0 0 512 512'
                                                width={
                                                    projectsChildren.length ===
                                                    1
                                                        ? '128px'
                                                        : '96px'
                                                }
                                                height={
                                                    projectsChildren.length ===
                                                    1
                                                        ? '128px'
                                                        : '96px'
                                                }
                                                xmlns='http://w3.org/2000/svg'>
                                                <path d='M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z'></path>
                                            </svg>
                                        </div>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </Row>
            </SectionGeneric>
        </main>
    );
}
