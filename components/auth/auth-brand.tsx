import Link from "next/link";
import { RocketLaunchIcon } from "@phosphor-icons/react/ssr";

const brandName = "LaunchKit";

export function AuthBrand() {
  return (
    <Link
      href="/"
      className="mx-auto inline-flex flex-col items-center gap-2 transition-opacity hover:opacity-90"
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <RocketLaunchIcon className="size-5" weight="fill" />
      </span>
      <span className="font-heading text-sm font-medium text-muted-foreground">
        {brandName}
      </span>
    </Link>
  );
}
