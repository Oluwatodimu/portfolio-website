import { FiArrowUpRight } from 'react-icons/fi';
import ui from '../styles/ui.module.css';
import styles from './Writing.module.css';
import Footer from '../components/Footer';
import { articles, keycloakSeries, profile } from '../data/content';

function Writing() {
    return (
        <>
            <section className={`${ui.container} ${styles.intro}`}>
                <p className={ui.eyebrow}>Writing</p>
                <h1 className={ui.pageTitle}>
                    I write down <span className={ui.highlight}>why</span>, not just how.
                </h1>
                <p className={ui.lead}>
                    Engineering-journey write-ups on identity, infrastructure and the odd experiment, mostly published on
                    Medium.
                </p>
            </section>

            <section aria-label="Series" className={ui.container}>
                <div className={styles.series}>
                    <div className={styles.seriesHead}>
                        <h2 className={styles.seriesTitle}>Series: Deploying Keycloak in Production</h2>
                        <span className={styles.seriesMeta}>CodeX · 3 parts</span>
                    </div>
                    <div className={styles.seriesGrid}>
                        {keycloakSeries.map((part) =>
                            part.href ? (
                                <a
                                    key={part.part}
                                    href={part.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.partPublished}
                                >
                                    <span className={styles.partLabel}>{part.part}</span>
                                    <span className={styles.partTitle}>{part.title}</span>
                                    <span className={styles.partRead}>
                                        Read <FiArrowUpRight aria-hidden="true" />
                                    </span>
                                </a>
                            ) : (
                                <div key={part.part} className={styles.partUpcoming}>
                                    <span className={styles.partLabel}>{part.part}</span>
                                    <span className={styles.partTitle}>{part.title}</span>
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </section>

            <section aria-label="All articles" className={`${ui.section} ${styles.all}`}>
                <h2 className={styles.allTitle}>All articles</h2>
                <div className={styles.list}>
                    {articles.map((a) => (
                        <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={styles.row}>
                            <span className={styles.meta}>
                                {a.year} · {a.source}
                            </span>
                            <span className={styles.text}>
                                <span className={styles.title}>{a.title}</span>
                                <span className={styles.excerpt}>{a.excerpt}</span>
                            </span>
                            <span className={styles.read}>
                                Read <FiArrowUpRight aria-hidden="true" />
                            </span>
                        </a>
                    ))}
                </div>
            </section>

            <Footer>
                <a href={profile.medium} target="_blank" rel="noopener noreferrer" className={styles.footerCta}>
                    Follow on Medium <FiArrowUpRight aria-hidden="true" />
                </a>
            </Footer>
        </>
    );
}

export default Writing;
