import { useEffect, useState } from 'react';
import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

// The docked sidebar stays mounted across navigations, so it can't read the
// route at render time — it subscribes to container state changes instead.
export function useActiveRoute() {
  const [name, setName] = useState<string | undefined>();
  useEffect(() => {
    const update = () => {
      if (navigationRef.isReady()) setName((navigationRef.getCurrentRoute() as any)?.name);
    };
    update();
    return navigationRef.addListener('state', update);
  }, []);
  return name;
}

const tabRoutes = ['Home', 'Coordinator', 'Emergency', 'Wellness', 'Transportation'];

// Navigate to any feature from outside a screen (e.g. the side panel).
// Tab routes live inside the "Tabs" navigator; the rest are root stack screens.
export function navigateTo(route: string) {
  if (!navigationRef.isReady()) return;
  const nav = navigationRef.navigate as any;
  if (tabRoutes.includes(route)) {
    nav('Tabs', { screen: route });
  } else {
    nav(route);
  }
}
