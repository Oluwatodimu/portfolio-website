import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';

const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/work', label: 'Work' },
    { to: '/writing', label: 'Writing' },
];

function Header() {
    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>
                <span className={styles.mark} aria-hidden="true" />
                todimu.net
            </Link>
            <nav aria-label="Primary" className={styles.nav}>
                {links.map((l) => (
                    <NavLink
                        key={l.to}
                        to={l.to}
                        end={l.end}
                        className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    >
                        {l.label}
                    </NavLink>
                ))}
                <Link to="/#contact" className={styles.cta}>
                    Get in touch
                </Link>
            </nav>
        </header>
    );
}

export default Header;
