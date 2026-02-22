import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@shared/hooks/useAuth";
import { useWalletStore } from "@shared/stores/wallet";
import { AuthScreen } from "./components/auth/AuthScreen";
import { AppShell } from "./components/layout/AppShell";
import { Dashboard } from "./components/dashboard/Dashboard";
import { SendGiftFlow } from "./components/gift/SendGiftFlow";
import { StakingPage } from "./components/staking/StakingPage";
import { TransactionToasts } from "./components/common/TransactionToast";

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isConnected } = useAuth();
  if (!isConnected) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

function GuestGuard({ children }: { children: React.ReactNode }) {
  const { isConnected } = useAuth();
  if (isConnected) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function InitializeSDK({ children }: { children: React.ReactNode }) {
  const { initialize, chainId } = useWalletStore();

  useEffect(() => {
    initialize(chainId);
  }, [initialize, chainId]);

  return <>{children}</>;
}

export function App() {
  return (
    <BrowserRouter>
      <InitializeSDK>
        <Routes>
          <Route
            path="/auth"
            element={
              <GuestGuard>
                <AuthScreen />
              </GuestGuard>
            }
          />
          <Route
            element={
              <AuthGuard>
                <AppShell />
              </AuthGuard>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="send" element={<SendGiftFlow />} />
            <Route path="staking" element={<StakingPage />} />
          </Route>
        </Routes>
        <TransactionToasts />
      </InitializeSDK>
    </BrowserRouter>
  );
}
