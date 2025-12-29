import React from 'react';
import './SelectionColumn.css';

const SelectionColumn = ({ title, options, selectedId, onSelect, stepNumber }) => {
    return (
        <div className="selection-column">
            <h2 className="step-title">
                <span className="step-number">{stepNumber}.</span> {title}
            </h2>
            <div className="options-list">
                {options.map((option) => (
                    <div
                        key={option.id}
                        className={`option-card ${selectedId === option.id ? 'active' : ''}`}
                        onClick={() => onSelect(option.id)}
                    >
                        <div className="option-icon-wrapper">
                            {/* Simple conditional icons or passed icons could go here. 
                   For now using generic icons or text cues as per design. 
                   In a real app, I'd bring in lucide-react or similar.
                   Using CSS pseudo-elements or text for simplicity/speed if icons aren't provided.
                   Selected: {option.icon} 
               */}
                            <span className="material-symbol">{option.icon}</span>
                        </div>
                        <div className="option-content">
                            <h3>{option.label}</h3>
                            {option.desc && <p>{option.desc}</p>}
                        </div>
                        {option.id === 'notebooklm' && <span className="tag-recommended">推薦</span>}
                        {option.id === 'central' && <span className="tag-recommended">推薦</span>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SelectionColumn;
