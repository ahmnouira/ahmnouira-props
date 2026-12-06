# @ahmnouira/props

Type-safe shared models and reusable props interfaces for TypeScript and React projects.

`@ahmnouira/props` helps you avoid repeating common prop types (`onClick`, `value`, `loading`, `list`, etc.) and gives you a small set of domain models (`User`, `Role`, `Status`, `Language`, `Theme`, `Entity`) you can reuse across apps.

## Features

- Simple and intuitive
- Fully type-safe (TypeScript-first)
- Lightweight and dependency-free
- Works with Next.js, React, and any TypeScript project
- Reusable props and utilities

## Installation

```bash
npm install @ahmnouira/props
```

## What this library provides

- **Domain models** for application data: `Entity`, `UserEntity`, `User`, `Role`, `Status`, `Language`, `Theme`
- **Composable prop types** for React and TypeScript components
- **Strict variants** suffixed with `S` (`ClickSProps`, `SearchSProps`, `NameSProps`, …) where the same fields are required

Every export is available from the package root:

```ts
import type { User, Language, Theme, ButtonProps, ValueChangeProps } from "@ahmnouira/props";
```

## Quick start

```ts
import type {
  User,
  Role,
  Status,
  Language,
  Theme,
  ValueChangeProps,
  ButtonProps,
  DialogProps,
} from "@ahmnouira/props";

const role: Role = "admin";
const status: Status = "online";
const language: Language = "en";
const theme: Theme = "dark";

const user: User = {
  id: "u_1",
  email: "ahmnouira@gmail.com",
  firstName: "Ahmed",
  lastName: "Nouira",
  role,
  status,
  verified: true,
};

type NameInputProps = ValueChangeProps<string> & {
  label: string;
};

type ConfirmDialogProps = DialogProps<boolean> & ButtonProps;
```

`language` and `theme` above are ready to pass into `LanguageProps` and `ThemeProps`.

## Models

| Type | Shape |
| --- | --- |
| `Entity` | `id: string`, optional `createdAt`, optional `updatedAt` |
| `UserEntity` | `Entity` plus required `email`, `firstName`, `lastName`, optional `name`, optional `avatar` |
| `User` | `UserEntity` plus optional `role`, `status`, `address`, `company`, `description`, `phone`, `profession`, `verified` |
| `Role` | `"admin" \| "user" \| "other"` |
| `Status` | `"online" \| "busy" \| "offline" \| "all"` |
| `Language` | `"ar" \| "en" \| "fr"` |
| `Theme` | `"light" \| "dark"` |

## Core props

| Type | Fields |
| --- | --- |
| `ValueProps<T = string>` | `value?: T` |
| `ChangeProps<T = string>` | `onChange?: (value: T) => void` |
| `ChangeSProps<T = string>` | `onChange: (value: T) => void` |
| `ValueChangeProps<T = string>` | `ValueProps<T>` and `ChangeProps<T>` |
| `ClickProps` | `onClick?: () => void` |
| `ClickSProps` | `onClick: () => void` |
| `ClickValueProps<T = string>` | `onClick?: (value: T) => void` |
| `ClickSValueProps<T = string>` | `onClick: (value: T) => void` |
| `ListProps<T = string>` | `list?: T[]` |
| `ItemProps<T>` | `item: T` |
| `LoadingProps` | `loading?: boolean` |
| `ActiveProps<T = boolean>` | `active?: T` |
| `ActiveStringProps` | `ActiveProps<string>` |

`ActiveProps` defaults to `boolean`. Pass a type argument when the active value is something else, or use `ActiveStringProps` for a string.

## Actions

Optional callbacks, and the required `S` counterpart when one exists.

| Type | Fields |
| --- | --- |
| `AddProps<T = string>` | `onAdd?: (value?: T) => void` |
| `CancelProps` | `onCancel?: () => void` |
| `CancelIndexProps` | `onCancel?: (index: number) => void` |
| `DeleteProps<T = string>` | `onDelete?: (value: T) => void` |
| `EditProps<T = string>` | `onEdit?: (value: T) => void` |
| `SaveProps<T = string>` | `onSave?: (item?: T) => void` |
| `SaveSProps<T = string>` | `onSave: (item?: T) => void` |
| `SaveValueProp<V, S = V>` | `ValueProps<V>` and `SaveProps<S>` |
| `RefreshProps<T = any>` | `onRefresh?: (value: T) => void` |
| `CloseProps` | `onClose: () => void` |
| `SubmitProps` | `SubmittingProps` and `onSubmit: () => void` |
| `SubmitValueProps<T = string>` | `SubmittingProps` and `onSubmit: (value: T) => void` |
| `SelectProps<T = string>` | `selected?: T`, `onSelect: (selected: T) => void` |
| `SearchProps` | `query?: string`, `onSearch?: (value: string) => void` |
| `SearchSProps` | `query: string`, `onSearch: (value: string) => void` |
| `SearchValueProps` | `search: string` |
| `ChangeKeyValueProps` | `onChange?: (key: string, value: string) => void` |
| `ChangeKeyValueIndexProps` | `onChange?: (value: string, index: number) => void` |

## State

| Type | Fields |
| --- | --- |
| `AddingProps` | `adding?: boolean` |
| `AdminProps` | `admin?: boolean` |
| `AnimateProps` | `animate?: boolean` |
| `CheckedProps` | `checked?: boolean` |
| `DisabledProps` | `disabled?: boolean` |
| `DoneProps` | `done?: boolean` |
| `EditingProps` | `editing?: boolean` |
| `EmptyProps` | `empty?: boolean` |
| `MobileProps` | `mobile?: boolean` |
| `RegisterProps` | `register?: boolean` |
| `ScrolledProps` | `scrolled?: boolean` |
| `SecondaryProps` | `secondary?: boolean` |
| `ShowProps` | `show?: boolean` |
| `ShowEmptyProps` | `showEmpty?: boolean` |
| `ShowIconProps` | `showIcon?: boolean` |
| `SmallerProps` | `smaller?: boolean` |
| `SubmittingProps` | `submitting?: boolean` |
| `MountedProps` | `mounted: boolean` |
| `SelectedProps<T = boolean>` | `selected?: T` |

