import { useStore } from '../store';
import { Cube } from './Cube';

export const Cubes = () => {
  const blocks = useStore((state) => state.blocks);
  
  return blocks.map((block) => {
    return <Cube key={block.id} position={block.pos} type={block.type} />;
  });
};
