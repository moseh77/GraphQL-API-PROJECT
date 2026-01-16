import { FaPhone, FaEnvelope } from 'react-icons/fa';

export default function ClientInfo({ client }) {
  if (!client) {
    return (
      <>
        <h5 className='mt-3'>Client</h5>
        <p className='text-muted'>No client assigned</p>
      </>
    );
  }

  return (
    <>
      <h5 className='mt-3'>Client</h5>
      <p>{client.name}</p>
      <p className='d-flex gap-2 align-items-center'>
        <FaPhone /> {client.phone}
      </p>
      <p className='d-flex gap-2 align-items-center'>
        <FaEnvelope /> {client.email}
      </p>
    </>
  );
}
