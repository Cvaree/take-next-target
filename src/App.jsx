
import { lazy } from 'react';
import { Routes, Route } from 'react-router';

import MainLayout from './components/layout/MainLayout';

import Home from './pages/Home';
import NotFound from './pages/NotFound';


/* ==============================
   LAZY LOADED PAGES
============================== */

const News = lazy(() => import('./pages/News'));

const NewsArticle = lazy(
    () => import('./pages/NewsArticle')
);

const Community = lazy(
    () => import('./pages/Community')
);

const Champions = lazy(
    () => import('./pages/Champions')
);

const ChampionDetails = lazy(
    () => import('./pages/ChampionDetails')
);

const AboutGame = lazy(
    () => import('./pages/AboutGame')
);

const Credits = lazy(
    () => import('./pages/Credits')
);

const DevInfo = lazy(
    () => import('./pages/DevInfo')
);

const ContactUs = lazy(
    () => import('./pages/ContactUs')
);

const ServiceStatus = lazy(
    () => import('./pages/ServiceStatus')
);

function App() {

    return (

        <Routes>

            <Route element={<MainLayout />}>

                <Route
                    index
                    element={<Home />}
                />

                <Route
                    path="news"
                    element={<News />}
                />

                <Route 
                    path="news/:slug" 
                    element={<NewsArticle />} 
                />

                <Route
                    path="community"
                    element={<Community />}
                />

                <Route
                    path="champions"
                    element={<Champions />}
                />

                <Route
                    path="champions/:slug"
                    element={<ChampionDetails />}
                />

                <Route
                    path="about-game"
                    element={<AboutGame />}
                />

                <Route
                    path="credits"
                    element={<Credits />}
                />

                <Route
                    path="dev-info"
                    element={<DevInfo />}
                />

                <Route
                    path="contact"
                    element={<ContactUs />}
                />

                <Route
                    path="service-status"
                    element={<ServiceStatus />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>

        </Routes>

    );
}

export default App;
