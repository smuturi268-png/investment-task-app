FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy application files
COPY . .

# Build the app
RUN npm run build

# Expose port
EXPOSE 3000

# Start application (using a simple HTTP server for production)
CMD ["npm", "run", "preview"]
