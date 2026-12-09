import type { style } from '@vanilla-extract/css';
import type { RuntimeFn } from '@vanilla-extract/recipes';

// Types for a class map: the classes a component brings with it (a UI package styled through
// class names) written in the shape `style()` and `recipe()` return, so it is addressed like an own one.

type ClassNameVariants = Record<string, Record<string, string>>;

/**
 * Class name returned by `style()`.
 */
export type StyleClassName = ReturnType<typeof style>;

/**
 * Class names of a recipe — `classNames` on the value returned by `recipe()`: the base class
 * and one class per variant of every variant group.
 */
export type RecipeClassNames<Variants extends ClassNameVariants> = Pick<
  RuntimeFn<Variants>,
  'classNames'
>;
