import React, { useEffect, useState } from 'react';


export default function TaskForm({ onAdd, editing, onUpdate, onCancel }){
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [dueDate, setDueDate] = useState('');
const [status, setStatus] = useState('Pending');


useEffect(() =>{
if (editing){
setTitle(editing.title || '');
setDescription(editing.description || '');
setDueDate(editing.dueDate ? editing.dueDate.substring(0,10) : '');
setStatus(editing.status || 'Pending');
} else {
setTitle(''); setDescription(''); setDueDate(''); setStatus('Pending');
}
}, [editing]);


const submit = (e) => {
e.preventDefault();
const payload = { title, description, dueDate: dueDate || null, status };
if (editing) onUpdate(editing._id, payload);
else onAdd(payload);
if (!editing) { setTitle(''); setDescription(''); setDueDate(''); setStatus('Pending'); }
};


return (
<form onSubmit={submit} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
<h3>{editing ? 'Edit Task' : 'Add Task'}</h3>
<div>
<input required placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} style={{ width:'100%', padding:8, marginBottom:8 }} />
</div>
<div>
<textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} style={{ width:'100%', padding:8, marginBottom:8 }} />
</div>
<div style={{ display:'flex', gap:8, alignItems:'center' }}>
<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
<select value={status} onChange={e=>setStatus(e.target.value)}>
<option>Pending</option>
<option>Completed</option>
</select>
<button type="submit">{editing ? 'Update' : 'Add'}</button>
{editing && <button type="button" onClick={onCancel}>Cancel</button>}
</div>
</form>
);
}