# Deployment Guide

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed
- Environment variables configured

### Running with Docker Compose

```bash
# 1. Create .env file in root directory
cp .env.example .env

# 2. Update .env with your configuration
# - MongoDB URI
# - JWT Secret
# - Stripe keys
# - etc.

# 3. Start all services
docker-compose up -d

# 4. View logs
docker-compose logs -f

# 5. Stop services
docker-compose down
```

Services will be available at:
- **API**: http://localhost:5000
- **Frontend**: http://localhost:3000
- **MongoDB**: localhost:27017

## Deployment to Production

### Option 1: Deploy to Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create app
heroku create investment-task-app

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set STRIPE_SECRET_KEY=your_stripe_key
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Option 2: Deploy to AWS

1. **Use Elastic Beanstalk**:
   ```bash
   eb init
   eb create investment-task-env
   eb deploy
   ```

2. **Use ECS (Elastic Container Service)**:
   - Push Docker images to ECR
   - Create ECS cluster
   - Deploy services

### Option 3: Deploy to DigitalOcean/Linode

1. Create a Droplet with Docker
2. Clone repository
3. Run `docker-compose up -d`
4. Configure nginx as reverse proxy
5. Set up SSL with Let's Encrypt

## Environment Variables

Create `.env` file with:

```
# Server
PORT=5000
NODE_ENV=production
APP_URL=https://yourdomain.com

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db

# JWT
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_PUBLISHABLE_KEY=pk_live_xxx

# Email
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Features
INTERNSHIP_DURATION_DAYS=4
REFERRAL_BONUS_PERCENTAGE=10
```

## Database Setup

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Add IP whitelist
4. Get connection string
5. Set `MONGODB_URI` in environment variables

### Local MongoDB

```bash
# Start MongoDB service
mongod

# Connection string
mongodb://localhost:27017/investment-task-app
```

## SSL/TLS Certificate

### Using Let's Encrypt with Certbot

```bash
sudo certbot certonly --standalone -d yourdomain.com
```

Then configure nginx to use the certificate.

## Monitoring & Logging

### Set up logging service:
```bash
# Using PM2
pm2 install pm2-logrotate
pm2 start server.js --log-date-format="YYYY-MM-DD HH:mm:ss Z"
```

### Monitor with:
- Application Performance Monitoring (APM) services
- Error tracking (Sentry, Rollbar)
- Log aggregation (ELK Stack, Datadog)

## Database Backups

### MongoDB Atlas
- Automatic daily backups (included in plan)
- Download backups from Atlas dashboard

### Manual Backup
```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/db"
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/db"
```

## Security Checklist

- [ ] Set strong JWT_SECRET
- [ ] Configure CORS properly
- [ ] Enable HTTPS
- [ ] Set up firewall rules
- [ ] Enable rate limiting
- [ ] Configure CSRF protection
- [ ] Validate all inputs
- [ ] Sanitize outputs
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up VPN for database access
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Performance Optimization

1. **Enable Caching**:
   - Redis for session storage
   - CDN for static files

2. **Database Optimization**:
   - Create indexes for frequent queries
   - Archive old data
   - Monitor query performance

3. **API Optimization**:
   - Implement pagination
   - Use compression
   - Enable gzip

4. **Frontend Optimization**:
   - Code splitting
   - Lazy loading
   - Image optimization

## Troubleshooting

### Port already in use
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Database connection error
- Check MongoDB URI format
- Verify IP whitelist (MongoDB Atlas)
- Ensure MongoDB is running

### Docker build fails
- Clear Docker cache: `docker system prune`
- Build without cache: `docker build --no-cache .`

## Support & Documentation

- API Docs: `/api/docs` (add Swagger UI)
- Issues: GitHub Issues
- Email: support@yourdomain.com
