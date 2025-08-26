// GeneralInfo: handles name, email, phone
// Uses useState to hold controlled input values and an isEditing flag to toggle UI.
import React, { useState } from 'react';
import SectionCard from './SectionCard.jsx';

export default function GeneralInfo() {
  // `form` object keeps current values; controlled inputs bind to form.
  // Values persist in state when toggling between Edit and Display.
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  // `isEditing` toggles between the input form (true) and display (false).
  const [isEditing, setIsEditing] = useState(true);

  // handleChange updates the specific field while preserving others.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Submit prevents default and switches to display mode.
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  // Clicking Edit switches back to editing mode; inputs show values from `form`.
  const handleEdit = () => setIsEditing(true);

  return (
    <SectionCard title="General Information">
      {isEditing ? (
        <form className="form" onSubmit={handleSubmit}>
          <div className="formRow">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ada Lovelace"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ada@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="formRow">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+234 801 234 5678"
              value={form.phone}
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
          <p><strong>Name:</strong> {form.name || '—'}</p>
          <p><strong>Email:</strong> {form.email || '—'}</p>
          <p><strong>Phone:</strong> {form.phone || '—'}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={handleEdit}>Edit</button>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
