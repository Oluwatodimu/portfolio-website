import type { ReactNode } from 'react';
import styles from './Footer.module.css';

type FooterProps = {
    children: ReactNode;
};

function Footer({ children }: FooterProps) {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                {children}
                <p className={styles.copy}>© {new Date().getFullYear()} Todimu Isewon · todimu.net</p>
            </div>
        </footer>
    );
}

export default Footer;
