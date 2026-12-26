import { useEffect } from "react";

const BASE_TITLE = "Techno Shop";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE_TITLE}` : BASE_TITLE;
  }, [title]);
}
