import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import ui from '../styles/ui.module.css';
import styles from './Work.module.css';
import Footer from '../components/Footer';
import { education, projects, roles } from '../data/content';
import type { Project } from '../data/content';

const projectClass: Record<Project['variant'], string> = {
    accent: styles.projectAccent,
    light: styles.projectLight,
    lime: styles.projectLime,
    dark: styles.projectDark,
};

function Work() {
    return (
        <>
            <section className={`${ui.container} ${styles.intro}`}>
                <p className={ui.eyebrow}>Work</p>
                <h1 className={ui.pageTitle}>
                    Five-plus years of backends, <span className={styles.accentText}>platforms</span> and identity.
                </h1>
                <p className={ui.lead}>Roles first, then the projects I build on my own time to go deeper.</p>
            </section>

            <section aria-label="Experience" className={`${ui.container} ${styles.roles}`}>
                {roles.map((r) => (
                    <article key={r.company} className={r.featured ? styles.roleDark : styles.roleLight}>
                        <div className={styles.roleSide}>
                            <span className={styles.roleMeta}>{r.meta}</span>
                            <h2 className={styles.roleCompany}>{r.company}</h2>
                            {r.link && (
                                <a href={r.link.href} target="_blank" rel="noopener noreferrer" className={styles.roleLink}>
                                    {r.link.label}
                                </a>
                            )}
                        </div>
                        <div className={styles.roleMain}>
                            <div className={styles.roleTitles}>
                                {r.titles.map((t) => (
                                    <h3 key={t.title} className={styles.roleTitle}>
                                        {t.title}
                                        {t.period && <span className={styles.rolePeriod}> · {t.period}</span>}
                                    </h3>
                                ))}
                            </div>
                            <p className={styles.roleSummary}>{r.summary}</p>
                        </div>
                    </article>
                ))}
            </section>

            <section aria-label="Education" className={`${ui.section} ${styles.education}`}>
                <div className={ui.headText}>
                    <p className={ui.eyebrow}>Education</p>
                    <h2 className={ui.sectionTitle}>Still learning, formally too</h2>
                </div>
                <ol className={ui.rowList}>
                    {education.map((e) => (
                        <li key={e.school} className={ui.row}>
                            <span className={ui.rowDate}>{e.period}</span>
                            <span className={ui.rowName}>{e.school}</span>
                            <span className={ui.rowDetail}>{e.degree}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-label="Projects" className={`${ui.section} ${styles.projects}`}>
                <div className={ui.headText}>
                    <p className={ui.eyebrow}>Projects</p>
                    <h2 className={ui.sectionTitle}>Things I build to learn</h2>
                </div>
                <div className={styles.projectGrid}>
                    {projects.map((p) => (
                        <article key={p.title} className={projectClass[p.variant]}>
                            <span className={styles.projectTag}>{p.tag}</span>
                            <h3 className={styles.projectTitle}>{p.title}</h3>
                            <p className={styles.projectBody}>{p.description}</p>
                            <p className={styles.projectTools}>{p.tools.join(' · ')}</p>
                            {p.link && (
                                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                                    {p.link.label} <FiArrowUpRight aria-hidden="true" />
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </section>

            <Footer>
                <Link to="/#contact" className={styles.footerCta}>
                    Let's talk <FiArrowUpRight aria-hidden="true" />
                </Link>
            </Footer>
        </>
    );
}

export default Work;
