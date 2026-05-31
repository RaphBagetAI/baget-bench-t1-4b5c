'use client';

import React, { useState } from 'react';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">Inboxly</span>
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#features" className="text-slate-600 hover:text-blue-600 transition">Features</a>
          <a href="#faq" className="text-slate-600 hover:text-blue-600 transition">FAQ</a>
          <a href="#waitlist" className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition">
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
          Turn support emails into <br className="hidden md:block" />
          <span className="text-blue-600 font-black">team-powered success.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed">
          Inboxly transforms your cluttered support inbox into a high-speed shared workspace. 
          With AI-driven triage, your team focuses on solving problems, not sorting mail.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter your work email"
            required
            className="flex-grow px-5 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-slate-900"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-70"
          >
            {status === 'loading' ? 'Joining...' : 'Get Early Access'}
          </button>
        </form>
        {status === 'success' && (
          <p className="mt-4 text-green-600 font-medium text-center">✨ You&apos;re on the list! We&apos;ll be in touch soon.</p>
        )}
        
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 h-full"></div>
          <div className="bg-slate-100 rounded-2xl p-4 shadow-2xl border border-slate-200 max-w-4xl mx-auto">
             <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100">
                <div className="bg-slate-50 border-b border-slate-100 px-4 py-3 flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="mx-auto text-xs font-medium text-slate-400">support@yourcompany.com</div>
                </div>
                <div className="p-8 text-left">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex-shrink-0 flex items-center justify-center text-blue-600 font-bold">JD</div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900">Jane Doe</h4>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">AI TRIAGED: Billing</span>
                      </div>
                      <p className="text-slate-600 text-sm">Hi team, I need help with my subscription renewal. I tried to update my card but...</p>
                    </div>
                  </div>
                  <div className="ml-14 border-l-2 border-slate-100 pl-4 py-2 flex items-center space-x-3">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">SK</div>
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-teal-500 flex items-center justify-center text-white text-xs font-bold">AL</div>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Sarah and Alex are viewing this ticket</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">How it works</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Built for high-performance teams</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">Shared Team Inbox</h4>
              <p className="text-slate-600 leading-relaxed">
                Connect your support@ or hello@ email addresses and work together in a single workspace. No more BCCing colleagues or losing track of threads.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">AI-Powered Triage</h4>
              <p className="text-slate-600 leading-relaxed">
                Our AI automatically categorizes incoming emails by intent, priority, and sentiment. Route tickets to the right person before they even open their laptop.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4">Internal Discussion</h4>
              <p className="text-slate-600 leading-relaxed">
                Chat about a customer's issue right within the email thread. Private comments keep your internal discussions organized and separate from the customer's view.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h3>
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold mb-2">How does AI triage work?</h4>
            <p className="text-slate-600">Inboxly uses advanced LLMs to read incoming emails, determine the subject matter, and tag them appropriately based on your team's custom rules.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold mb-2">Can we keep using Gmail or Outlook?</h4>
            <p className="text-slate-600">Yes! Inboxly syncs seamlessly with your existing email providers. You can respond from Inboxly or your favorite client; everything stays in sync.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h4 className="font-bold mb-2">When do you launch?</h4>
            <p className="text-slate-600">We are currently in a closed beta with a few selected teams. Join the waitlist to be notified when we open up to more users in Q3 2024.</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="waitlist" className="bg-blue-600 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to reclaim your inbox?</h2>
          <p className="text-blue-100 text-xl mb-10">Join the waitlist today and get priority access when we launch.</p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your work email"
              required
              className="flex-grow px-5 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-white bg-white/10 text-white placeholder:text-blue-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-100 transition shadow-lg disabled:opacity-70"
            >
              {status === 'loading' ? 'Joining...' : 'Get Early Access'}
            </button>
          </form>
          {status === 'success' && (
            <p className="mt-4 text-blue-100 font-medium">✨ Thanks! We&apos;ll be in touch.</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-lg font-bold">Inboxly</span>
          </div>
          <div className="text-slate-400 text-sm">
            © 2024 Inboxly AI. All rights reserved. Built for modern support teams.
          </div>
        </div>
      </footer>
    </div>
  );
}
