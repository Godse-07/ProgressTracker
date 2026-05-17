import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../store/AppContext';
import { todayKey, uid, calcDailyScore, calcStreakForCategory } from '../hooks/helpers';
import { TASK_TEMPLATES, CATEGORIES } from '../data/defaults';
import Confetti from '../components/ui/Confetti';
import { Plus, Trash2, Flame, CheckCircle2, XCircle, MinusCircle, StickyNote, ChevronDown, ChevronUp } from 'lucide-react';

function StatusCycleBtn({ status, onCycle }) {
  const cfg = {
    none: { icon: <div style={{ width: 12, height: 12, border: '2px solid var(--muted)', borderRadius: 3 }} />, cls: 'status-none',  next: 'done', label: 'Mark done' },
    done: { icon: <CheckCircle2 size={14} />, cls: 'status-done', next: 'skip', label: 'Skip' },
    skip: { icon: <MinusCircle  size={14} />, cls: 'status-skip', next: 'fail', label: 'Fail' },
    fail: { icon: <XCircle      size={14} />, cls: 'status-fail', next: 'none', label: 'Reset' },
  };
  const c = cfg[status] || cfg.none;
  return (
    <button className={`task-status-btn ${c.cls}`} onClick={onCycle} title={c.label}>
      {c.icon}
    </button>
  );
}

