id: agent_workflow_example
name: Example agent-assisted workflow
slug: example-agent-workflow
segment_id: segment_eu_smb
use_case_id: usecase_example
summary: One-sentence workflow summary.
trigger:
  event: example_event
  source_tool_id: tool_example
required_surfaces:
  - api
  - webhooks
  - audit_logs
  - human_approval
recommended_tools:
  primary:
    tool_id: tool_example
    reason: Source-backed reason this tool fits the workflow.
delegation_boundary:
  agent_can:
    - Draft updates from approved sources.
    - Suggest next actions.
  human_approval_required:
    - Sending external communication.
    - Deleting or merging records.
failure_modes:
  - Incorrect data.
  - Duplicate records.
  - Unapproved customer communication.
recovery_notes: Keep drafts in review, preserve history where possible, and start with a narrow rollout.