`MountedPros` is still exported and is the same type as `MountedProps`.

## Text and content

| Type | Fields |
| --- | --- |
| `TextProps` | `text?: string` |
| `TextSProps` | `text: string` |
| `TitleProps` | `title?: string` |
| `SubtitleProps` | `subtitle?: string` |
| `LabelProps` | `label?: string` |
| `LabelSProps` | `label: string` |
| `NameProps` | `name?: string` |
| `NameSProps` | `name: string` |
| `DescriptionProps` | `description: string` |
| `PlaceholderProps` | `placeholder?: string` |
| `SlugProps` | `slug?: string` |
| `IdProps` | `id?: string` |
| `UrlProps` | `url: string` |
| `HrefProps` | `href?: string` |
| `PathnameProps` | `pathname?: string` |
| `AvatarProps` | `avatar?: string` |
| `YouProps<T = string>` | `you?: T` |

## Form, field, and file

| Type | Fields |
| --- | --- |
| `ErrorsProps` | `errors?: any`, `error?: string` |
| `FieldProps` | `LoadingProps`, `ErrorsProps`, `ValueProps`, plus `shake?: boolean` and `props?: any` |
| `FieldChangeProps` | `ChangeSProps`, `FieldProps`, `LabelProps`, `PlaceholderProps` |
| `BaseFieldProps` | `NameProps`, `ErrorsProps`, plus `mb?: boolean` |
| `CheckboxProps` | `ChangeProps<boolean>`, `TitleProps`, `CheckedProps` |
| `FileProps` | `file?: File` |
| `FileSProps` | `file: File` |
| `ExtractedDataProps` | `extractedData: any` |

## Layout and visuals

| Type | Fields |
| --- | --- |
| `ClassNameProps` | `className?: string` |
| `StyleProps` | `style?: 1 \| 2 \| 3` |
| `SizeProps` | `size?: number` |
| `WidthProps` | `width: number` |
| `HeightProps` | `height: number` |
| `ColorProps` | `color?: string` |
| `ColorsProps` | `colors?: string[]` |
| `IconProps` | `fill?: string`, `stroke?: string`, `size?: string` |
| `ImageProps` | `alt?: string`, `image?: string` |
| `ImgProps` | `alt?: string`, `src?: string` |
| `IndexProps` | `index?: number` |
| `CountProps` | `count: number` |
| `TotalProps` | `total: number` |
| `NbProps` | `nb: number` |
| `ProgressProps` | `progress: number` |

## Navigation, menu, and dialog

| Type | Composition |
| --- | --- |
| `LinkProps` | `TextProps` and `HrefProps` |
| `LinkSelectedProps` | `SectionProps`, `HrefProps`, and `SelectedProps` |
| `SectionProps` | `TitleProps` and `SubtitleProps` |
| `NavItemProps<T = string>` | `SelectProps<T>` plus optional `href`, `title`, `pathname` |
| `MenuItemProps` | `ClickProps`, `SelectedProps`, and `NameProps` |
| `MenuListProps<T = Object, V = string>` | `ListProps<T>`, `ClickValueProps<T>`, and `SelectedProps<V>` |
| `MenuItemsProps<T = Object, V = string>` | `MenuListProps<T, V>`, `ChangeProps`, `ValueProps`, `ShowProps`, and `LoadingProps` |
| `DialogProps<T = string>` | `CloseProps` plus required `value: T` and `onChange: (value: T) => void` |
| `DialogShowProps` | `CloseProps` plus `show: boolean` |
| `ButtonProps` | `DisabledProps`, `TitleProps`, and `ClickProps` |
| `ButtonLoadingProps` | `LoadingProps` and `TextClickProps` |
| `TextClickProps` | `TextProps` and `ClickProps` |
| `IconButtonProps` | `SizeProps`, `ClickProps`, `ClassNameProps`, and `TitleProps` |

## Domain props

| Type | Fields |
| --- | --- |
| `RoleProps<T = Role>` | `role?: T` |
| `LanguageProps` | `language: Language` |
| `ThemeProps` | `theme?: Theme` |
| `LocaleProps` | `locale?: "en" \| "fr"` |
| `UserNullProps` | `user: User \| null` |

## Example project usage

Check `examples/basic-usage.ts` for a typed example that combines:

- shared `User` model
- reusable value and change props
- composed dialog props
- strongly typed list and menu usage

Additional examples:

- `examples/react-example.tsx`: reusable React components typed with this library
- `examples/nextjs-example.tsx`: Next.js page-level example with a typed dialog and user model

## Real-world example

```tsx
import { LinkProps } from "@ahmnouira/props";

export const SignInButton = ({
  href = "/auth/login",
  text = "Sign In",
}: LinkProps) => {
  return (
    <a
      className="h-10 flex items-center px-6 rounded-full border border-zinc-200/80 bg-white/80 text-[10px] font-bold tracking-[0.2em] uppercase transition-all hover:bg-black hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-white dark:hover:text-black"
      href={href}
    >
      {text}
    </a>
  );
};
```

## Notes

- This package is type-first and lightweight. Runtime JavaScript only re-exports the type modules.
- It is framework-agnostic and especially useful for React and Next.js component props.
- A name ending in `S` means the strict form: the same fields are required.

## License

MIT
