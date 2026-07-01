const form = document.getElementById('questionnaireForm');
const steps = Array.from(document.querySelectorAll('.form-step'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const stepLabel = document.getElementById('stepLabel');
const progressPercent = document.getElementById('progressPercent');
const progressFill = document.getElementById('progressFill');
const responseState = document.getElementById('responseState');
const previewSummary = document.getElementById('previewSummary');
document.getElementById('versionTag').textContent = APP_CONFIG.VERSION;

let currentStep = 0;

function updateStep() {
  steps.forEach((step, index) => step.classList.toggle('active', index === currentStep));
  const percent = Math.round(((currentStep + 1) / steps.length) * 100);
  stepLabel.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  prevBtn.classList.toggle('hidden', currentStep === 0);
  nextBtn.classList.toggle('hidden', currentStep === steps.length - 1);
  submitBtn.classList.toggle('hidden', currentStep !== steps.length - 1);
  if (currentStep === steps.length - 1) updatePreviewSummary();
}

function currentStepValid() {
  const fields = Array.from(steps[currentStep].querySelectorAll('input, textarea, select'));
  for (const field of fields) {
    if (!field.checkValidity()) {
      field.reportValidity();
      return false;
    }
  }
  return true;
}

function formDataObject() {
  const fd = new FormData(form);
  return Object.fromEntries(fd.entries());
}

function buildSummary(data) {
  const nouns = data.brand_nouns || 'no specific nouns yet';
  const style = data.logo_style || 'undecided';
  const colors = data.color_direction || 'open color direction';
  const audience = data.target_audience || 'general audience';
  const personality = data.personality_words || 'not specified';
  return `Creative Brief Summary: ${data.brand_name || 'This brand'} is a ${data.industry || 'business'} targeting ${audience}. The logo should feel ${personality}, with a ${style.toLowerCase()} visual direction. Key noun anchors to explore include ${nouns}. Suggested color direction: ${colors}.`;
}

function updatePreviewSummary() {
  previewSummary.textContent = buildSummary(formDataObject());
}

function setState(message, type = '') {
  responseState.textContent = message;
  responseState.className = `response-state ${type}`.trim();
  responseState.classList.remove('hidden');
}

prevBtn.addEventListener('click', () => {
  currentStep = Math.max(0, currentStep - 1);
  updateStep();
});

nextBtn.addEventListener('click', () => {
  if (!currentStepValid()) return;
  currentStep = Math.min(steps.length - 1, currentStep + 1);
  updateStep();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentStepValid()) return;

  const data = formDataObject();
  data.summary = buildSummary(data);
  data.action = 'submit';

  submitBtn.disabled = true;
  setState('Submitting your questionnaire...', '');

  try {
    const res = await fetch(APP_CONFIG.API_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.message || 'Submission failed');
    setState('Thank you! Your questionnaire has been submitted successfully.', 'success');
    form.reset();
    currentStep = 0;
    updateStep();
  } catch (error) {
    console.error(error);
    setState('Something went wrong. Please check your Apps Script URL and deployment settings.', 'error');
  } finally {
    submitBtn.disabled = false;
  }
});

updateStep();
