from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz
import os
import json
from dotenv import load_dotenv
from groq import Groq

app = Flask(__name__)
CORS(app)

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to AI Resume Analyzer Backend"
    })


@app.route("/upload", methods=["POST"])
def upload_resume():

    if "resume" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["resume"]

    pdf = fitz.open(stream=file.read(), filetype="pdf")

    resume_text = ""

    for page in pdf:
        resume_text += page.get_text()

    pdf.close()
    job_description = request.form.get("job_description", "").strip()
    if job_description:
        prompt = f"""
You are an ATS expert.

Compare the resume with the job description.

Return ONLY valid JSON.

Format:

{{
  "score": 92,
  "job_match": 90,
  "strengths": [
    "..."
  ],
  "matching_skills": [
    "..."
  ],
  "missing_skills": [
    "..."
  ],
  "suggestions": [
    "..."
  ]
}}

Resume:
{resume_text}

Job Description:
{job_description}
"""

    else:
        prompt = f"""
        You are an ATS expert.
        Analyze ONLY the resume.
        Return ONLY valid JSON.
        {{
            "score": 92,
            "strengths": [],
            "missing_skills": [],
            "suggestions": []
        }}
        Resume:
        {resume_text}
        """
    try:

        print("Sending request to Groq...")

        response = client.chat.completions.create(

            model="llama-3.1-8b-instant",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.2

        )

        result = response.choices[0].message.content.strip()

        result = result.replace("```json", "")
        result = result.replace("```", "")
        result = result.strip()

        analysis = json.loads(result)

        return jsonify({
            "filename": file.filename,
            "analysis": analysis
        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)