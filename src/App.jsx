import FeatureToggle from "./FeatureToggle";

function App() {
  return (
    <div>
      <h1>Feature Toggle Demo</h1>

      {/* Normal cases */}
      <FeatureToggle isEnabled={true} featureName="Adventure Sync" />
      <FeatureToggle isEnabled={false} featureName="High Resolution" />
      <FeatureToggle isEnabled={true} featureName="Notifications" />

      {/* Edge cases */}
      <FeatureToggle isEnabled={false} featureName="" />
      <FeatureToggle isEnabled={true} featureName={null} />
      <FeatureToggle isEnabled={false} featureName="123" />
    </div>
  );
}

export default App;
