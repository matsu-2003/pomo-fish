import { X } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicyModal({ isOpen, onClose }: PrivacyPolicyModalProps) {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative max-h-[80vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Privacy Policy</h2>

        <div className="prose prose-sm max-w-none text-gray-600">
          <p>
            <strong>Last updated: October 05, 2025</strong>
          </p>
          <p>
            This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
          </p>

          <h3>Information We Collect</h3>
          <p>
            We do not collect any personally identifiable information from our users. All application data, such as timer settings and the number of fish, is stored locally on your device's web browser and is not transmitted to us.
          </p>

          <h3>Advertising</h3>
          <p>
            This Service uses Google AdSense, a third-party advertising service provided by Google.
          </p>
          <ul>
            <li>Google, as a third-party vendor, uses cookies to serve ads on our Service.</li>
            <li>Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our Service and other sites on the Internet.</li>
            <li>
              Users may opt out of personalized advertising by visiting{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                Google's Ads Settings
              </a>.
            </li>
          </ul>
          <p>
            For more information about how Google uses data, please visit{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              How Google uses data when you use our partners' sites or apps
            </a>.
          </p>

          <h3>Changes to this Privacy Policy</h3>
          <p>
            We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.
          </p>
          <p>
            You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
          </p>
          
          <h3>Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, You can contact us:
          </p>
          <ul>
            <li>By email: [morupeko96@gmail.com]</li>
          </ul>
        </div>
      </div>
    </div>
  );
}