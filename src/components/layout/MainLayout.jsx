
import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';

import Header from './Header';
import Footer from './Footer';

import styles from './MainLayout.module.css';

export default function MainLayout() {

    const { pathname } = useLocation();

    // Resetovanje scroll pozicije pri promeni stranice
    useEffect(() => {

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant'
        });

    }, [pathname]);

    return (

        <div className={styles.layout}>

            <Header />

            <main
                id="main-content"
                className={styles.mainContent}
            >

            <Suspense
                fallback={
                    <div
                        className={styles.pageLoading}
                        role="status"
                    >
                        Loading page...
                    </div>
                }
            >
                <Outlet />
            </Suspense>

            </main>

            <Footer />

        </div>

    );
}
