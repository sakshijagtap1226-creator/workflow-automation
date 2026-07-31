import { useEffect, useState } from "react";

import {
  getWorkflows,
  executeWorkflow,
} from "../services/workflowService";

import WorkflowTable from "../components/WorkflowTable";
import Loader from "../components/ui/Loader";
import ErrorMessage from "../components/ui/ErrorMessage";
import EmptyState from "../components/ui/EmptyState";

import {
  showSuccess,
  showError,
  showInfo,
} from "../utils/toast";

function Workflows() {

  const [workflows, setWorkflows] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    loadWorkflows();

  }, []);

  async function loadWorkflows() {

    try {

      const data = await getWorkflows();

      setWorkflows(data);

    }

    catch {

      setError("Unable to load workflows.");

    }

    finally {

      setLoading(false);

    }

  }

  async function handleExecute(id) {

    try {

      showInfo("Workflow execution started...");

      await executeWorkflow(id);

      showSuccess("Workflow executed successfully.");

    }

    catch {

      showError("Workflow execution failed.");

    }

  }

  if (loading)
    return <Loader />;

  if (error)
    return <ErrorMessage message={error} />;

  return (

    <div className="workflow-page">

      <h1>Workflows</h1>

      {

        workflows.length === 0

          ?

          <EmptyState
            message="No workflows available."
          />

          :

          <WorkflowTable
            workflows={workflows}
            onExecute={handleExecute}
          />

      }

    </div>

  );

}

export default Workflows;