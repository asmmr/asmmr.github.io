function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function addLink(parent, label, url) {
  if (!url || !/^https?:\/\//i.test(url)) return;
  const link = element('a', label, 'doi');
  link.href = url;
  parent.append(link);
}

async function loadData(filename) {
  const response = await fetch('data/' + filename + '.json');
  if (!response.ok) throw new Error('Could not load ' + filename);
  return response.json();
}

async function showPublications() {
  const publications = await loadData('publications');
  publications.sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const container = document.querySelector('#papers');
  const search = document.querySelector('#query');
  const year = document.querySelector('#year');
  const count = document.querySelector('#count');
  const empty = document.querySelector('#empty');

  for (const value of new Set(publications.map(paper => paper.year))) {
    const option = element('option', value ?? 'Year unspecified');
    option.value = value ?? 'undated';
    year.append(option);
  }

  const rows = publications.map(paper => {
    const row = element('article', '', 'paper');
    const details = element('div', '');
    details.append(element('h3', paper.title), element('p', paper.citation));
    addLink(details, 'View publication ↗', paper.url);
    row.append(details, element('span', paper.year ?? '', 'year'));
    container.append(row);
    return {row, year: String(paper.year ?? 'undated'), text: row.textContent.toLowerCase()};
  });

  function filter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const paper of rows) {
      const matches = (!year.value || paper.year === year.value)
        && terms.every(term => paper.text.includes(term));
      paper.row.hidden = !matches;
      visible += Number(matches);
    }
    count.textContent = visible + (visible === 1 ? ' publication' : ' publications');
    empty.hidden = visible > 0;
  }

  search.addEventListener('input', filter);
  year.addEventListener('change', filter);
  document.querySelector('#filters').hidden = false;
  filter();
}

async function showCourses() {
  const courses = await loadData('courses');
  const container = document.querySelector('#course-list');
  let total = 0;
  const levelIds = {'MPhil and PhD': 'mphil', 'Master’s': 'masters', Undergraduate: 'undergraduate'};
  for (const [level, entries] of Object.entries(courses)) {
    const block = element('div', '', 'item');
    if (levelIds[level]) block.id = levelIds[level];
    const list = element('ul', '', 'course-list');
    for (const course of entries) {
      const item = element('li', course.title);
      if (course.url) {
        item.append(' ');
        addLink(item, 'Course details ↗', course.url);
      }
      list.append(item);
    }
    block.append(element('h3', level), list);
    container.append(block);
    total += entries.length;
  }
  const targetId = window.location.hash.slice(1);
  if (Object.values(levelIds).includes(targetId)) {
    document.getElementById(targetId)?.scrollIntoView();
  }
  document.querySelector('#course-status').textContent =
    total + (total === 1 ? ' course listing' : ' course listings');
}

if (document.querySelector('#papers')) showPublications().catch(() => {
  document.querySelector('#count').textContent = 'The publication list could not be loaded.';
});
if (document.querySelector('#course-list')) showCourses().catch(() => {
  document.querySelector('#course-status').textContent = 'The course list could not be loaded.';
});
