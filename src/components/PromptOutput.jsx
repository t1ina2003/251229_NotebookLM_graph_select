import React, { useState } from 'react';
import './PromptOutput.css';

const PromptOutput = ({ promptChinese, promptEnglish }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="prompt-output-column">
            <h2 className="output-title">
                <span className="lightning-icon">⚡</span> Output prompt
            </h2>

            <div className="prompt-card">
                <div className="prompt-header">
                    <span>繁體中文指令</span>
                    <button className="copy-btn" onClick={() => handleCopy(promptChinese)}>
                        {copied ? '已複製' : '複製'}
                    </button>
                </div>
                <div className="prompt-content">
                    {promptChinese}
                </div>
            </div>

            <div className="prompt-card">
                <div className="prompt-header">
                    <span>ENGLISH COMMAND</span>
                    <button className="copy-btn" onClick={() => handleCopy(promptEnglish)}>
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
                <div className="prompt-content english">
                    {promptEnglish}
                </div>
            </div>
        </div>
    );
};

export default PromptOutput;
