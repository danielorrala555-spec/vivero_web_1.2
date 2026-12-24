BEGIN;
ALTER TABLE public.configuracion ADD COLUMN IF NOT EXISTS tema_web text NOT NULL DEFAULT 'claro' CHECK (tema_web IN ('claro','oscuro'));
ALTER TABLE public.configuracion ADD COLUMN IF NOT EXISTS logo_web_url text;
COMMIT;
