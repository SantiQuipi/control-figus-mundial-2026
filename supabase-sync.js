/**
 * Cliente Supabase para Control Figus — colección en public.figus_collections
 */
(function initFigusSupabase(global) {
  const TABLE = "figus_collections";

  /** @type {import('@supabase/supabase-js').SupabaseClient | null} */
  let client = null;

  function getConfig() {
    const url = global.FIGUS_SUPABASE_URL;
    const key = global.FIGUS_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    return { url, key };
  }

  function isReady() {
    return !!client;
  }

  function init() {
    const cfg = getConfig();
    if (!cfg || !global.supabase?.createClient) return false;
    client = global.supabase.createClient(cfg.url, cfg.key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return true;
  }

  function getClient() {
    return client;
  }

  async function getSession() {
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  function getUserEmail(session) {
    return session?.user?.email || null;
  }

  async function signIn(email, password) {
    if (!client) throw new Error("Supabase no está configurado.");
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.session;
  }

  async function signUp(email, password) {
    if (!client) throw new Error("Supabase no está configurado.");
    const { data, error } = await client.auth.signUp({ email, password });
    if (error) throw error;
    return data.session;
  }

  async function signOut() {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  /**
   * @returns {Promise<{ counts: Record<string, number>, sheet_view_filter: string } | null>}
   */
  async function loadCollection() {
    if (!client) return null;
    const session = await getSession();
    if (!session?.user?.id) return null;

    const { data, error } = await client
      .from(TABLE)
      .select("counts, sheet_view_filter")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return { counts: {}, sheet_view_filter: "all" };

    const counts =
      data.counts && typeof data.counts === "object" && !Array.isArray(data.counts)
        ? data.counts
        : {};
    const sheet_view_filter =
      data.sheet_view_filter === "faltantes" || data.sheet_view_filter === "repetidas"
        ? data.sheet_view_filter
        : "all";

    return { counts, sheet_view_filter };
  }

  async function saveCollection(counts, sheetViewFilter) {
    if (!client) return;
    const session = await getSession();
    if (!session?.user?.id) return;

    const filter =
      sheetViewFilter === "faltantes" || sheetViewFilter === "repetidas"
        ? sheetViewFilter
        : "all";

    const { error } = await client.from(TABLE).upsert(
      {
        user_id: session.user.id,
        counts: counts || {},
        sheet_view_filter: filter,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

    if (error) throw error;
  }

  function onAuthStateChange(callback) {
    if (!client) return () => {};
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
    return () => data.subscription.unsubscribe();
  }

  global.figusSupabase = {
    init,
    isReady,
    getClient,
    getSession,
    getUserEmail,
    signIn,
    signUp,
    signOut,
    loadCollection,
    saveCollection,
    onAuthStateChange,
  };
})(window);
