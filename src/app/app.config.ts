import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { TituloStrategy } from './core/titulo.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // :id da rota e ?q= da URL chegam direto em input() dos componentes
      withComponentInputBinding(),
      // Ao trocar de página, volta ao topo; o "voltar" do navegador restaura a posição
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // Transição suave entre páginas (desligada para quem pede menos movimento, ver styles.css)
      withViewTransitions(),
    ),
    { provide: TitleStrategy, useClass: TituloStrategy },
    provideHttpClient(),
  ],
};
