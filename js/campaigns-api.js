/* MANYHANDS — campaigns data access (Supabase), replaces the old mock
   CAMPAIGNS array from js/data.js. Row Level Security in
   supabase/schema.sql enforces who can see/write what — these are just
   thin wrappers, not where access control lives. */

async function fetchLiveCampaigns() {
  const { data, error } = await supabaseClient
    .from("campaigns")
    .select("*")
    .eq("status", "live")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("fetchLiveCampaigns failed", error);
    return [];
  }
  return data;
}

async function fetchCampaignBySlug(slug) {
  const { data, error } = await supabaseClient
    .from("campaigns")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("fetchCampaignBySlug failed", error);
    return null;
  }
  return data;
}

async function fetchMyCampaigns() {
  const user = await getUser();
  if (!user) return [];
  const { data, error } = await supabaseClient
    .from("campaigns")
    .select("*")
    .eq("owner_id", user.id)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("fetchMyCampaigns failed", error);
    return [];
  }
  return data;
}

function slugify(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    + "-" + Math.random().toString(36).slice(2, 7);
}

async function createCampaign(fields) {
  const user = await getUser();
  if (!user) throw new Error("Must be signed in to start a fundraiser");
  const row = {
    owner_id: user.id,
    slug: slugify(fields.title),
    title: fields.title,
    category: fields.category.toLowerCase().replace(/[^a-z]+/g, "-"),
    category_label: fields.category,
    location: fields.country,
    icon: "🤝",
    goal: fields.goal,
    summary: fields.story.slice(0, 160),
    story: fields.story,
    status: "pending_review",
  };
  const { data, error } = await supabaseClient.from("campaigns").insert(row).select().single();
  if (error) throw error;
  return data;
}
