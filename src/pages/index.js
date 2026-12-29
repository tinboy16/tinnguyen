import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import CodeEditor from '@site/src/components/CodeEditor';

import styles from './index.module.css';

export default function Home() {
    const code = translate({
        id: 'homepage.python.code',
        message: `def gioi_thieu():
    print("Xin chào các bạn!")
    print("Mình là giáo viên Tin học.")
    print("Mình đang học và thực hành Python.")


gioi_thieu()
`,
        description: 'Python code sample preloaded in the homepage code editor',
    });

    const categories = [
        {
            icon: '🐍',
            title: translate({
                id: 'homepage.category.python.title',
                message: 'Python',
                description: 'Homepage category card title for the Python section',
            }),
            description: translate({
                id: 'homepage.category.python.description',
                message:
                    'Học Python từ cơ bản đến nâng cao, kèm ví dụ và các dự án thực hành.',
                description: 'Homepage category card description for the Python section',
            }),
            link: '/docs/python',
        },
        {
            icon: '🌐',
            title: translate({
                id: 'homepage.category.web.title',
                message: 'Web Development',
                description: 'Homepage category card title for the Web Development section',
            }),
            description: translate({
                id: 'homepage.category.web.description',
                message:
                    'Kiến thức và kinh nghiệm xây dựng website, frontend, backend và hệ thống web.',
                description:
                    'Homepage category card description for the Web Development section',
            }),
            link: '/docs/web',
        },
        {
            icon: '🎓',
            title: translate({
                id: 'homepage.category.education.title',
                message: 'Giáo dục',
                description: 'Homepage category card title for the Education section',
            }),
            description: translate({
                id: 'homepage.category.education.description',
                message:
                    'Tài liệu và nội dung phục vụ giảng dạy Tin học và các hoạt động học tập.',
                description:
                    'Homepage category card description for the Education section',
            }),
            link: '/docs/giao-duc',
        },
        {
            icon: '🔧',
            title: translate({
                id: 'homepage.category.stem.title',
                message: 'STEM & Công nghệ',
                description: 'Homepage category card title for the STEM section',
            }),
            description: translate({
                id: 'homepage.category.stem.description',
                message:
                    'Arduino, điện tử, IoT và những dự án công nghệ thực hành.',
                description: 'Homepage category card description for the STEM section',
            }),
            link: '/docs/stem',
        },
        {
            icon: '💡',
            title: translate({
                id: 'homepage.category.experience.title',
                message: 'Kinh nghiệm',
                description: 'Homepage category card title for the Experience section',
            }),
            description: translate({
                id: 'homepage.category.experience.description',
                message:
                    'Những ghi chú, kinh nghiệm học tập, giảng dạy và làm dự án.',
                description:
                    'Homepage category card description for the Experience section',
            }),
            link: '/docs/kinh-nghiem',
        },
        {
            icon: '🚀',
            title: translate({
                id: 'homepage.category.projects.title',
                message: 'Dự án',
                description: 'Homepage category card title for the Projects section',
            }),
            description: translate({
                id: 'homepage.category.projects.description',
                message:
                    'Các dự án cá nhân về lập trình, điện tử, STEM và công nghệ.',
                description:
                    'Homepage category card description for the Projects section',
            }),
            link: '/docs/du-an',
        },
    ];

    const posts = [
        {
            category: translate({
                id: 'homepage.post.python.category',
                message: 'Python',
                description: 'Homepage featured post category label: Python',
            }),
            icon: '🐍',
            title: translate({
                id: 'homepage.post.python.title',
                message: 'Làm quen với lập trình Python',
                description: 'Homepage featured post title: getting started with Python',
            }),
            description: translate({
                id: 'homepage.post.python.description',
                message:
                    'Những kiến thức đầu tiên để bắt đầu học và viết chương trình Python.',
                description: 'Homepage featured post description: getting started with Python',
            }),
            link: '/docs/Python/python-co-ban/python-overview',
        },
        {
            category: translate({
                id: 'homepage.post.web.category',
                message: 'Web',
                description: 'Homepage featured post category label: Web',
            }),
            icon: '🌐',
            title: translate({
                id: 'homepage.post.web.title',
                message: 'Xây dựng website với Docusaurus',
                description: 'Homepage featured post title: building a website with Docusaurus',
            }),
            description: translate({
                id: 'homepage.post.web.description',
                message:
                    'Ghi chú và kinh nghiệm xây dựng website tài liệu bằng Docusaurus.',
                description:
                    'Homepage featured post description: building a website with Docusaurus',
            }),
            link: '/docs/intro',
        },
        {
            category: translate({
                id: 'homepage.post.stem.category',
                message: 'STEM',
                description: 'Homepage featured post category label: STEM',
            }),
            icon: '🔧',
            title: translate({
                id: 'homepage.post.stem.title',
                message: 'Các dự án STEM thực hành',
                description: 'Homepage featured post title: hands-on STEM projects',
            }),
            description: translate({
                id: 'homepage.post.stem.description',
                message:
                    'Những ý tưởng và dự án STEM kết hợp Tin học, điện tử và công nghệ.',
                description: 'Homepage featured post description: hands-on STEM projects',
            }),
            link: '/docs/stem',
        },
    ];

    return (
        <Layout
            title={translate({
                id: 'homepage.meta.title',
                message: 'Nguyễn Thương Tín | Giáo viên Tin học, Python và STEM',
                description: 'Homepage page title (SEO)',
            })}
            description={translate({
                id: 'homepage.meta.description',
                message:
                    'Website cá nhân của Nguyễn Thương Tín – giáo viên Tin học tại Bảo Lộc, Lâm Đồng. Chia sẻ kiến thức Python, lập trình, Web, Arduino, STEM, điện tử và các dự án công nghệ.',
                description: 'Homepage meta description (SEO)',
            })}
        >

            <main className={styles.home}>

                {/* HERO */}

                <section className={styles.hero}>
                    <div className={styles.heroInner}>

                        <div className={styles.heroText}>

                            <div className={styles.hello}>
                                <Translate
                                    id="homepage.hero.greeting"
                                    description="Homepage hero greeting line, displayed above the name"
                                >
                                    👋 Xin chào, mình là
                                </Translate>
                            </div>

                            <h1>
                                Nguyễn Thương Tín
                            </h1>

                            <p>
                                <Translate
                                    id="homepage.hero.introLead"
                                    description="Homepage hero introduction: words before the job title"
                                >
                                    Mình là
                                </Translate>{' '}
                                <strong>
                                    <Translate
                                        id="homepage.hero.role"
                                        description="Homepage hero introduction: job title, rendered in bold"
                                    >
                                        giáo viên Tin học
                                    </Translate>
                                </strong>
                                {'. '}
                                <Translate
                                    id="homepage.hero.introBody"
                                    description="Homepage hero introduction: what this website is about"
                                >
                                    Đây là nơi mình chia sẻ kiến thức, tài liệu, kinh nghiệm và các dự án về
                                </Translate>{' '}
                                <strong>
                                    <Translate
                                        id="homepage.hero.introTopics"
                                        description="Homepage hero introduction: list of topics, rendered in bold"
                                    >
                                        Python, Web, Arduino, STEM và công nghệ
                                    </Translate>
                                </strong>
                                .
                            </p>

                            <div className={styles.heroActions}>
                                <Link
                                    className={styles.primaryButton}
                                    to="/blog"
                                >
                                    <Translate
                                        id="homepage.hero.primaryCta"
                                        description="Homepage hero primary button label"
                                    >
                                        Xem bài viết
                                    </Translate>
                                    <span>→</span>
                                </Link>

                                <Link
                                    className={styles.secondaryButton}
                                    to="/docs/intro"
                                >
                                    <Translate
                                        id="homepage.hero.secondaryCta"
                                        description="Homepage hero secondary button label"
                                    >
                                        Giới thiệu
                                    </Translate>
                                </Link>
                            </div>

                        </div>


                        <div className={styles.heroCard}>

                            <div className={styles.heroCardTop}>
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <div className={styles.heroCode}>
                                <span className={styles.codeBlue}>const</span>{' '}
                                <span className={styles.codeWhite}>website</span>{' '}
                                = {'{'}
                                <br />

                                &nbsp;&nbsp;name:{' '}
                                <span className={styles.codeGreen}>
                                    "Nguyễn Thương Tín"
                                </span>
                                ,
                                <br />

                                &nbsp;&nbsp;role:{' '}
                                <span className={styles.codeGreen}>
                                    "<Translate
                                        id="homepage.hero.code.role"
                                        description="Homepage hero code card: value of the role property"
                                    >
                                        Giáo viên Tin học
                                    </Translate>"
                                </span>
                                ,
                                <br />

                                &nbsp;&nbsp;topics: [
                                <br />

                                &nbsp;&nbsp;&nbsp;&nbsp;
                                <span className={styles.codeGreen}>
                                    "Python"
                                </span>
                                ,
                                <span className={styles.codeGreen}>
                                    "STEM"
                                </span>
                                ,
                                <br />

                                &nbsp;&nbsp;&nbsp;&nbsp;
                                <span className={styles.codeGreen}>
                                    "Arduino"
                                </span>
                                ,
                                <span className={styles.codeGreen}>
                                    "Web"
                                </span>
                                <br />

                                &nbsp;&nbsp;]
                                <br />

                                {'}'};
                            </div>

                        </div>

                    </div>
                </section>


                {/* CATEGORIES */}

                <section className={styles.section}>
                    <div className={styles.sectionHeading}>
                        <div>

                            <div className={styles.label}>
                                <Translate
                                    id="homepage.explore.eyebrow"
                                    description="Homepage categories section: small uppercase label"
                                >
                                    KHÁM PHÁ
                                </Translate>
                            </div>

                            <h2>
                                <Translate
                                    id="homepage.explore.title"
                                    description="Homepage categories section heading"
                                >
                                    Kiến thức và tài liệu
                                </Translate>
                            </h2>

                            <p>
                                <Translate
                                    id="homepage.explore.description"
                                    description="Homepage categories section description"
                                >
                                    Các chủ đề mình học tập, giảng dạy và thực hành.
                                </Translate>
                            </p>

                        </div>
                    </div>

                    <div className={styles.categoryGrid}>
                        {categories.map((item) => (
                            <Link
                                key={item.title}
                                to={item.link}
                                className={styles.categoryCard}
                            >

                                <div className={styles.categoryIcon}>
                                    {item.icon}
                                </div>

                                <div>
                                    <h3>{item.title}</h3>

                                    <p>
                                        {item.description}
                                    </p>
                                </div>

                                <span className={styles.arrow}>
                                    →
                                </span>

                            </Link>
                        ))}
                    </div>
                </section>



                {/* POSTS */}

                <section className={styles.section}>

                    <div className={styles.sectionHeadingRow}>

                        <div>

                            <div className={styles.label}>
                                <Translate
                                    id="homepage.posts.eyebrow"
                                    description="Homepage featured posts section: small uppercase label"
                                >
                                    BÀI VIẾT
                                </Translate>
                            </div>

                            <h2>
                                <Translate
                                    id="homepage.posts.title"
                                    description="Homepage featured posts section heading"
                                >
                                    Nội dung nổi bật
                                </Translate>
                            </h2>

                        </div>

                        <Link
                            className={styles.viewAll}
                            to="/blog"
                        >
                            <Translate
                                id="homepage.posts.viewAll"
                                description="Homepage featured posts: link to the blog index"
                            >
                                Xem tất cả →
                            </Translate>
                        </Link>

                    </div>

                    <div className={styles.postGrid}>

                        {posts.map((post) => (
                            <Link
                                key={post.title}
                                to={post.link}
                                className={styles.postCard}
                            >

                                <div className={styles.postIcon}>
                                    {post.icon}
                                </div>

                                <div className={styles.postCategory}>
                                    {post.category}
                                </div>

                                <h3>
                                    {post.title}
                                </h3>

                                <p>
                                    {post.description}
                                </p>

                                <span className={styles.readMore}>
                                    <Translate
                                        id="homepage.posts.readMore"
                                        description="Homepage featured post card: read more link label"
                                    >
                                        Đọc tiếp →
                                    </Translate>
                                </span>

                            </Link>
                        ))}

                    </div>

                </section>


                {/* PYTHON */}

                <section className={styles.pythonSection}>

                    <div className={styles.pythonHeader}>

                        <div>

                            <div className={styles.label}>
                                <Translate
                                    id="homepage.python.eyebrow"
                                    description="Homepage Python section: small uppercase label"
                                >
                                    GÓC LẬP TRÌNH
                                </Translate>
                            </div>

                            <h2>
                                <Translate
                                    id="homepage.python.title"
                                    description="Homepage Python section heading"
                                >
                                    Học Python qua thực hành 🐍
                                </Translate>
                            </h2>

                            <p>
                                <Translate
                                    id="homepage.python.description"
                                    description="Homepage Python section description"
                                >
                                    Thử trực tiếp một đoạn code Python đơn giản và khám phá các tài liệu lập trình trên website.
                                </Translate>
                            </p>

                        </div>

                        <Link
                            className={styles.pythonLink}
                            to="/docs/python"
                        >
                            <Translate
                                id="homepage.python.link"
                                description="Homepage Python section: link to the Python documentation"
                            >
                                Xem tài liệu Python →
                            </Translate>
                        </Link>

                    </div>

                    <div className={styles.codeEditorWrapper}>
                        <CodeEditor
                            code={code}
                            showButtons
                        />
                    </div>

                </section>



                {/* PROJECTS */}

                <section className={styles.section}>

                    <div className={styles.sectionHeading}>

                        <div>

                            <div className={styles.label}>
                                <Translate
                                    id="homepage.projects.eyebrow"
                                    description="Homepage projects section: small uppercase label"
                                >
                                    DỰ ÁN
                                </Translate>
                            </div>

                            <h2>
                                <Translate
                                    id="homepage.projects.title"
                                    description="Homepage projects section heading"
                                >
                                    Các dự án đang thực hiện
                                </Translate>
                            </h2>

                            <p>
                                <Translate
                                    id="homepage.projects.description"
                                    description="Homepage projects section description"
                                >
                                    Những dự án mình đang xây dựng và thử nghiệm.
                                </Translate>
                            </p>

                        </div>

                    </div>

                    <div className={styles.projectGrid}>

                        <div className={styles.projectCard}>
                            <span>💻</span>

                            <div>
                                <h3>
                                    <Translate
                                        id="homepage.projects.website.title"
                                        description="Homepage project card title: websites and programming"
                                    >
                                        Website & Lập trình
                                    </Translate>
                                </h3>

                                <p>
                                    <Translate
                                        id="homepage.projects.website.description"
                                        description="Homepage project card description: websites and programming"
                                    >
                                        Các dự án website và ứng dụng phục vụ việc học tập và thực hành lập trình.
                                    </Translate>
                                </p>
                            </div>
                        </div>


                        <div className={styles.projectCard}>
                            <span>🔬</span>

                            <div>
                                <h3>
                                    <Translate
                                        id="homepage.projects.stem.title"
                                        description="Homepage project card title: STEM and Arduino"
                                    >
                                        STEM & Arduino
                                    </Translate>
                                </h3>

                                <p>
                                    <Translate
                                        id="homepage.projects.stem.description"
                                        description="Homepage project card description: STEM and Arduino"
                                    >
                                        Các mô hình STEM, Arduino, điện tử và những dự án thực hành.
                                    </Translate>
                                </p>
                            </div>
                        </div>


                        <div className={styles.projectCard}>
                            <span>⚙️</span>

                            <div>
                                <h3>
                                    <Translate
                                        id="homepage.projects.technology.title"
                                        description="Homepage project card title: technology"
                                    >
                                        Công nghệ
                                    </Translate>
                                </h3>

                                <p>
                                    <Translate
                                        id="homepage.projects.technology.description"
                                        description="Homepage project card description: technology"
                                    >
                                        Linux, Docker, IoT và những công nghệ mình đang tìm hiểu và thực hành.
                                    </Translate>
                                </p>
                            </div>
                        </div>

                    </div>

                </section>



                {/* FOOTER CTA */}

                <section className={styles.bottom}>

                    <div>

                        <div className={styles.bottomLabel}>
                            <Translate
                                id="homepage.cta.eyebrow"
                                description="Homepage closing call-to-action: small uppercase label"
                            >
                                CẢM ƠN BẠN ĐÃ GHÉ THĂM
                            </Translate>
                        </div>

                        <h2>
                            <Translate
                                id="homepage.cta.title"
                                description="Homepage closing call-to-action heading"
                            >
                                Cùng học hỏi và khám phá công nghệ.
                            </Translate>
                        </h2>

                        <p>
                            <Translate
                                id="homepage.cta.description"
                                description="Homepage closing call-to-action description"
                            >
                                Khám phá các bài viết, tài liệu và dự án trên website.
                            </Translate>
                        </p>

                        <Link
                            className={styles.primaryButton}
                            to="/blog"
                        >
                            <Translate
                                id="homepage.cta.button"
                                description="Homepage closing call-to-action button label"
                            >
                                Khám phá blog
                            </Translate>
                            <span>→</span>
                        </Link>

                    </div>

                </section>

            </main>
        </Layout>
    );
}

