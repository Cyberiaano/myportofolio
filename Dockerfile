# Stage: Serve only
FROM nginx:alpine

# Copy prebuilt Vite app (built locally: npm run build)
COPY dist /usr/share/nginx/html

# Expose port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
