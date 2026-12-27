-- Ejecutar una vez en el proyecto principal de Supabase.
BEGIN;
ALTER TABLE public.configuracion_web ADD COLUMN IF NOT EXISTS imagenes jsonb;
UPDATE public.configuracion_web
SET imagenes = CASE WHEN coalesce(imagen_url, '') <> '' THEN jsonb_build_array(jsonb_build_object('url', imagen_url, 'titulo', '', 'descripcion', '')) ELSE '[]'::jsonb END
WHERE imagenes IS NULL;
ALTER TABLE public.configuracion_web ALTER COLUMN imagenes SET DEFAULT '[]'::jsonb;
ALTER TABLE public.configuracion_web ALTER COLUMN imagenes SET NOT NULL;
COMMIT;
