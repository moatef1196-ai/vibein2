import { createNoise2D } from 'simplex-noise';

export const generateTerrain = (width: number, depth: number) => {
  const noise2D = createNoise2D();
  const blockMap = new Map<string, { id: string, pos: [number, number, number], type: string }>();

  for (let x = -width / 2; x < width / 2; x++) {
    for (let z = -depth / 2; z < depth / 2; z++) {
      // Noise gives values roughly between -1 and 1
      const yValue = noise2D(x / 15, z / 15);
      const height = Math.floor(yValue * 3 + 2); // Varying heights
      
      // Build stack up to height
      for (let y = 0; y <= height; y++) {
        let type = 'stone';
        if (y === height) type = 'grass';
        else if (y > height - 2) type = 'dirt';

        // Add 1 to y so we sit on top of the ground plane at y=0.
        blockMap.set(`${x},${y},${z}`, {
          id: `${x},${y},${z}`,
          pos: [x, y, z] as [number, number, number],
          type
        });
      }
    }
  }

  // Generate a few random trees
  for (let i = 0; i < (width * depth) / 100; i++) {
    const tx = Math.floor(Math.random() * width - width / 2);
    const tz = Math.floor(Math.random() * depth - depth / 2);
    const tyValue = noise2D(tx / 15, tz / 15);
    const theight = Math.floor(tyValue * 3 + 2);
    
    // Draw wood
    for (let y = 1; y <= 4; y++) {
      blockMap.set(`${tx},${theight + y},${tz}`, {
        id: `${tx},${theight + y},${tz}`,
        pos: [tx, theight + y, tz],
        type: 'log'
      });
    }

    // Draw Leaves
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        for (let ly = 3; ly <= 5; ly++) {
          // simple spherical approximation
          if (Math.abs(lx) + Math.abs(lz) + (ly - 3) <= 4) {
            blockMap.set(`${tx + lx},${theight + ly},${tz + lz}`, {
              id: `${tx + lx},${theight + ly},${tz + lz}`,
              pos: [tx + lx, theight + ly, tz + lz],
              type: 'grass' // reuse grass color for leaves
            });
          }
        }
      }
    }
  }

  return Array.from(blockMap.values());
};
