import { useRef, useState } from 'react';
import JoiningLetter from './components/JoiningLetter';
import './App.css';

const DEFAULTS = {
  date: '03/08/2025',
  employeeName: 'Farha Shaheen',
  mobile: '8709991529',
  title: 'Ms.',
  positionTitle: 'Office Work',
  jobRole: 'Office Staff',
  salary: '26000',
  joiningDate: '01 September 2026',
  probationMonths: '2',
  partnerName: 'PRASHANT GOPALBHAI SAKHIYA',
  partnerRole: 'PARTNER',
};

function App() {
  const [form, setForm] = useState(DEFAULTS);
  const [busy, setBusy] = useState(false);
  const previewRef = useRef(null);

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function downloadPdf() {
    const root = previewRef.current?.querySelector('#joining-letter-document');
    if (!root) return;

    setBusy(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const filename = `Joining_Letter_${form.employeeName.replace(/\s+/g, '_')}.pdf`;
      const opt = {
        margin: 0,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          backgroundColor: '#ffffff',
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'] },
      };

      await html2pdf().set(opt).from(root).save();
    } finally {
      setBusy(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  function resetForm() {
    setForm(DEFAULTS);
  }

  return (
    <div className="app">
      <aside className="panel no-print">
        <div className="panel-brand">
          <p className="eyebrow">Gopal Construction</p>
          <h1>Joining Letter</h1>
          <p className="lede">
            Fill the details, preview the letter, then download the same A4 PDF.
          </p>
        </div>

        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            downloadPdf();
          }}
        >
          <fieldset>
            <legend>Employee</legend>
            <label>
              Full name
              <input value={form.employeeName} onChange={update('employeeName')} required />
            </label>
            <div className="row">
              <label>
                Title
                <select value={form.title} onChange={update('title')}>
                  <option>Ms.</option>
                  <option>Mr.</option>
                  <option>Mrs.</option>
                </select>
              </label>
              <label>
                Mobile
                <input value={form.mobile} onChange={update('mobile')} required />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Appointment</legend>
            <label>
              Letter date
              <input value={form.date} onChange={update('date')} placeholder="DD/MM/YYYY" required />
            </label>
            <label>
              Position (subject line)
              <input value={form.positionTitle} onChange={update('positionTitle')} required />
            </label>
            <label>
              Job role (body)
              <input value={form.jobRole} onChange={update('jobRole')} required />
            </label>
            <div className="row">
              <label>
                Monthly salary (₹)
                <input
                  type="number"
                  min="0"
                  value={form.salary}
                  onChange={update('salary')}
                  required
                />
              </label>
              <label>
                Probation (months)
                <input
                  type="number"
                  min="1"
                  value={form.probationMonths}
                  onChange={update('probationMonths')}
                  required
                />
              </label>
            </div>
            <label>
              Joining date text
              <input value={form.joiningDate} onChange={update('joiningDate')} required />
            </label>
          </fieldset>

          <fieldset>
            <legend>Signatory</legend>
            <label>
              Partner name
              <input value={form.partnerName} onChange={update('partnerName')} required />
            </label>
            <label>
              Role label
              <input value={form.partnerRole} onChange={update('partnerRole')} required />
            </label>
          </fieldset>

          <div className="actions">
            <button type="submit" className="btn primary" disabled={busy}>
              {busy ? 'Preparing PDF…' : 'Download PDF'}
            </button>
            <button type="button" className="btn" onClick={handlePrint}>
              Print
            </button>
            <button type="button" className="btn ghost" onClick={resetForm}>
              Reset sample
            </button>
          </div>
        </form>
      </aside>

      <main className="preview-wrap">
        <div className="preview-toolbar no-print">
          <span>Live preview · A4 · 2 pages</span>
        </div>
        <div className="preview-scroll" ref={previewRef}>
          <JoiningLetter data={form} />
        </div>
      </main>
    </div>
  );
}

export default App;
