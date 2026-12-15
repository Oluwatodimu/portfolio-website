import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiGlobe } from 'react-icons/fi';
import ui from '../styles/ui.module.css';
import styles from './Home.module.css';
import portrait from './about-me.jpg';
import { aegis, articles, featuredProjects, highlights, profile, roles, stack } from '../data/content';

function Home() {
    return (
        <>
            <section className={`${ui.container} ${styles.hero}`}>
                <div className={styles.heroText}>
                    <p className={ui.eyebrow}>
                        {profile.name} · {profile.role}
                    </p>
                    <h1 className={styles.heroTitle}>
                        Backends that scale. <span className={ui.highlight}>Identity</span> that holds. Infrastructure
                        that stays up.
                    </h1>
                    <p className={styles.heroLead}>
                        I build backend systems and take them all the way to production: identity and access, event-driven
                        services, shared libraries, and the AWS and GCP infrastructure, CI/CD and observability behind
                        them. Java first, with Go and Python close behind.
                    </p>
                    <div className={styles.actions}>
                        <Link to="/work" className={ui.btnPrimary}>
                            See my work <FiArrowRight aria-hidden="true" />
                        </Link>
                        <a href="#contact" className={ui.btnOutline}>
                            Get in touch
                        </a>
                    </div>
                    <p className={styles.location}>
                        <FiGlobe aria-hidden="true" />
                        {profile.location}
                    </p>
                </div>
                <figure className={styles.portraitCard}>
                    <img src={portrait} alt="Portrait of Todimu Isewon" className={styles.portrait} />
                    <figcaption className={styles.portraitCaption}>
                        <span className={styles.currently}>Currently</span>
                        <span>{profile.current}</span>
                    </figcaption>
                </figure>
            </section>

            <section aria-label="Highlights" className={styles.highlights}>
                <div className={`${ui.container} ${styles.highlightsGrid}`}>
                    {highlights.map((h) => (
                        <div key={h.value} className={styles.highlight}>
                            <span className={styles.highlightValue}>{h.value}</span>
                            <span className={styles.highlightLabel}>{h.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className={ui.section}>
                <div className={ui.sectionHead}>
                    <div className={ui.headText}>
                        <p className={ui.eyebrow}>01 / Selected work</p>
                        <h2 className={ui.sectionTitle}>Things I've built</h2>
                    </div>
                    <Link to="/work" className={ui.textLink}>
                        All work &amp; experience <FiArrowRight aria-hidden="true" />
                    </Link>
                </div>

                <div className={styles.workGrid}>
                    <article className={styles.flagship}>
                        <div className={styles.flagshipText}>
                            <div className={ui.chips}>
                                <span className={styles.badgeLime}>Flagship</span>
                                <span className={styles.badgeOutline}>Identity · SaaS</span>
                            </div>
                            <h3 className={styles.flagshipTitle}>{aegis.title}</h3>
                            <p className={styles.flagshipBody}>{aegis.description}</p>
                            <div className={ui.chips}>
                                {aegis.tools.map((t) => (
                                    <span key={t} className={styles.chipDark}>
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className={styles.flagshipAction}>
                            <a href={aegis.link.href} target="_blank" rel="noopener noreferrer" className={ui.btnLight}>
                                {aegis.link.label} <FiArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                    </article>

                    {featuredProjects.map((p) => (
                        <article key={p.title} className={p.variant === 'lime' ? styles.cardLime : styles.cardLight}>
                            <span className={styles.cardTag}>{p.tag}</span>
                            <h3 className={styles.cardTitle}>{p.title}</h3>
                            <p className={styles.cardBody}>{p.description}</p>
                            <div className={`${ui.chips} ${styles.cardChips}`}>
                                {p.tools.map((t) => (
                                    <span key={t} className={p.variant === 'lime' ? styles.chipOnLime : ui.chip}>
                                        {t}
                                    </span>
                                ))}
                            </div>
                            {p.link && (
                                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                                    {p.link.label} <FiArrowUpRight aria-hidden="true" />
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            </section>

            <section className={`${ui.container} ${styles.split}`}>
                <div className={styles.splitHead}>
                    <p className={ui.eyebrow}>02 / Experience</p>
                    <h2 className={ui.sectionTitle}>Where I've worked</h2>
                    <p className={styles.splitNote}>Primarily Java, with extensive experience in Go and Python, usually on the systems other teams depend on.</p>
                </div>
                <ol className={`${ui.rowList} ${styles.splitBody}`}>
                    {roles.map((r) => (
                        <li key={r.company} className={ui.row}>
                            <span className={ui.rowDate}>{r.period}</span>
                            <span className={ui.rowName}>{r.company}</span>
                            <span className={ui.rowDetail}>
                                {r.timelineTitle}
                                {r.timelineSummary && <span className={ui.rowSub}>{r.timelineSummary}</span>}
                            </span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className={ui.section}>
                <div className={ui.headText}>
                    <p className={ui.eyebrow}>03 / Stack</p>
                    <h2 className={ui.sectionTitle}>Skills &amp; Tools</h2>
                </div>
                <div className={styles.stackGrid}>
                    {stack.map((s) => (
                        <div key={s.group} className={styles.stackCard}>
                            <h3 className={styles.stackTitle}>{s.group}</h3>
                            <div className={ui.chips}>
                                {s.items.map((item) => (
                                    <span key={item} className={item === 'Java' ? styles.stackChipStrong : styles.stackChip}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={`${ui.section} ${styles.writing}`}>
                <div className={ui.sectionHead}>
                    <div className={ui.headText}>
                        <p className={ui.eyebrow}>04 / Writing</p>
                        <h2 className={ui.sectionTitle}>Articles &amp; Write-ups</h2>
                    </div>
                    <Link to="/writing" className={ui.textLink}>
                        All articles <FiArrowRight aria-hidden="true" />
                    </Link>
                </div>
                <div className={styles.articleList}>
                    {articles.map((a) => (
                        <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={styles.articleRow}>
                            <span className={styles.articleMeta}>
                                {a.year} · {a.source}
                            </span>
                            <span className={styles.articleTitle}>{a.shortTitle}</span>
                            <FiArrowUpRight aria-hidden="true" className={styles.articleIcon} />
                        </a>
                    ))}
                </div>
            </section>

            <section id="contact" className={styles.contact}>
                <div className={`${ui.container} ${styles.contactInner}`}>
                    <div className={styles.contactTop}>
                        <div className={styles.contactMain}>
                            <p className={styles.contactEyebrow}>05 / About &amp; contact</p>
                            <h2 className={styles.contactTitle}>Let's build something that stays up.</h2>
                            <a href={`mailto:${profile.email}`} className={styles.emailButton}>
                                {profile.email} <FiArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.about}>
                            <p>
                                I'm an Engineer with five-plus years building backend and platform systems. At Flutterwave I
                                moved from compliance engineering (transaction monitoring, KYC and sanctions screening) to
                                platform work: a central identity platform, shared Spring Boot libraries used across teams,
                                and the Kafka platform other teams build on.
                            </p>
                            <p>
                                I've also helped Fluxmap scale its product and infrastructure beyond MVP, contribute to open
                                source, and write about what I learn along the way.
                            </p>
                            <p className={styles.education}>
                                MSc Computer Science, University of East London (expected 2027) · BSc Physics, University of
                                Ibadan
                            </p>
                        </div>
                    </div>
                    <div className={styles.contactBottom}>
                        <nav aria-label="Social" className={styles.social}>
                            <a href={profile.github} target="_blank" rel="noopener noreferrer">
                                GitHub
                            </a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                                LinkedIn
                            </a>
                            <a href={profile.medium} target="_blank" rel="noopener noreferrer">
                                Medium
                            </a>
                        </nav>
                        <p className={styles.copy}>© {new Date().getFullYear()} Todimu Isewon · todimu.net</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;
