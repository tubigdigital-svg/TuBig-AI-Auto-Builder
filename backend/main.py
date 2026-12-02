from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid

app = FastAPI(title="Customer Management System with Add customer", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

RECORDS: list[dict] = []

class RecordIn(BaseModel):
    title: str
    owner: str = "Operations"
    priority: str = "Normal"
    status: str = "Open"

class StatusPatch(BaseModel):
    status: str

@app.get("/health")
def health():
    return {"status": "ok", "service": "customer-management-system-with-add-cust"}

@app.get("/api/records")
def list_records():
    return {"items": RECORDS, "count": len(RECORDS)}

@app.post("/api/records", status_code=201)
def create_record(payload: RecordIn):
    item = {
        "id": str(uuid.uuid4()),
        "title": payload.title,
        "owner": payload.owner,
        "priority": payload.priority,
        "status": payload.status,
    }
    RECORDS.insert(0, item)
    return item

@app.patch("/api/records/{record_id}")
def update_status(record_id: str, patch: StatusPatch):
    for item in RECORDS:
        if item["id"] == record_id:
            item["status"] = patch.status
            return item
    raise HTTPException(status_code=404, detail="Record not found")
