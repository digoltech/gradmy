/* Shared Google Sheets submission helper for Home and all 8 course booking forms.
 * Paste your deployed Google Apps Script Web App URL below (ends with /exec).
 */
window.GRADMY_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxW_MJB8GI5c2fM5laVW-2AnbfwaVt5JMFsGdE7AZUaGSWOEjDENGXpNLCk35EgCf2W_A/exec';

const GRADMY_PAGE_NAMES = {
  '/': 'Home Page',
  '/index.html': 'Home Page',
  '/about': 'About Page',
  '/courses/full-stack-development': 'Full Stack Development',
  '/courses/frontend-development': 'Frontend Development',
  '/courses/backend-development': 'Backend Development',
  '/courses/python-development': 'Python Development',
  '/courses/ai-prompt-engineering': 'AI Prompt Engineering and AI Skill Development',
  '/courses/advanced-digital-marketing': 'Advanced Digital Marketing',
  '/courses/social-media-marketing': 'Social Media Marketing',
  '/courses/performance-marketing': 'Performance Marketing',
};

const getGradmyPageName = () => {
  const path = (location.pathname || '/').replace(/\/+$/, '') || '/';
  if (GRADMY_PAGE_NAMES[path]) return GRADMY_PAGE_NAMES[path];
  const slug = path.split('/').filter(Boolean).pop() || '';
  return slug
    ? slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : 'Home Page';
};

window.GRADMY_SUBMIT_LEAD = async (data, opts) => {
  const { form, btn, hi, sum, lang = 'en', onSuccess } = opts;
  const isHi = lang === 'hi';
  const note = form.querySelector('.note');
  const setNote = (msg, isErr = false) => {
    if (!note) return;
    if (!note.dataset.orig) note.dataset.orig = note.textContent;
    note.textContent = msg;
    note.style.color = isErr ? '#fecaca' : '';
  };

  const url = String(window.GRADMY_SHEET_URL || '').trim();
  if (!url || !url.startsWith('https://script.google.com/')) {
    console.warn('[Gradmy form] Set window.GRADMY_SHEET_URL in public/scripts/form-sheet.js to your Google Apps Script /exec URL.');
    setNote(
      isHi
        ? 'Online booking abhi set up ho rahi hai. Kripya +91 98796 62889 par call karein.'
        : 'Online booking is being set up. Please call +91 98796 62889 to confirm your demo.',
      true
    );
    return;
  }

  const origLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = isHi ? 'Bhej rahe hain…' : 'Submitting…';
  if (note?.dataset.orig) setNote(note.dataset.orig, false);

  try {
    const now = new Date();
    const date = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const time = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        sheet: 'Website Inquiry',
        date,
        time,
        name: data.name,
        phone: data.phone,
        course: data.course || 'Not decided yet',
        page: getGradmyPageName(),
        language: lang,
      }),
    });

    const firstName = data.name.split(/\s+/)[0] || data.name;
    hi.textContent = `${isHi ? 'Dhanyavaad' : 'Thank you'}, ${firstName}`;
    sum.textContent = isHi
      ? `${data.course || 'Course abhi tay nahi'}. Aapki details mil gayi hain. Hamari team jald hi ${data.phone} par call karke aapki free demo class confirm karegi.`
      : `${data.course || 'Course to be decided'}. We received your details. Our team will call ${data.phone} shortly to confirm your free demo class.`;
    onSuccess?.();
    document.getElementById('fields').hidden = true;
    const done = document.getElementById('done');
    done.hidden = false;
    done.focus({ preventScroll: true });
  } catch (err) {
    console.error('[Gradmy form] Submission failed:', err);
    setNote(
      isHi
        ? 'Abhi submit nahi ho paaya. Dobara try karein ya +91 98796 62889 par call karein.'
        : 'Could not submit right now. Please try again or call +91 98796 62889.',
      true
    );
  } finally {
    btn.disabled = false;
    btn.textContent = origLabel;
  }
};
