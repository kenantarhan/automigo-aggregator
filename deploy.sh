#!/bin/bash
echo "🚀 Automigo Aggregator deploy script gestart..."

# Check dat Git is ingesteld
if ! git config user.name >/dev/null; then
  echo "⚠️ Git user niet ingesteld. Gebruik eerst:"
  echo '   git config --global user.name "Jouw Naam"'
  echo '   git config --global user.email "jouw@email.com"'
  exit 1
fi

# Maak commit
git add .
git commit -m "Automigo Aggregator initial commit" || true
git branch -M main

# Vraag om GitHub URL
read -p "➡️  Geef je GitHub repo URL (bijv. https://github.com/jij/automigo-aggregator.git): " REPO_URL

# Voeg remote toe
git remote remove origin 2>/dev/null
git remote add origin "$REPO_URL"
git push -u origin main

echo "✅ Code gepusht naar GitHub!"
echo ""
echo "Ga nu naar: https://railway.app/new/template?template=https://github.com/jij/automigo-aggregator"
echo ""
echo "⬇️ In Railway:"
echo "1️⃣ Klik 'Deploy from GitHub repo'"
echo "2️⃣ Selecteer je repo"
echo "3️⃣ Voeg environment variable toe:"
echo "   DATABASE_URL=postgresql://postgres:<JE_WACHTWOORD>@db.olalgyszwdsmvzuaytnm.supabase.co:5432/postgres?sslmode=require"
echo "4️⃣ Open Shell en run: npx prisma migrate deploy"
echo "5️⃣ Klaar ✅"
