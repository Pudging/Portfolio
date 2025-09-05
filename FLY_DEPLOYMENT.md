# Deploying Your Portfolio to Fly.io

This guide will walk you through deploying your React portfolio to Fly.io, a global edge deployment platform.

## Prerequisites

1. **Install Fly CLI**: Download and install the Fly CLI from [fly.io/docs/hands-on/install-flyctl/](https://fly.io/docs/hands-on/install-flyctl/)
2. **Fly.io Account**: Sign up at [fly.io](https://fly.io) (free tier available)
3. **Node.js & npm**: Ensure you have Node.js 18+ installed

## Quick Deployment

### 1. Login to Fly.io
```bash
fly auth login
```

### 2. Launch Your App (First Time Only)
```bash
npm run fly:launch
```
This will:
- Create a new app on Fly.io
- Generate a unique app name
- Set up your deployment configuration
- Deploy your app for the first time

**Note**: When prompted, choose:
- App name: `portfolio-website` (or let Fly generate one)
- Region: Choose closest to you (e.g., `iad` for Virginia)
- Would you like to deploy now? `Y`

### 3. Deploy Updates
For subsequent deployments:
```bash
npm run fly:deploy
```

## Manual Deployment Steps

If you prefer to set up manually:

### 1. Create App
```bash
fly apps create portfolio-website
```

### 2. Set Primary Region
```bash
fly regions set iad
```

### 3. Deploy
```bash
fly deploy
```

## Configuration Files

The deployment uses these configuration files:

- **`fly.toml`**: Main Fly.io configuration
- **`Dockerfile`**: Multi-stage Docker build
- **`nginx.conf`**: Nginx server configuration
- **`.dockerignore`**: Excludes unnecessary files

## Customization

### Change App Name
Edit `fly.toml`:
```toml
app = "your-custom-app-name"
```

### Change Region
Edit `fly.toml`:
```toml
primary_region = "lhr"  # London
primary_region = "hkg"  # Hong Kong
primary_region = "syd"  # Sydney
```

### Scale Resources
Edit `fly.toml`:
```toml
[[vm]]
  cpu_kind = "shared"
  cpus = 2
  memory_mb = 512
```

## Useful Commands

### Check Status
```bash
npm run fly:status
```

### View Logs
```bash
npm run fly:logs
```

### SSH into App
```bash
fly ssh console
```

### Scale App
```bash
fly scale count 2
```

### View App Info
```bash
fly info
```

## Environment Variables

Add environment variables:
```bash
fly secrets set NODE_ENV=production
fly secrets set API_KEY=your_api_key
```

## Custom Domains

### Add Custom Domain
```bash
fly certs add yourdomain.com
```

### Update DNS
Point your domain's A record to Fly.io's IP addresses.

## Monitoring & Analytics

Fly.io provides built-in monitoring:
- **Metrics**: CPU, memory, network usage
- **Logs**: Real-time application logs
- **Health Checks**: Automatic health monitoring
- **Alerts**: Configure notifications

## Cost Optimization

### Free Tier
- 3 shared-cpu-1x 256mb VMs
- 3GB persistent volume storage
- 160GB outbound data transfer

### Auto-scaling
The configuration includes:
```toml
auto_stop_machines = true
auto_start_machines = true
min_machines_running = 0
```

This stops machines when not in use, saving costs.

## Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   fly logs
   fly deploy --remote-only
   ```

2. **Port Conflicts**
   Ensure your app listens on port 8080 (Fly.io requirement)

3. **Memory Issues**
   Increase memory in `fly.toml`:
   ```toml
   memory_mb = 512
   ```

4. **Deployment Timeouts**
   ```bash
   fly deploy --remote-only
   ```

### Get Help
- [Fly.io Documentation](https://fly.io/docs/)
- [Fly.io Community](https://community.fly.io/)
- [GitHub Issues](https://github.com/superfly/fly)

## Performance Tips

1. **Enable Gzip**: Already configured in nginx.conf
2. **Cache Static Assets**: Configured with 1-year expiration
3. **CDN**: Fly.io automatically distributes globally
4. **Health Checks**: Configured for automatic monitoring

## Security Features

- HTTPS enforced
- Security headers configured
- XSS protection enabled
- Content type sniffing disabled

## Next Steps

After deployment:
1. Test your app thoroughly
2. Set up monitoring and alerts
3. Configure custom domain (optional)
4. Set up CI/CD pipeline (optional)

Your portfolio will be available at: `https://your-app-name.fly.dev`
