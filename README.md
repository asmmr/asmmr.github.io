# Academic profile

The site is ready for GitHub Pages. Copy the contents of this folder into the configured publishing source of `asmmr/asmmr.github.io`, keeping the directory structure. The site requires no build step.

## Preview locally

From this folder, run `python -m http.server 8000` and open <http://localhost:8000/>. The preview uses HTTP to load the JSON files.

## Add a course

Open `data/courses.json` in GitHub and click Edit. Add an object in the appropriate level array. Each object needs a title. A course page link is optional.

```json
{"title": "Applied Machine Learning", "url": "https://example.org/course"}
```

## Add a publication

Open `data/publications.json` in GitHub and click Edit. Add an object with the title, citation, and numeric year. Use `null` if the year is unknown. The DOI or publisher URL is optional.

```json
{"title": "Paper title", "citation": "Authors. Journal or conference, volume and pages.", "year": 2027, "url": "https://doi.org/10.xxxx/example"}
```

Use commas between records, with no trailing comma. Commit your change to the publishing branch. The site sorts publications by year and generates the filter options from the data. The course list and publication count also update from the data.

## Site pages

- `index.html` Home and professional summary
- `research.html` Research statement, funded projects and software
- `publications.html` Searchable publications and book chapters
- `teaching.html` Courses by level and supervision
- `service.html` Institutional service, committees, talks and training
- `cv.html` Career, education, skills, qualifications and full section index

The public site uses the CV supplied on 10 December 2026. Personal phone, home addresses and family particulars are omitted. Project and service entries come from the CV. To update those entries, edit the relevant section in the corresponding HTML page. The course and publication lists are managed through JSON as described above.
