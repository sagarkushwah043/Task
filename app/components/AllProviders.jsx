'use client';

import { Provider } from 'react-redux';
import { store } from '../store/store';
import { Providers } from "./providers";
import ClientWrapper from "./ClientWrapper";

export default function AllProviders({ children }) {
  return (
    <Provider store={store}>
      <Providers>
        <ClientWrapper>
          {children}
        </ClientWrapper>
      </Providers>
    </Provider>
  );
}