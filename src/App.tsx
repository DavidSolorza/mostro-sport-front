import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './core/auth/AuthContext';
import { ProtectedRouteGuard, PublicOnlyGuard } from './core/auth/RouteGuards';
import { DevLoginBypass } from './core/auth/DevLoginBypass';
import { AppShell } from './core/layout/AppShell';
import { LoginPage } from './features/auth/infrastructure/LoginPage';
import { RegisterPage } from './features/auth/infrastructure/RegisterPage';
import { PasswordRecoveryPage } from './features/auth/infrastructure/PasswordRecoveryPage';
import { VerifyTwoFactorPage } from './features/auth/infrastructure/VerifyTwoFactorPage';
import { ProfilePage } from './features/profile/infrastructure/ProfilePage';
import { UsersListPage } from './features/users/infrastructure/UsersListPage';
import { RolesListPage } from './features/roles/infrastructure/RolesListPage';
import { RoleUsersManagementPage } from './features/roles/infrastructure/RoleUsersManagementPage';
import { RolePermissionMatrixPage } from './features/roles/infrastructure/RolePermissionMatrixPage';
import { PermissionsListPage } from './features/permissions/infrastructure/PermissionsListPage';
import { PartidosListPage } from './features/sports/partidos/infrastructure/PartidosListPage';
import { PizarraCampoPage } from './features/sports/pizarra/infrastructure/PizarraCampoPage';
import { TorneoDesarrolloPage } from './features/sports/desarrollo-torneo/infrastructure/TorneoDesarrolloPage';
import { ApuestasPage } from './features/sports/apuestas/infrastructure/ApuestasPage';
import { BoletosPage } from './features/sports/boletos/infrastructure/BoletosPage';
import { AficionadoProfilePage } from './features/sports/aficionados/infrastructure/AficionadoProfilePage';
import { HabilidadesJugadorPage } from './features/sports/habilidades/infrastructure/HabilidadesJugadorPage';
import { EquiposListPage } from './features/sports/equipos/infrastructure/EquiposListPage';
import { EquipoDetallePage } from './features/sports/equipos/infrastructure/EquipoDetallePage';
import { JugadoresListPage } from './features/sports/jugadores/infrastructure/JugadoresListPage';
import { EscenariosListPage } from './features/sports/escenarios/infrastructure/EscenariosListPage';
import { EscenarioDetallePage } from './features/sports/escenarios/infrastructure/EscenarioDetallePage';
import { TorneosListPage } from './features/sports/torneos/infrastructure/TorneosListPage';
import { TorneoGestionPage } from './features/sports/torneos/infrastructure/TorneoGestionPage';
import { ChatPage } from './features/sports/chat/infrastructure/ChatPage';
import { DeportesListPage } from './features/sports/deportes/infrastructure/DeportesListPage';
import { PelotasListPage } from './features/sports/pelotas/infrastructure/PelotasListPage';
import { MetodosPagoListPage } from './features/sports/metodos-pago/infrastructure/MetodosPagoListPage';
import { ENV_CONFIG } from './core/config/env';
import { GoogleOAuthProvider } from '@react-oauth/google';

const GOOGLE_OAUTH_CLIENT_ID = ENV_CONFIG.GOOGLE_CLIENT_ID;

export const App: React.FC = () => (
  <GoogleOAuthProvider clientId={GOOGLE_OAUTH_CLIENT_ID}>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicOnlyGuard />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<PasswordRecoveryPage />} />
            <Route path="/reset-password" element={<PasswordRecoveryPage />} />
          </Route>

          <Route path="/verify-2fa" element={<VerifyTwoFactorPage />} />

          <Route element={<ProtectedRouteGuard />}>
            <Route element={<AppShell />}>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin/users" element={<UsersListPage />} />
              <Route path="/admin/roles" element={<RolesListPage />} />
              <Route path="/admin/roles/:roleId/users" element={<RoleUsersManagementPage />} />
              <Route path="/admin/roles/:roleId/permissions" element={<RolePermissionMatrixPage />} />
              <Route path="/admin/permissions" element={<PermissionsListPage />} />

              {/* Gestión Deportiva - Participante B */}
              <Route path="/sports/partidos" element={<PartidosListPage />} />
              <Route path="/sports/pizarra" element={<PizarraCampoPage />} />
              <Route path="/sports/desarrollo" element={<TorneoDesarrolloPage />} />
              <Route path="/sports/apuestas" element={<ApuestasPage />} />
              <Route path="/sports/boletos" element={<BoletosPage />} />
              <Route path="/sports/aficionado" element={<AficionadoProfilePage />} />
              <Route path="/sports/habilidades" element={<HabilidadesJugadorPage />} />

              {/* Gestión Deportiva - Participante A */}
              <Route path="/sports/equipos" element={<EquiposListPage />} />
              <Route path="/sports/equipos/:equipoId" element={<EquipoDetallePage />} />
              <Route path="/sports/jugadores" element={<JugadoresListPage />} />
              <Route path="/sports/escenarios" element={<EscenariosListPage />} />
              <Route path="/sports/escenarios/:escenarioId" element={<EscenarioDetallePage />} />
              <Route path="/sports/torneos" element={<TorneosListPage />} />
              <Route path="/sports/torneos/:torneoId" element={<TorneoGestionPage />} />

              {/* Comunidad - Chat de hinchas (HU-GH-01) */}
              <Route path="/sports/chat" element={<ChatPage />} />
              <Route path="/sports/deportes" element={<DeportesListPage />} />
              <Route path="/sports/pelotas" element={<PelotasListPage />} />
              <Route path="/sports/metodos-pago" element={<MetodosPagoListPage />} />
            </Route>
          </Route>

          <Route path="/users" element={<Navigate to="/admin/users" replace />} />
          <Route path="/roles" element={<Navigate to="/admin/roles" replace />} />
          <Route path="/permissions" element={<Navigate to="/admin/permissions" replace />} />
          <Route path="*" element={<Navigate to="/sports/partidos" replace />} />
        </Routes>
        <DevLoginBypass />
      </BrowserRouter>
    </AuthProvider>
  </GoogleOAuthProvider>
);
