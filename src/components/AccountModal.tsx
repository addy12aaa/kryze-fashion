import React, { useState } from 'react';
import { X, Check, Crown } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [signedIn, setSignedIn] = useState(false);
  const [name, setName] = useState('Patron');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="relative bg-charcoal border border-gold/30 w-full max-w-md p-7 sm:p-8 shadow-2xl animate-scale-in z-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account"
          className="absolute top-4 right-4 p-2 text-ivory/80 hover:text-gold"
        >
          <X className="w-5 h-5" />
        </button>

        {signedIn ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 bg-gold text-noir flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                Private Patron
              </p>
              <h2 className="font-display text-3xl text-ivory capitalize mt-1">
                Welcome, {name}
              </h2>
              <p className="text-xs text-ash mt-2 font-light">
                Enjoy 15% privilege on all numbered editions with code{' '}
                <span className="font-semibold text-gold">KRYZE15</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSignedIn(false);
                setEmail('');
              }}
              className="px-6 py-2.5 border border-line text-ivory text-[10px] tracking-[0.2em] uppercase hover:border-gold"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center text-gold bg-noir">
                <Crown className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[9px] tracking-[0.28em] uppercase text-gold">
                  Maison Kryze
                </p>
                <h2 className="font-display text-3xl font-light leading-none text-ivory">
                  Private Client
                </h2>
              </div>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSignedIn(true);
                setName(email.split('@')[0] || 'Patron');
              }}
              className="space-y-4"
            >
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Private Email Address"
                className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
              />
              <input
                required
                type="password"
                placeholder="Passcode"
                className="w-full px-4 py-3 bg-noir border border-line text-sm text-ivory placeholder:text-ash/60 focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="w-full py-3.5 bg-gold text-noir text-[10px] tracking-[0.26em] uppercase font-semibold hover:bg-gold-light transition-colors"
              >
                Enter Private Lounge
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
