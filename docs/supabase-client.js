const SUPABASE_URL = 'https://yruusdxgmuigmfzsewhi.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_nn7zT5niWF98SYjmCIU1Wg_dJA7p34S';

async function loadSupabaseLibrary() {
  if (window.supabase) return window.supabase;
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Nie udało się wczytać biblioteki Supabase.'));
    document.head.append(script);
  });
  return window.supabase;
}

let clientPromise;
async function getSupabaseClient() {
  if (!clientPromise) {
    clientPromise = loadSupabaseLibrary().then(async library => {
      const client = library.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      const { data: { session }, error } = await client.auth.getSession();
      if (error) throw error;
      if (!session) {
        const { error: signInError } = await client.auth.signInAnonymously();
        if (signInError) throw signInError;
      }
      return client;
    }).catch(error => { clientPromise = null; throw error; });
  }
  return clientPromise;
}

window.NeonSupabase = { getClient: getSupabaseClient };
