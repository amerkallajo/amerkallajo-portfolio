import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage/HomePage';
import { CaseStudy } from './pages/Portfolio/Portfolio.jsx';
import ProjectPage from './pages/Projects/ProjectPage.jsx';
import ProjectPreview from './pages/Portfolio/ProjectPreview.jsx';
import { animationLabPaths, animationLabV2Paths } from './pages/AnimationLab/routes.js';

const AnimationLab = lazy(() => import('./pages/AnimationLab/AnimationLab.jsx'));
const AnimationLabV2 = lazy(() => import('./pages/AnimationLabV2/AnimationLabV2.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage/ProductPage'));

function App() {
  return (
    <Layout>
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/en" element={<HomePage />} />
          {['en', 'de'].map(lang => <Route key={lang} path={`/portfolio/${lang}`}>
            <Route index element={<HomePage />} />
            <Route path="case-studies/:id" element={<CaseStudy />} />
            <Route path="preview/:id" element={<ProjectPreview />} />
            <Route path="projects/:id" element={<ProjectPage />} />
            <Route path="product" element={<ProductPage />} />
            <Route path="work" element={<Navigate to={`/portfolio/${lang}/#work`} replace />} />
          </Route>)}
          <Route path="/case-studies/:id" element={<CaseStudy />} />
          <Route path="/preview/:id" element={<ProjectPreview />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/en/preview/:id" element={<ProjectPreview />} />
          <Route path="/en/projects/:id" element={<ProjectPage />} />
          <Route path="/en/case-studies/:id" element={<CaseStudy />} />
          <Route path="/en/product" element={<ProductPage />} />
          <Route path="/product" element={<ProductPage />} />
          {Object.values(animationLabPaths).map(path => <Route key={path} path={path} element={<AnimationLab />} />)}
          {Object.values(animationLabV2Paths).map(path => <Route key={path} path={path} element={<AnimationLabV2 />} />)}
          <Route path="/web" element={<Navigate to="/#work" replace />} />
          <Route path="/work" element={<Navigate to="/#work" replace />} />
          <Route path="/en/work" element={<Navigate to="/en/#work" replace />} />
          <Route path="/profile" element={<Navigate to="/#profile" replace />} />
          <Route path="/proof" element={<Navigate to="/#proof" replace />} />
          <Route path="/capabilities" element={<Navigate to="/#capabilities" replace />} />
          <Route path="/recommend" element={<Navigate to="/#evaluate" replace />} />
          <Route path="/context" element={<Navigate to="/profile.html" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
