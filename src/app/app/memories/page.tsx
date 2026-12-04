import Link from 'next/link';
import { memory } from '../../../shared/fixtures';

export default function Memories() {
  return (
    <>
      <Link className="back" href="/app/">Home</Link>
      <h1>{memory.person}, {memory.relationship}</h1>
      <img src={memory.photoSrc} alt={memory.photoAlt} width={800} height={500} />
      <p>{memory.story}</p>
      <Link className="button" href="/app/routine/">My routine</Link>
    </>
  );
}
