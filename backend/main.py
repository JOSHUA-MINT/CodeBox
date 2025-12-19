from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import engine  # Use the engine.py file we just made

app = FastAPI()

# 1. Enable CORS (Allows your browser to talk to this server)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow any origin for development
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Define what data we accept (JSON)
class CodeRequest(BaseModel):
    code: str

# 3. The Endpoint: POST /execute
@app.post("/execute")
def execute_code(request: CodeRequest):
    if not request.code.strip():
        return {"output": "Error: Code is empty."}
    
    # Call the engine
    try:
        result = engine.run_code(request.code)
        return {"output": result}
    except Exception as e:
        return {"output": f"Server Error: {str(e)}"}

# 4. Health Check
@app.get("/")
def home():
    return {"status": "CodeBox API is running"}