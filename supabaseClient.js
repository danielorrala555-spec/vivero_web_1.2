// Completar únicamente después de crear el proyecto independiente del vivero.
// Nunca copiar aquí la URL ni la clave del proyecto Akita Elite.
const VIVERO_SUPABASE_URL = "https://zzivyyolvhfbpsvwyput.supabase.co";
const VIVERO_SUPABASE_ANON_KEY = "sb_publishable_kWuFg4KneTaM0oAY1fRK8g_Cl5avIDV";
const MODO_DEMO = !VIVERO_SUPABASE_URL || !VIVERO_SUPABASE_ANON_KEY;
const supabaseClient = MODO_DEMO ? null : window.supabase.createClient(VIVERO_SUPABASE_URL, VIVERO_SUPABASE_ANON_KEY);
