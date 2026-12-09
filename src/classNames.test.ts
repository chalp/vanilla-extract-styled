import {
  describe, expectTypeOf, it,
} from 'vitest';

import type { RecipeClassNames, StyleClassName } from './classNames';
import { buttonRecipe } from './styled.css';

type ButtonVariants = {
  variant: { primary: string; ghost: string };
  size: { small: string; medium: string };
};

describe('class name types', () => {
  it('StyleClassName is what style() returns: a class name', () => {
    expectTypeOf<StyleClassName>().toEqualTypeOf<string>();
  });

  it('RecipeClassNames takes the classNames of a real recipe', () => {
    const map: RecipeClassNames<ButtonVariants> = {
      classNames: buttonRecipe.classNames,
    };

    expectTypeOf(map.classNames.variants.variant.primary).toEqualTypeOf<string>();
  });

  it('RecipeClassNames rejects a variant group it does not list', () => {
    const wrong: RecipeClassNames<ButtonVariants> = {
      classNames: {
        base: 'btn',
        // @ts-expect-error the map type lists `variant` and `size`, not `tone`
        variants: { tone: { accent: 'btn-accent' } },
      },
    };

    expectTypeOf(wrong).not.toBeAny();
  });
});
