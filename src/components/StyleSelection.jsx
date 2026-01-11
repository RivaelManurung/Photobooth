import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { TEMPLATES } from '../constants';
import './SelectionScreens.css';
import './Templates.css'; // New file for template specific styles

export default function StyleSelection({ layoutCount, onSelect, onBack }) {
    return (
        <div className="selection-container">
            <div className="header-title">
                <div className="title-box wide">
                    <h1>PICK YOUR STYLE</h1>
                </div>
                <div className="subtitle-badge">
                    Koleksi Frame Kece untuk {layoutCount} Pose
                </div>
            </div>

            <div className="styles-grid">
                {TEMPLATES.map((template) => (
                    <div
                        key={template.id}
                        className="style-card"
                        onClick={() => onSelect(template)}
                    >
                        <div className="style-preview-wrapper">
                            {/* We reuse the generic structure but apply the specific theme class */}
                            <div
                                className={`preview-strip layout-${layoutCount} ${template.className || ''}`}
                                style={{
                                    backgroundColor: template.background,
                                    border: template.border || 'none'
                                }}
                            >
                                {/* For Film strip logic, we might need extra elements, handled by CSS pseudo-elements usually, 
                      but for React rendering of holes we might need a helper */}
                                <div className="strip-content">
                                    {[...Array(layoutCount)].map((_, i) => (
                                        <div key={i} className="mini-frame">
                                            {/* Placeholder content for preview */}
                                            <div className="placeholder-face">:)</div>
                                        </div>
                                    ))}
                                    <div className="mini-brand" style={{ color: template.textColor }}>MEMORIA</div>
                                </div>
                            </div>
                        </div>
                        <div className="style-label">
                            {template.name}
                        </div>
                    </div>
                ))}
            </div>

            <button className="back-button" onClick={onBack}>
                <ArrowLeft size={20} />
                KEMBALI
            </button>
        </div>
    );
}
