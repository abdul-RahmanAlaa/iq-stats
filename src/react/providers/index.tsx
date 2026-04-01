import { StrictMode, type ReactNode } from "react";
import { I18nProvider } from "./i18n-provider";
import { DirectionProviderWrapper } from "./direction-provider";
import { TooltipProviderWrapper } from "./tooltip-provider";
import { ToasterProvider } from "./toaster-provider";
import { ReduxProvider } from "./redux-provider";
import { QueryProvider } from "./query-provider";

function Providers({ children }: { children: ReactNode }) {
  return (
    <StrictMode>
      <I18nProvider>
        <DirectionProviderWrapper>
          <ReduxProvider>
            <QueryProvider>
              <TooltipProviderWrapper>
                <ToasterProvider>{children}</ToasterProvider>
              </TooltipProviderWrapper>
            </QueryProvider>
          </ReduxProvider>
        </DirectionProviderWrapper>
      </I18nProvider>
    </StrictMode>
  );
}

export default Providers;
