import { SubmittingProps } from "./submitting-props";

export type SubmitProps = SubmittingProps & {
  onSubmit: () => void;
};
