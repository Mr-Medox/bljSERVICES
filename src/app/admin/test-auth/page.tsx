"use client";

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/lib/store/authStore';

export default function TestAuthPage() {
  const { user, token, isAuthenticated, _hasHydrated } = useAuthStore();
  const [localStorageToken, setLocalStorageToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      setLocalStorageToken(token);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Test d'Authentification</h1>
      
      <div className="space-y-6">
        {/* Hydration Status */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">État d'Hydratation</h2>
          <p className="text-gray-400">
            Store hydraté: <span className={_hasHydrated ? "text-green-400" : "text-red-400"}>
              {_hasHydrated ? "✅ Oui" : "❌ Non"}
            </span>
          </p>
        </div>

        {/* Authentication Status */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">État d'Authentification</h2>
          <p className="text-gray-400">
            Authentifié: <span className={isAuthenticated ? "text-green-400" : "text-red-400"}>
              {isAuthenticated ? "✅ Oui" : "❌ Non"}
            </span>
          </p>
        </div>

        {/* User Info */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Informations Utilisateur</h2>
          {user ? (
            <div className="space-y-2">
              <p className="text-gray-400">ID: {user.id}</p>
              <p className="text-gray-400">Nom: {user.name}</p>
              <p className="text-gray-400">Email: {user.email}</p>
            </div>
          ) : (
            <p className="text-red-400">❌ Aucun utilisateur</p>
          )}
        </div>

        {/* Token from Store */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Token (Store Zustand)</h2>
          {token ? (
            <div className="space-y-2">
              <p className="text-green-400">✅ Token présent</p>
              <p className="text-xs text-gray-500 break-all font-mono">{token}</p>
            </div>
          ) : (
            <p className="text-red-400">❌ Aucun token dans le store</p>
          )}
        </div>

        {/* Token from localStorage */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Token (localStorage)</h2>
          {localStorageToken ? (
            <div className="space-y-2">
              <p className="text-green-400">✅ Token présent</p>
              <p className="text-xs text-gray-500 break-all font-mono">{localStorageToken}</p>
            </div>
          ) : (
            <p className="text-red-400">❌ Aucun token dans localStorage</p>
          )}
        </div>

        {/* Actions */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Actions</h2>
          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/admin/login'}
              className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg"
            >
              Aller à la page de connexion
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg"
            >
              Effacer localStorage et recharger
            </button>
          </div>
        </div>

        {/* Test API Call */}
        <div className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Test API</h2>
          <button
            onClick={async () => {
              const token = localStorage.getItem('auth_token');
              if (!token) {
                alert('Aucun token trouvé !');
                return;
              }

              try {
                const response = await fetch('http://localhost:8000/api/tasks', {
                  headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                  },
                });

                if (response.ok) {
                  const data = await response.json();
                  alert(`✅ Succès ! ${data.data?.length || 0} tâches récupérées`);
                } else {
                  alert(`❌ Erreur ${response.status}: ${response.statusText}`);
                }
              } catch (error) {
                alert(`❌ Erreur: ${error}`);
              }
            }}
            className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg"
          >
            Tester l'appel API /tasks
          </button>
        </div>
      </div>
    </div>
  );
}
