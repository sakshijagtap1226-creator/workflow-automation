from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/workflow",
    tags=["Workflow"]
)


class WorkflowRequest(BaseModel):
    workflow_name: str
    description: str


@router.get("/")
def workflow_home():
    return {
        "message": "Workflow API is working"
    }


@router.get("/list")
def get_workflows():
    return {
        "workflows": []
    }


@router.post("/create")
def create_workflow(workflow: WorkflowRequest):
    return {
        "message": "Workflow created successfully",
        "workflow": workflow
    }