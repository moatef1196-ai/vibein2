import { create } from 'zustand';

interface Block {
  id: string;
  pos: [number, number, number];
  type: string;
}

interface WorldState {
  blocks: Block[];
  activeBlockType: string;
  addBlock: (x: number, y: number, z: number) => void;
  removeBlock: (x: number, y: number, z: number) => void;
  setActiveBlockType: (type: string) => void;
  setWorld: (blocks: Block[]) => void;
}

export const useStore = create<WorldState>((set, get) => ({
  blocks: [],
  activeBlockType: 'grass',
  addBlock: (x, y, z) => {
    // Only add if there avoids overlapping entirely
    const exists = get().blocks.some(b => b.pos[0] === x && b.pos[1] === y && b.pos[2] === z);
    if (!exists) {
      set((state) => ({
        blocks: [...state.blocks, { id: Math.random().toString(), pos: [x, y, z], type: state.activeBlockType }]
      }));
    }
  },
  removeBlock: (x, y, z) => {
    set((state) => ({
      blocks: state.blocks.filter((block) => block.pos[0] !== x || block.pos[1] !== y || block.pos[2] !== z)
    }));
  },
  setActiveBlockType: (type) => {
    set(() => ({ activeBlockType: type }));
  },
  setWorld: (blocks) => {
    set(() => ({ blocks }));
  }
}));
