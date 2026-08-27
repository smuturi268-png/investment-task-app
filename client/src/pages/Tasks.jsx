import React, { useState, useEffect } from 'react';
import { taskService } from '../services';
import '../styles/tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [completingTask, setCompletingTask] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleCompleteTask = async (taskId) => {
    setCompletingTask(taskId);
    try {
      await taskService.completeTask(taskId);
      // Remove completed task from list
      setTasks(tasks.filter(t => t._id !== taskId));
    } catch (err) {
      setError(err.message);
    } finally {
      setCompletingTask(null);
    }
  };

  if (loading) return <div className="loading">Loading tasks...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="tasks-container">
      <h1>Available Tasks</h1>

      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks available at your level</p>
      ) : (
        <div className="tasks-grid">
          {tasks.map((task) => (
            <div key={task._id} className="task-card">
              <div className="task-header">
                <h3>{task.title}</h3>
                <span className={`priority ${task.priority}`}>{task.priority}</span>
              </div>

              <p className="description">{task.description}</p>

              {task.instructions && (
                <div className="instructions">
                  <h4>Instructions:</h4>
                  <p>{task.instructions}</p>
                </div>
              )}

              <div className="task-details">
                <div className="detail">
                  <span>Category:</span>
                  <strong>{task.category}</strong>
                </div>
                <div className="detail">
                  <span>Level Required:</span>
                  <strong>{task.minLevel}-{task.maxLevel}</strong>
                </div>
                <div className="detail">
                  <span>Reward:</span>
                  <strong className="reward">${task.paymentAmount.toFixed(2)}</strong>
                </div>
                {task.estimatedDuration && (
                  <div className="detail">
                    <span>Est. Duration:</span>
                    <strong>{task.estimatedDuration} min</strong>
                  </div>
                )}
              </div>

              <div className="task-availability">
                <span>{task.totalSlots - task.completedSlots} / {task.totalSlots} slots available</span>
                <div className="slot-bar">
                  <div className="filled" style={{ width: `${(task.completedSlots / task.totalSlots) * 100}%` }}></div>
                </div>
              </div>

              <button
                className="complete-btn"
                onClick={() => handleCompleteTask(task._id)}
                disabled={completingTask === task._id}
              >
                {completingTask === task._id ? 'Processing...' : 'Complete Task'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
