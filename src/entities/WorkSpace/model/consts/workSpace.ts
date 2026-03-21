export const WorkSpaceSize = {
  BIG: "BIG",
  MEDIUM: "MEDIUM",
  SMALL: "SMALL",
} as const;

export type WorkSpaceSize = (typeof WorkSpaceSize)[keyof typeof WorkSpaceSize];

export const WorkSpaceView = {
  BLOCK: "BLOCK",
  ROW: "ROW",
} as const;

export type WorkSpaceView = (typeof WorkSpaceView)[keyof typeof WorkSpaceView];
