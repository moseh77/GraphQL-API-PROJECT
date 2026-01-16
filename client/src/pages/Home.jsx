import Clients from '../comphonents/Clients';
import Projects from '../comphonents/Projects';
import AddClientModal from '../comphonents/AddClientModal';
import AddProjectModal from '../comphonents/AddProjectModal';

export default function Home() {
  return (
    <>
      <div className='d-flex gap-3 mb-4'>
        <AddClientModal />
        <AddProjectModal />
      </div>
      <Projects />
      <hr />
      <Clients />
    </>
  );
}