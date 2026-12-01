function ProjectPreview({ project }) {
  const projectContent = {
    aetherflow: (
      <div className="preview-dashboard preview-dashboard-flow">
        <aside className="preview-rail">
          <span className="preview-rail-mark">AF</span>
          <i className="is-current" />
          <i />
          <i />
          <i />
        </aside>
        <div className="preview-workspace">
          <div className="preview-heading">
            <div>
              <span className="preview-eyebrow">ORCHESTRATION</span>
              <strong>Workflow overview</strong>
            </div>
            <span className="preview-pill">Execution</span>
          </div>
          <div className="preview-workflow">
            <span>API</span><i /><span>Scheduler</span><i /><span>Worker</span>
          </div>
          <div className="preview-metric-row">
            <div><span>QUEUE</span><i /><i className="short" /></div>
            <div><span>WORKERS</span><i /><i className="short" /></div>
            <div><span>JOB STATE</span><i /><i className="short" /></div>
          </div>
          <div className="preview-job-rows">
            <span className="preview-eyebrow">RECENT JOBS</span>
            <div><i className="preview-state queued" /><span /><b>QUEUED</b></div>
            <div><i className="preview-state running" /><span /><b>RUNNING</b></div>
            <div><i className="preview-state complete" /><span /><b>COMPLETE</b></div>
          </div>
        </div>
      </div>
    ),
    assistly: (
      <div className="preview-support-layout">
        <aside className="preview-conversations">
          <span className="preview-eyebrow">CONVERSATIONS</span>
          <div className="preview-search">Search inbox</div>
          <div className="preview-conversation is-current"><i /><span /><span /></div>
          <div className="preview-conversation"><i /><span /><span /></div>
          <div className="preview-conversation"><i /><span /><span /></div>
          <div className="preview-conversation"><i /><span /><span /></div>
        </aside>
        <div className="preview-support-thread">
          <div className="preview-heading">
            <div><span className="preview-eyebrow">SUPPORT INBOX</span><strong>Conversation</strong></div>
            <span className="preview-pill">Needs review</span>
          </div>
          <div className="preview-chat-lines">
            <div className="preview-bubble customer"><i /><i /></div>
            <div className="preview-bubble agent"><i /><i className="short" /></div>
            <div className="preview-suggestion"><span>SUGGESTED REPLY</span><i /><i className="short" /></div>
          </div>
          <div className="preview-escalation"><span>Escalation review</span><b>Human support</b></div>
        </div>
      </div>
    ),
    minicloud: (
      <div className="preview-cloud-layout">
        <div className="preview-cloud-main">
          <div className="preview-heading">
            <div><span className="preview-eyebrow">CONTROL PLANE</span><strong>Deployments</strong></div>
            <span className="preview-pill">Verification pending</span>
          </div>
          <div className="preview-deployment-card">
            <div className="preview-deployment-title"><i /><span>Deployment request</span><b>Pending</b></div>
            <div className="preview-deployment-flow">
              <span><i />API</span><i /><span><i />Worker</span><i /><span><i />Cluster</span>
            </div>
          </div>
          <div className="preview-service-row"><span>Services</span><i /><i /><i /></div>
        </div>
        <aside className="preview-cloud-side">
          <span className="preview-eyebrow">OPERATIONS</span>
          <div><i /> Deploy</div>
          <div><i /> Scale</div>
          <div><i /> Roll back</div>
          <span className="preview-cloud-label">CONTAINER WORKLOADS</span>
          <div className="preview-cloud-box"><i /><span /></div>
        </aside>
      </div>
    ),
    'yourbuddy-ai': (
      <div className="preview-buddy-layout">
        <aside className="preview-chat-history">
          <span className="preview-buddy-mark">YB</span>
          <span className="preview-eyebrow">CHAT HISTORY</span>
          <div className="preview-history-row is-current"><i /><i /></div>
          <div className="preview-history-row"><i /><i /></div>
          <div className="preview-history-row"><i /><i /></div>
          <div className="preview-history-row"><i /><i /></div>
        </aside>
        <div className="preview-buddy-chat">
          <div className="preview-heading">
            <div><span className="preview-eyebrow">DOCUMENT Q&A</span><strong>Ask your document</strong></div>
            <span className="preview-pill">PDF context</span>
          </div>
          <div className="preview-document"><span className="preview-file-icon">PDF</span><span /><span /></div>
          <div className="preview-buddy-message user"><i /><i className="short" /></div>
          <div className="preview-buddy-message assistant"><i /><i /><i className="short" /></div>
        </div>
      </div>
    ),
    'hiver-ai-support': (
      <div className="preview-hiver-layout">
        <div className="preview-ticket-column">
          <span className="preview-eyebrow">SUPPORT TICKET</span>
          <div className="preview-ticket-card">
            <span className="preview-ticket-index">TICKET</span>
            <i /><i /><i className="short" />
            <div className="preview-intent"><span>INTENT CLASSIFICATION</span><b>Classified</b></div>
          </div>
        </div>
        <div className="preview-response-column">
          <div className="preview-suggestion"><span>SUGGESTED RESPONSE</span><i /><i /><i className="short" /></div>
          <div className="preview-decision"><span>ESCALATION DECISION</span><div><b>Reply</b><b>Escalate</b></div></div>
        </div>
      </div>
    ),
    'study-helper': (
      <div className="preview-study-layout">
        <aside className="preview-study-nav">
          <span className="preview-study-mark">S</span>
          <div className="is-current"><i />Overview</div>
          <div><i />Notes</div>
          <div><i />Assignments</div>
        </aside>
        <div className="preview-study-main">
          <div className="preview-heading">
            <div><span className="preview-eyebrow">STUDENT WORKSPACE</span><strong>Study dashboard</strong></div>
            <span className="preview-pill">Notes & tasks</span>
          </div>
          <div className="preview-study-cards">
            <div className="preview-notes-card"><span>NOTES LIBRARY</span><i /><i /><i className="short" /></div>
            <div className="preview-assignment-card"><span>ASSIGNMENTS</span><div><i /><i /></div><div><i /><i /></div><div><i /><i /></div></div>
          </div>
        </div>
      </div>
    ),
  }

  return (
    <div className={`product-preview product-preview-${project.id}`} aria-hidden="true">
      <div className="preview-window-bar">
        <span className="preview-product-name">{project.title}</span>
        <span className="preview-concept-label">UI CONCEPT</span>
      </div>
      {projectContent[project.id]}
    </div>
  )
}

export default ProjectPreview
