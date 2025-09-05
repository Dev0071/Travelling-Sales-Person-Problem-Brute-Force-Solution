import React from "react";

function FileUploadSolve({ onFileUpload, onSolve, disabled }) {
  return (
    <div className="flex gap-4 mb-6">
      <input type="file" onChange={onFileUpload} className="border p-2 rounded" />
      <button
        onClick={onSolve}
        disabled={disabled}
        className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600 disabled:bg-gray-300"
      >
        Solve Now
      </button>
    </div>
  );
}

export default FileUploadSolve;
