'use client';
import React from 'react';
import Link from 'next/link';

const TEAM_MEMBERS = [
    {
        name: "Team Lead",
        role: "Full Stack Developer",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
        bio: "Led the development of the CampusBites platform."
    },
    {
        name: "Frontend Dev",
        role: "UI/UX Designer",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
        bio: "Designed the beautiful interface and animations."
    },
    {
        name: "Backend Dev",
        role: "Database Architect",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
        bio: "Ensured robust data sync and API performance."
    },
    {
        name: "QA Specialist",
        role: "Testing & Security",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Molly",
        bio: "Verified security integrations and payment flows."
    }
];

export default function TeamPage() {
    return (
        <div className="container animate-fade-in" style={{ padding: '40px 20px', paddingBottom: '100px', textAlign: 'center' }}>

            {/* Brand / Logo Section */}
            <div style={{ marginBottom: '40px' }}>
                <img
                    src="/logo.png"
                    alt="Civic Warriors"
                    style={{ width: '120px', height: '120px', objectFit: 'contain', borderRadius: '50%', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', background: 'white', padding: '10px' }}
                />
                <h1 style={{ fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(45deg, #FF5E3A, #FF2E63)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: '20px 0 10px' }}>
                    Civic Warriors
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                    The minds behind CampusBites 🍔
                </p>
            </div>

            {/* Team Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', marginTop: '60px' }}>
                {TEAM_MEMBERS.map((member, i) => (
                    <div key={i} className="card animate-scale-up" style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'transform 0.3s' }}>
                        <img
                            src={member.image}
                            alt={member.name}
                            style={{ width: '120px', height: '120px', borderRadius: '50%', marginBottom: '24px', background: '#f5f5f5' }}
                        />
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>{member.name}</h3>
                        <span className="badge badge-info" style={{ marginBottom: '16px' }}>{member.role}</span>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                            {member.bio}
                        </p>
                    </div>
                ))}
            </div>

            {/* Back Button */}
            <div style={{ marginTop: '80px' }}>
                <Link href="/" className="btn btn-secondary">
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
