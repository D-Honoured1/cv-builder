// Education: school, title of study, date of study
// Uses controlled inputs and keeps values in component-level state.
import React, { useState } from 'react';
import SectionCard from './SectionCard.jsx';

export default function Education() {
  const [form, setForm] = useState({
    school: '',
    title: '',
    date: '', // use type="month" for month-year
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
    <SectionCard title="Education">
      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="formRow">
            <label htmlFor="school">School</label>
            <input
              id="school"
              name="school"
              type="text"
              placeholder="University of Lagos"
              value={form.school}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="title">Title of Study</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="B.Sc. Computer Science"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="date">Date of Study</label>
            <input
              id="date"
              name="date"
              type="month"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="actions">
            <button type="submit" className="btn primary">Submit</button>
          </div>
        </form>
      ) : (
        <div className="displayBlock">
          <p><strong>School:</strong> {form.school || '—'}</p>
          <p><strong>Title of Study:</strong> {form.title || '—'}</p>
          <p><strong>Date of Study:</strong> {form.date || '—'}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={handleEdit}>Edit</button>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
