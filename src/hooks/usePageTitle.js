import { useEffect } from "react";

// The browser tab title is outside React, so it is updated in an effect.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | To-Do App`;
  }, [title]);
}
