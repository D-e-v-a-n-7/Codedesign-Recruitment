// src/App.jsx
import React, { useState } from 'react';
import CodeExportPopup from './components/CodeExportPopup';

// Add a little CSS here for the main button to match the overall dark theme
// For the final project, you might put this style in App.css or index.css
const buttonStyle = {
    padding: '10px 16px',
    backgroundColor: '#333333',
    color: '#ffffff',
    border: '1px solid #555555',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
};

const App = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    return (
        <div className="App">
            {/* The 'EXPORT CODE' button from the first screenshot */}
            <button
                style={buttonStyle}
                onClick={() => setIsPopupOpen(true)}
            >
                EXPORT CODE
            </button>

            {/* Render the popup if the state is true */}
            {isPopupOpen && (
                <CodeExportPopup onClose={() => setIsPopupOpen(false)} />
            )}

            {/* NOTE: You should implement the 'references' panel (Button, Checkbox, Icon states)
               as a separate UI element in your main Figma canvas (the dark background)
               to exactly match the provided design. I have focused on the popup logic. */}
        </div>
    );
};

export default App;