import { TABS } from '../../lib/constants';

export default function TabNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: TABS.SINGLE, label: 'Single Prediction' },
    { id: TABS.BATCH, label: 'Batch Prediction' },
    { id: TABS.FILE, label: 'File Upload' }
  ];

  return (
    <div className="tab-navigation">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}