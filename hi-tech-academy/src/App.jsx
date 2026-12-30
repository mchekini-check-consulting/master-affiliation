import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import CookieConsent from './components/CookieConsent';
import DevAnnotator from './components/dev/DevAnnotator';
import Home from './pages/Home';
import LegalNotices from './pages/LegalNotices';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Formations from './pages/Formations';
import FormationVente from './pages/FormationVente';
import Financements from './pages/Financements';
import Contact from './pages/Contact';
import About from './pages/About';
import Reclamations from './pages/Reclamations';
import Inscription from './pages/Inscription';
import AnalyseBesoin from './pages/AnalyseBesoin';
import QuestionnaireCommanditaire from './pages/QuestionnaireCommanditaire';
import ApprenantQuestionnaire from './pages/ApprenantQuestionnaire';
import TestPositionnement from './pages/TestPositionnement';
import EvaluationFinale from './pages/EvaluationFinale';
import Satisfaction from './pages/Satisfaction';
import AutoEvaluationFormateur from './pages/AutoEvaluationFormateur';
import Admin from './pages/Admin';
// Add page imports here

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/formations" element={<Formations />} />
      <Route path="/formations/:formationId" element={<FormationVente />} />
      <Route path="/financements" element={<Financements />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/reclamations" element={<Reclamations />} />
      <Route path="/inscription/:formationId" element={<Inscription />} />
      <Route path="/inscription/demande/:requestId/questionnaire" element={<AnalyseBesoin />} />
      <Route path="/inscription/demande/:requestId/questionnaire-commanditaire" element={<QuestionnaireCommanditaire />} />
      <Route path="/inscription/demande/:requestId/apprenant" element={<ApprenantQuestionnaire />} />
      <Route path="/inscription/demande/:requestId/test-positionnement" element={<TestPositionnement />} />
      <Route path="/inscription/demande/:requestId/evaluation-finale" element={<EvaluationFinale />} />
      <Route path="/satisfaction/:responseId" element={<Satisfaction />} />
      <Route path="/auto-evaluation-formateur/:evaluationId" element={<AutoEvaluationFormateur />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/mentions-legales" element={<LegalNotices />} />
      <Route path="/politique-confidentialite" element={<PrivacyPolicy />} />
      <Route path="/politique-cookies" element={<CookiePolicy />} />
      <Route path="/conditions-vente" element={<TermsAndConditions />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
          <BackToTop />
          <CookieConsent />
        </Router>
        <Toaster />
        {/* Barre d'annotation, montée en développement uniquement. */}
        <DevAnnotator />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App