import AuthProvider from './auth-provider';
import '@/app/globals.css';

export const metadata = {
  title: 'EMI Product Platform - Buy Smartphones on Easy EMI',
  description: 'Buy latest smartphones with flexible EMI options. Choose from iPhone, Samsung, Google Pixel and more with 0% interest EMI plans.',
  keywords: 'EMI, smartphones, iPhone, Samsung, Google Pixel, no cost EMI, installment',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <AuthProvider>
        <body className="antialiased bg-gray-50">
          {/* Header */}
          <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <a href="/" className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">E</span>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">EMI Store</h1>
                    <p className="text-xs text-gray-500">Easy Monthly Installments</p>
                  </div>
                </a>
                
                <nav className="hidden md:flex items-center gap-6">
                  <a href="/" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    Products
                  </a>
                  <a href="#" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    EMI Plans
                  </a>
                  <a href="#" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    How It Works
                  </a>
                </nav>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="min-h-screen">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-gray-300 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-white font-bold text-lg mb-4">EMI Store</h3>
                  <p className="text-sm">
                    Buy premium smartphones with flexible EMI options. No hidden charges, transparent pricing.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-4">Support</h4>
                  <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                  <ul className="space-y-2 text-sm">
                    <li>Email: support@emistore.com</li>
                    <li>Phone: 1800-XXX-XXXX</li>
                    <li>Mon-Sat: 9 AM - 9 PM</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
                <p>&copy; 2025 EMI Store. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </body>
      </AuthProvider>
    </html>
  );
}
