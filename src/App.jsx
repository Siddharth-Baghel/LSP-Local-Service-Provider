import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { MarketplaceProvider } from './context/MarketplaceContext';
import { AppRoutes } from './routes/AppRoutes';
import { LspAiAssistant } from './components/assistant/LspAiAssistant';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <LanguageProvider>
          <AuthProvider>
            <MarketplaceProvider>
              <AppRoutes />
              <LspAiAssistant />
            </MarketplaceProvider>
          </AuthProvider>
        </LanguageProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
