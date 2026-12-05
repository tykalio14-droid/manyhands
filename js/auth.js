/* MANYHANDS — auth helpers (Supabase) */

async function signUp(fullName, email, password, country) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, country } },
  });
  if (error) throw error;
  return data;
}

async function signIn(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

async function signInWithGoogle() {
  const { error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + "/dashboard.html" },
  });
  if (error) throw error;
  // On success this redirects the whole page to Google, then back — nothing
  // else to do here.
}

async function signOut() {
  await supabaseClient.auth.signOut();
}

async function getUser() {
  const { data } = await supabaseClient.auth.getUser();
  return data.user || null;
}

/* Redirects to /login.html if there's no session. Call at the top of any
   page that should be members-only, before rendering account-specific data. */
async function requireAuth() {
  const user = await getUser();
  if (!user) {
    location.href = "/login.html";
    return null;
  }
  return user;
}
