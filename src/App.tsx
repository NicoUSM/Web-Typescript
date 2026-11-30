import { useEffect, useState, FormEvent } from 'react';

interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [nuevoTitulo, setNuevoTitulo] = useState<string>('');

  // Cargar tareas al iniciar
  useEffect(() => {
    fetch(`${API_URL}/api/tareas`)
      .then((res) => res.json())
      .then((data: Tarea[]) => setTareas(data))
      .catch((err) => console.error('Error cargando tareas:', err));
  }, []);

  // Enviar nueva tarea a la API
  const agregarTarea = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nuevoTitulo.trim()) return;

    const res = await fetch(`${API_URL}/api/tareas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: nuevoTitulo })
    });

    if (res.ok) {
      const creada: Tarea = await res.json();
      setTareas((prev) => [...prev, creada]);
      setNuevoTitulo('');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Mis Tareas (TS Fullstack)</h1>

      <form onSubmit={agregarTarea} style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          type="text"
          value={nuevoTitulo}
          onChange={(e) => setNuevoTitulo(e.target.value)}
          placeholder="Nueva tarea..."
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Agregar</button>
      </form>

      <ul>
        {tareas.map((t) => (
          <li key={t.id} style={{ marginBottom: '6px' }}>
            {t.titulo} {t.completada ? '✅' : '⏳'}
          </li>
        ))}
      </ul>
    </div>
  );
}