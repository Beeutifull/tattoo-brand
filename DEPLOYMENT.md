# Deployment plan

Stack:
- **Frontend** → Vercel (Next.js, edge CDN, free tier)
- **Backend** → Hetzner Cloud VPS (Medusa + Postgres + Redis u Dockeru)
- **DNS + CDN** → Cloudflare (free tier)
- **File storage** → Cloudflare R2 (free 10 GB)
- **Monitoring** → Sentry (free 5K events/mes)

Estimated total: **3–4 sata** prvi put.

---

## 0. Pre-requisites (samo ti)

- [ ] Domain registrovan (preporučujem `.com` ili `.rs`, npr. `inkline.shop`)
- [ ] Vercel nalog (besplatan)
- [ ] Cloudflare nalog (besplatan)
- [ ] GitHub repo (push tattoo-brand monorepo na github)
- [ ] SSH ključ na lokalnom računaru za Hetzner
- [ ] Hetzner Cloud nalog (već imaš)

---

## 1. Hetzner VPS (45 min)

### 1.1 Provision
- [ ] Hetzner Console → Add Server
- **Type:** CX32 (8 GB RAM, 2 vCPU, €8/mes) — preporučljivo. CX22 (4GB, €5) radi ali tesno.
- **Image:** Ubuntu 24.04 LTS
- **Location:** Nuremberg ili Helsinki (najbliži Beogradu)
- **SSH Key:** dodaj svoj javni ključ
- **Firewall:** Hetzner Cloud Firewall sa pravilima:
  - SSH 22 → samo tvoj IP
  - HTTP 80 → 0.0.0.0/0
  - HTTPS 443 → 0.0.0.0/0
- **Backups:** uključi (€1.5/mes, automatski daily)

### 1.2 Initial setup
SSH na server kao root, pa:

```bash
# Update + non-root user
apt update && apt upgrade -y
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
sudo passwd -l root
sudo sed -i 's/^#*PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo systemctl restart ssh

# Re-SSH kao deploy
exit
ssh deploy@<server-ip>

# Docker + Compose
sudo apt install -y docker.io docker-compose-v2
sudo usermod -aG docker deploy
newgrp docker

# Caddy reverse proxy (auto SSL)
sudo apt install -y caddy

# UFW firewall (defense in depth)
sudo ufw allow OpenSSH
sudo ufw allow 'Caddy Full'
sudo ufw enable
```

### 1.3 Deploy Medusa backend
```bash
cd /home/deploy
git clone <tvoj-github-repo> tattoo-brand
cd tattoo-brand
```

Kopiraj `docker-compose.yml` iz repo-a (već imaš), ali za production dodaj `apps/backend` kao service:

```yaml
# docker-compose.prod.yml — kreiraj na serveru
services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: medusa
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: medusa-db
    volumes:
      - postgres-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U medusa -d medusa-db"]

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    volumes:
      - redis-data:/data

  medusa:
    build: ./backend
    restart: unless-stopped
    env_file: ./backend/apps/backend/.env.production
    depends_on:
      - postgres
      - redis
    ports:
      - "127.0.0.1:9000:9000"

volumes:
  postgres-data:
  redis-data:
```

`.env.production` (kopija `.env` sa production vrednostima):
```
DATABASE_URL=postgres://medusa:<jaka-lozinka>@postgres:5432/medusa-db
REDIS_URL=redis://redis:6379
STORE_CORS=https://inkline.shop
ADMIN_CORS=https://api.inkline.shop
AUTH_CORS=https://inkline.shop,https://api.inkline.shop
JWT_SECRET=<generiši: openssl rand -hex 32>
COOKIE_SECRET=<generiši: openssl rand -hex 32>
NODE_ENV=production
S3_FILE_URL=https://cdn.inkline.shop
S3_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
S3_BUCKET=inkline-prod
S3_REGION=auto
S3_ACCESS_KEY_ID=<R2-key>
S3_SECRET_ACCESS_KEY=<R2-secret>
```

Pokreni:
```bash
docker compose -f docker-compose.prod.yml up -d
docker compose exec medusa npx medusa db:migrate
docker compose exec medusa npx medusa user --email admin@inkline.shop --password <jaka>
```

### 1.4 Caddy reverse proxy
`/etc/caddy/Caddyfile`:
```
api.inkline.shop {
  reverse_proxy 127.0.0.1:9000
}
```
```bash
sudo systemctl reload caddy
```
Caddy automatski uzima Let's Encrypt SSL. Trebaće DNS prvo (vidi #4).

---

## 2. Cloudflare R2 (15 min)

- [ ] Cloudflare Dashboard → R2 → Create bucket: `inkline-prod`
- [ ] Create API token (R2 read/write) — sačuvaj `Access Key ID` + `Secret`
- [ ] Custom domain za bucket: `cdn.inkline.shop` (CNAME na R2 endpoint)
- [ ] Dodaj `@medusajs/file-s3` u backend `medusa-config.ts` sa R2 credentials (env iz `.env.production`)
- [ ] Re-deploy: `docker compose restart medusa`

Sve nove image upload-ove iz Medusa admin-a sad idu na R2, serviraju se preko `cdn.inkline.shop`.

---

