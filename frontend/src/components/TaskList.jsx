import React from 'react';

export default function TaskList({ tasks, onEdit, onDelete, onToggleStatus }) {
  if (!tasks.length) return <p style={{ marginTop: 12 }}>No tasks found.</p>;

  return (
    <div style={{ marginTop: 18 }}>
      <table width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Title</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Due</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Status</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td style={{ padding: 8, borderBottom: '1px solid #f1f1f1' }}>
                <strong>{t.title}</strong>
                <div style={{ color: '#555', fontSize: 13 }}>{t.description}</div>
              </td>
              <td style={{ padding: 8, borderBottom: '1px solid #f1f1f1' }}>
                {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}
              </td>
              <td style={{ padding: 8, borderBottom: '1px solid #f1f1f1' }}>{t.status}</td>
              <td style={{ padding: 8, borderBottom: '1px solid #f1f1f1' }}>
                <button
                  onClick={() => onToggleStatus(t)}
                  style={{ marginRight: 8 }}
                >
                  {t.status === 'Pending' ? 'Mark Completed' : 'Mark Pending'}
                </button>
                <button
                  onClick={() => onEdit(t)}
                  style={{ marginRight: 8 }}
                >
                  Edit
                </button>
                <button onClick={() => onDelete(t._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
