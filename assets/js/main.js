function wireMailtoForm(formId, subjectPrefix) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [...data.entries()].map(([key, value]) => `${key}: ${value}`);
    const subject = encodeURIComponent(`${subjectPrefix} from ${data.get('fullName') || ''}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:support@jadirect.ie?subject=${subject}&body=${body}`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-stat]').forEach((el) => {
    const value = siteData.stats[el.dataset.stat];
    if (value !== undefined) {
      el.textContent = value;
    }
  });

  wireMailtoForm('quote-form', 'Quote Request');
  wireMailtoForm('contact-form', 'Website Enquiry');
});
