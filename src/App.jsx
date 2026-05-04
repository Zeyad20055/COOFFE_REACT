import { Toaster } from 'react-hot-toast';
import Navbar     from './components/layout/Navbar';
import Footer     from './components/layout/Footer';
import AppRouter  from './routes/AppRouter';

// ===== App Root =====

const App = () => {
  return (
    <>
      {/* Global Toast Notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color:      '#4a3122',
            fontFamily: 'Cairo, sans-serif',
            borderRadius: '12px',
            boxShadow: '0 4px 24px rgba(111,78,55,0.12)',
            direction: 'rtl',
          },
          success: {
            iconTheme: { primary: '#6F4E37', secondary: '#fff' },
          },
        }}
      />

      {/* Navbar (always visible) */}
      <Navbar />

      {/* Page Content */}
      <main className="min-h-screen">
        <AppRouter />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;
