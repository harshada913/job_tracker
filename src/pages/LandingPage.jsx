import React from 'react';
import { Sparkles, Shield, Rocket, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LandingPage = ({ onNavigate }) => {
  const { user } = useAuth();

  return (
    <div style={{ paddingBottom: '60px' }}>
      {/* Hero Section */}
      <section style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '100px 20px 60px',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          borderRadius: '30px',
          fontSize: '0.875rem',
          color: 'var(--primary)',
          fontWeight: 600,
          marginBottom: '24px'
        }}>
          <Sparkles size={16} /> Powered by MERN & AI Assistance
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #ffffff 0%, #9ca3af 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Track Jobs Smarter.<br />
          <span style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent-cyan) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Land Offers Faster.
          </span>
        </h1>

        <p style={{
          fontSize: '1.15rem',
          color: 'var(--text-muted)',
          maxWidth: '650px',
          margin: '0 auto 40px',
          lineHeight: 1.6
        }}>
          Organize your job hunt in one sleek, real-time command center. Track status updates, save interview notes, and supercharge your career.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <button onClick={() => onNavigate('dashboard')} className="btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem' }}>
              Go to Your Dashboard <ArrowRight size={18} />
            </button>
          ) : (
            <>
              <button onClick={() => onNavigate('signup')} className="btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem' }}>
                Get Started Free <Rocket size={18} />
              </button>
              <button onClick={() => onNavigate('login')} className="btn-secondary" style={{ padding: '14px 32px', fontSize: '1.05rem' }}>
                Sign In
              </button>
            </>
          )}
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)',
              marginBottom: '20px'
            }}>
              <Rocket size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Real-time Kanban Tracker</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Categorize applications by status: Wishlist, Applied, Interview, Offer, or Rejected with instant status updates.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '32px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)',
              marginBottom: '20px'
            }}>
              <Sparkles size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>AI Career Helper</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Generate custom interview preparation tips and application summaries with built-in AI tools.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '32px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(168, 85, 247, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-purple)',
              marginBottom: '20px'
            }}>
              <Shield size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>JWT Secure & Private</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Your applications are strictly isolated to your user account using encrypted authentication.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
