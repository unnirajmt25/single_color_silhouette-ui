import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Terms.css';

const Terms = () => {
    const navigate = useNavigate();

    return (
        <div className="terms-container">
            <nav className="terms-navbar">
                <div className="terms-logo" onClick={() => navigate('/home')}>VITA.3.0</div>
                <div className="terms-nav-links">
                    <button onClick={() => navigate('/home')} className="nav-back">Back to Home</button>
                </div>
            </nav>

            <header className="terms-hero">
                <h1>📄 AI TEAM – <span>TERMS & CONDITIONS</span></h1>
                <p className="hero-subtitle">(iDynamics – AI Project Governance Policy)</p>
            </header>

            <main className="terms-content">
                <section className="terms-section">
                    <h2>1. 📌 Purpose</h2>
                    <p>This document defines the terms and conditions governing the use, development, deployment, and management of AI systems created by the iDynamics AI Team. It ensures:</p>
                    <ul>
                        <li>Responsible AI usage</li>
                        <li>Data security</li>
                        <li>Quality control</li>
                        <li>Compliance with company standards</li>
                    </ul>
                </section>

                <section className="terms-section">
                    <h2>2. 👥 Scope</h2>
                    <p>These terms apply to all employees working with AI tools, developers, designers, QA teams, and internal stakeholders. Covered systems include:</p>
                    <ul>
                        <li>Image Upscale Pipelines (Face / Hybrid / Illustration)</li>
                        <li>Vectorization Tools</li>
                        <li>AI Chatbots (RAG systems, SOP assistants)</li>
                        <li>Automation Tools (mockup, QA, email AI)</li>
                    </ul>
                </section>

                <section className="terms-section">
                    <h2>3. 🔐 Data Usage & Privacy</h2>
                    <div className="sub-section">
                        <h3>3.1 Data Ownership</h3>
                        <p>All data used in AI systems belongs to iDynamics or its clients. Unauthorized use, copying, or distribution is strictly prohibited.</p>
                    </div>
                    <div className="sub-section">
                        <h3>3.2 Confidential Data</h3>
                        <p>Customer artwork, logos, and order data must remain confidential. AI outputs must not expose or leak sensitive information.</p>
                    </div>
                    <div className="sub-section">
                        <h3>3.3 Data Handling Rules</h3>
                        <ul>
                            <li>No external uploads (unless approved)</li>
                            <li>No training on customer data without authorization</li>
                            <li>Local/offline processing preferred where possible</li>
                        </ul>
                    </div>
                </section>

                <section className="terms-section">
                    <h2>4. 🤖 AI Model Usage</h2>
                    <div className="sub-section">
                        <h3>4.1 Approved Models</h3>
                        <p>Only approved models may be used, including internal trained models (Build From Scratch) & verified open-source models.</p>
                    </div>
                    <div className="sub-section">
                        <h3>4.2 Restrictions</h3>
                        <p>No use of AI tools that modify customer designs unintentionally, introduce hallucinated elements, or reduce accuracy of original artwork.</p>
                    </div>
                    <div className="sub-section">
                        <h3>4.3 Accuracy Requirement</h3>
                        <p>AI outputs must preserve original design integrity, especially for logos, typography, and brand elements.</p>
                    </div>
                </section>

                <section className="terms-section">
                    <h2>5. 🎨 Artwork & Design Integrity</h2>
                    <p>AI must <strong>NOT</strong> add/remove design elements, change proportions or layout, or alter text content.</p>
                    <p>AI <strong>SHOULD</strong> convert to clean silhouette, maintain exact shape accuracy, and follow vendor print specifications.</p>
                </section>

                <section className="terms-section">
                    <h2>6. ⚙️ System Usage Guidelines</h2>
                    <div className="sub-section">
                        <h3>6.1 Internal Tools</h3>
                        <p>Use only company-approved AI tools and pipelines. Follow SOPs for each workflow.</p>
                    </div>
                    <div className="sub-section">
                        <h3>6.2 Automation</h3>
                        <p>Automation must be verified before production use and reviewed by the QA team.</p>
                    </div>
                    <div className="sub-section">
                        <h3>6.3 Access Control</h3>
                        <p>Role-based access must be enforced. Unauthorized system access is prohibited.</p>
                    </div>
                </section>

                <section className="terms-section">
                    <h2>7. ✅ Quality Assurance (QA)</h2>
                    <p>All AI outputs must go through QA checks for color accuracy, text correctness, layout validation, and vendor compliance. Common error checks include color mismatch, typo errors, and incorrect labeling.</p>
                </section>

                <section className="terms-section">
                    <h2>8. ⚠️ Risk & Limitations</h2>
                    <p>AI systems may produce incorrect outputs, misinterpret complex designs, or fail in edge cases. Therefore, <strong>human validation is mandatory</strong>. AI is an assistive tool, not a final authority.</p>
                </section>

                <section className="terms-section">
                    <h2>9. 🛠 Development Guidelines</h2>
                    <div className="sub-section">
                        <h3>9.1 Model Training</h3>
                        <p>Use clean, verified datasets. Avoid biased or low-quality data. Maintain dataset documentation.</p>
                    </div>
                    <div className="sub-section">
                        <h3>9.2 Version Control</h3>
                        <p>All AI models and code must be versioned. Changes must be documented.</p>
                    </div>
                    <div className="sub-section">
                        <h3>9.3 Testing</h3>
                        <p>Every update must be tested before deployment.</p>
                    </div>
                </section>

                <section className="terms-section">
                    <h2>10. 🔄 Continuous Improvement</h2>
                    <p>AI systems must be monitored regularly, improved based on feedback, and updated with new datasets.</p>
                </section>

                <section className="terms-section highlight-red">
                    <h2>11. 🚫 Prohibited Activities</h2>
                    <p>Strictly prohibited:</p>
                    <ul>
                        <li>Using AI for unauthorized external work</li>
                        <li>Sharing internal tools/models outside the company</li>
                        <li>Training models on copyrighted/client data without approval</li>
                        <li>Bypassing QA processes</li>
                    </ul>
                </section>

                <section className="terms-section">
                    <h2>12. 📊 Monitoring & Logging</h2>
                    <p>All AI activities may be logged for usage tracking, error tracking, and output validation. Logs will be used for performance improvement and accountability.</p>
                </section>

                <section className="terms-section">
                    <h2>13. ⚖️ Compliance</h2>
                    <p>All users must comply with company policies, data protection standards, and client confidentiality agreements. Violation may result in access restriction or disciplinary action.</p>
                </section>

                <section className="terms-section acknowledgment">
                    <h2>14. 🧾 Acceptance</h2>
                    <p>By using AI tools developed by the iDynamics AI Team, users agree to follow all terms listed above, use AI responsibly, and maintain quality and confidentiality.</p>
                </section>

                <section className="terms-section version-info">
                    <h2>15. 📅 Version</h2>
                    <div className="version-details">
                        <p><strong>Version:</strong> 3.0</p>
                        <p><strong>Effective Date:</strong> March 20, 2026</p>
                        <p><strong>Maintained by:</strong> AI R&D Team – iDynamics</p>
                    </div>
                </section>
            </main>

            <footer className="terms-footer">
                <p>&copy; 2026 VITA.3.0 | iDynamics AI Governance</p>
            </footer>
        </div>
    );
};

export default Terms;
