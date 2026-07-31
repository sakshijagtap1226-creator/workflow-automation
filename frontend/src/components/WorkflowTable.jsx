import { Link } from "react-router-dom";

function WorkflowTable({

  workflows,

  onExecute

}) {

  return (

    <div className="table-container">

      <table className="workflow-table">

        <thead>

          <tr>

            <th>Name</th>
            <th>Status</th>
            <th>Last Run</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {workflows.length === 0 ? (

            <tr>

              <td
                colSpan="4"
                className="empty-row"
              >
                No workflows found.
              </td>

            </tr>

          ) : (

            workflows.map((workflow) => (

              <tr key={workflow.id}>

                <td>{workflow.name}</td>

                <td>

                  <span
                    className={`status ${workflow.status.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {workflow.status}
                  </span>

                </td>

                <td>{workflow.last_run}</td>

                <td>

                  <Link
                    className="table-link"
                    to={`/workflows/${workflow.id}`}
                  >
                    View
                  </Link>

                  <button
                    className="table-button"
                    onClick={() => onExecute(workflow.id)}
                  >
                    Execute
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default WorkflowTable;