## 3. Vercel (storefront) (20 min)

- [ ] vercel.com → Add New → Project → connect GitHub repo
- [ ] **Root Directory:** `storefront`
- [ ] **Framework:** Next.js (auto-detect)
- [ ] **Environment Variables** (production):
  ```
  NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://api.inkline.shop
  NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=<production key iz Medusa admin-a>
  NEXT_PUBLIC_MEDUSA_REGION_ID=<region ID za Srbija>
  NEXT_PUBLIC_BASE_URL=https://inkline.shop
  NEXT_PUBLIC_GA_ID=
  NEXT_PUBLIC_META_PIXEL_ID=
  NEXT_PUBLIC_TIKTOK_PIXEL_ID=
  ```
- [ ] Deploy → Vercel automatski build-uje + deploy
- [ ] Domains → dodaj `inkline.shop` i `www.inkline.shop`

---

## 4. Cloudflare DNS (15 min)

Premesti nameserver-e domena na Cloudflare (besplatno).

DNS records:
| Type | Name | Value | Proxy |
|---|---|---|---|
| A | `api` | `<Hetzner IP>` | DNS only (orange cloud OFF) |
| A | `admin` | `<Hetzner IP>` | DNS only |
| CNAME | `@` | `cname.vercel-dns.com` | DNS only |
| CNAME | `www` | `cname.vercel-dns.com` | DNS only |
| CNAME | `cdn` | `<R2 public URL>` | Proxied (orange ON) |

DNS propagacija ~5-30 min. Posle Caddy automatski uzme SSL za `api.inkline.shop`.

---

## 5. Backup + monitoring (30 min)

### Postgres backup
Cron na serveru:
```bash
# /home/deploy/backup.sh
docker compose -f /home/deploy/tattoo-brand/docker-compose.prod.yml exec -T postgres \
  pg_dump -U medusa medusa-db | gzip > /home/deploy/backups/medusa-$(date +%F).sql.gz

# Keep last 30 days
find /home/deploy/backups -name "medusa-*.sql.gz" -mtime +30 -delete

# Optional: rsync to off-site (Hetzner Storage Box, B2, R2)
```
```bash
crontab -e
0 3 * * * /home/deploy/backup.sh
```

### Sentry
- [ ] Sentry.io → Create project (Next.js + Node.js)
- [ ] Run `npx @sentry/wizard@latest -i nextjs` u storefront
- [ ] Run `npx @sentry/wizard@latest -i node` u backend
- [ ] DSN env vars u Vercel + Hetzner

### Uptime
- [ ] UptimeRobot besplatan plan: ping `https://inkline.shop` i `https://api.inkline.shop/health` na 5 min
- [ ] Webhook na Slack / email na alarm

---

## 6. Pre-launch checklist

- [ ] DNS propagacija završena (`dig inkline.shop` vraća pravi IP)
- [ ] SSL aktivan na sve 3 hosta (storefront, api, cdn)
- [ ] Storefront homepage radi na pravom domain-u
- [ ] Admin panel radi (`https://api.inkline.shop/app`)
- [ ] Test purchase end-to-end → order vidljiv u admin-u
- [ ] Email confirmation (kad Resend bude setup-ovan)
- [ ] Skinuti dummy proizvode (`npx tsx scripts/cleanup-dummy.ts`)
- [ ] Skinuti `// SAMPLE CONTENT` banner iz footer-a
- [ ] Zameniti placeholder brand `INKLINE` sa pravim imenom (`lib/site-config.ts`)
- [ ] Dodati real publishable API key u Vercel env
- [ ] Popuniti pravne tekstove (privacy, terms, cookies, returns) sa pravnikom
- [ ] Test cookie consent banner — analytics se učitavaju samo posle accept
- [ ] First backup verifikovan
- [ ] Sentry hvata grešku iz test endpoint-a
- [ ] UptimeRobot zelen

---

## 7. Posle launch-a (operativno)

- **Daily:** proveri admin Orders, fiskalizuj nove na ESIR-u, pripremi pošiljke
- **Weekly:** review Sentry errors, Vercel analytics
- **Monthly:** Postgres backup verify (restore u dev)
- **Per release:** Vercel auto-deploy iz `main` branch-a, backend `git pull && docker compose up -d --build`

---

## Troubleshooting (česti problemi)

| Problem | Fix |
|---|---|
| 502 na api.inkline.shop | `docker compose logs medusa` — verovatno DB connection ili migration |
| Slika 404 sa CDN-a | R2 custom domain CNAME nije pravilno setupovan |
| Vercel deploy fail | Proveri env vars — najčešće `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` nedostaje |
| SSL ne radi | DNS još nije propagirao, Caddy retry-uje svakih 5min — `journalctl -u caddy -f` |
| Cors error u browseru | `STORE_CORS` u backend `.env.production` ne uključuje storefront domain |

---

## Resursi

- Hetzner Cloud docs: https://docs.hetzner.com/cloud
- Medusa deployment: https://docs.medusajs.com/learn/deployment
- Vercel Next.js: https://vercel.com/docs/frameworks/nextjs
- Caddy: https://caddyserver.com/docs
- Cloudflare R2: https://developers.cloudflare.com/r2
