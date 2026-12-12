// The track the car is parked on. Only its start (position and direction) is used now.
export const WAYPOINTS = [
  [0, 0, 0],
  [0, 0, -60],
  [30, 0, -100],
  [60, 0, -80],
  [100, 0, -50],
  [140, 0, -20],
  [200, 0, 20],
  [240, 0, 60],
] as const;

// Each section is a sector of one lap; `name` is what visitors read in the nav.
export const SECTORS = [
  { id: 1, name: 'Home' },
  { id: 2, name: 'About' },
  { id: 3, name: 'Projects' },
  { id: 4, name: 'Skills' },
  { id: 5, name: 'Contact' },
] as const;
