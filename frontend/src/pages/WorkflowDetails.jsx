import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getWorkflowById,
  triggerWorkflow,
} from "../services/workflowService";

function WorkflowDetails() {
  const { workflowId } = useParams();

  const [workflow, setWorkflow] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");
    const [triggering, setTriggering] =
  useState(false);

const [triggerMessage, setTriggerMessage] =
  useState("");

const handleTrigger = async () => {
  setTriggering(true);
  setTriggerMessage("");

  try {
    await triggerWorkflow(
      workflowId,
      {}
    );

    setTriggerMessage(
      "Workflow triggered successfully."
    );
  } catch (error) {
    console.error(
      "Workflow trigger failed:",
      error
    );

    setTriggerMessage(
      "Failed to trigger workflow."
    );
  } finally {
    setTriggering(false);
  }
};

  useEffect(() => {
    const loadWorkflow = async () => {
      try {
        const data =
          await getWorkflowById(workflowId);

        setWorkflow(data);
      } catch (error) {
        console.error(
          "Failed to load workflow:",
          error
        );

        setError(
          "Unable to load workflow."
        );
      } finally {
        setLoading(false);
      }
    };

    loadWorkflow();
  }, [workflowId]);

  if (loading) {
    return (
      <p>
        Loading workflow...
      </p>
    );
  }

  if (error) {
    return (
      <p>
        {error}
      </p>
    );
  }

  if (!workflow) {
    return (
      <p>
        Workflow not found.
      </p>
    );
  }

  return (
    <div>

      <Link to="/workflows">
        ← Back to Workflows
      </Link>

      <h1>
        {workflow.name}
      </h1>

      <p>
        Description:
        {workflow.description}
      </p>

      <p>
        Status:
        {workflow.status}
      </p>

      <button
        onClick={handleTrigger}
        disabled={triggering}
      >
        {triggering ? "Triggering..." : "Trigger Workflow"}
      </button>

      {triggerMessage && (
        <p>
          {triggerMessage}
        </p>
      )}

      <Link
  to={`/workflows/${workflowId}/logs`}
>
  View Execution Logs
</Link>

    </div>
  );
}

export default WorkflowDetails;
