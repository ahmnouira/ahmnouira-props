import { SubmittingProps } from "./submitting-props";

export type SubmitValueProps<T = string> = SubmittingProps & {
  onSubmit: (value: T) => void;
};
