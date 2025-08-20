"use client"

import { useState } from 'react';
import { TABS } from '../lib/constants';
import { useModelInfo } from '../hooks/useModelInfo';
import { usePrediction } from '../hooks/usePrediction';

import ModelInfo from '../components/ui/ModelInfo';
import TabNavigation from '../components/ui/TabNavigation';
import ErrorDisplay from '../components/ui/ErrorDisplay';
import ResultsTable from '../components/ui/ResultsTable';
import LoadingSpinner from '../components/common/LoadingSpinner';

import SinglePrediction from '../components/prediction/SinglePrediction';
import BatchPrediction from '../components/prediction/BatchPrediction';
import FileUpload from '../components/prediction/FileUpload';

export default function Home() {
  const [activeTab, setActiveTab] = useState(TABS.SINGLE);
  
  const { modelInfo, loading: modelLoading } = useModelInfo();
  const {
    loading,
    results,
    error,
    handleSinglePrediction,
    handleBatchPrediction,
    handleFilePrediction,
    exportResults,
    showStats,
    clearError
  } = usePrediction();

  return (
    <div className="main-container">
      {/* <section id="home" className="hero-section">
        <header className="app-header">
          <h1>BBB Permeability Prediction</h1>
          <p>Predict Blood-Brain Barrier permeability of small molecules using advanced machine learning</p>
        </header>
      </section> */}

      {/* <section id="about" className="about-section">
        <ModelInfo modelInfo={modelInfo} loading={modelLoading} />
      </section> */}

      <section id="prediction" className="prediction-section">
        <div className="prediction-container">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

          <div className="tab-content">
            {activeTab === TABS.SINGLE && (
              <SinglePrediction 
                onPredict={handleSinglePrediction}
                loading={loading}
              />
            )}

            {activeTab === TABS.BATCH && (
              <BatchPrediction 
                onPredict={handleBatchPrediction}
                loading={loading}
              />
            )}

            {activeTab === TABS.FILE && (
              <FileUpload 
                onPredict={handleFilePrediction}
                loading={loading}
              />
            )}
          </div>
        </div>
      </section>

      {loading && (
        <LoadingSpinner message="Processing your prediction..." />
      )}

      <ErrorDisplay error={error} onClear={clearError} />

      <section id="results" className="results-section">
        <ResultsTable 
          results={results}
          onExport={exportResults}
          onShowStats={showStats}
        />
      </section>
    </div>
  );
}