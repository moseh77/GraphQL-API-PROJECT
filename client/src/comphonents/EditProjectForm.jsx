import { useState } from 'react';
import { FaEdit } from 'react-icons/fa';
import { useMutation } from '@apollo/client';
import { UPDATE_PROJECT } from '../mutations/projectMutations';
import { GET_PROJECTS } from '../queries/projectQueries';

export default function EditProjectForm({ project }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [status, setStatus] = useState(
    project.status === 'Not Started'
      ? 'new'
      : project.status === 'In Progress'
      ? 'progress'
      : 'completed'
  );

  const [updateProject] = useMutation(UPDATE_PROJECT, {
    variables: { id: project.id, name, description, status },
    update(cache, { data: { updateProject } }) {
      try {
        const { projects } = cache.readQuery({ query: GET_PROJECTS });

        cache.writeQuery({
          query: GET_PROJECTS,
          data: {
            projects: projects.map((p) =>
              p.id === project.id ? updateProject : p
            ),
          },
        });
      } catch (e) {
        // Query not in cache, skip update
      }
    },
  });

  const onSubmit = (e) => {
    e.preventDefault();

    if (name === '' || description === '') {
      return alert('Please fill in all fields');
    }

    updateProject();
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <button
        className='btn btn-light mt-3'
        onClick={() => setIsEditing(true)}
      >
        <FaEdit className='icon' /> Edit Project
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className='mt-3'>
      <div className='mb-3'>
        <label className='form-label'>Name</label>
        <input
          type='text'
          className='form-control'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className='mb-3'>
        <label className='form-label'>Description</label>
        <textarea
          className='form-control'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>
      <div className='mb-3'>
        <label className='form-label'>Status</label>
        <select
          className='form-select'
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value='new'>Not Started</option>
          <option value='progress'>In Progress</option>
          <option value='completed'>Completed</option>
        </select>
      </div>
      <button type='submit' className='btn btn-primary'>
        Update Project
      </button>
      <button
        type='button'
        className='btn btn-light ms-2'
        onClick={() => setIsEditing(false)}
      >
        Cancel
      </button>
    </form>
  );
}
