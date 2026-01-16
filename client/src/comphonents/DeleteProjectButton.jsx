import { FaTrash } from 'react-icons/fa';
import { useMutation } from '@apollo/client';
import { DELETE_PROJECT } from '../mutations/projectMutations';
import { GET_PROJECTS } from '../queries/projectQueries';
import { useNavigate } from 'react-router-dom';

export default function DeleteProjectButton({ projectId }) {
  const navigate = useNavigate();

  const [deleteProject] = useMutation(DELETE_PROJECT, {
    variables: { id: projectId },
    update(cache) {
      try {
        const { projects } = cache.readQuery({ query: GET_PROJECTS });

        cache.writeQuery({
          query: GET_PROJECTS,
          data: {
            projects: projects.filter((project) => project.id !== projectId),
          },
        });
      } catch (e) {
        // Query not in cache, skip update
      }
    },
    onCompleted() {
      navigate('/');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject();
    }
  };

  return (
    <button
      className='btn btn-danger mt-3'
      onClick={handleDelete}
    >
      <FaTrash className='icon' /> Delete Project
    </button>
  );
}
