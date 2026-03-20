import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
    const navigate = useNavigate();

    return (
        <div className="about-container">
            <nav className="about-navbar">
                <div className="about-logo" onClick={() => navigate('/home')}>VITA.3.0</div>
                <div className="about-nav-links">
                    <button onClick={() => navigate('/home')} className="nav-back">Back to Home</button>
                </div>
            </nav>

            <header className="about-hero">
                <div className="hero-content">
                    <h1>Single Color – <span>Image to Silhouette</span></h1>
                    <p className="hero-subtitle">
                        An AI-powered tool that converts your images into clean, high-contrast, single-color silhouette artwork.
                    </p>
                </div>
            </header>

            <main className="about-content">
                <section className="about-intro-section">
                    <div className="intro-card">
                        <p>
                            Single Color is specifically designed for <strong>textile printing workflows</strong>, where designs must be reduced to a single color without losing clarity or impact.
                        </p>
                        <p>
                            By using a fine-tuned , the system intelligently analyzes your image and removes unnecessary details such as gradients, shadows, and color variations.
                        </p>
                    </div>
                </section>

                <div className="about-grid">
                    <section className="about-card what-it-does">
                        <h3>What This Tool Does</h3>
                        <ul>
                            <li>Transforms any uploaded image into a monochrome silhouette</li>
                            <li>Eliminates gradients, gray tones, and complex color information</li>
                            <li>Converts details into clean, vector-style shapes</li>
                            <li>Ensures closed paths suitable for stencil and screen production</li>
                            <li>Maintains strong visual contrast for high-quality prints</li>
                        </ul>
                    </section>

                    <section className="about-card output-style">
                        <h3>Output Style</h3>
                        <ul>
                            <li>Pure black artwork on a white background</li>
                            <li>No shading, gradients, or soft transitions</li>
                            <li>Thick, consistent line weight for durability in printing</li>
                            <li>Solid black fills with clean, sharp edges</li>
                            <li>Flat, minimalist style similar to bold comic or ink illustrations</li>
                            <li>No broken lines or gaps, ensuring print-ready results</li>
                        </ul>
                    </section>
                </div>

                <section className="how-to-use">
                    <h2>How to Use</h2>
                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-text">
                                <h4>Upload Image</h4>
                                <p>Drag and drop your image or select it from your device.</p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-text">
                                <h4>Adjust Settings (Optional)</h4>
                                <ul className="settings-list">
                                    <li><strong>Steps:</strong> Controls processing detail (higher = more refined)</li>
                                    <li><strong>Guidance:</strong> Influences how closely the output follows the input</li>
                                    <li><strong>LoRA Strength:</strong> Adjusts the intensity of the silhouette effect</li>
                                </ul>
                                <div className="modes">
                                    <span className="mode-badge">Fast → quicker results</span>
                                    <span className="mode-badge">Quality → more refined output</span>
                                </div>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-text">
                                <h4>Preview Result</h4>
                                <p>Use the comparison slider to see before and after changes.</p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">4</div>
                            <div className="step-text">
                                <h4>Download</h4>
                                <p>Export your final silhouette as a PNG, ready for screen printing.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="about-grid secondary">
                    <section className="about-card use-cases">
                        <h3>Best Use Cases</h3>
                        <ul>
                            <li>T-shirt and apparel printing</li>
                            <li>Logo simplification</li>
                            <li>Merchandising graphics</li>
                            <li>Sticker and stencil creation</li>
                            <li>Branding elements requiring single-color output</li>
                        </ul>
                    </section>

                    <section className="about-card tips">
                        <h3>Tips for Best Results</h3>
                        <ul>
                            <li>Use high-resolution, clear images</li>
                            <li>Choose images with strong contrast between subject and background</li>
                            <li>Avoid overly complex or low-light images for cleaner outputs</li>
                            <li>Simple compositions produce the best silhouettes</li>
                        </ul>
                    </section>
                </div>

                <section className="why-use-section">
                    <div className="why-card">
                        <h3>Why Use Single Color?</h3>
                        <p>
                            Creating print-ready single-color artwork manually can be time-consuming and requires design expertise.
                            This tool automates the entire process, delivering consistent, production-ready results in seconds—saving time while maintaining professional quality.
                        </p>
                    </div>
                </section>
            </main>

            <footer className="about-footer">
                <p>&copy; 2026 VITA.3.0 | MachinaFusion AI</p>
            </footer>
        </div>
    );
};

export default About;
