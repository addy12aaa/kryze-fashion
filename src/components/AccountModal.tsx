import React, { useState } from 'react';
import { X, Check, User } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [signedIn, setSignedIn] = useState(false);
  const [name, setName] = useState('Guest Member');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
    setName(email.split('@')[0] || 'KRYZE Member');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative bg-porcelain w-full max-w-md p-7 sm:p-8 shadow-2xl animate-scale-in z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account"
          className="absolute top-4 right-4 p-2 text-obsidian hover:text-terracotta"
        >
          <X className="w-5 h-5" />
        </button>

        {signedIn ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-olive text-white flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-terracotta font-semibold">
                Private Member
              </p>
              <h2 className="font-display text-3xl text-obsidian capitalize mt-1">
                Welcome, {name}
              </h2>
              <p className="text-xs text-graphite mt-2">
                Enjoy early access to drops and 15% off with code <span className="font-bold text-obsidian">KRYZE15</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setEmail('');
              }}
              className="px-6 py-2.5 border border-obsidian text-xs tracking-[0.14em] uppercase font-medium hover:bg-obsidian hover:text-porcelain transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-stonewarm flex items-center justify-center text-obsidian">
                <User className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-terracotta font-semibold">
                  KRYZE Account
                </p>
                <h2 className="font-display text-3xl leading-none text-obsidian">
                  Member Sign In
                </h2>
              </div>
            </div>
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-3 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-graphite mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3.5 py-3 bg-white border border-hairline text-sm focus:outline-none focus:border-obsidian"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-obsidian text-porcelain text-xs tracking-[0.18em] uppercase font-semibold hover:bg-terracotta transition-colors"
              >
                Sign In
              </button>
              <p className="text-[11px] text-center text-graphite">
                Demo mode — enter any email to preview your member profile.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
