import { WorkSpaceSize } from "../model/consts/workSpace";

export const gridSpanBySize: Record<WorkSpaceSize, string> = {
  [WorkSpaceSize.BIG]: "md:col-span-2 md:row-span-2",
  [WorkSpaceSize.MEDIUM]: "md:row-span-2",
  [WorkSpaceSize.SMALL]: "",
};
