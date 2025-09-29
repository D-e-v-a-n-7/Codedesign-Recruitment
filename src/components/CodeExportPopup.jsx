// src/components/CodeExportPopup.jsx
import React, { useState } from 'react';
import './CodeExportPopup.css';

// Reusable Checkbox Component for cleaner content
const CustomCheckbox = ({ label, defaultChecked, tag }) => (
    <div className="option-item">
        <label className="checkbox-container">
            <input type="checkbox" defaultChecked={defaultChecked} />
            <span className="checkmark"></span>
        </label>
        <label>{label}</label>
        {tag && <span className="zip-tag">{tag}</span>}
    </div>
);

// Content for the HTML & CSS Tab
const HtmlCssContent = () => (
    <>
        <div className="options-group">
            <CustomCheckbox
                label="Export as HTML & CSS"
                defaultChecked={true}
                tag="Zipped"
            />
        </div>
        <div className="options-group">
            <CustomCheckbox
                label="Include assets (images, styles, fonts, etc.)"
                defaultChecked={true}
            />
            <CustomCheckbox
                label="Include custom code"
                defaultChecked={true}
            />
        </div>
    </>
);

// Content for the NextJS Tab
const NextJsContent = () => (
    <>
        <div className="options-group">
            <CustomCheckbox
                label="Export as Next.js Project"
                defaultChecked={true}
                tag="Zipped"
            />
        </div>
        <div className="options-group">
            <CustomCheckbox
                label="Use app directory /app (Next.js v13+)"
                defaultChecked={true}
            />
            <CustomCheckbox
                label="Include assets locally (images, styles, fonts, etc.)"
                defaultChecked={true}
            />
            <CustomCheckbox
                label="Include custom code"
                defaultChecked={true}
            />
        </div>
    </>
);

const CodeExportPopup = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState('NextJS'); // 'HTML' or 'NextJS'

    const handleDownload = () => {
        const projectName = activeTab === 'HTML' ? 'HTML CSS Project' : 'Next.js Project';
        alert(`Downloading ${projectName}... (Simulated action)`);
        onClose();
    };

    const tabContent = {
        'HTML': {
            label: 'HTML & CSS',
            Component: HtmlCssContent,
            buttonText: 'Download HTML CSS Project',
        },
        'NextJS': {
            label: 'NextJS',
            Component: NextJsContent,
            buttonText: 'Download Next.js Project',
        },
    };

    const currentTab = tabContent[activeTab];

    return (
        <div className="popup-overlay" onClick={onClose}>
            <div className="popup-container" onClick={e => e.stopPropagation()}>
                <div className="popup-header">
                    <div>
                        <h3>Code Export</h3>
                        <p>Manage how you download your website's code.</p>
                    </div>
                    <button className="close-button" onClick={onClose}>
                        &times;
                    </button>
                </div>

                <div className="popup-tabs">
                    {Object.keys(tabContent).map((key) => (
                        <button
                            key={key}
                            className={`tab-button ${activeTab === key ? 'active' : ''}`}
                            onClick={() => setActiveTab(key)}
                        >
                            {tabContent[key].label}
                        </button>
                    ))}
                </div>

                <div className="popup-content">
                    <currentTab.Component />
                </div>

                <div className="popup-footer">
                    <button className="download-button" onClick={handleDownload}>
                        {currentTab.buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CodeExportPopup;