import { useState } from 'react';
import { useApp } from '../store/AppContext';
import { uid, formatDate, todayKey } from '../hooks/helpers';
import { KANBAN_STAGES, COMPANY_TYPES } from '../data/defaults';
import { Plus, Trash2, ArrowRight, Building2, IndianRupee, Calendar, X } from 'lucide-react';

const STAGE_COLORS = Object.fromEntries(KANBAN_STAGES.map(s => [s.id, s.color]));

function JobModal({ job, onSave, onClose }) {
  const [form, setForm] = useState(job || {
    company: '', role: '', stage: 'applied', ctc: '', dateApplied: todayKey(),
    notes: '', type: 'Product',
  });

  function f(field, val) { setForm(p => ({ ...p, [field]: val })); }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box bounce-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24 }}>{job ? 'Edit Application' : 'New Application'}</h2>
          <button className="btn btn-ghost" style={{ padding: '4px 8px' }} onClick={onClose}><X size={16} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="grid-2">
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Company *</label>
              <input placeholder="e.g. Razorpay" value={form.company} onChange={e => f('company', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Role *</label>
              <input placeholder="e.g. SDE-2" value={form.role} onChange={e => f('role', e.target.value)} />
            </div>
          </div>
          <div className="grid-2">
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Expected CTC (LPA)</label>
              <input type="number" placeholder="e.g. 10" value={form.ctc} onChange={e => f('ctc', e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Date Applied</label>
              <input type="date" value={form.dateApplied} onChange={e => f('dateApplied', e.target.value)} />
            </div>
          </div>
          <div className="grid-2">
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Stage</label>
              <select value={form.stage} onChange={e => f('stage', e.target.value)}>
                {KANBAN_STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Company Type</label>
              <select value={form.type} onChange={e => f('type', e.target.value)}>
                {COMPANY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Notes</label>
            <textarea placeholder="Referral? Job post link? Recruiter name..." value={form.notes} onChange={e => f('notes', e.target.value)} style={{ height: 70 }} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { if (!form.company || !form.role) return; onSave(form); }}>
              <Plus size={14} /> {job ? 'Update' : 'Add Application'}
            </button>
            <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanCard({ job, onEdit, onDelete, onAdvance, stages }) {
  const stageIdx = stages.findIndex(s => s.id === job.stage);
  const isLast = stageIdx >= stages.length - 1;
  const color = STAGE_COLORS[job.stage] || 'var(--indigo)';

  return (
    <div className="kanban-card" onClick={() => onEdit(job)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.3 }}>{job.company}</div>
        <button className="btn btn-danger" style={{ padding: '2px 6px', fontSize: 10 }}
          onClick={e => { e.stopPropagation(); onDelete(job.id); }}>
          <Trash2 size={10} />
        </button>
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>{job.role}</div>
      {job.ctc && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--green)', marginBottom: 4 }}>
          <IndianRupee size={10} /> {job.ctc} LPA
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'var(--muted)', marginBottom: 8 }}>
        <Calendar size={10} /> {formatDate(job.dateApplied)}
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="badge" style={{ background: `${color}22`, color, fontSize: 9 }}>{job.type}</span>
        {!isLast && (
          <button
            className="btn btn-ghost"
            style={{ padding: '3px 8px', fontSize: 10, marginLeft: 'auto' }}
            onClick={e => { e.stopPropagation(); onAdvance(job); }}
          >
            <ArrowRight size={10} /> Move
          </button>
        )}
      </div>
      {job.notes && (
        <div style={{ marginTop: 8, fontSize: 10, color: 'var(--muted)', borderTop: '1px solid var(--border)', paddingTop: 6, lineHeight: 1.4 }}>
          {job.notes.slice(0, 80)}{job.notes.length > 80 ? '…' : ''}
        </div>
      )}
    </div>
  );
}

export default function JobPipeline() {
  const { state, dispatch } = useApp();
  const { jobApplications } = state;

  const [modal, setModal] = useState(null); // null | 'add' | {job object}
  const [filterType, setFilterType] = useState('all');

  const filtered = filterType === 'all' ? jobApplications : jobApplications.filter(j => j.type === filterType);

  function handleSave(form) {
    if (modal && modal.id) {
      dispatch({ type: 'UPDATE_JOB', payload: { ...form, id: modal.id } });
    } else {
      dispatch({ type: 'ADD_JOB', payload: { ...form, id: uid() } });
    }
    setModal(null);
  }

  function advance(job) {
    const idx = KANBAN_STAGES.findIndex(s => s.id === job.stage);
    if (idx < KANBAN_STAGES.length - 1) {
      dispatch({ type: 'UPDATE_JOB', payload: { id: job.id, stage: KANBAN_STAGES[idx + 1].id } });
    }
  }

  return (
    <div className="page-content">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="section-title">Job Pipeline</h1>
          <p className="section-sub">{jobApplications.length} applications tracked — {jobApplications.filter(j => j.stage === 'offer').length} offers 🎉</p>
        </div>
        <button id="add-job-btn" className="btn btn-primary" onClick={() => setModal('add')}>
          <Plus size={15} /> Add Application
        </button>
      </div>

      {/* Summary bar */}
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', marginBottom: 20, paddingBottom: 4 }}>
        {KANBAN_STAGES.map(stage => {
          const count = jobApplications.filter(j => j.stage === stage.id).length;
          return (
            <div key={stage.id} style={{ display: 'flex', align: 'center', gap: 8, padding: '8px 16px', background: `${stage.color}15`, border: `1px solid ${stage.color}30`, borderRadius: 10, whiteSpace: 'nowrap' }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, color: stage.color, lineHeight: 1 }}>{count}</span>
              <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 4, alignSelf: 'center' }}>{stage.label}</span>
            </div>
          );
        })}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['all', ...COMPANY_TYPES].map(t => (
          <button key={t} className={`btn ${filterType === t ? 'btn-primary' : 'btn-ghost'}`} style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => setFilterType(t)}>
            {t === 'all' ? 'All Types' : t}
          </button>
        ))}
      </div>

      {/* Kanban board */}
      <div className="kanban-board">
        {KANBAN_STAGES.map(stage => {
          const cards = filtered.filter(j => j.stage === stage.id);
          return (
            <div key={stage.id} className="kanban-col">
              <div className="kanban-col-header" style={{ color: stage.color }}>
                {stage.label}
                <span style={{ background: `${stage.color}22`, color: stage.color, borderRadius: 20, padding: '2px 8px', fontSize: 12 }}>
                  {cards.length}
                </span>
              </div>
              <div className="kanban-cards">
                {cards.length === 0 && (
                  <div style={{ color: 'var(--muted)', fontSize: 12, textAlign: 'center', padding: '20px 8px' }}>Empty</div>
                )}
                {cards.map(job => (
                  <KanbanCard
                    key={job.id}
                    job={job}
                    stages={KANBAN_STAGES}
                    onEdit={j => setModal(j)}
                    onDelete={id => dispatch({ type: 'DELETE_JOB', payload: id })}
                    onAdvance={advance}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <JobModal
          job={modal !== 'add' ? modal : null}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
