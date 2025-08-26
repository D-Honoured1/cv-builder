// Experience: company, role, responsibilities, from-to dates
// Note: responsibilities is a textarea (multi-line).
import React, { useState } from 'react';
import SectionCard from './SectionCard.jsx';

export default function Experience() {
  const [form, setForm] = useState({
    company: '',
    role: '',
    responsibilities: '',
    from: '',
    to: '',
  });
  const [isEditing, setIsEditing] = useState(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleEdit = () => setIsEditing(true);

  return (
    <SectionCard title="Experience">
      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="formRow">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Kamisoft"
              value={form.company}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="role">Position Title</label>
            <input
              id="role"
              name="role"
              type="text"
              placeholder="Software Engineer"
              value={form.role}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="responsibilities">Main Responsibilities</label>
            <textarea
              id="responsibilities"
              name="responsibilities"
              placeholder="Build and ship features; lead code reviews; improve DX..."
              rows={5}
              value={form.responsibilities}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow twoCol">
            <div>
              <label htmlFor="from">From</label>
              <input
                id="from"
                name="from"
                type="month"
                value={form.from}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="to">To</label>
              <input
                id="to"
                name="to"
                type="month"
                value={form.to}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="actions">
            <button type="submit" className="btn primary">Submit</button>
          </div>
        </form>
      ) : (
        <div className="displayBlock">
          <p><strong>Company:</strong> {form.company || '—'}</p>
          <p><strong>Position:</strong> {form.role || '—'}</p>
          <p><strong>Responsibilities:</strong></p>
          <pre className="mono">{form.responsibilities || '—'}</pre>
          <p><strong>Dates:</strong> {form.from || '—'} — {form.to || 'Present'}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={handleEdit}>Edit</button>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
