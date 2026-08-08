import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from resend import Emails
import resend

from models import ContactForm

load_dotenv()

resend.api_key = os.getenv("RESEND_API_KEY")
TO_EMAIL = os.getenv("TO_EMAIL")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Portfolio backend running"}


@app.post("/contact")
def contact(data: ContactForm):
    try:
        params = {
            "from": "Portfolio Contact <onboarding@resend.dev>",
            "to": [TO_EMAIL],
            "subject": f"Portfolio Contact from {data.name}",
            "html": f"""
                <h2>New Portfolio Contact</h2>

                <p><strong>Name:</strong> {data.name}</p>

                <p><strong>Email:</strong> {data.email}</p>

                <p><strong>Message:</strong></p>

                <p>{data.message}</p>
            """,
            "reply_to": data.email,
        }

        Emails.send(params)

        return {"success": True}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))