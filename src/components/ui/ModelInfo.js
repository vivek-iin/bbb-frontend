export default function ModelInfo({ modelInfo, loading }) {
  if (loading) {
    return (
      <div className="model-info loading">
        <h2>Loading model information...</h2>
      </div>
    );
  }

  if (!modelInfo) {
    return null;
  }

  return (
    <div className="model-info">
      <h2>Model Information</h2>
      <div className="model-details">
        <p><strong>Model Type:</strong> {modelInfo.model_type}</p>
        <p><strong>Features:</strong> {modelInfo.feature_count}</p>
        <p><strong>Description:</strong> {modelInfo.description}</p>
      </div>
    </div>
  );
}