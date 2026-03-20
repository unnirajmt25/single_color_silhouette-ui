import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
    const images = [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    ]

    return (
        <div className="home-container">
            <nav className="home-navbar">
                <div className="home-logo">VITA.3.0</div>
                <div className="home-nav-links">
                    <a href="#projects">AI TEAM RESERVED</a>
                    <Link to="/about">About</Link>
                    <a href="#contact">Project</a>
                </div>
            </nav>

            <section className="home-hero">
                <h1>Typography Photo, <br /> <span>Elegant For Design Style</span></h1>
                <p>
                    Single Color is an AI-powered tool that converts your images into clean, high-contrast, single-color silhouette artwork
                </p>
                <a href="#cta" className="cta-button">
                    Get Started Now <span className="arrow">→</span>
                </a>
            </section>

            <section className="home-gallery">
                {images.map((img, idx) => (
                    <div key={idx} className="gallery-image-wrapper">
                        <img src={img} alt={`Gallery item ${idx + 1}`} />
                    </div>
                ))}
            </section>

            <footer className="home-sections">
                <div className="home-section-item">
                    <h3>Single Color Maker</h3>
                    <p>
                        Transform any image into bold, high-contrast black-and-white artwork
                        with sharp edges and solid fills, perfectly suited for screen printing workflows.
                    </p>
                </div>
                <div className="home-section-item">
                    <h3>Image to Silhouette</h3>
                    <p>
                        Convert complex visuals into clean, single-color designs by removing gradients,
                        shadows, and unnecessary elements while preserving the core shape and impact.
                    </p>
                </div>
                <div className="home-section-item">
                    <h3>Built for Precision Output</h3>
                    <p>
                        Generate consistent, print-ready silhouettes with closed paths, smooth contours,
                        and balanced line weight-ensuring flawless results for textile and stencil production.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Home
