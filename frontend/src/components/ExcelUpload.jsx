import React from "react";

export default function ExcelUpload({
  file,
  onFileChange,
  matchBy,
  onMatchByChange,
}) {
  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Upload Excel File</h2>
        <p className="card-subtitle">
          Columns must include: <strong>Id</strong>, <strong>title</strong>,{" "}
          <strong>label</strong>, <strong>acronym</strong>.
        </p>
      </div>
      <div className="card-body">
        <div className="field">
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          />
          {file && <p className="hint">Selected: {file.name}</p>}
        </div>

        <div className="field">
          <label className="label">Match videos by</label>
          <select
            value={matchBy}
            onChange={(e) => onMatchByChange(e.target.value)}
          >
            <option value="id">Id only</option>
            <option value="title">Title only</option>
            <option value="both">Id or title</option>
          </select>
        </div>
      </div>
    </div>
  );
}
