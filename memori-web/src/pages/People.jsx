
import { useState } from "react";

function People() {
  const [enabled, setEnabled] = useState(
    () => localStorage.getItem("memori-people-consent") === "true"
  );

  const [showInfo, setShowInfo] = useState(false);

  const enablePeople = () => {
    localStorage.setItem("memori-people-consent", "true");
    setEnabled(true);
  };

  const disablePeople = () => {
    localStorage.removeItem("memori-people-consent");
    setEnabled(false);
  };

  return (
    <section className="people-page">

      <div className="ai-intro">
        <div>
          <span className="ai-eyebrow">♡ PEOPLE MEMORIES</span>
          <h2>The people behind your memories.</h2>
          <p>
            Bring photographs of the same people together in one place.
          </p>
        </div>

        <div className="ai-intro-symbol">♡</div>
      </div>

      {!enabled ? (

        <div className="people-consent-card">

          <div className="people-icon">♡</div>

          <span className="ai-eyebrow">OPTIONAL FEATURE</span>

          <h2>Discover memories with people</h2>

          <p>
            With your permission, MEMORI will eventually be able to
            group photographs containing the same person.
            You can choose whether to use this feature.
          </p>

          <div className="people-privacy-list">
            <div>✓ People grouping is optional.</div>
            <div>✓ You control whether this feature is enabled.</div>
            <div>✓ You can disable it later.</div>
            <div>✓ Face recognition is not running in this demo.</div>
          </div>

          <button className="ai-primary-button" onClick={enablePeople}>
            Enable demo preview
          </button>

          <span className="people-disclaimer">
            This only saves your demo preference in this browser.
            It does not process photographs or create face profiles.
          </span>

        </div>

      ) : (

        <div className="people-enabled-card">

          <div className="people-enabled-heading">
            <div>
              <span className="ai-eyebrow">DEMO PREVIEW</span>
              <h2>People grouping enabled</h2>
              <p>
                Your preference is enabled. Actual people grouping
                will be available after the AI service is integrated.
              </p>
            </div>

            <span className="people-status">Enabled</span>
          </div>

          <div className="people-placeholder">
            <span>♡</span>
            <h3>Your people memories will appear here.</h3>
            <p>
              No face recognition or person identification
              is currently performed.
            </p>
          </div>

          <button className="people-disable-button" onClick={disablePeople}>
            Disable people grouping
          </button>

        </div>

      )}

      <button
        className="people-info-button"
        onClick={() => setShowInfo(!showInfo)}
      >
        {showInfo ? "Hide privacy information" : "Learn about privacy"}
      </button>

      {showInfo && (
        <div className="people-privacy-info">
          <h3>Your privacy matters</h3>
          <p>
            Future face grouping will require a separate AI integration,
            explicit consent, protected face embeddings and controls
            to disable grouping and delete associated data.
            Enabling this demo does not grant those capabilities.
          </p>
        </div>
      )}

    </section>
  );
}

export default People;

