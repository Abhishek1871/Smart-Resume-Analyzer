# Resume Parser AI

Extracts structured data from resume text following strict rules.

## Usage

```bash
# From file
python resume_parser.py resume.txt

# From stdin
cat resume.txt | python resume_parser.py -

# In Python
from resume_parser import parse_resume

result = parse_resume(pdf_text)
print(result)
```

## Output Format

```json
{
  "name": "Full Name",
  "email": "email@example.com",
  "phone": "+1 (555) 123-4567",
  "skills": ["JavaScript", "Python", "React"],
  "summary": "Professional summary text",
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "duration": "Jan 2020 - Present"
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Science",
      "college": "University Name",
      "year": "2018"
    }
  ]
}
```

## Features

- **Name Extraction**: Extracts full name from top of resume, ignoring emails/usernames
- **Email Extraction**: Standard email pattern matching
- **Phone Extraction**: Multiple phone number formats
- **Skills Extraction**: Technical skills with normalization (e.g., "Node" → "Node.js", "JS" → "JavaScript")
- **Summary Extraction**: From "Summary", "Profile", "About" sections
- **Experience Extraction**: Job title, company, and duration
- **Education Extraction**: Degree, college, and year
- **PDF Text Cleaning**: Fixes broken words, removes extra symbols

## Skills Normalization

Common abbreviations are automatically normalized:
- `JS` → `JavaScript`
- `Node`/`NodeJS` → `Node.js`
- `ReactJS` → `React`
- `py` → `Python`
- `Postgres` → `PostgreSQL`
- etc.

## Requirements

- Python 3.6+
- No external dependencies (uses only standard library)