export default function DailyTasks() {
  const { state, dispatch } = useApp();
  const today = todayKey();
  const todayTasks = state.dailyTasks.filter(t => t.date === today);
  const allTasks   = state.dailyTasks;

  const [showAdd, setShowAdd] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [expandedNote, setExpandedNote] = useState(null);
  const [newTask, setNewTask] = useState({ name: '', category: CATEGORIES[0].name, notes: '' });
  const [filter, setFilter] = useState('all');
  const [prevScore, setPrevScore] = useState(0);

  const score = calcDailyScore(allTasks, today);

  // Trigger confetti when score hits 100
  useEffect(() => {
    if (score === 100 && prevScore < 100 && todayTasks.length > 0) {
      setConfetti(true);
    }
    setPrevScore(score);
  }, [score]);

  // Persist score
  useEffect(() => {
    if (todayTasks.length > 0) {
      dispatch({ type: 'SET_DAILY_SCORE', payload: { date: today, score } });
    }
  }, [score, today]);

  function cycleStatus(task) {
    const next = { none: 'done', done: 'skip', skip: 'fail', fail: 'none' };
    dispatch({ type: 'UPDATE_TASK', payload: { id: task.id, status: next[task.status] || 'none' } });
  }

  function addTask() {
    if (!newTask.name.trim()) return;
    dispatch({
      type: 'ADD_TASK',
      payload: { id: uid(), name: newTask.name.trim(), category: newTask.category, notes: newTask.notes, status: 'none', date: today }
    });
    setNewTask({ name: '', category: CATEGORIES[0].name, notes: '' });
    setShowAdd(false);
  }

  function addFromTemplate(tpl) {
    const already = todayTasks.find(t => t.name === tpl.name);
    if (already) return;
    dispatch({
      type: 'ADD_TASK',
      payload: { id: uid(), name: tpl.name, category: tpl.category, notes: '', status: 'none', date: today }
    });
  }

  function deleteTask(id) {
    dispatch({ type: 'DELETE_TASK', payload: id });
  }

  function updateNote(id, notes) {
    dispatch({ type: 'UPDATE_TASK', payload: { id, notes } });
  }

  const filtered = filter === 'all' ? todayTasks : todayTasks.filter(t => t.status === filter);
  const done = todayTasks.filter(t => t.status === 'done').length;
  const catStreak = (cat) => calcStreakForCategory(allTasks, cat);

  return (
    <div className="page-content">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="section-title">Daily Tasks</h1>
          <p className="section-sub">Track your grind for {new Date(today).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        <button id="add-task-btn" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={15} /> Add Task
        </button>
      </div>

      {/* Score bar */}
      <div className="card" style={{ marginBottom: 20, padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18, fontWeight: 700 }}>Today's Score</span>
            <span style={{ fontSize: 13, color: 'var(--muted)', marginLeft: 10 }}>{done}/{todayTasks.length} tasks done</span>
          </div>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 40, fontWeight: 800, color: score === 100 ? 'var(--green)' : score >= 60 ? 'var(--indigo)' : 'var(--text)', lineHeight: 1 }}>
            {score}%
          </div>
        </div>
        <div className="score-meter">
          <div className="score-meter-fill" style={{ width: `${score}%` }} />
        </div>
        {score === 100 && (
          <div style={{ marginTop: 10, fontSize: 13, color: 'var(--green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            🎉 BEAST MODE — 100% complete! Keep this energy going!
          </div>
        )}
      </div>

      {/* Category streaks */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8, marginBottom: 20 }}>
        {CATEGORIES.map(cat => {
          const s = catStreak(cat.name);
          return (
            <div key={cat.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '10px 14px', background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 12, minWidth: 80, cursor: 'default' }}>
              <div style={{ fontSize: 18 }}>{cat.icon}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)', textAlign: 'center', lineHeight: 1.2 }}>{cat.name.split('/')[0]}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Flame size={11} style={{ color: s > 0 ? '#fbbf24' : 'var(--muted)' }} />
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 16, fontWeight: 700, color: s > 0 ? '#fbbf24' : 'var(--muted)' }}>{s}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Template quick-add */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Quick Add from Templates</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {TASK_TEMPLATES.map(tpl => {
            const exists = todayTasks.some(t => t.name === tpl.name);
            return (
              <button
                key={tpl.id}
                className="btn btn-ghost"
                style={{ fontSize: 12, opacity: exists ? 0.4 : 1, cursor: exists ? 'not-allowed' : 'pointer' }}
                onClick={() => !exists && addFromTemplate(tpl)}
                disabled={exists}
              >
                {tpl.icon} {tpl.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {['all','done','skip','fail','none'].map(f => (
          <button
            key={f}
            className={`btn ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
            style={{ fontSize: 12, padding: '6px 14px', textTransform: 'capitalize' }}
            onClick={() => setFilter(f)}
          >
            {f === 'none' ? 'Pending' : f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
            {todayTasks.length === 0
              ? <><div style={{ fontSize: 32, marginBottom: 12 }}>📋</div><div>No tasks yet — add tasks above or use quick-add templates</div></>
              : <><div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div><div>No tasks in this filter</div></>
            }
          </div>
        )}

        {filtered.map(task => {
          const cat = CATEGORIES.find(c => c.name === task.category);
          return (
            <div key={task.id} className={`task-item ${task.status !== 'none' ? task.status : ''} fade-in-up`}>
              <StatusCycleBtn status={task.status} onCycle={() => cycleStatus(task)} />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 500, fontSize: 13, textDecoration: task.status === 'skip' ? 'line-through' : 'none', color: task.status === 'done' ? 'var(--green)' : 'var(--text)' }}>
                    {task.name}
                  </span>
                  {cat && (
                    <span className="badge" style={{ background: `${cat.color}22`, color: cat.color, fontSize: 10 }}>
                      {cat.icon} {task.category}
                    </span>
                  )}
                </div>
                {/* Note toggle */}
                {expandedNote === task.id && (
                  <textarea
                    style={{ marginTop: 8, height: 60, resize: 'vertical', fontSize: 12 }}
                    placeholder="Add notes..."
                    value={task.notes || ''}
                    onChange={e => updateNote(task.id, e.target.value)}
                  />
                )}
              </div>

              <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                <button
                  className="btn btn-ghost"
                  style={{ padding: '4px 8px', fontSize: 11 }}
                  title="Notes"
                  onClick={() => setExpandedNote(expandedNote === task.id ? null : task.id)}
                >
                  <StickyNote size={12} />
                  {expandedNote === task.id ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
                <button className="btn btn-danger" style={{ padding: '4px 8px', fontSize: 11 }} onClick={() => deleteTask(task.id)}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add task modal */}
      {showAdd && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowAdd(false)}>
          <div className="modal-box bounce-in">
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, marginBottom: 20 }}>Add New Task</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Task Name *</label>
                <input
                  autoFocus
                  placeholder="e.g. Solve 2 LeetCode problems"
                  value={newTask.name}
                  onChange={e => setNewTask(p => ({ ...p, name: e.target.value }))}
                  onKeyDown={e => e.key === 'Enter' && addTask()}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Category</label>
                <select value={newTask.category} onChange={e => setNewTask(p => ({ ...p, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.icon} {c.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: 'var(--muted)', display: 'block', marginBottom: 4 }}>Notes (optional)</label>
                <textarea placeholder="Any additional notes..." value={newTask.notes} onChange={e => setNewTask(p => ({ ...p, notes: e.target.value }))} style={{ height: 70 }} />
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={addTask}><Plus size={14} /> Add Task</button>
                <button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
