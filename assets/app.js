
const SUPABASE_URL = 'https://jvrzrfvbcpymltyardza.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2enJiZnZiY3B5bWx0eWFyZHphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4MzYwMDQsImV4cCI6MjExMzQxMjAwNH0.pXj5hv-JGq5DqbFME7X-dmIdhz49uNuYmuS1qyUu6WA';

window.db = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : undefined;

const db = window.db;

function openAuthModal() {
  const modal = document.getElementById('authModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAuthModal() {
  const modal = document.getElementById('authModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function signOutUser() {
  if (!window.db) return;
  await window.db.auth.signOut();
  window.location.reload();
}

async function syncAuthUI() {
  if (!window.db) return;
  const { data } = await window.db.auth.getSession();
  const user = data?.session?.user || null;

  const openAuthBtn = document.getElementById('openAuthBtn');
  const userBadge = document.getElementById('userBadge');
  const userName = document.getElementById('userName');
  const userAvatar = document.getElementById('userAvatar');

  if (!openAuthBtn || !userBadge) return;

  if (user) {
    openAuthBtn.classList.add('hidden');
    userBadge.classList.remove('hidden');
    userBadge.classList.add('flex');
    if (userName) {
      userName.textContent = user.user_metadata?.full_name || user.email || 'লেখক';
    }
    if (userAvatar && user.user_metadata?.avatar_url) {
      userAvatar.src = user.user_metadata.avatar_url;
      userAvatar.classList.remove('hidden');
    }
  } else {
    openAuthBtn.classList.remove('hidden');
    userBadge.classList.add('hidden');
    userBadge.classList.remove('flex');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  syncAuthUI();
});
