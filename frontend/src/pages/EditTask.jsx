import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Loader from '../components/common/Loader.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import taskService from '../services/taskService.js';
import { getErrorMessage } from '../services/api.js';

export default function EditTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    taskService.get(id)
      .then(setTask)
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="page-content">
      {loading ? <Loader label="Opening your task..." /> : error ? <div className="form-error page-error" role="alert">{error}</div> : <TaskForm task={task} />}
    </div>
  );
}
