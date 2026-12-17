'use strict';
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = contactForm.querySelector('button[type="submit"]');
const params = new URLSearchParams(location.search);
const service = params.get('service');
const select = document.getElementById('serviceSelect');
if (Array.from(select.options).some(option => option.value === service)) select.value = service;
const chosen = params.get('tier')?.toLowerCase();
const message = contactForm.elements.message;
if (['core', 'pro', 'apex'].includes(chosen) && !message.value) {
    message.value = 'I’m interested in the ' + chosen[0].toUpperCase() + chosen.slice(1) + ' plan. Please contact me to discuss the scope.';
}
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/0xtr0j4n@eg-sec.xyz';
const formError = document.getElementById('formError');
const defaultErrorText = formError.textContent;
const submitBtnHtml = submitBtn.innerHTML;

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.classList.add('hidden');

    const data = new FormData(contactForm);
    const field = (key) => (data.get(key) || '').toString().trim();
    const serviceSelect = document.getElementById('serviceSelect');
    const service = serviceSelect.value
        ? serviceSelect.options[serviceSelect.selectedIndex].text
        : 'Not specified';
    const name = field('from_name');
    const email = field('from_email');

    const payload = {
        name: name,
        email: email,
        company: field('company') || 'Not provided',
        service: service,
        message: field('message') || 'Not provided',
        page: window.location.href,
        _subject: `New inquiry from ${name} — ${service}`,
        _replyto: email,
        _template: 'table',
        _honey: field('_honey')
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
        const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
        });
        const result = await res.json().catch(() => ({}));
        if (res.ok && String(result.success) === 'true') {
            contactForm.style.display = 'none';
            formSuccess.classList.remove('hidden');
            formSuccess.focus();
            return;
        }
        throw new Error(result.message || '');
    } catch (err) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitBtnHtml;
        // Show FormSubmit's own text for the one-time activation notice; a generic message otherwise.
        formError.textContent = /activat/i.test(err.message) ? err.message : defaultErrorText;
        formError.classList.remove('hidden');
    }
});
submitBtn.disabled = false;
