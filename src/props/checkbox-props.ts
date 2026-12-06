import { ChangeProps } from "./change.props";
import { CheckedProps } from "./checked-props";
import { TitleProps } from "./title-props";

export type CheckboxProps = ChangeProps<boolean> & TitleProps & CheckedProps;
