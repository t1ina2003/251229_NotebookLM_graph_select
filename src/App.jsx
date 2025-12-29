import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SelectionColumn from './components/SelectionColumn';
import PromptOutput from './components/PromptOutput';
import { REQUIREMENTS, STYLES, LAYOUTS } from './data/constants';
import './App.css';

function App() {
  const [requirement, setRequirement] = useState(REQUIREMENTS[2].id); // Default: Professional Report
  const [style, setStyle] = useState(STYLES[3].id); // Default: Corporate Memphis
  const [layout, setLayout] = useState(LAYOUTS[1].id); // Default: Central Focus

  const [prompts, setPrompts] = useState({ zh: '', en: '' });

  useEffect(() => {
    generatePrompt();
  }, [requirement, style, layout]);

  const generatePrompt = () => {
    const reqData = REQUIREMENTS.find(r => r.id === requirement);
    const styleData = STYLES.find(s => s.id === style);
    const layoutData = LAYOUTS.find(l => l.id === layout);

    const zh = `資訊圖表設計。佈局採「${layoutData.label}」；風格要求「${styleData.label}」，採用${styleData.label.replace('風格', '')}插圖；配色柔和無輪廓線，呈現${reqData.desc.replace('適合', '')}的極簡感。`;

    // Simple English translation construction for demo purposes
    // In a real app, these mappings would be in the data objects
    const en = `Infographic design. Layout: ${layoutData.label.split(' ')[0]}. Visual Style: ${styleData.label.split(' ')[0]}, featuring ${styleData.label.split(' ')[0]} illustration. Flat color palette, no outlines, presenting a minimalist feel suitable for ${reqData.id}.`;

    setPrompts({ zh, en });
  };

  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <div className="selection-area">
          <SelectionColumn
            stepNumber="1"
            title="需求類型"
            options={REQUIREMENTS}
            selectedId={requirement}
            onSelect={setRequirement}
          />
          <SelectionColumn
            stepNumber="2"
            title="推薦風格"
            options={STYLES}
            selectedId={style}
            onSelect={setStyle}
          />
          <SelectionColumn
            stepNumber="3"
            title="佈局結構 (可選)"
            options={LAYOUTS}
            selectedId={layout}
            onSelect={setLayout}
          />
        </div>
        <PromptOutput
          promptChinese={prompts.zh}
          promptEnglish={prompts.en}
        />
      </div>
    </div>
  );
}

export default App;
