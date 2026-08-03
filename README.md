# El Camino ⚽

Simulador de carrera de futbolista, estilo "elige tu propia aventura". Creás tu jugador,
debutás en el ascenso argentino y tomás decisión tras decisión (entrenamientos, ofertas,
lesiones, conflictos con el DT, títulos) hasta el retiro. Al final, una carta de carrera
lista para descargar y compartir.

Construido con **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Zustand**
y **Supabase** (opcional).

## Características

- Creación de jugador (nombre, nacionalidad, posición, camiseta, pie hábil, estilo de juego)
- Motor de carrera con overall, goles, asistencias, valor de mercado, reputación, moral y físico
- +25 clubes reales de ambientación (ascenso argentino, Primera, Europa media y top)
- 20 eventos/decisiones distintos, con requisitos de edad/overall/categoría de club
- Lesiones, títulos y ofertas de transferencia simuladas cada temporada
- Rival personal que evoluciona en paralelo a tu carrera
- Modo **Carrera del Día**: todos los que jueguen ese día reciben la misma seed
- Resumen final con carta descargable como imagen (PNG)
- Guardado opcional de la carrera y ranking global vía Supabase (si no configurás Supabase,
  el juego funciona igual, guardando el progreso en el navegador)
- 100% responsive, mobile-first, con animaciones sutiles (Framer Motion)

## Estructura del proyecto

```
el-camino/
├── app/                    # Rutas (App Router)
│   ├── page.tsx             # Home
│   ├── crear-jugador/       # Creación de jugador
│   ├── carrera/              # Loop principal del juego
│   ├── resumen/               # Pantalla final + carta compartible
│   └── ranking/                # Ranking (Supabase o mock)
├── components/               # Componentes de UI y de juego
│   └── ui/                    # Primitivas estilo shadcn/ui
├── lib/
│   ├── game/                  # Motor del juego (clubs, events, engine, rng)
│   ├── supabase/               # Clientes de Supabase (browser/server)
│   └── utils.ts
├── store/                    # Estado global (Zustand + persistencia local)
├── types/                    # Tipos TypeScript del dominio del juego
└── supabase/
    └── schema.sql             # Esquema de base de datos
```

## Instalar dependencias

```bash
npm install
```

## Configurar Supabase (opcional)

El juego funciona sin esto (guarda todo en el navegador). Si querés cuentas, guardado
en la nube y ranking real:

1. Creá un proyecto en https://supabase.com
2. Andá a **Project Settings → API** y copiá la URL y la `anon key`
3. Copiá `.env.local.example` a `.env.local` y completá los valores:

   ```bash
   cp .env.local.example .env.local
   ```

4. Corré el script `supabase/schema.sql` en el **SQL Editor** de tu proyecto Supabase
   para crear la tabla `careers` con sus políticas de Row Level Security.

## Correr el proyecto localmente

```bash
npm run dev
```

Abrí http://localhost:3000

## Deploy en Vercel

```bash
npm install -g vercel
vercel
```

O conectá el repositorio desde https://vercel.com/new. Si usás Supabase, agregá
`NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en **Project Settings →
Environment Variables** de Vercel antes de deployar.

## Extender el juego

- **Nuevos clubes**: agregá objetos a `lib/game/clubs.ts` (`CLUBS`)
- **Nuevas decisiones**: agregá objetos a `lib/game/events.ts` (`EVENTS`), con `minAge`,
  `maxAge`, `minOverall` o `requiresTier` opcionales para condicionar cuándo aparecen
- **Balance del juego**: la simulación de rendimiento, lesiones, títulos y ofertas vive en
  `lib/game/engine.ts` — todo con comentarios explicando el cálculo

## Notas

- El modo "Carrera del Día" usa una seed determinística basada en la fecha (UTC), por lo
  que dos personas que jueguen el mismo día reciben la misma secuencia de eventos.
- "El Camino" no está afiliado a ninguna liga, club o federación real.
