import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getWorkflowLogs,
} from "../services/workflowService";

function WorkflowLogs() {
  const { workflowId } = useParams();

  const [logs, setLogs] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const data =
          await getWorkflowLogs(
            workflowId
          );

        setLogs(data);
      } catch (error) {
        console.error(
          "Failed to load workflow logs:",
          error
        );

        setError(
          "Unable to load workflow logs."
        );
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, [workflowId]);

  if (loading) {
    return (
      <p>
        Loading logs...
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

  return (
    <div>

      <Link
        to={`/workflows/${workflowId}`}
      >
        ← Back to Workflow
      </Link>

      <h1>
        Workflow Execution Logs
      </h1>

      {logs.length === 0 ? (

        <p>
          No execution logs found.
        </p>

      ) : (

        logs.map((log) => (

          <div
            key={log.id}
          >

            <p>
              Status:
              {log.status}
            </p>

            <p>
              Message:
              {log.message}
            </p>

            <p>
              Created:
              {log.created_at}
            </p>

          </div>

        ))

      )}

    </div>
  );
}

export default WorkflowLogs;