import { useState } from "react";
import { CATEGORIES, PRIORITIES, MIN_DESCRIPTION_LENGTH } from "../constants";

const emptyForm = { title: "", category: "", description: "", priority: "Medium" };

export default function ComplaintForm({ studentName, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const descLength = form.description.trim().length;

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.title.trim()) er.title = "Add a title.";
    if (!form.category) er.category = "Choose a category.";
    if (descLength < MIN_DESCRIPTION_LENGTH)
      er.description = `Write at least ${MIN_DESCRIPTION_LENGTH} characters so staff can act on it.`;
    setErrors(er);
    if (Object.keys(er).length) return;

    onSubmit({
      studentName,
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
      priority: form.priority,
    });
    setForm(emptyForm);
    setSubmitted(true);
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2>New complaint</h2>

      <label className="field">
        <span>Student name</span>
        <input type="text" value={studentName} readOnly />
      </label>

      <label className="field">
        <span>Title</span>
        <input type="text" value={form.title} onChange={update("title")} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>

      <label className="field">
        <span>Category</span>
        <select value={form.category} onChange={update("category")}>
          <option value="">Select…</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {errors.category && <span className="error">{errors.category}</span>}
      </label>

      <fieldset className="field" style={{ border: 0, padding: 0, marginInline: 0 }}>
        <span style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
          Priority
        </span>
        <div className="radios">
          {PRIORITIES.map((p) => (
            <label key={p}>
              <input
                type="radio"
                name="priority"
                value={p}
                checked={form.priority === p}
                onChange={update("priority")}
              />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Description</span>
        <textarea rows="5" value={form.description} onChange={update("description")} />
        <div className="field-foot">
          <span className="error">{errors.description}</span>
          <span className={descLength >= MIN_DESCRIPTION_LENGTH ? "count ok" : "count"}>
            {descLength} / {MIN_DESCRIPTION_LENGTH} min
          </span>
        </div>
      </label>

      <button className="btn primary block" type="submit" style={{ marginTop: 10 }}>
        Submit
      </button>
      {submitted && <p className="notice">Complaint filed.</p>}
    </form>
  );
}
