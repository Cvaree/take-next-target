
import { Routes, Route } from 'react-router';

import MainLayout from './components/layout/MainLayout';

import Home from './pages/Home';
import News from './pages/News';
import Community from './pages/Community';
import Champions from './pages/Champions';
import AboutGame from './pages/AboutGame';
import Credits from './pages/Credits';
import DevInfo from './pages/DevInfo';
import ContactUs from './pages/ContactUs';
import ServiceStatus from './pages/ServiceStatus';
import NotFound from './pages/NotFound';
import NewsArticle from './pages/NewsArticle';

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

                <Route 
                    path="champions" 
                    element={<Champions />} 
                />

            </Route>

        </Routes>

    );
}

export default App;
