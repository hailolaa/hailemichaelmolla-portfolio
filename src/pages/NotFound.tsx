import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Burst } from '@/components/comic/Comic';

const NotFound = () => (
  <>
    <Navbar />
    <main id="main" className="wrap flex min-h-[100svh] flex-col items-start justify-center pt-20">
      <Burst className="mb-6 h-40 w-40 text-4xl" rotate={-8}>
        404!
      </Burst>
      <h1 className="ink-title text-[clamp(3.5rem,13vw,11rem)]">
        Page <em>missing</em>
      </h1>
      <p className="mt-6 max-w-md text-mute">That page doesn&apos;t exist. Back to the cover.</p>
      <Link to="/" className="btn-solid mt-10">Back home</Link>
    </main>
  </>
);

export default NotFound;
