import type { ComponentProps } from "react";

import type { CategoryIcon as CategoryIconName } from "@/content/catalogue";

import {
  BankIcon,
  BuildingIcon,
  CarIcon,
  HealthIcon,
  HomeIcon,
  PassportIcon,
  StampIcon,
  TrademarkIcon,
} from "../icons";

const glyphs: Record<CategoryIconName, typeof BuildingIcon> = {
  building: BuildingIcon,
  passport: PassportIcon,
  home: HomeIcon,
  health: HealthIcon,
  bank: BankIcon,
  car: CarIcon,
  trademark: TrademarkIcon,
  stamp: StampIcon,
};

type CategoryIconProps = Omit<ComponentProps<typeof BuildingIcon>, "name"> & { name: CategoryIconName };

/** The line icon for a service category. Decorative; draws in currentColor. */
export function CategoryIcon({ name, ...props }: CategoryIconProps) {
  const Glyph = glyphs[name];
  return <Glyph {...props} />;
}
