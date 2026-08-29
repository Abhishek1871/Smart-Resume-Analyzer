#!/usr/bin/env python3
"""
Resume Parser AI
Extracts structured data from resume text following strict rules.
"""

import re
import json
import sys
from typing import List, Dict, Any


class ResumeParser:
    """Parse resume text into structured JSON format."""

    # Skills normalization mapping
    SKILL_NORMALIZATION = {
        'js': 'JavaScript',
        'javascript': 'JavaScript',
        'ts': 'TypeScript',
        'typescript': 'TypeScript',
        'node': 'Node.js',
        'nodejs': 'Node.js',
        'node.js': 'Node.js',
        'reactjs': 'React',
        'react.js': 'React',
        'angularjs': 'Angular',
        'angular.js': 'Angular',
        'vuejs': 'Vue.js',
        'vue.js': 'Vue.js',
        'py': 'Python',
        'python3': 'Python',
        'postgres': 'PostgreSQL',
        'mongodb': 'MongoDB',
        'aws': 'AWS',
        'gcp': 'GCP',
        'azure': 'Azure',
        'docker': 'Docker',
        'kubernetes': 'Kubernetes',
        'k8s': 'Kubernetes',
        'css3': 'CSS',
        'html5': 'HTML',
    }

    # Common technical skills to look for
    COMMON_SKILLS = [
        'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Go', 'Rust',
        'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala', 'R', 'MATLAB', 'SQL',
        'React', 'Angular', 'Vue.js', 'Node.js', 'Django', 'Flask', 'FastAPI',
        'Spring', 'Express', 'Next.js', 'Nuxt.js', 'Svelte', 'jQuery',
        'HTML', 'CSS', 'Sass', 'SCSS', 'Bootstrap', 'Tailwind CSS',
        'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'SQLite',
        'AWS', 'GCP', 'Azure', 'Firebase', 'Heroku', 'DigitalOcean',
        'Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'GitHub Actions',
        'Terraform', 'Ansible', 'Pulumi', 'CircleCI', 'Travis CI',
        'Git', 'GitHub', 'GitLab', 'Bitbucket',
        'Linux', 'Unix', 'Bash', 'Shell Scripting',
        'REST API', 'GraphQL', 'gRPC', 'WebSocket', 'SOAP',
        'TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy',
        'Kafka', 'RabbitMQ', 'Celery', 'Airflow',
        'Nginx', 'Apache', 'Tomcat',
        'Prometheus', 'Grafana', 'Datadog', 'New Relic',
        'Figma', 'Sketch', 'Adobe XD', 'Photoshop', 'Illustrator',
        'JIRA', 'Confluence', 'Trello', 'Asana', 'Monday',
        'Agile', 'Scrum', 'Kanban', 'DevOps', 'CI/CD', 'TDD', 'BDD',
        'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision',
        'Data Science', 'Big Data', 'Hadoop', 'Spark', 'Flink',
        'Microservices', 'Serverless', 'Lambda', 'Event-Driven',
    ]

    def __init__(self, resume_text: str):
        self.text = self._clean_text(resume_text)
        self.lines = self.text.split('\n')

    def _clean_text(self, text: str) -> str:
        """Clean broken PDF text and remove extra symbols/spacing."""
        # Fix common PDF extraction issues
        text = re.sub(r'([a-zA-Z])-\s*\n\s*([a-zA-Z])', r'\1\2', text)  # hyphenated words
        text = re.sub(r'\n+', '\n', text)  # multiple newlines
        text = re.sub(r'[ \t]+', ' ', text)  # multiple spaces
        text = re.sub(r'[^\w\s@.\-_,;:()/+]', '', text)  # remove weird symbols
        text = re.sub(r'_{2,}', '', text)  # remove underscore lines
        text = re.sub(r'-{3,}', '', text)  # remove dashed lines
        text = re.sub(r'={3,}', '', text)  # remove equals lines
        text = re.sub(r'\n{3,}', '\n\n', text)  # collapse 3+ newlines to 2
        return text.strip()

    def parse(self) -> Dict[str, Any]:
        """Parse resume and return structured JSON."""
        return {
            "name": self._extract_name(),
            "email": self._extract_email(),
            "phone": self._extract_phone(),
            "skills": self._extract_skills(),
            "summary": self._extract_summary(),
            "experience": self._extract_experience(),
            "education": self._extract_education()
        }

    def _extract_name(self) -> str:
        """Extract full name from top of resume."""
        if not self.lines:
            return "Not Found"

        # Check first 5 lines for name (usually at top)
        for line in self.lines[:5]:
            line = line.strip()
            if not line:
                continue

            # Skip emails, usernames, URLs
            if '@' in line or 'http' in line.lower() or 'www.' in line.lower():
                continue

            # Skip if contains numbers (likely not a name)
            if re.search(r'\d', line):
                continue

            # Skip common header words
            lower_line = line.lower()
            skip_words = ['resume', 'cv', 'curriculum', 'vitae', 'profile',
                       'contact', 'address', 'phone', 'email', 'linkedin',
                       'github', 'portfolio', 'summary', 'objective']
            if any(word in lower_line for word in skip_words):
                continue

            # Look for 2-4 word names (First Last or First Middle Last)
            words = line.split()
            if 2 <= len(words) <= 4:
                # Check if looks like a name (capitalized words)
                if all(word[0].isupper() for word in words if word):
                    # Remove any trailing/leading special chars
                    name = re.sub(r'[^\w\s-]', '', line).strip()
                    if name and len(name) > 3:
                        return name

        return "Not Found"

    def _extract_email(self) -> str:
        """Extract email address."""
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        match = re.search(email_pattern, self.text)
        return match.group(0) if match else "Not Found"

    def _extract_phone(self) -> str:
        """Extract phone number."""
        # Various phone formats
        patterns = [
            r'\+\d{1,3}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}',  # +1 (123) 456-7890
            r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}',  # (123) 456-7890
            r'\d{3}[-.\s]\d{3}[-.\s]\d{4}',  # 123-456-7890
            r'\d{10}',  # 1234567890
        ]

        for pattern in patterns:
            match = re.search(pattern, self.text)
            if match:
                phone = match.group(0)
                # Validate it's likely a phone (at least 10 digits)
                digits = re.sub(r'\D', '', phone)
                if len(digits) >= 10:
                    return phone.strip()

        return "Not Found"

    def _extract_skills(self) -> List[str]:
        """Extract technical skills with normalization."""
        found_skills = set()
        text_lower = self.text.lower()

        # Look for skills section
        skills_section = self._extract_section(['skills', 'technical skills', 'technologies',
                                                  'tech stack', 'competencies', 'expertise'])

        if skills_section:
            # Parse comma/pipe separated skills
            delimiters = r'[,|;\n\t]'
            potential_skills = re.split(delimiters, skills_section)

            for skill in potential_skills:
                skill = skill.strip()
                if skill and len(skill) > 1:
                    normalized = self._normalize_skill(skill)
                    if normalized:
                        found_skills.add(normalized)

        # Also scan entire text for common skills
        for skill in self.COMMON_SKILLS:
            # Use word boundaries for exact matching
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, text_lower):
                found_skills.add(skill)

        # Remove duplicates and sort
        skills_list = sorted(list(found_skills))

        return skills_list if skills_list else []

    def _normalize_skill(self, skill: str) -> str:
        """Normalize skill name."""
        skill_lower = skill.lower().strip()

        # Check normalization mapping
        if skill_lower in self.SKILL_NORMALIZATION:
            return self.SKILL_NORMALIZATION[skill_lower]

        # Check if matches common skills (case-insensitive)
        for common_skill in self.COMMON_SKILLS:
            if skill_lower == common_skill.lower():
                return common_skill

        # Return original if it looks like a valid skill (no spaces or reasonable length)
        if len(skill) >= 2 and not any(char.isdigit() for char in skill):
            return skill.title() if skill.islower() else skill

        return None

    def _extract_summary(self) -> str:
        """Extract summary from Summary, Profile, or About sections."""
        lines = self.lines
        summary = []
        in_summary = False

        for i, line in enumerate(lines):
            line_stripped = line.strip()
            line_lower = line.lower()

            # Detect summary section header
            if any(header in line_lower for header in ['summary', 'profile', 'about', 'objective']) and not in_summary:
                # Check if it's a header (short line or followed by blank)
                if len(line_stripped) < 30 or (i + 1 < len(lines) and lines[i + 1].strip() == ''):
                    in_summary = True
                    continue

            if in_summary:
                # Stop at next section
                if line_stripped and any(keyword in line_lower for keyword in ['experience', 'education', 'skills', 'projects', 'certifications']):
                    if len(line_stripped) < 30:
                        break

                # Stop at visual separators
                if re.match(r'^[-=_]{3,}$', line_stripped):
                    break

                if line_stripped:
                    summary.append(line_stripped)

                # Limit to ~5 lines or reasonable length
                if len(' '.join(summary)) > 500:
                    break

        result = ' '.join(summary).strip()
        return result if result else "Not Found"

    def _extract_experience(self) -> List[Dict[str, str]]:
        """Extract work experience entries."""
        experience = []
        lines = self.lines
        in_experience = False
        current_entry = []

        for i, line in enumerate(lines):
            line_stripped = line.strip()
            line_lower = line.lower()

            # Detect experience section
            if not in_experience:
                if any(header in line_lower for header in ['experience', 'employment', 'work history']):
                    if len(line_stripped) < 30:  # Likely a header
                        in_experience = True
                        continue

            if in_experience:
                # Stop at next major section
                if line_stripped and any(keyword in line_lower for keyword in ['education', 'skills', 'projects', 'certifications']):
                    if len(line_stripped) < 30:
                        break

                # Detect new entry: current line looks like a job title
                # and previous entry had duration (entry is complete)
                new_entry_started = False
                if current_entry and self._looks_like_job_title(line_stripped):
                    # Check if previous line was a duration (completes previous entry)
                    prev_line = current_entry[-1] if current_entry else ""
                    if self._contains_duration(prev_line):
                        # Only split if current entry has at least 2 lines (title + something else)
                        # This prevents over-splitting when company name follows job title
                        if len(current_entry) >= 2:
                            # Save current entry
                            exp_data = self._parse_experience_entry('\n'.join(current_entry))
                            if exp_data.get('title') or exp_data.get('company'):
                                experience.append(exp_data)
                            current_entry = []
                            new_entry_started = True

                if line_stripped:
                    current_entry.append(line_stripped)

                # If we started a new entry, this line should be its title
                # Ensure we only keep the current line (the job title)
                if new_entry_started and len(current_entry) > 1:
                    current_entry = [line_stripped]

        # Process last entry
        if current_entry:
            exp_data = self._parse_experience_entry('\n'.join(current_entry))
            if exp_data.get('title') or exp_data.get('company'):
                experience.append(exp_data)

        return experience

    def _looks_like_job_title(self, line: str) -> bool:
        """Check if line looks like a job title (starts new entry)."""
        line_lower = line.lower()

        # Job titles are typically:
        # - Capitalized
        # - Short (under 50 chars)
        # - Don't contain dates
        # - Don't contain common company suffixes

        if not line or len(line) > 60:
            return False

        if not line[0].isupper():
            return False

        # Skip if contains year
        if re.search(r'\d{4}', line):
            return False

        # Skip if looks like a duration line (has month + year pattern)
        # More specific: month name followed by space and year
        duration_pattern = r'\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{4}\b'
        if re.search(duration_pattern, line_lower):
            return False

        # Skip section headers
        section_words = ['experience', 'education', 'skills', 'projects',
                        'certifications', 'references', 'summary']
        if any(word == line_lower for word in section_words):
            return False

        return True

    def _contains_duration(self, line: str) -> bool:
        """Check if line contains a date/duration."""
        if not line:
            return False
        line_lower = line.lower()

        # Contains year
        if re.search(r'\d{4}', line):
            return True

        # Contains month
        months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun',
                 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
        if any(month in line_lower for month in months):
            return True

        # Contains present/current
        if any(word in line_lower for word in ['present', 'current', 'now']):
            return True

        return False

    def _parse_experience_entry(self, entry: str) -> Dict[str, str]:
        """Parse a single experience entry."""
        lines = [l.strip() for l in entry.split('\n') if l.strip()]
        if not lines:
            return {"title": "Not Found", "company": "Not Found", "duration": "Not Found"}

        title = ""
        company = ""
        duration = ""

        # Duration patterns
        duration_patterns = [
            r'(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\s*[-\u2013to]+\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}',
            r'(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\s*[-\u2013to]+\s*(?:Present|Current|Now)',
            r'\d{1,2}/\d{4}\s*[-\u2013to]+\s*\d{1,2}/\d{4}',
            r'\d{1,2}/\d{4}\s*[-\u2013to]+\s*(?:Present|Current)',
            r'\d{4}\s*[-\u2013to]+\s*\d{4}',
            r'\d{4}\s*[-\u2013to]+\s*(?:Present|Current)',
        ]

        # Identify which line contains duration
        duration_line_idx = -1
        for i, line in enumerate(lines[:4]):
            for pattern in duration_patterns:
                if re.search(pattern, line, re.IGNORECASE):
                    duration = re.search(pattern, line, re.IGNORECASE).group(0)
                    duration_line_idx = i
                    break
            if duration:
                break

        # Identify company (often has Inc, Ltd, etc.)
        company_indicators = ['inc', 'ltd', 'llc', 'corp', 'company', 'co.', 'limited',
                             'corporation', 'technologies', 'solutions', 'services',
                             'group', 'partners', 'studio', 'agency']

        for i, line in enumerate(lines[:4]):
            if i == duration_line_idx:
                continue
            line_lower = line.lower()
            if any(indicator in line_lower for indicator in company_indicators):
                company = line
                break

        # If no company found, and we have at least 3 lines (title, company, duration)
        # use the line before duration as company
        if not company and len(lines) >= 2 and duration_line_idx > 0:
            company = lines[duration_line_idx - 1]

        # Title is usually first line, or first non-company/non-duration line
        for i, line in enumerate(lines[:3]):
            if i == duration_line_idx:
                continue
            if line == company:
                continue
            # First remaining line is likely the title
            if not title and len(line) < 60:
                title = line
                break

        # Fallback: first line is title
        if not title and lines:
            title = lines[0]

        return {
            "title": title if title else "Not Found",
            "company": company if company else "Not Found",
            "duration": duration if duration else "Not Found"
        }

    def _extract_education(self) -> List[Dict[str, str]]:
        """Extract education entries."""
        education = []

        # Find education section
        section_text = self._extract_section([
            'education', 'academic background', 'qualifications',
            'educational background', 'academic qualifications'
        ])

        if not section_text:
            return education

        # Split into entries
        entries = re.split(r'\n{2,}', section_text)

        for entry in entries:
            entry = entry.strip()
            if not entry or len(entry) < 5:
                continue

            edu_data = self._parse_education_entry(entry)
            if edu_data.get('degree') or edu_data.get('college'):
                education.append(edu_data)

        return education

    def _parse_education_entry(self, entry: str) -> Dict[str, str]:
        """Parse a single education entry."""
        lines = entry.split('\n')
        degree = ""
        college = ""
        year = ""

        degree_keywords = ['bachelor', 'master', 'phd', 'doctorate', 'bs', 'ba', 'ms',
                          'mba', 'b.tech', 'm.tech', 'b.e.', 'm.e.', 'b.s.', 'm.s.',
                          'degree', 'diploma', 'certificate', 'certification']

        for line in lines:
            line = line.strip()
            if not line:
                continue

            lower_line = line.lower()

            # Skip section headers
            if lower_line == 'education':
                continue

            # Look for degree
            if any(keyword in lower_line for keyword in degree_keywords):
                degree = line
            # Look for year
            elif re.search(r'\b(19|20)\d{2}\b', line):
                year_match = re.search(r'\b(19|20)\d{2}\b', line)
                year = year_match.group(0)
            # Look for college/university
            elif any(keyword in lower_line for keyword in ['university', 'college', 'institute', 'school', 'academy']):
                college = line
            # If we don't have a college yet, this might be it
            elif not college and len(line) > 10 and not any(keyword in lower_line for keyword in degree_keywords):
                college = line

        return {
            "degree": degree if degree else "Not Found",
            "college": college if college else "Not Found",
            "year": year if year else "Not Found"
        }

    def _extract_section(self, headers: List[str]) -> str:
        """Extract text from a section based on header keywords."""
        lines = self.text.split('\n')
        section_lines = []
        in_section = False

        for i, line in enumerate(lines):
            line_lower = line.lower().strip()

            # Check if this line is a section header
            is_header = any(header in line_lower for header in headers)

            if is_header:
                in_section = True
                continue

            if in_section:
                # Check if we've hit the next section
                next_headers = ['experience', 'education', 'skills', 'projects',
                              'certifications', 'awards', 'publications',
                              'languages', 'interests', 'references']
                if line.strip() and any(header in line_lower for header in next_headers if header not in headers):
                    break

                # Check for next section by pattern (all caps or followed by colon)
                if re.match(r'^[A-Z\s]{3,}$', line.strip()) or re.match(r'^[A-Z][a-z]+\s+[A-Z][a-z]+:$', line.strip()):
                    if not any(header in line_lower for header in headers):
                        break

                section_lines.append(line)

        # Clean up section lines
        section_text = '\n'.join(section_lines).strip()
        return section_text


def parse_resume(text: str) -> Dict[str, Any]:
    """Main function to parse resume text."""
    parser = ResumeParser(text)
    return parser.parse()


def main():
    """CLI entry point."""
    if len(sys.argv) < 2:
        print("Usage: python resume_parser.py <resume_text_file>")
        print("Or: echo 'resume text' | python resume_parser.py")
        sys.exit(1)

    if sys.argv[1] in ['-h', '--help']:
        print("Resume Parser AI - Extract structured data from resume text")
        print("\nUsage:")
        print("  python resume_parser.py resume.txt")
        print("  cat resume.txt | python resume_parser.py -")
        sys.exit(0)

    if sys.argv[1] == '-' or len(sys.argv) == 1:
        # Read from stdin
        text = sys.stdin.read()
    else:
        # Read from file
        with open(sys.argv[1], 'r', encoding='utf-8', errors='ignore') as f:
            text = f.read()

    result = parse_resume(text)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
