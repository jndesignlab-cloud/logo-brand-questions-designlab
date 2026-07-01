const keyInput = document.getElementById('adminKey');
const loadBtn = document.getElementById('loadResponses');
const refreshBtn = document.getElementById('refreshBtn');
const searchInput = document.getElementById('searchInput');
const list = document.getElementById('responsesList');
const state = document.getElementById('adminState');
const toolbar = document.getElementById('adminToolbar');
const template = document.getElementById('responseTemplate');

let responses = [];

function setState(message, type = '') {
  state.textContent = message;
  state.className = `response-state ${type}`.trim();
  state.classList.remove('hidden');
}

function buildSummary(data) {
  return data.summary || `Creative Brief Summary: ${data.brand_name || 'This brand'} is in ${data.industry || 'an unspecified industry'} and is targeting ${data.target_audience || 'a general audience'}. The preferred style is ${data.logo_style || 'undecided'}, with key nouns: ${data.brand_nouns || 'not provided'}.`;
}

function answerItem(label, value) {
  return `<div class="answer-item"><span>${label}</span><p>${value || '—'}</p></div>`;
}

function render(items) {
  list.innerHTML = '';
  if (!items.length) {
    setState('No responses found.', '');
    return;
  }
  state.classList.add('hidden');

  items.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.response-date').textContent = item.timestamp || 'No timestamp';
    node.querySelector('.brand-name').textContent = item.brand_name || 'Untitled Brand';
    node.querySelector('.client-line').textContent = `${item.client_name || 'No name'} • ${item.email || 'No email'}`;
    node.querySelector('.industry-pill').textContent = item.industry || 'Industry';
    node.querySelector('.auto-summary').textContent = buildSummary(item);
    node.querySelector('.answer-grid').innerHTML = [
      answerItem('Business Description', item.business_description),
      answerItem('Target Audience', item.target_audience),
      answerItem('Personality Words', item.personality_words),
      answerItem('Desired Feeling', item.desired_feeling),
      answerItem('Brand Nouns', item.brand_nouns),
      answerItem('Symbols to Explore', item.symbols_explore),
      answerItem('Symbols to Avoid', item.symbols_avoid),
      answerItem('Logo Style', item.logo_style),
      answerItem('Color Direction', item.color_direction),
      answerItem('References', item.references),
      answerItem('Competitors', item.competitors),
      answerItem('Deadline', item.deadline),
      answerItem('Budget', item.budget),
      answerItem('Notes', item.notes)
    ].join('');
    list.appendChild(node);
  });
}

function filterResponses() {
  const q = searchInput.value.toLowerCase().trim();
  if (!q) return render(responses);
  render(responses.filter(item => JSON.stringify(item).toLowerCase().includes(q)));
}

async function loadResponses() {
  const key = keyInput.value.trim();
  if (!key) return setState('Please enter the admin key.', 'error');
  setState('Loading responses...', '');
  list.innerHTML = '';

  try {
    const url = `${APP_CONFIG.API_URL}?action=list&key=${encodeURIComponent(key)}`;
    const res = await fetch(url);
    const json = await res.json();
    if (!json.success) throw new Error(json.message || 'Unable to load responses');
    responses = json.data || [];
    toolbar.classList.remove('hidden');
    render(responses);
  } catch (error) {
    console.error(error);
    setState('Unable to load responses. Check API URL, admin key, and Apps Script deployment.', 'error');
  }
}

loadBtn.addEventListener('click', loadResponses);
refreshBtn.addEventListener('click', loadResponses);
searchInput.addEventListener('input', filterResponses);
